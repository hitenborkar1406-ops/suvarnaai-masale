const businessPhone = Store.config.phone;
const displayPhone = '+' + businessPhone.slice(0,2) + ' ' + businessPhone.slice(2,7) + ' ' + businessPhone.slice(7);
const config=Store.config;
const packs=config.packs;
const locales=['en','hi','mr'];
const translations={en:{},hi:{},mr:{}};
for(const [key,values] of Object.entries(checkoutCopy)){
  locales.forEach((id,i)=>translations[id][key]=values[i]);
}
const $ = s => document.querySelector(s);
const options = [...document.querySelectorAll('.options button')];
const qty = Store.cart();
let mode = 0, t, lang;
const rupees = value => '₹' + value.toLocaleString('en-IN',{maximumFractionDigits:2});
const weight = grams => grams + ' ' + t.grams;
function pouch({grams,colour},i) {
  return `<svg class="pouch" viewBox="0 0 180 226" aria-hidden="true">
  <defs><linearGradient id="gloss${i}"><stop stop-color="#260600" stop-opacity=".42"/>
    <stop offset=".06" stop-color="white" stop-opacity=".15"/><stop offset=".17" stop-color="#300" stop-opacity=".05"/>
    <stop offset=".48" stop-color="white" stop-opacity=".04"/><stop offset=".87" stop-opacity=".13"/>
    <stop offset=".96" stop-color="white" stop-opacity=".21"/><stop offset="1" stop-opacity=".4"/></linearGradient>
    <path id="shape${i}" d="M18 8Q18 4 23 4H157Q162 4 162 8V31L159 34L162 37Q156 151 164 208Q165 215 158 216Q90 224 22 216Q15 215 16 208Q24 159 18 37L21 34L18 31Z"/>
  </defs>
  <use href="#shape${i}" fill="${colour}"/>
  <path d="M19 18H161M19 22H161M19 27H161M18 208H162" stroke="#ffdfa1" opacity=".5"/>
  <path d="M29 143V105a61 61 0 0 1 122 0V164H29Z" fill="#fff2c9" stroke="#ffcb57" stroke-width="3"/>
  <g color="#8e2818"><use href="#dabba" width="34" height="34" x="73" y="53"/></g>
  <g fill="#8e2818" text-anchor="middle" font-family="Fraunces" font-weight="700">
    <text x="90" y="107" font-size="20">SuvarnAai</text>
    <text x="91" y="121" font-family="DM" font-size="9" letter-spacing="3">MASALE</text>
    <path d="M52 130H128" stroke="currentColor" opacity=".4"/>
    <text x="90" y="150" font-size="14">Garam Masala</text>
    <text x="90" y="191" fill="#ffdda1" font-family="DM" font-size="14">${grams} g</text>
  </g>
  <use href="#shape${i}" fill="url(#gloss${i})"/>
  </svg>`;
}

const methods = ['delivery','pickup','ask'];
const contactKeys = ['fullName','mobile'];
const addressKeys = ['street','area','pin','landmark'];
const inputs = [...contactKeys,...addressKeys,'instructions'];
const activeKeys = () => method === 'ask' ? [] : method === 'pickup' ? contactKeys : [...contactKeys,...addressKeys];
const readField = id => ($('#'+id).value || '').trim().replace(/\s+/g,' ');
const normalizePhone = Store.phone;
const pinCode = () => Store.pin(readField('pin'));
let method = 'ask', showErrors = false, lastCart;
const notesByMethod = {delivery:'',pickup:'',ask:''};
function errors(){
  const issues = {};
  if(method === 'ask') return issues;
  if(!/\p{L}/u.test(readField('fullName'))) issues.fullName=t.nameError;
  if(!/^[6-9][0-9]{9}$/.test(normalizePhone(readField('mobile')))) issues.mobile=t.mobileError;
  if(method === 'delivery'){
    if(readField('street').length<3 || !/[\p{L}\p{N}]/u.test(readField('street'))) issues.street=t.streetError;
    if(!/\p{L}/u.test(readField('area'))) issues.area=t.areaError;
    if(!Store.validPin(pinCode())) issues.pin=t.pinError;
    else if(Store.area(pinCode())==='outside')issues.pin=t.outside;
  }
  return issues;
}
function paintErrors(focus=false){
  const issues=errors();
  const missing = method!=='ask' && !qty.some(Boolean) && !$('#sample').checked;
  for(const key of [...contactKeys,'street','area','pin']){
    const error=showErrors && issues[key];
    $('#'+key+'Error').textContent=error||'';
    $('#'+key).setAttribute('aria-describedby',error?key+'Error':'');
    $('#'+key).setAttribute('aria-invalid',String(Boolean(error)));
  }
  const first=Object.keys(issues)[0];
  $('#validation').hidden=!showErrors || !(missing||first);
  $('#validation').textContent=missing?t.needPack:first?t.required:'';
  if (focus && missing) $('#prices').focus();
  else if (focus && first) $('#'+first).focus();
  return !(first || missing);
}
function setMethod(value){
  notesByMethod[method]=$('#instructions').value;
  method=value;
  payments();
  $('#instructions').value=notesByMethod[method];
  showErrors=false;
  update();
}
function details(lines){
  const active=activeKeys();
  methods.forEach(id=>$('#'+id).checked=method===id);
  $('#recipient').hidden=method==='ask';
  $('#addressFields').hidden=method!=='delivery';
  $('#methodHelp').textContent=t[method+'Help'];
  for(const id of [...contactKeys,...addressKeys]) $('#'+id).disabled=!active.includes(id);
  lines.push(t[method==='ask'?'askOnly':method]);
  if (method!=='ask'){
    if(readField('fullName'))lines.push(t.fullName+' — '+readField('fullName'));
    if(readField('mobile'))lines.push(t.mobile+' — +91 '+normalizePhone(readField('mobile')));
    if(method==='delivery'){
      lines.push(t.address+' — '+[readField('street'),readField('area'),t.city,pinCode()].filter(Boolean).join(', '));
      if(readField('landmark'))lines.push(t.near+' — '+readField('landmark'));
    }
  }
  if(readField('instructions'))lines.push(t.notes+' — '+readField('instructions'));
  lines.push(method==='ask'?t.end:t[method+'End']);
}
// Suggest an exact-weight alternative only. Never replace the buyer's pack sizes automatically.
function cheaperPacks(grams, total, coupon){
  const [small,medium,large]=packs;
  const net=amount=>Store.quote(amount,'ask','',coupon).net;
  const current=net(total);
  let best=null;
  for(let l=0;l<=99 && l*large.grams<=grams;l++){
    const rest=grams-l*large.grams;
    for(let m=0;m<=99 && m*medium.grams<=rest;m++){
      const n=(rest-m*medium.grams)/small.grams;
      if(!Number.isInteger(n) || n>99)continue;
      const cost=n*small.price+m*medium.price+l*large.price;
      if((n&&!small.enabled)||(m&&!medium.enabled)||(l&&!large.enabled))continue;
      if(cost>=total)continue;
      const after=net(cost);
      if(after<current && (!best || after<best.cost))best={counts:[n,m,l],cost:after,saving:current-after};
    }
  }
  return best;
}
let alternative;
function showAlternative(grams,total){
  alternative=grams ? cheaperPacks(grams,total,readField('coupon').toUpperCase()) : null;
  $('#saving').hidden=!alternative;
  if(!alternative)return;
  const packList=alternative.counts.map((n,i)=>n ? n+' × '+weight(packs[i].grams) : '').filter(Boolean);
  $('#suggestion').textContent=t.offer+' · '+packList.join(' + ')+' — '+rupees(alternative.cost);
  $('#swap').textContent=t.save+' '+rupees(alternative.saving);
}
function change(i,amount){
  qty[i]=packs[i].enabled?Math.max(0,Math.min(99,qty[i]+amount)):0;
  update();
  $('#cartStatus').textContent=qty[i]===99?t.limit:weight(packs[i].grams)+' × '+qty[i]+' · '+$('#cost').textContent;
}
function cartRows(count){
  $('#empty').hidden=!!count;
  $('#basketTools').hidden=$('#checkout').hidden=!count;
  $('#basketRows').innerHTML=packs.map((pack,i)=>qty[i]?`
    <div class="cartRow"><div><strong>${weight(pack.grams)} · ${rupees(pack.price*qty[i])}</strong>
    <button class="plain" id="delete${i}" aria-label="${t.removeItem} ${weight(pack.grams)}">${t.removeItem}</button></div>
    <div class="counter"><button id="less${i}" aria-label="${t.cart} · ${t.remove} ${weight(pack.grams)}">−</button>
    <span>${qty[i]}</span><button id="more${i}" aria-label="${t.cart} · ${t.add} ${weight(pack.grams)}" ${qty[i]===99?'disabled':''}>+</button></div></div>`:'').join('');
  qty.forEach((n,i)=>{
    if(!n)return;
    for(const [key,delta] of [['delete',-n],['less',-1],['more',1]]){
      $('#'+key+i).onclick=()=>{
        change(i,delta);
        $(qty[i]?'#'+(qty[i]===99?'less':key)+i:'#cart').focus();
      };
    }
  });
}
function pinMessage(){
  const code=pinCode(),state=Store.area(code);
  const zone=config.zones[code];
  return [state==='invalid'?t.pinError:t[state],state==='served'?
    (zone.fee==null?t.arrange:rupees(zone.fee)):null, state==='served'?zone.eta?.[locales.indexOf(lang)]:null].filter(Boolean).join(' · ');
}
function billing(total,lines){
  const coupon=readField('coupon').toUpperCase();
  const bill=Store.quote(total,method,pinCode(),coupon);
  const notes=[];
  $('#couponStatus').textContent=coupon?(bill.eligible?t.discount+' −'+rupees(bill.discount):t.wrong):'';
  $('#cartNet').textContent=rupees(bill.net);
  $('#paymentBlock').hidden=method==='ask';
  $('#feeText').textContent=method==='pickup'?t.byTime:bill.fee===null?t.arrange:rupees(bill.fee);
  $('#pinStatus').textContent=Store.validPin(pinCode())?pinMessage():'';
  if(total){
    if(bill.eligible) notes.push(t.discount+' '+coupon+' −'+rupees(bill.discount));
    if(method==='delivery'&&bill.fee!==null)notes.push(t.fee+' '+rupees(bill.fee));
    if(bill.total!==null)notes.push(t.grand+' '+rupees(bill.total));
    else {
      if(bill.discount)notes.push(t.total+' '+rupees(bill.net));
      notes.push(t.awaiting);
    }
  }
  if($('#sample').checked)notes.push(t.sampleExtra);
  if(method!=='ask')notes.push(t.pref+' — '+paymentName($('#payment').value));
  $('#breakdown').textContent=notes.join(' · ');
  lines.push(...notes);
}
function paymentName(key){return key==='cash'?t.cash:key==='upi'?t.upi:t.arrange}
function payments(){
  const el=$('#payment'),prev=el.value;
  const allowed=config.payments.filter(k=>k!=='cash'||method==='delivery');
  el.innerHTML=allowed.map(k=>`<option value="${k}">${paymentName(k)}</option>`).join('');
  el.value=allowed.includes(prev)?prev:allowed[0];
}
let savedCart=qty.join('|'), lastOffer;
function update(){
  let total=0,grams=0;
  const count=qty.reduce((sum,n)=>sum+n,0);
  const lines=[count && method!=='ask' && mode===0 ? t.request : t.hello[mode]];
  const cartKey=[lang,method,$('#sample').checked,...qty].join('|');
  const rows=[];
  packs.forEach((pack,i)=>{
    const n=qty[i];
    $('#count'+i).textContent=n;
    $('#counter'+i).hidden=!n || !pack.enabled;
    $('#add'+i).hidden=!!n;
    $('#inCart'+i).hidden=!n;
    $('#minus'+i).disabled=n===0;
    $('#plus'+i).disabled=n>=99;
    if(!n)return;
    total+=pack.price*n;
    grams+=pack.grams*n;
    lines.push(n+' × '+weight(pack.grams)+' — '+rupees(pack.price*n));
    if(lastCart!==cartKey)rows.push(`<div class="productRow">${pouch(pack,'summary'+i)}
      <div class="itemName">${t.a} ${t.b}<small>${n} × ${weight(pack.grams)} · ${rupees(pack.price)}</small></div>
      <strong>${rupees(pack.price*n)}</strong></div>`);
  });
  $('#bagCount').textContent=count;
  const hasRequest=count || $('#sample').checked;
  $('.bag').href='#cart';
  $('#bagLabel').textContent=t.cart;
  $('#continue').textContent=count?t.cart:t.confirm;
  $('#continue').href=count?'#cart':'#shipping';
  $('#cost').textContent=grams?rupees(total)+' · '+weight(grams):rupees(0);
  const totalLabel=mode===0?t.total:t.retail;
  $('#totalLabel').textContent=totalLabel;
  if(grams)lines.push(totalLabel+' — '+rupees(total));
  if($('#ingredients').checked)lines.push(t.ingredientLine);
  if($('#sample').checked){
    lines.push(t.sampleLine+(config.sample.price==null?'':' '+rupees(config.sample.price)+' · '+t.arrange));
    rows.push('<div class="productRow">'+t.sampleOnly+'</div>');
  }
  if(!grams && !rows.length && method==='ask')rows.push('<div class="productRow">'+t.quoteOnly+'</div>');
  const offerKey=[lang,total,grams,readField('coupon')].join('|');
  if(lastOffer!==offerKey){
    showAlternative(grams,total);
    lastOffer=offerKey;
  }
  if(lastCart!==cartKey){
    cartRows(count);
    if(qty.join('|')!==savedCart && Store.persist(qty))savedCart=qty.join('|');
    $('#items').innerHTML=rows.join('');
    lastCart=cartKey;
  }
  $('#subtotal').textContent=rupees(total);
  $('#estimate').hidden=!grams;
  $('#feeLabel').textContent=method==='pickup'?t.pickupAt:t.fee;
  billing(total,lines);
  $('.minor').hidden=method==='ask';
  $('#estimateInfo').textContent=hasRequest || method==='ask' ? t.estimate : t.noPacks;
  details(lines);
  $('#msg').textContent=lines.join('\n');
  $('.status').textContent='';
  options.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===mode)));
  paintErrors();
}
function reviewDraft(){
  showErrors=true;
  update();
  if(!paintErrors(true))return null;
  return $('#msg').textContent;
}
function render(){
  lang = $('#language').value;
  document.documentElement.lang = lang;
  t = translations[lang];
  Store.save('language',lang);
  payments();
  $('#cartStatus').textContent='';
  $('#pickup').parentElement.hidden=!config.pickup;
  if(!config.sample.enabled)$('#sample').checked=false;
  $('.sample').hidden=$('#sample').parentElement.hidden=!config.sample.enabled;
  $('#sampleNote').textContent=!config.sample.enabled?'':config.sample.price===null?t.sampleAsk:t.sampleNote+' · '+rupees(config.sample.price)+' · '+t.arrange;
  $('#tradeStrip').innerHTML=config.bulkGrams.map(g=>`<a href="bulk/?grams=${g}">${g===1000?'1 kg':weight(g)} · ${t.quote} ↗</a>`).join('');
  document.querySelectorAll('[data-i]').forEach(el=>el.textContent=t[el.dataset.i]);
  $('.hero img').alt=t.imageAlt;
  document.title=t.brand+' · '+t.a+' '+t.b+' · '+t.city;
  $('#couponField').hidden=!Object.keys(config.discounts).length;
  $('#packLine').setAttribute('aria-label',t.packLine);
  $('#packLine').innerHTML=packs.filter(p=>p.enabled).map(p=>
    `<a href="#pack-${p.grams}"><span>${weight(p.grams)}</span> <strong>${rupees(p.price)}</strong></a>`
  ).join('') || t.sold;
  const bestRate=Math.min(...packs.filter(p=>p.enabled).map(p=>p.price/p.grams));
  $('#packs').innerHTML = packs.map((pack,i)=>`
    <article class="pack" id="pack-${pack.grams}" tabindex="-1" aria-labelledby="size${i}">
      <div class="art${pack.enabled && pack.price/pack.grams===bestRate?' best':''}" style="--tint:${pack.tint}">${pack.photo?`<img src="${pack.photo}" alt="${t.a} ${t.b} ${weight(pack.grams)}" loading="lazy" width="240" height="240">`:pouch(pack,i)}
        ${pack.enabled && pack.price/pack.grams===bestRate?'<span class="value">'+t.lowest+'</span>':''}
      </div>
      <div class="info"><h3>${t.names[i]}</h3>
        <p id="size${i}"><strong>${weight(pack.grams)}</strong> <b>${rupees(pack.price)}</b></p>
        <small>${rupees(pack.price*100/pack.grams)} ${t.unit}</small>
        <p class="packDesc">${t.desc[i]}</p>
        <div class="counter" id="counter${i}" hidden>
          <button id="minus${i}" aria-label="${t.remove} · ${weight(pack.grams)}">−</button>
          <span id="count${i}">0</span>
          <button id="plus${i}" aria-label="${t.add} · ${weight(pack.grams)}">+</button>
        </div>
        <div class="purchase" ${pack.enabled?'':'hidden'}>
          <button class="cta" id="add${i}" aria-label="${t.addCart} · ${weight(pack.grams)}">${t.addCart}</button>
          <a class="cta" id="inCart${i}" href="#cart" hidden>${t.cart} →</a>
          <a id="buy${i}" href="#shipping" aria-label="${t.buy} · ${weight(pack.grams)}">${t.buy}</a>
        </div>
        ${pack.enabled?'':'<strong>'+t.sold+'</strong>'}
        <details><summary>${t.details}</summary><p>${t.care}</p><p>${[config.ingredients,config.allergens].map(v=>v?.[locales.indexOf(lang)]).filter(Boolean).join(' ')||t.r4}</p>
        <a href="https://wa.me/?text=${encodeURIComponent(t.brand+' · '+t.a+' '+t.b+' · '+weight(pack.grams)+' · '+rupees(pack.price)+' '+Store.shareURL('#pack-'+pack.grams))}">${t.sharePack} ↗</a></details>
      </div>
    </article>`).join('');
  packs.forEach((_,i)=>{
    $('#plus'+i).onclick=()=>change(i,1);
    $('#add'+i).onclick=()=>{change(i,1);$('#inCart'+i).focus()};
    $('#minus'+i).onclick=()=>{change(i,-1);if(!qty[i])$('#add'+i).focus()};
    $('#buy'+i).onclick=()=>{
      if(!qty[i])change(i,1);
      mode=0;
      if(method==='ask')setMethod('delivery');else update();
    };
  });
  update();
}
$('#number').textContent = $('#footPhone').textContent = displayPhone;
$('#phone').href = $('#footPhone').href = 'tel:+' + businessPhone;
$('#language').onchange=render;
$('#checkPin').onclick=()=>{$('#pinStatus').textContent=pinMessage()};
$('#coupon').oninput=$('#payment').onchange=update;
$('#emptyCart').onclick=()=>{
  qty.fill(0);
  $('#cartStatus').textContent='';
  $('#coupon').value='';
  update();
  $('#cart').focus();
};
$('#checkout').onclick=()=>{if(method==='ask' && mode===0)setMethod('delivery')};
options.forEach((el,i)=>el.onclick=()=>{mode=i;update()});
$('#chat').href='https://wa.me/'+businessPhone;
methods.forEach(id=>$('#'+id).onchange=()=>setMethod(id));
for(const id of inputs)$('#'+id).oninput=update;
$('#clearFields').onclick=()=>{
  for(const id of inputs)$('#'+id).value='';
  for(const key of methods) notesByMethod[key]='';
  showErrors=false;
  update();
  $(method==='ask'?'#instructions':'#fullName').focus();
};
$('#swap').onclick=()=>{
  if(!alternative)return;
  $('#cartStatus').textContent='';
  alternative.counts.forEach((n,i)=>qty[i]=n);
  update();
  $('#checkout').focus();
};
$('#continue').onclick=()=>{
  if(!qty.some(Boolean) && !$('#sample').checked)setMethod('ask');
};
$('#sample').onchange=update;
$('#ingredients').onchange=update;
$('#whatsapp').onclick=()=>{
  const draft=reviewDraft();
  if(!draft)return;
  window.open('https://wa.me/'+businessPhone+'?text='+encodeURIComponent(draft),'_blank','noopener,noreferrer');
};
$('#copy').onclick=async()=>{
  const draft=reviewDraft();
  if(!draft)return;
  try{
    await navigator.clipboard.writeText(draft);
    $('.status').textContent=t.ok;
  }catch{
    $('#messagePreview').open=true;
    const range=document.createRange();
    range.selectNodeContents($('#msg'));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $('.status').textContent=t.fail;
  }
};
$('#share').hidden=typeof navigator.share!=='function';
$('#share').onclick=async()=>{
  const draft=reviewDraft();
  if(!draft)return;
  try{await navigator.share({text:draft})}
  catch(error){if(error.name!=='AbortError'){$('#messagePreview').open=true;$('.status').textContent=t.fail}}
};
$('#sun').setAttribute('d',Array.from({length:48},(_,i)=>{
  const a=i*Math.PI/24,r=i%2?71:80;
  return (i?'L':'M')+(80+Math.cos(a)*r)+' '+(80+Math.sin(a)*r)
}).join('')+'Z');
if(typeof location!=='undefined'){
  const code=new URLSearchParams(location.search).get('ref');
  if(code && code===config.referral && Object.hasOwn(config.discounts,code))$('#coupon').value=code;
}
const savedLanguage=Store.read('language','en');
$('#language').value=locales.includes(savedLanguage)?savedLanguage:'en';
render();
function refreshSavedCart(){
  const counts=Store.cart();
  if(counts.join('|')===savedCart)return;
  savedCart=counts.join('|');
  counts.forEach((n,i)=>qty[i]=n);
  update();
  $('#cartStatus').textContent=t.cart+' · '+$('#cost').textContent;
}
window.addEventListener('storage',e=>{if(!e.key||e.key==='aai.cart')refreshSavedCart()});
window.addEventListener('pageshow',e=>{if(e.persisted)refreshSavedCart()});
document.body.classList.remove('loading');
