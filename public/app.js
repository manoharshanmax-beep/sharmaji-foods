import {shop} from './config.js';
import {translate} from './language.js';
import {dishes,freshPlan,validPlan,futureEvent,amount,rupees,sabjiIds,premiumIds,quantityIds,chooseSabji,restoreCart,selectVariety,parathaIds,parathaCount,available,whatsappOrderUrl,validPin,mapsLink,validDelivery,formatAddress,addressKeys,requiredAddressKeys,tomorrowIST} from './model.js';
import {render,estimate,fulfil,routes,progressText} from './view.js';
const path=location.pathname.replace(/\/$/,'')||'/';
const storage=(store,key,fallback)=>{try{return JSON.parse(store.getItem(key))??fallback}catch{return fallback}};
let lang=storage(localStorage,'sf.language','en');
if(!['en','ta','hi'].includes(lang))lang='en';
const t=k=>translate(lang,k);
const previousCart=storage(localStorage,'sf.cart',null);
let cart=restoreCart(previousCart);
if(previousCart){
 if(cart)localStorage.setItem('sf.cart',JSON.stringify(cart));
 else{localStorage.removeItem('sf.cart');sessionStorage.setItem('sf.review','1')}
}
let plan=structuredClone(cart||freshPlan());
const categoryDrafts={};
const dish=new URLSearchParams(location.search).get('dish');
const targetCategory=parathaIds.includes(dish)?'parathas':['chapati','ghee-chapati'].includes(dish)?dish:null;
if(targetCategory&&targetCategory!==plan.category)plan=freshPlan(targetCategory);
if(parathaIds.includes(dish))selectVariety(plan,dish);
if(sabjiIds.includes(dish)){
 if(plan.category==='parathas')plan.extraSabjis=[...new Set([...plan.extraSabjis,dish])];
 else{chooseSabji(plan.items,dish);plan.extraSabjis=plan.extraSabjis.filter(id=>id!==dish)}
}
if(quantityIds.includes(dish)&&available(dish)&&!plan.items[dish])plan.items[dish]=1;
let fields=storage(sessionStorage,'sf.fields',{});
const fileCheckout=location.protocol==='file:'||Boolean(document.body.dataset.page);
const save=(store,k,v)=>store.setItem(k,JSON.stringify(v));
const q=sel=>document.querySelector(sel);
function persistFields(form){
 const values=Object.fromEntries(new FormData(form));
 fields={...fields,...values}; save(sessionStorage,'sf.fields',fields);
}
let releaseMap=()=>{};
function draw(){
 releaseMap();releaseMap=()=>{};
 document.documentElement.lang=lang;
 document.title=path==='/'?'Sharmaji Foods · '+t('A Rajasthani kitchen in Tamil Nadu'):t(routes[path]||'Page not found')+' · Sharmaji Foods';
 q('#app').innerHTML=render(path,lang,{cart,plan,fields});
 q('#language').onchange=e=>{lang=e.target.value;save(localStorage,'sf.language',lang);draw()};
 q('#hamburger').onclick=e=>{const nav=q('#mobile-nav');nav.hidden=!nav.hidden;e.currentTarget.setAttribute('aria-expanded',String(!nav.hidden))};
 q('#mobile-nav').onkeydown=e=>{if(e.key==='Escape'){q('#hamburger').click();q('#hamburger').focus()}};
 document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
  document.querySelectorAll('[data-group]').forEach(el=>el.hidden=b.dataset.filter!=='All dishes'&&el.dataset.group!==b.dataset.filter);
 });
 if(path==='/cart'&&cart&&sessionStorage.getItem('sf.cartUpdated')){
  const message=document.createElement('p');message.setAttribute('role','status');message.textContent=t('Cart updated.');
  q('main h1').after(message);sessionStorage.removeItem('sf.cartUpdated');
 }
 const root=q('#app');
 root.addEventListener('error',onImageError,true);
 root.oninvalid=null;
 root.addEventListener('invalid',onInvalid,true);
 root.addEventListener('input',clearError);
 if(sessionStorage.getItem('sf.review')&&['/cart','/bulk-orders','/checkout'].includes(path)){
  const msg=document.createElement('p');msg.setAttribute('role','status');msg.textContent=t('Choose one category to rebuild your previous mixed order.');q('main h1').after(msg);
 }
 for(const link of root.querySelectorAll('[data-side-add]'))link.onclick=event=>{
  if(!cart||!available('bujji'))return;
  event.preventDefault();cart.items.bujji=Math.min(500,cart.items.bujji+1);
  save(localStorage,'sf.cart',cart);sessionStorage.setItem('sf.cartUpdated','1');
  location.assign(document.body.dataset.page?'cart.html':'/cart');
 };
 if(q('#planner'))bindPlanner();
 if(q('#checkout'))bindCheckout();
 if(q('#remove'))q('#remove').onclick=()=>{cart=null;plan=freshPlan();localStorage.removeItem('sf.cart');sessionStorage.removeItem('sf.request');draw()};

}
function onImageError(event){
 const img=event.target;if(img.tagName!=='IMG')return;
 const label=document.createElement('span');
 label.className='photo-fallback';label.textContent=img.alt+' · '+t('Photo unavailable');img.replaceWith(label);
}
function onInvalid(event){
 const schedule=['date','time'].includes(event.target.name);
 const msg=t(schedule?'Choose tomorrow or later and an evening slot at least 12 hours ahead.':'Check this field.');
 event.target.setCustomValidity(msg);
 if(schedule&&q('#schedule-error'))q('#schedule-error').textContent=msg;
}
function clearError(event){event.target.setCustomValidity?.('')}
function bindPlanner(){
 const f=q('#planner');
 function update(e){
  const guests=Number(f.elements.guests.value);
  if(e?.target.name==='category'&&e.target.value!==plan.category){
   categoryDrafts[plan.category]=structuredClone(plan);
   const next=categoryDrafts[e.target.value]||freshPlan(e.target.value);
   next.guests=guests;
   for(const id of quantityIds)if(!['chapati','ghee-chapati',...parathaIds].includes(id))next.items[id]=plan.items[id];
   plan=next;draw();q('[name=category]:checked').focus();return;
  }
  if(e?.target.name==='variety'){
   selectVariety(plan,e.target.value);draw();q('[name=variety]').focus();return;
  }
  plan.guests=guests;
  for(const id of quantityIds)plan.items[id]=Number(f.elements[id]?.value||0);
  const included=f.elements.sabji?.value;
  chooseSabji(plan.items,included);
  plan.extraSabjis=[];
  for(const box of f.querySelectorAll('[name=extraSabji]')){
   box.disabled=box.value===included;
   box.closest('label').hidden=box.disabled;
   if(box.disabled)box.checked=false;
   if(box.checked)plan.extraSabjis.push(box.value);
  }
  for(const input of f.querySelectorAll('input[type=number]')){
   const number=input.valueAsNumber;
   input.previousElementSibling.disabled=!(number>Number(input.min));
   input.nextElementSibling.disabled=number>=Number(input.max);
  }
  if(q('#portion-progress')){
   q('#portion-progress').textContent=progressText(plan,t);
   q('#portion-meter').value=Math.min(5,parathaCount(plan));
  }
  f.querySelector('[type=submit]').disabled=!validPlan(plan);
  q('#planner-total').textContent=rupees(amount(plan))+' · ';
  q('#estimate').innerHTML=estimate(plan,t);q('#error').textContent='';
 }
 f.oninput=update;
 f.addEventListener('focusout',e=>{
  const input=e.target;
  if(input.type!=='number')return;
  input.value=Math.max(Number(input.min),Math.min(Number(input.max),Math.floor(input.valueAsNumber||0)));
  update();
 });
 f.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{const input=b.parentElement.querySelector('input');input.value=Math.min(Number(input.max),Math.max(Number(input.min),Number(input.value)+Number(b.dataset.step)));update({target:input})});
 f.onsubmit=e=>{e.preventDefault();update();if(!validPlan(plan)){q('#error').textContent=t('Minimum chapati order')+' · '+shop.minChapatis;return}sessionStorage.removeItem('sf.review');save(localStorage,'sf.cart',plan);sessionStorage.setItem('sf.cartUpdated','1');location.assign('/cart')};
}
function bindLocation(form){
 const panel=q('#pin-panel'), status=q('#gps-status');
 const buttons={gps:q('#locate'),manual:q('#manual')};
 const mode=()=>fields.locationMode==='gps'?'gps':'manual';
 let map=null,marker=null,candidate=null,request=0;
 const active=()=>panel.isConnected&&form.elements.method.value==='Delivery';
 function sync(){
  const gps=mode()==='gps';
  buttons.gps.setAttribute('aria-pressed',String(gps));
  buttons.manual.setAttribute('aria-pressed',String(!gps));
  for(const key of requiredAddressKeys)form.elements[key].required=!gps;
 }
 function pinLink(pin){
  const link=q('#view-pin');link.hidden=!validPin(pin);
  if(link.hidden)link.removeAttribute('href');else link.href=mapsLink(pin);
 }
 function savePin(pin){
  pinLink(pin);
  fields.pin=pin;
  save(sessionStorage,'sf.fields',fields);
 }
 function selectPin(point){
  q('#address-status').textContent='';
  candidate={lat:Number(point.lat.toFixed(6)),lng:Number(point.lng.toFixed(6))};
  savePin(null);
  marker?.setLngLat(candidate);
  q('#coords').textContent=candidate.lat+', '+candidate.lng;
  q('#confirm-pin').disabled=false;
 }
 function showMap(pin){
  panel.hidden=false;
  try{
   if(!map){
    map=new maplibregl.Map({container:q('#delivery-map'),style:shop.mapStyle,center:pin,zoom:16,attributionControl:false});
    map.addControl(new maplibregl.NavigationControl({showCompass:false}),'top-right');
    map.addControl(new maplibregl.AttributionControl({compact:true,customAttribution:'<a href="https://openfreemap.org/">OpenFreeMap</a> · <a href="https://openmaptiles.org/">OpenMapTiles</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}));
    map.on('error',()=>{if(active()&&!panel.hidden)q('#map-status').textContent=t('Map tiles unavailable. Verify the coordinates or enter your address manually.')});
    marker=new maplibregl.Marker({draggable:true,color:'#681d2b'}).setLngLat(pin).addTo(map);
    marker.on('dragend',()=>selectPin(marker.getLngLat()));
    map.on('click',e=>selectPin(e.lngLat));
   }else{map.resize();map.jumpTo({center:pin,zoom:16});marker.setLngLat(pin)}
  }catch{q('#map-status').textContent=t('Map unavailable. Enter your address manually.')}
  candidate={lat:pin.lat,lng:pin.lng};
  q('#coords').textContent=pin.lat.toFixed(6)+', '+pin.lng.toFixed(6);
  q('#confirm-pin').disabled=false;
  return true;
 }
 buttons.manual.onclick=()=>{
  request++;fields.locationMode='manual';savePin(null);candidate=null;
  panel.hidden=true;status.textContent='';sync();form.elements.house.focus();
 };
 buttons.gps.onclick=()=>{
  fields.locationMode='gps';savePin(null);candidate=null;panel.hidden=true;sync();
  const current=++request;
  if(!window.isSecureContext||!navigator.geolocation){status.textContent=t('GPS is unavailable. Enter your address manually.');return}
  status.textContent=t('Locating you…');
  navigator.geolocation.getCurrentPosition(pos=>{
   if(!active()||request!==current||mode()!=='gps')return;
   const point={lat:pos.coords.latitude,lng:pos.coords.longitude};
   if(!validPin(point)){status.textContent=t('GPS is unavailable. Enter your address manually.');return}
   buttons.gps.textContent=t('Refresh location');q('#accuracy').textContent='GPS ±'+Math.round(pos.coords.accuracy)+' m';
   if(showMap(point))status.textContent=(pos.coords.accuracy>100?t('Approximate location. Adjust the pin before confirming.'):t('Confirm your delivery pin.'))+' ±'+Math.round(pos.coords.accuracy)+' m';
  },err=>{
   if(active()&&request===current)status.textContent=t(err.code===1?'Location permission denied. Enter your address manually.':'GPS is unavailable. Enter your address manually.');
  },{enableHighAccuracy:true,timeout:15000,maximumAge:0});
 };
 const search=q('#find-address'),query=q('#search-query'),results=q('#search-results');
 query.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();search.click()}};
 search.onclick=async()=>{
  const term=query.value.trim();
  if(!term){query.focus();return}
  const ticket=++request;
  search.disabled=true;results.replaceChildren();status.textContent=t('Finding address…');
  try{
   const params=new URLSearchParams({q:term,format:'jsonv2',limit:5,countrycodes:'in','accept-language':lang});
   const response=await fetch(shop.addressSearch+'?'+params,{signal:AbortSignal.timeout(10000)});
   if(!response.ok)throw Error();
   const matches=await response.json();
   if(!active()||ticket!==request)return;
   status.textContent=t('No results. Try a nearby street or enter the address manually.');
   for(const result of matches){
    const pin={lat:Number(result.lat),lng:Number(result.lon)};
    if(!validPin(pin)||!result.display_name)continue;
    const button=document.createElement('button');button.type='button';button.className='chip';button.textContent=result.display_name;
    button.onclick=()=>{
     fields.locationMode='gps';savePin(null);sync();results.replaceChildren();
     q('#accuracy').textContent='';q('#address-status').textContent='';
     showMap(pin);status.textContent=t('Confirm your delivery pin.');
    };
    results.append(button);status.textContent='';
   }
  }catch{if(active()&&ticket===request)status.textContent=t('Search unavailable. Enter your address manually.')}
  finally{setTimeout(()=>{search.disabled=false},1000)}
 };
 const lookup=q('#map-address'),message=q('#address-status');
 lookup.onclick=async()=>{
  if(!validPin(candidate)||lookup.disabled)return;
  const point=candidate, snapshot=Object.fromEntries(addressKeys.map(key=>[key,form.elements[key].value]));
  const params=new URLSearchParams({format:'jsonv2',addressdetails:'1',lat:point.lat,lon:point.lng,'accept-language':lang});
  lookup.disabled=true;message.textContent=t('Finding address…');
  const stillCurrent=()=>active()&&candidate===point&&mode()==='gps';
  try{
   const response=await fetch(shop.reverseGeocoder+'?'+params,{signal:AbortSignal.timeout(10000)});
   if(!response.ok)throw Error();
   const {address:a}=await response.json();
   if(!a)throw Error();
   if(!stillCurrent())return;
   const mapped={house:a.house_number,street:a.road||a.pedestrian||a.residential,locality:a.suburb||a.neighbourhood||a.village,city:a.city||a.town||a.village||a.county,postal:a.postcode};
   if(!Object.values(mapped).some(Boolean))throw Error();
   for(const [key,value] of Object.entries(mapped)){
    const input=form.elements[key];
    if(value&&input.value===snapshot[key])input.value=String(value).slice(0,input.maxLength);
   }
   persistFields(form);message.textContent=t('Review the address below.');
  }catch{if(stillCurrent())message.textContent=t('Address unavailable. Enter it below or share the pin.')}
  finally{setTimeout(()=>{lookup.disabled=false},1000)}
 };
 q('#confirm-pin').onclick=()=>{
  if(!validPin(candidate))return;
  if(message.textContent!==t('Review the address below.'))lookup.click();
  savePin(candidate);q('#confirm-pin').disabled=true;
  status.textContent=t('Delivery pin confirmed.');
 };
 sync();
 if(mode()==='gps'&&validPin(fields.pin)&&showMap(fields.pin)){
  pinLink(fields.pin);q('#confirm-pin').disabled=true;status.textContent=t('Delivery pin confirmed.');
 }
 return ()=>{request++;map?.remove()};
}

function bindCheckout(){
 const form=q('#checkout');
 function method(){
  const delivery=form.elements.method.value==='Delivery';
  releaseMap();releaseMap=()=>{};
  q('#fulfil').innerHTML=fulfil(t,delivery,fields);
  q('#estimate').innerHTML=estimate(cart,t,delivery?shop.deliveryCharge:0);
  if(delivery)releaseMap=bindLocation(form);
  q('#place-total').textContent=rupees(amount(cart)+(delivery?shop.deliveryCharge:0));
 }
 function schedule(){
  const date=form.elements.date,time=form.elements.time;
  date.min=tomorrowIST();date.setCustomValidity('');time.setCustomValidity('');
  for(const option of time.options)if(option.value)option.disabled=!date.value||!futureEvent(date.value,option.value);
  const invalid=(date.value&&date.value<date.min)||(date.value&&time.value&&!futureEvent(date.value,time.value));
  q('#schedule-error').textContent=invalid?t('Choose tomorrow or later and an evening slot at least 12 hours ahead.'):'';
  if(invalid)(date.value<date.min?date:time).setCustomValidity(q('#schedule-error').textContent);
 }
 method();schedule();
 form.oninput=()=>persistFields(form);
 form.onchange=e=>{persistFields(form);if(e.target.name==='method')method();if(['date','time'].includes(e.target.name))schedule()};
 form.onsubmit=async e=>{
  e.preventDefault();persistFields(form);
  if(!futureEvent(fields.date,fields.time)){q('#error').textContent=t('Choose tomorrow or later and an evening slot at least 12 hours ahead.');return}
  if(!/^(?:\+?91)?[6-9]\d{9}$/.test(fields.phone.replace(/[\s()-]/g,''))){form.elements.phone.setCustomValidity(t('Please check the form and try again.'));form.elements.phone.reportValidity();form.elements.phone.oninput=()=>form.elements.phone.setCustomValidity('');return}
  const delivery=fields.method==='Delivery';
  const order={...fields,plan:cart,area:delivery?(fields.area||''):'',address:delivery?formatAddress(fields):'',locationMode:fields.locationMode==='gps'?'gps':'manual'};
  if(!delivery)for(const key of addressKeys)delete order[key];
  order.pin=delivery&&order.locationMode==='gps'?fields.pin:null;
  if(delivery&&!validDelivery(order)){
   q('#error').textContent=t(order.locationMode==='gps'?'Confirm your delivery pin.':'Complete your delivery address.');
   if(order.locationMode==='gps')q('#gps-status').textContent=q('#error').textContent;
   (order.locationMode==='gps'?q('#locate'):form.elements.house).focus();return;
  }
  const button=form.querySelector('button[type=submit]');const originalButton=button.innerHTML;button.disabled=true;button.textContent=t('Sending…');q('#error').textContent='';
  const signature=JSON.stringify(order);
  let token=storage(sessionStorage,'sf.request',null);
  if(!token||token.signature!==signature){token={id:crypto.randomUUID(),signature};save(sessionStorage,'sf.request',token)}
  try{
   if(fileCheckout){
    const fee=order.method==='Delivery'?shop.deliveryCharge:0;
    location.assign(whatsappOrderUrl({...order,id:token.id,fee,total:amount(cart)+fee},t));
    return;
   }
   const response=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...order,id:token.id})});
   if(!response.ok)throw new Error(response.status===429?'Too many requests. Please try again later.':response.status===400?'Please check the form and try again.':'We could not save your request. Your cart is still here. Please retry.');
   const saved=await response.json();
   location.assign(whatsappOrderUrl(saved,t));
  }catch(err){
   q('#error').textContent=t(err.message?.includes('Please')?err.message:'We could not save your request. Your cart is still here. Please retry.');
  }finally{
   button.disabled=false;button.innerHTML=originalButton;
  }
 };
}
draw();
