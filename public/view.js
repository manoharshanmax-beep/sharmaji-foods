import {shop,products} from './config.js';
import {translate} from './language.js';
import {dishes,occasions,freshPlan,amount,rupees,esc,tomorrowIST,eveningSlots,sabjiIds,premiumIds,categories,parathaIds,parathaCount,chutneyIncluded,available,validPlan} from './model.js';
export const routes={'/':'Home','/about':'About Us','/menu':'Food Menu','/bulk-orders':'Bulk Orders','/cart':'Cart','/checkout':'Checkout','/contact':'Contact Us','/404':'Page not found'};
const icons={
 pin:'<rect x="5.8" y="7.5" width="12.4" height="9" rx="2"/><path d="M5.8 10.5H2a1.5 1.5 0 0 0 0 3h3.8m12.4-3H22a1.5 1.5 0 0 1 0 3h-3.8M9 10h5"/>',
 bag:'<path d="M5 7.5h14l1 13H4l1-13Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 leaf:'<path d="M5 17c-5-10 8-14 16-13-1 9-6 20-16 13Zm0 0L16 8"/>',
 people:'<circle cx="9" cy="8" r="3"/><path d="M2 21v-3c0-7 14-7 14 0v3m0-15c5 0 5 6 0 6m2 2q4 0 4 6"/>'
};
export const icon=k=>`<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`;
const bloom='<span aria-hidden="true" class="bloom">❧</span>';
const logo=`<a href="/" class="brand" aria-label="Sharmaji Foods">${icon('pin')}<span>Sharmaji Foods</span></a>`;
const btn=(url,label,cls='primary')=>`<a class="btn ${cls}" href="${url}">${label}</a>`;
const note=t=>shop.samplePrices?`<p class="note">${t('Sample pricing. The kitchen will confirm the final quote.')}</p>`:'';
const guideEntries=[
 ['What is Chapati?','A soft wheat flatbread, also called roti.'],
 ['What is Sabji?','A cooked vegetable dish or curry eaten with roti. Our selection also includes lentils.'],
 ['What is Complimentary Sabji?','One regular sabji is included with your chapati order.'],
 ['What is Premium Sabji?','Matar Paneer and Mix Veg are priced separately.'],
 ['What is Dahi?','Plain Indian curd made from milk.'],
 ['What is Raita?','Curd mixed with traditional seasonings.']
];
const guide=t=>`<section class="panel food-guide"><h2>${t('Understanding Our Menu')}</h2><dl>${guideEntries.map(([q,a])=>`<div><dt>${t(q)}</dt><dd>${t(a)}</dd></div>`).join('')}</dl></section>`;
function priceLabel(id,t){
 if(!available(id))return t('Unavailable until priced');
 if(sabjiIds.includes(id))return t('Complimentary')+' · '+t('Extra sabji')+' '+rupees(shop.extraSabjiPrice);
 return rupees(shop.prices[id])+' / '+t(products[id].group==='Chapatis'?'per chapati':products[id].group==='Parathas'?'per piece':'per portion');
}
function moreInfo(id,t){
 const p=products[id];
 const pair=products[p.pair];
 return `<details class="dish-details"><summary>${t('Know More')}</summary><p><b>${t('Main ingredients')}</b><br>${t(p.ingredients[0])}</p><p><b>${t('Traditional preparation')}</b><br>${t(p.description[0])}</p><p>${t('Region')} · ${t(p.region)}<br>${t('Pairs with')} · ${t(pair.name[0])}<br>${t(p.group)} · ${priceLabel(id,t)}</p><p><b>${t('Kitchen notes')}</b><br>${p.allergen?t(p.allergen)+' ':''}${t('Ask about ingredients and shared utensils if you have an allergy. Confirm spice level and serving size with the kitchen.')}</p></details>`;
}
function foodImage(id,t){
 const p=products[id];
 return `<img src="/images/${id}.webp" alt="${t(p.plain[0])}" loading="lazy" decoding="async">`;
}
function card([id,title,desc,group],t){
 return `<article class="dish" data-group="${group}"><div class="dish-image">${foodImage(id,t)}</div><div class="dish-info"><div><small class="veg">● ${t('Vegetarian')}</small><h3>${t(title)}</h3><b>${t(products[id].plain[0])}</b><p>${t(desc)}</p><small>${priceLabel(id,t)}</small>${moreInfo(id,t)}${available(id)?`<a class="under" ${id==='bujji'?'data-side-add':''} href="/bulk-orders?dish=${id}">${t(id==='bujji'?'Add to cart':'Select dish')} +</a>`:`<button class="chip" disabled>${t('Add to cart')}</button>`}</div></div></article>`;
}
function collection(t){
 return ['Chapatis','Parathas','Sabjis','Paid Sabjis','Premium Sabjis','Sides'].map(group=>`<section class="menu-group" data-group="${group}"><h2>${t(group)}</h2><div class="cards menu-cards">${dishes.filter(d=>d[3]===group).map(d=>card(d,t)).join('')}</div></section>`).join('');
}
const story='When our family from Rajasthan made Tamil Nadu home, our chapatis came with us. At our chai shop, customers began ordering them with sabji for their own gatherings. Those orders grew into Sharmaji Foods.';
function home(t){
 return `<section class="hero"><div class="hero-copy"><p class="eyebrow"><i></i>${t('A Rajasthani kitchen in Tamil Nadu')}</p><h1>${t('Homemade Goodness for')} <em>${t('Every Occasion')}</em></h1><p class="hero-text">${t('Hand-rolled chapatis and homestyle sabjis for gatherings of up to 50.')}</p><div class="actions">${btn('/bulk-orders',t('Plan an Order'))}<a class="under" href="/menu">${t('Explore Menu')}</a></div></div><div class="hero-image"><img fetchpriority="high" src="/images/hero.webp" alt="${t('Fresh Chapatis')} · ${t('Sabjis')} · ${t('Dahi')}"></div></section>
 <section class="wrap feature"><div class="ornament">${bloom}</div><div class="section-title"><h2>${t('From Our Kitchen')}</h2><a class="under" href="/menu">${t('View full menu')}</a></div><p class="note">${t('Illustrative photos')}</p>${collection(t)}</section>
 <section class="story-band"><div class="wrap story-inner"><span class="seal">${icon('pin')}</span><div><p class="eyebrow">${t('Our family story')}</p><h2>${t('It started at our chai shop.')}</h2><p>${t(story)}</p></div>${btn('/about',t('Meet the family'),'light')}</div></section>`;
}
function about(t,lang){
 return `<div class="wrap page"><p class="eyebrow">${t('Our family story')}</p><div class="split"><div><h1>${t('It started at our chai shop.')}</h1><p class="lead">${t(story)}</p>${btn('/menu',t('Explore Menu'))}</div><img class="story-photo" src="/images/hero.webp" alt="${t('Fresh Chapatis')}"></div><div class="info-grid"><section class="panel"><h2>${t('Food & hygiene')}</h2><p>${t('Our chapatis contain wheat and our dahi contains milk. Tell us about allergies when you book so the family can discuss ingredients, shared equipment and packing before confirming.')}</p></section><section class="panel"><h2>${t('Customer reviews')}</h2>${shop.reviews.length?shop.reviews.map(r=>`<blockquote>${esc(r[lang]||r.en)}<footer>${esc(r.name)}</footer></blockquote>`).join(''):`<p>${t('Customer reviews will appear here as families share their experiences.')}</p>`}</section></div></div>`;
}
function menu(t){return `<div class="wrap page"><p class="eyebrow">${t('Our kitchen')}</p><h1>${t('Our Food Menu')}</h1><p class="lead">${t('One regular sabji is included with your chapati order.')} ${t('Minimum chapati order')} · ${shop.minChapatis}. ${t('Extra sabji')} · ${rupees(shop.extraSabjiPrice)}.</p><div class="filters">${['All dishes','Chapatis','Parathas','Sabjis','Paid Sabjis','Premium Sabjis','Sides'].map((s,i)=>`<button class="chip" aria-pressed="${!i}" data-filter="${s}">${t(s)}</button>`).join('')}</div><p class="note">${t('Illustrative photos')}</p>${collection(t)}${guide(t)}${note(t)}</div>`}
function estimate(plan,t,fee=null){
 return `<div class="line-items"><div><span>${t('Food category')}</span><b>${t(categories[plan.category])}</b></div>${chutneyIncluded(plan)?`<div><span>${t('Tomato chutney')} × 1</span><b>₹0 · ${t('Complimentary')}</b></div>`:''}<div><span>${t('Guests')}</span><b>${plan.guests}</b></div>${dishes.filter(([id])=>plan.items[id]).map(([id,n])=>`<div><span>${premiumIds.includes(id)?t('Premium Sabjis')+' · '+t(n):t(n)}${sabjiIds.includes(id)?'':' · '+rupees(shop.prices[id])+' × '+plan.items[id]}</span><b>${sabjiIds.includes(id)?t('Complimentary'):rupees(plan.items[id]*shop.prices[id])}</b></div>`).join('')}${(plan.extraSabjis||[]).map(id=>`<div><span>${t('Extra sabji')} · ${t(dishes.find(d=>d[0]===id)[1])}</span><b>${rupees(shop.extraSabjiPrice)}</b></div>`).join('')}</div>${fee===null?'':`<div class="row"><span>${t('Food subtotal')}</span><b>${rupees(amount(plan))}</b></div><div class="row"><span>${t('Delivery')}</span><b>${rupees(fee)}</b></div>`}<div class="row total"><span>${t(fee===null?'Food subtotal':'Total')}</span><strong>${rupees(amount(plan)+(fee||0))}</strong></div>`;
}
export {estimate};
function counter(key,value,label,max,min=0){return `<div class="counter"><button type="button" data-step="-1" ${value<=min?'disabled':''} aria-label="− ${label}">−</button><input type="number" inputmode="numeric" aria-label="${label}" name="${key}" min="${min}" max="${max}" required value="${value}"><button type="button" data-step="1" aria-label="+ ${label}">+</button></div>`}
function extraOptions(plan,t){
 return sabjiIds.map(id=>{
  const included=plan.items[id]>0;
  const selected=(plan.extraSabjis||[]).includes(id);
  const name=t(dishes.find(d=>d[0]===id)[1]);
  return `<label class="sabji-option" ${included?'hidden':''}><input name="extraSabji" type="checkbox" value="${id}" ${included?'disabled':''} ${selected?'checked':''}><span>${name} · ${rupees(shop.extraSabjiPrice)}</span></label>`;
 }).join('');
}
export function progressText(p,t){
 const n=parathaCount(p);
 return n+' / 5 '+t('Parathas')+' '+t('selected')+' · '+(n<5?t('Add')+' '+(5-n)+' '+t('more to continue'):t('Minimum met'));
}
function bulk(t,s){
 const p=s.plan||freshPlan();
 const variety=parathaIds.find(id=>p.items[id]>0)||'saadha-paratha';
 const quantityRow=(id,label,unit,min=0)=>`<div class="choice">${foodImage(id,t)}<div><b>${t(label)}</b><small>${rupees(shop.prices[id])} / ${t(unit)}</small></div>${counter(id,p.items[id],t(label),500,min)}</div>${moreInfo(id,t)}`;
 const options=sabjiIds.map(id=>{
  const name=t(dishes.find(d=>d[0]===id)[1]);
  return `<label class="sabji-option"><input required type="radio" name="sabji" value="${id}" ${p.items[id]>0?'checked':''}>${foodImage(id,t)}<span>${name}</span></label>${moreInfo(id,t)}`;
 }).join('');
 return `<div class="wrap page"><p class="eyebrow">${t('Orders for 1–50 guests')}</p><h1>${t('Plan your gathering')}</h1><p class="lead">${t('Illustrative photos')}.</p><form id="planner" class="columns"><section class="panel"><h2>${t('Build your menu')}</h2><div class="choice guest">${icon('people')}<b>${t('Guests')}</b>${counter('guests',p.guests,t('Guests'),shop.maxGuests,1)}</div><fieldset class="category-set"><legend>${t('Food category')}</legend><div class="category-grid">${Object.entries(categories).map(([id,name])=>`<label class="category-card"><input type="radio" name="category" value="${id}" ${p.category===id?'checked':''}>${foodImage(id==='parathas'?'aloo-paratha':id,t)}<b>${t(name)}</b><small>${t('Minimum')} ${id==='parathas'?5:15} ${t('pieces')}</small><small>${id==='parathas'?t('Complimentary')+' · '+t('Tomato chutney'):t('Choose one complimentary sabji')}</small></label>`).join('')}</div></fieldset><div class="choices">${p.category==='parathas'?`<label>${t('Choose one paratha variety (minimum 5 pieces)')}<select name="variety">${parathaIds.map(id=>`<option value="${id}" ${id===variety?'selected':''}>${t(products[id].name[0])} · ${rupees(shop.prices[id])}</option>`).join('')}</select></label>${quantityRow(variety,products[variety].name[0],'per piece',5)}<div class="progress-box" aria-live="polite"><progress id="portion-meter" max="5" value="${parathaCount(p)}"></progress><span id="portion-progress">${progressText(p,t)}</span></div><div class="choice"><img src="/images/chutney.webp" alt="${t('Tomato chutney')}"><b>${t('Tomato chutney')}</b><span>₹0 · ${t('Complimentary')}</span></div>`:`${quantityRow(p.category,products[p.category].name[0],'per chapati',shop.minChapatis)}<fieldset class="sabji-set"><legend>${t('Choose one complimentary sabji')}</legend>${options}</fieldset>`}<fieldset class="sabji-set"><legend>${t('Additional sabjis (optional)')}</legend>${extraOptions(p,t)}</fieldset><h3 class="group-title">${t('Paid Sabjis')}</h3>${dishes.filter(d=>d[3]==='Paid Sabjis').map(([id,name])=>quantityRow(id,name,'per portion')).join('')}<h3 class="group-title">${t('Premium Sabjis')}</h3>${premiumIds.map(id=>quantityRow(id,products[id].name[0],'per portion')).join('')}<h3 class="group-title">${t('Sides')}</h3>${quantityRow('dahi','Dahi','per portion')}${quantityRow('raita','Rajasthani Raita','per portion')}${available('bujji')?quantityRow('bujji','Rajasthani Bujji','per portion'):`<div class="choice">${foodImage('bujji',t)}<b>${t('Rajasthani Bujji')}</b><small>${t('Unavailable until priced')}</small></div>`}</div></section><aside class="panel summary"><h2>${t('Review your order')}</h2><div id="estimate" aria-live="polite">${estimate(p,t)}</div><p class="note">${t('Delivery fee is added at checkout.')}</p>${note(t)}<div class="order-action"><button class="btn primary wide" type="submit" ${validPlan(p)?'':'disabled'}><span class="mobile-order-total" id="planner-total">${rupees(amount(p))} · </span>${t(s.cart?'Update cart':'Add to cart')}</button></div><p id="error" role="alert"></p></aside></form></div>`;
}
function empty(t,title){return `<div class="wrap page narrow"><div class="panel centered">${icon('bag')}<h1>${t(title)}</h1>${btn('/bulk-orders',t('Plan an Order'))}</div></div>`}
function cart(t,s){
 if(!s.cart)return empty(t,'Your cart is empty.');
 return `<div class="wrap page narrow"><p class="eyebrow">${t('Order details')}</p><h1>${t('Your cart')}</h1><div class="panel"><h2>${t('Your gathering')}</h2><p>${t('Guests')} · ${s.cart.guests}</p>${estimate(s.cart,t)}<p class="note">${t('Delivery fee is added at checkout.')}</p>${note(t)}<div class="actions"><div class="order-action">${btn('/checkout',t('Continue to checkout'))}</div>${btn('/bulk-orders',t('Edit menu'),'light')}<button id="remove" class="plain">${t('Remove order')}</button></div></div></div>`;
}
function checkout(t,s){
 if(!s.cart)return empty(t,'Your cart is empty.');
 const val=k=>esc(s.fields?.[k]||'');const delivery=s.fields?.method==='Delivery';
 const field=(key,label,type,attrs,wide='')=>`<label class="${wide}">${t(label)}<input name="${key}" type="${type}" value="${val(key)}" ${attrs} required></label>`;
 return `<div class="wrap page"><p class="eyebrow">${t('Your gathering')} · ${s.cart.guests} ${t('Guests')}</p><h1>${t('Checkout')}</h1><form id="checkout" class="columns"><div class="panel field-grid">
 ${field('name','Your name','text','autocomplete="name" maxlength="80"')}${field('phone','Mobile number','tel','autocomplete="tel" inputmode="tel" maxlength="18" placeholder="+91"')}
 <label class="span">${t('Occasion')}<select name="occasion">${occasions.map(o=>`<option value="${o}" ${o===s.fields?.occasion?'selected':''}>${t(o)}</option>`).join('')}</select></label>
 <p class="span booking-note">${t('Freshly prepared, just for you! Please place your order at least one day in advance. Same-day orders are not available, as we require sufficient time to prepare your food with care.')}</p>
 ${field('date','Event date','date',`min="${tomorrowIST()}"`)}<label>${t('Required time (IST)')}<select required name="time"><option value="">—</option>${eveningSlots.map(slot=>`<option value="${slot}" ${s.fields?.time===slot?'selected':''}>${Number(slot.slice(0,2))-12}${slot.slice(2)} PM</option>`).join('')}</select></label><p class="span note" id="schedule-error" role="status"></p>
 <fieldset class="span"><legend>${t('Receive your order')}</legend><div class="radios">${['Pickup','Delivery'].map(m=>`<label><input type="radio" name="method" value="${m}" ${(m==='Delivery')===delivery?'checked':''}>${t(m)}</label>`).join('')}</div></fieldset>
 <div class="span" id="fulfil"></div><label class="span">${t('Special instructions (optional)')}<textarea name="notes" maxlength="500" rows="3">${val('notes')}</textarea></label><div class="span"><p class="note">${t('WhatsApp will open with your order. Tap Send to message the kitchen.')}</p><div class="order-action"><button class="btn primary wide" type="submit"> ${t('Order on WhatsApp')} · <span id="place-total">${rupees(amount(s.cart)+(delivery?shop.deliveryCharge:0))}</span></button></div><p id="error" role="alert"></p></div></div><aside class="summary panel"><h2>${t('Order summary')}</h2><div id="estimate">${estimate(s.cart,t,delivery?shop.deliveryCharge:0)}</div>${note(t)}<p class="note">${t('The kitchen will confirm availability and the final amount with you.')}</p></aside></form></div>`;
}
export function fulfil(t,delivery,fields={}){
 if(!delivery)return `<p class="note">${esc(shop.pickupAddress)||t('Pickup address will be confirmed with your booking.')}</p>`;
 const field=(key,label,max,attrs='')=>`<label>${t(label)}<input name="${key}" maxlength="${max}" value="${esc(fields[key]??(key==='street'?fields.address:'')??'')}" ${attrs}></label>`;
 return `<fieldset class="delivery-location"><legend>${t('Delivery location')}</legend><div class="actions"><button type="button" class="btn light" id="locate">${t('Use My Current Location')}</button><button type="button" class="btn light" id="manual">${t('Enter Address Manually')}</button></div><label>${t('Search address')}<input id="search-query" type="search" maxlength="180"></label><button type="button" id="find-address" class="chip">${t('Search address')}</button><div id="search-results"></div><p class="note" role="status" id="gps-status"></p><div id="pin-panel" hidden><span id="accuracy"></span><p id="map-status" role="status"></p><div id="delivery-map" aria-label="${t('Delivery pin')}"></div><p class="note">${t('Move the marker or tap the map, then confirm your pin.')}</p><button type="button" class="chip" id="map-address">${t('Get address from map')}</button><p role="status" class="note" id="address-status"></p><output id="coords"></output><a id="view-pin" class="under" target="_blank" rel="noopener noreferrer" hidden>${t('Open in Google Maps')}</a> <button type="button" class="chip" id="confirm-pin">${t('Confirm delivery pin')}</button></div><div class="address-fields">${field('house','House / flat number',60)}${field('street','Street',100,'autocomplete="address-line1"')}${field('locality','Area',80)}${field('landmark','Landmark (optional)',80)}${field('city','City',80,'autocomplete="address-level2"')}${field('postal','PIN code',6,'inputmode="numeric" pattern="[1-9][0-9]{5}" autocomplete="postal-code"')}</div>${shop.deliveryAreas.length?`<label>${t('Service area')}<select required name="area"><option value="">—</option>${shop.deliveryAreas.map(a=>`<option ${a===fields.area?'selected':''}>${esc(a)}</option>`).join('')}</select></label>`:''}</fieldset>`;
}
function contacts(t){const num=shop.phone.replace(/[^\d+]/g,''),wa=shop.whatsapp.replace(/\D/g,'');return [wa?btn('https://wa.me/'+wa,'WhatsApp','light'):'',num?btn('tel:'+num,esc(shop.phone),'light'):'',shop.email?btn('mailto:'+esc(shop.email),esc(shop.email),'light'):''].join('')}
function contact(t){return `<div class="wrap page"><p class="eyebrow">${t('Tamil Nadu')}</p><h1>${t('Contact our kitchen')}</h1><div class="info-grid"><section class="panel"><h2>${t('Your gathering')}</h2><p>${t('Planning a gathering? Send your details with a booking request so our family can follow up.')}</p><div class="actions">${btn('/bulk-orders',t('Plan an Order'))}${contacts(t)}</div></section><section class="panel"><h2>${t('Service locations')}</h2><p>${shop.deliveryAreas.length?shop.deliveryAreas.map(esc).join(' · '):t('Tamil Nadu')}</p><p>${t('Delivery coverage and pickup details are confirmed for each booking.')}</p>${shop.pickupAddress?`<p>${esc(shop.pickupAddress)}</p>`:''}</section></div></div>`}
export function render(path,lang='en',s={}){
 const t=k=>translate(lang,k);
 const nav=[['/','Home'],['/about','About Us'],['/menu','Food Menu'],['/bulk-orders','Bulk Orders'],['/contact','Contact']];
 const links=nav.map(([p,n])=>`<a href="${p}" ${path===p?'aria-current="page"':''}>${t(n)}</a>`).join('');
 const body=({'/':()=>home(t),'/menu':()=>menu(t),'/about':()=>about(t,lang),'/bulk-orders':()=>bulk(t,s),'/cart':()=>cart(t,s),'/checkout':()=>checkout(t,s),'/contact':()=>contact(t)})[path]?.()||`<div class="wrap page centered"><p class="eyebrow">404</p><h1>${t('Page not found')}</h1>${btn('/',t('Back to home'))}</div>`;
 return `<a class="skip" href="#main">${t('Skip to content')}</a><header class="mast"><div class="head-inner">${logo}<nav aria-label="${t('Menu')}" class="desktop-nav">${links}</nav><div class="tools"><label class="lang">${icon('globe')}<select id="language" aria-label="${t('Language')}">${[['en','EN'],['ta','தமிழ்'],['hi','हिन्दी']].map(([v,n])=>`<option value="${v}" ${lang===v?'selected':''}>${n}</option>`).join('')}</select></label><a class="bag" href="/cart" aria-label="${t('Cart')}">${icon('bag')}${s.cart?'<i>1</i>':''}</a><button id="hamburger" aria-label="${t('Menu')}" aria-expanded="false" aria-controls="mobile-nav">${icon('menu')}</button></div></div><nav id="mobile-nav" hidden>${links}</nav></header><main id="main">${body}</main><footer class="footer"><div class="wrap foot-inner"><div>${logo}<p>${t('A Rajasthani kitchen in Tamil Nadu')}</p></div><nav>${links}</nav><small>© ${new Date().getFullYear()} Sharmaji Foods</small></div></footer>${['/','/about','/contact','/menu'].includes(path)?`<div class="sticky-cta">${btn('/bulk-orders',t('Order Now'))}</div>`:''}`;
}

