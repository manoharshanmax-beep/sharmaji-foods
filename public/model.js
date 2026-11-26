import {shop,products} from './config.js';
export const dishes=Object.entries(products).map(([id,p])=>[id,p.name[0],p.description[0],p.group]);
export const premiumIds=dishes.filter(d=>d[3]==='Premium Sabjis').map(d=>d[0]);
export const occasions=['Birthday party','Annual day','Family gathering','Office meeting','Religious function','Other event'];
export const freshPlan=(category='chapati')=>({category,guests:1,extraSabjis:[],items:{...Object.fromEntries(dishes.map(([id])=>[id,0])),...(category==='parathas'?{'saadha-paratha':5}:{[category]:shop.minChapatis,aloo:shop.minChapatis})}});
export const amount=plan=>dishes.reduce((sum,[id])=>sum+(plan.items[id]||0)*shop.prices[id],0)+(plan.extraSabjis||[]).length*shop.extraSabjiPrice;
export const rupees=n=>'₹'+new Intl.NumberFormat('en-IN').format(n);
export const sabjiIds=dishes.filter(d=>d[3]==='Sabjis').map(d=>d[0]);
export const quantityIds=dishes.filter(d=>d[3]!=='Sabjis').map(d=>d[0]);
export const breadCount=items=>items.chapati+(items['ghee-chapati']||0);
export function chooseSabji(items,id){
 for(const key of sabjiIds)items[key]=key===id?breadCount(items):0;
}
export const categories={'chapati':'Normal Chapati','ghee-chapati':'Ghee Chapati',parathas:'Parathas'};
export const parathaIds=dishes.filter(d=>d[3]==='Parathas').map(d=>d[0]);
export const parathaCount=p=>parathaIds.reduce((n,id)=>n+p.items[id],0);
export function selectVariety(p,id){
 if(!parathaIds.includes(id))return;
 const quantity=Math.max(5,parathaCount(p));
 for(const key of parathaIds)p.items[key]=key===id?quantity:0;
}
export const chutneyIncluded=p=>p.category==='parathas'&&parathaCount(p)>=5&&parathaIds.filter(id=>p.items[id]>0).length===1;
export const available=id=>Number.isFinite(shop.prices[id])&&shop.prices[id]>=0;
export function validPlan(p){
 if(!p?.items||!Object.hasOwn(categories,p.category)||!Number.isInteger(p.guests)||p.guests<1||p.guests>shop.maxGuests)return false;
 const items=p.items;
 if(!Object.keys(items).every(id=>Object.hasOwn(products,id)))return false;
 if(!dishes.every(([id])=>Number.isInteger(items[id])&&items[id]>=0&&items[id]<=500&&(!items[id]||available(id))))return false;
 const extras=p.extraSabjis??[];
 if(!Array.isArray(extras)||new Set(extras).size!==extras.length||!extras.every(id=>sabjiIds.includes(id)&&items[id]===0))return false;
 if(p.category==='parathas')return breadCount(items)===0&&chutneyIncluded(p)&&sabjiIds.every(id=>!items[id]);
 return parathaCount(p)===0&&items[p.category]>=shop.minChapatis&&breadCount(items)===items[p.category]
  &&sabjiIds.filter(id=>items[id]>0).length===1&&sabjiIds.some(id=>items[id]===items[p.category]);
}
export function restoreCart(p){
 if(validPlan(p))return p;
 if(!p?.items)return null;
 const items=Object.fromEntries(dishes.map(([id])=>[id,available(id)?p.items[id]??0:0]));
 let extras=Array.isArray(p.extraSabjis)?p.extraSabjis.filter(id=>sabjiIds.includes(id)):[];
 if(!Object.hasOwn(p.items,'ghee-chapati')){
  for(const [id,product] of Object.entries(products))if(product.group==='Paid Sabjis')items[id]=p.extraSabjis?.includes(id)?1:0;
 }
 if(breadCount(items)>0&&!sabjiIds.some(id=>items[id]>0)){
  const included=extras.shift()||'aloo';chooseSabji(items,included);
 }
 const category=p.category||(items['ghee-chapati']?'ghee-chapati':parathaCount({items})&&!items.chapati?'parathas':'chapati');
 const cart={category,guests:p.guests,items,extraSabjis:extras};
 return validPlan(cart)?cart:null;
}
export const whatsappOrderUrl=(o,t)=>'https://wa.me/'+shop.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(summary(o,t));
export const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const indianDate=(time=Date.now())=>new Date(time+19800000).toISOString().slice(0,10);
export const eveningSlots=Array.from({length:11},(_,i)=>String(18+Math.floor(i/2))+':'+(i%2?'30':'00'));
export const tomorrowIST=(now=Date.now())=>indianDate(now+86400000);
export function validPin(pin){
 return pin && Number.isFinite(pin.lat)&&Math.abs(pin.lat)<=90&&Number.isFinite(pin.lng)&&Math.abs(pin.lng)<=180;
}
export const addressKeys=['house','street','locality','landmark','city','postal'];
export const requiredAddressKeys=addressKeys.filter(key=>key!=='landmark');
export function validDelivery(data){
 if(!data||!['manual','gps'].includes(data.locationMode))return false;
 if(!addressKeys.every(k=>typeof data[k]==='string'&&data[k].length<=100))return false;
 if(data.postal&&!/^[1-9][0-9]{5}$/.test(data.postal))return false;
 return data.locationMode==='gps'?validPin(data.pin):requiredAddressKeys.every(k=>data[k].trim());
}
export const formatAddress=data=>addressKeys.map(k=>data[k]?.trim()).filter(Boolean).join(', ');
export const mapsLink=pin=>'https://www.google.com/maps/search/?api=1&query='+pin.lat+','+pin.lng;
export function futureEvent(date,time,now=Date.now()){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))return false;
 const stamp=Date.parse(date+'T'+time+':00+05:30');
 return date>=tomorrowIST(now)&&eveningSlots.includes(time)&&Number.isFinite(stamp)&&indianDate(stamp)===date&&stamp>=now+shop.leadHours*3600000;
}
export const orderTotal=o=>amount(o.plan)+(o.method==='Delivery'?shop.deliveryCharge:0);
export function summary(o,t=k=>k){
 const fields=[[t('Reference'),o.id],[t('Food category'),t(categories[o.plan.category])],[t('Your name'),o.name],[t('Mobile number'),o.phone],[t('Guests'),o.plan.guests],[t('Occasion'),t(o.occasion)],[t('Event date'),o.date],[t('Required time (IST)'),o.time],[t('Receive your order'),t(o.method)]];
 if(o.method==='Delivery'&&(o.address||o.area))fields.push([t('Delivery address'),[o.address,o.area].filter(Boolean).join(', ')]);
 if(o.method==='Delivery'&&validPin(o.pin))fields.push([t('Delivery pin'),mapsLink(o.pin)]);
 const lines=dishes.filter(([id])=>o.plan.items[id]>0).map(([id,name])=>(o.prices||shop.prices)[id]===0?t(name)+' — '+t('Complimentary'):t(name)+' × '+o.plan.items[id]+' — '+rupees(o.plan.items[id]*(o.prices||shop.prices)[id])+' ('+rupees((o.prices||shop.prices)[id])+' × '+o.plan.items[id]+')');
 if(chutneyIncluded(o.plan))lines.push(t('Tomato chutney')+' × 1 — ₹0 · '+t('Complimentary'));
 for(const id of o.plan.extraSabjis||[]){
  const name=dishes.find(d=>d[0]===id)[1];
  lines.push(t('Extra sabji')+' · '+t(name)+' — '+rupees(o.extraSabjiPrice??shop.extraSabjiPrice));
 }
 return [shop.name+' · '+t('Your order'),...fields.map(([k,v])=>k+': '+v),'',...lines,t('Food subtotal')+': '+rupees((o.total??orderTotal(o))-(o.fee??0)),t('Delivery')+': '+rupees(o.fee??0),t('Total')+': '+rupees(o.total??orderTotal(o)),o.notes?'\n'+t('Special instructions (optional)')+': '+o.notes:'',shop.samplePrices?t('Sample pricing. The kitchen will confirm the final quote.'):''].filter(Boolean).join('\n');
}
