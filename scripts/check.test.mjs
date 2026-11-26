import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import worker from '../dist/server/index.js';
import {freshPlan,indianDate,whatsappOrderUrl} from '../public/model.js';
import {render,routes} from '../public/view.js';
import {shop} from '../public/config.js';
import {translate} from '../public/language.js';
import {orderEndpoint} from '../server/orders.js';
function database(){
 const db=new DatabaseSync(':memory:');db.exec(readFileSync('drizzle/0000_orders.sql','utf8'));
 return {db,DB:{prepare(sql){return {bind(...args){const query=db.prepare(sql);return {first:()=>query.get(...args),run:()=>({meta:query.run(...args)})}}}}}};
}
const request=o=>new Request('https://example.test/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)});
const booking=()=>({id:crypto.randomUUID(),name:'Kitchen test',phone:'9000000000',date:indianDate(Date.now()+86400000),time:'20:00',occasion:'Family gathering',method:'Pickup',plan:freshPlan()});
test('booking, price calculation, optional curd, delivery and idempotence',async()=>{
 const env=database(),o=booking();o.method='Delivery';Object.assign(o,{locationMode:'manual',house:'12',street:'Test road',locality:'Central',city:'Sattur',landmark:'',postal:'626203'});o.plan.items.dahi=3;o.plan.items.raita=2;o.total=1;
 const result=await orderEndpoint(request(o),env);assert.equal(result.status,201);
 assert.equal((await result.json()).total,570);
 assert.equal((await orderEndpoint(request(o),env)).status,200);
 assert.equal((await orderEndpoint(request({...o,name:'Changed'}),env)).status,409);
 assert.equal(env.db.prepare('select count(*) as n from bookings').get().n,1);
 assert.equal(env.db.prepare('select notification from bookings').get().notification,'unconfigured');
});
test('invalid and past bookings are rejected; failed storage never produces a receipt',async()=>{
 for(const edit of [o=>o.plan.guests=51,o=>o.date='2020-01-01',o=>o.method='Delivery',o=>o.plan.items.gobi=-1,o=>o.time='25:31',o=>o.plan.items.dal=15,o=>o.plan.items.chapati=0]){
  const o=booking();edit(o);assert.equal((await orderEndpoint(request(o),database())).status,400);
 }
 assert.equal((await orderEndpoint(request(booking()),{})).status,503);
});
test('Twilio notification is submitted once for a repeated booking',async()=>{
 const env={...database(),TWILIO_ACCOUNT_SID:'sample',TWILIO_AUTH_TOKEN:'test',TWILIO_FROM:'test',OWNER_SMS_NUMBER:'test'};
 const original=globalThis.fetch;let count=0;
 globalThis.fetch=async(url,options)=>{count++;assert.match(url,/api\.twilio\.com/);assert.equal(options.body.get('To'),'test');return new Response('{}',{status:201})};
 try{const o=booking();await orderEndpoint(request(o),env);await orderEndpoint(request(o),env);assert.equal(count,1);assert.equal(env.db.prepare('select notification from bookings').get().notification,'accepted')}finally{globalThis.fetch=original}
});
test('all pages and internal assets resolve, including translated checkout and WhatsApp receipt',async()=>{
 for(const [p] of Object.entries(routes)){
  const response=await worker.fetch(new Request('https://example.test'+p),{});
  assert.equal(response.status,p==='/404'?404:200);
  const html=await response.text();assert.match(html,/<meta name="description"/);
  for(const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g))assert.equal((await worker.fetch(new Request('https://example.test'+m[1]),{})).status,200,m[1]);
 }
 assert.equal((await worker.fetch(new Request('https://example.test/missing-page'),{})).status,404);
 for(const lang of ['en','ta','hi'])assert.ok(render('/checkout',lang,{cart:freshPlan()}).includes(translate(lang,'Required time (IST)')));
 assert.equal((await worker.fetch(new Request('https://example.test/confirmation'),{})).status,404);
});
test('each free sabji and both add-ons appear in the kitchen WhatsApp draft',async()=>{
 for(const id of ['dal','aloo','aloo-pyaz']){
  const o=booking();o.plan.items={...o.plan.items,aloo:0,dahi:1,raita:1};o.plan.items[id]=15;
  const result=await orderEndpoint(request(o),database());assert.equal(result.status,201);
  const saved=await result.json();assert.equal(saved.total,410);
  const msg=new URL(whatsappOrderUrl(saved)).searchParams.get('text');
  assert.ok(msg.includes('Complimentary'));assert.ok(msg.includes('Dahi × 1'));assert.ok(msg.includes('Raita × 1'));assert.ok(msg.includes('₹410'));
 }
});
test('configured WhatsApp API targets the kitchen once on retry',async()=>{
 const env={...database(),TWILIO_ACCOUNT_SID:'sample',TWILIO_AUTH_TOKEN:'test',TWILIO_WHATSAPP_FROM:'+10000000000',TWILIO_WHATSAPP_CONTENT_SID:'template'};
 const original=globalThis.fetch;let calls=0;let params;
 globalThis.fetch=async(url,req)=>{calls++;params=req.body;return new Response('{}',{status:201})};
 try{const o=booking();for(let n=0;n<2;n++)assert.equal((await (await orderEndpoint(request(o),env)).json()).whatsappQueued,true);
  assert.equal(calls,1);assert.equal(params.get('To'),'whatsapp:+919626750414');assert.match(params.get('ContentVariables'),/Aloo Tamatar Sabji/);
 }finally{globalThis.fetch=original}
});

test('minimum chapatis and per-variety pricing are enforced by the booking API',async()=>{
 const o=booking();o.plan.items.chapati=o.plan.items.aloo=14;
 assert.equal((await orderEndpoint(request(o),database())).status,400);
 o.plan.items.chapati=o.plan.items.aloo=15;
 for(const [extras,total] of [[[],300],[['dal'],400],[['dal','aloo-pyaz'],500]]){
  o.plan.extraSabjis=extras;
  const response=await orderEndpoint(request(o),database());assert.equal(response.status,201);
  const record=await response.json();assert.equal(record.total,total);
  const message=new URL(whatsappOrderUrl(record)).searchParams.get('text');
  assert.ok(message.includes('Aloo Tamatar Sabji — Complimentary'));assert.equal(message.split('— ₹100').length-1,extras.length);
 }
 for(const bad of [['aloo'],['lauki','lauki'],['unknown']]){
  o.plan.extraSabjis=bad;assert.equal((await orderEndpoint(request(o),database())).status,400);
 }
});
test('all three free options, two paid premium options and Vercel validation',async()=>{
 const {default:handler}=await import('../api/orders.js');
 const {sabjiIds,chooseSabji}=await import('../public/model.js');
 const call=body=>{
  const res={setHeader(){},status(code){this.code=code;return this},json(data){this.data=data;return this}};
  handler({method:'POST',headers:{'content-type':'application/json'},body},res);
  return res;
 };
 assert.equal(sabjiIds.length,3);
 for(const id of sabjiIds){
  const o=booking();assert.equal(o.plan.guests,1);assert.equal(o.plan.items.chapati,15);
  chooseSabji(o.plan.items,id);
  o.plan.extraSabjis=sabjiIds.filter(key=>key!==id);
  Object.assign(o.plan.items,{paneer:1,'mix-veg':1,dahi:2,raita:1});
  const result=call({...o,total:1,prices:{paneer:0}});
  assert.equal(result.code,200);assert.equal(result.data.total,1180);
  o.plan.extraSabjis=['paneer'];assert.equal(call(o).code,400);
  o.plan.extraSabjis=[];chooseSabji(o.plan.items,'mix-veg');assert.equal(call(o).code,400);
 }
});
test('saved legacy carts retain quantities and complimentary selection',async()=>{
 const {restoreCart,amount}=await import('../public/model.js');
 const old={guests:10,items:{chapati:30,gobi:30,aloo:0,lauki:0,raita:2,dahi:3},extraSabjis:['aloo','lauki']};
 const migrated=restoreCart(old);
 assert.equal(migrated.items.gobi,0);assert.equal(migrated.items.paneer,0);
 assert.equal(migrated.guests,10);assert.equal(amount(migrated),930);
 delete old.items.raita;assert.equal(restoreCart(old).items.raita,0);
});

test('retired sabji is removed from saved carts and the free slot stays free',async()=>{
 const {restoreCart,amount}=await import('../public/model.js');
 const old=freshPlan();old.items.ker=15;old.items.aloo=0;old.extraSabjis=['dal'];
 const cart=restoreCart(old);assert.equal(cart.items.dal,15);assert.deepEqual(cart.extraSabjis,[]);
 assert.equal(amount(cart),300);
 old.items.aloo=15;old.items.ker=0;old.extraSabjis=['ker','dal'];
 assert.deepEqual(restoreCart(old).extraSabjis,['dal']);
});
test('IST booking boundaries and evening slots are enforced',async()=>{
 const {futureEvent,tomorrowIST,eveningSlots}=await import('../public/model.js');
 const now=Date.parse('2026-11-26T00:05:00+05:30');
 assert.equal(tomorrowIST(now),'2026-11-27');
 assert.equal(eveningSlots.length,11);
 for(const time of eveningSlots)assert.ok(futureEvent('2026-11-27',time,now));
 for(const time of ['17:30','19:15','23:30','12:00'])assert.equal(futureEvent('2026-11-27',time,now),false);
 assert.equal(futureEvent('2026-11-26','23:00',now),false);
 assert.equal(futureEvent('2026-02-30','20:00',now),false);
});
test('flatbreads are per piece, and GPS is validated on the server',async()=>{
 const {parseOrder}=await import('../server/orders.js');
 const o=booking();o.plan=freshPlan('parathas');Object.assign(o,{method:'Delivery',locationMode:'gps',house:'',street:'',city:'',locality:'',postal:'',landmark:'',pin:{lat:9.35,lng:77.9}});
 o.plan.items['saadha-paratha']=0;o.plan.items['aloo-paratha']=6;
 const priced=parseOrder(o);assert.equal(priced.total,400);
 const msg=new URL(whatsappOrderUrl(priced)).searchParams.get('text');
 assert.match(msg,/Aloo Paratha × 6 — ₹360/);assert.match(msg,/maps\/search\/\?api=1&query=9.35,77.9/);
 o.pin.lat=110;assert.equal(parseOrder(o),null);
 o.locationMode='manual';assert.equal(parseOrder(o),null);
 Object.assign(o,{house:'10',street:'Main Road',locality:'East',city:'Sattur',postal:'626203'});
 assert.equal(parseOrder(o).pin,undefined);
 o.plan.extraSabjis=['crispy-papad'];assert.equal(parseOrder(o),null);
});
test('each category enforces its own minimum and complimentary items',async()=>{
 const {validPlan,summary}=await import('../public/model.js');
 for(const id of ['chapati','ghee-chapati']){
  const p=freshPlan(id);assert.ok(validPlan(p));assert.equal(p.items[id],15);
  assert.doesNotMatch(summary({...booking(),plan:p}),/Tomato chutney/);
  p.items[id]=14;assert.equal(validPlan(p),false);
 }
 const {parathaIds,selectVariety}=await import('../public/model.js');
 const {parseOrder}=await import('../server/orders.js');
 const p=freshPlan('parathas');
 for(const id of parathaIds){
  selectVariety(p,id);assert.ok(validPlan(p));assert.equal(p.items[id],5);
  assert.match(summary({...booking(),plan:p}),/Tomato chutney × 1 — ₹0/);
 }
 p.items['paneer-paratha']=4;assert.equal(validPlan(p),false);
 p.items['aloo-paratha']=1;assert.equal(parseOrder({...booking(),plan:p}),null);
 selectVariety(p,'paneer-paratha');p.items.bujji=2;
 const order=parseOrder({...booking(),plan:p});assert.equal(order.total,500);
 assert.match(summary(order),/Rajasthani Bujji × 2 — ₹100/);
 p.items['paneer-paratha']=6;assert.ok(validPlan(p));
});
