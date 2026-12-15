// Public catalogue. Do not put customer records, private margins or secrets here.
const Store = (() => {
  const config = {
    phone:'918208668789',
    packs:[
      {grams:50,price:65,colour:'#ae3215',tint:'#f7c789',enabled:true,photo:null},
      {grams:100,price:120,colour:'#8d2815',tint:'#e89c67',enabled:true,photo:null},
      {grams:250,price:270,colour:'#304e3b',tint:'#d3d4a6',enabled:true,photo:null}
    ],
    bulkGrams:[500,1000], sample:{enabled:true,price:null},
    trade:{minimum:null,wholesale:null,margin:null},
    pickup:true, payments:['chat','cash','upi'],
    // Exact PIN -> {fee: rupees, eta: [English, Hindi, Marathi]}. Null fee means ask.
    zones:{}, closedPins:[], restrictToZones:false,
    // Public code -> {minimum: rupees, percent: number from 1 to 100}.
    discounts:{}, referral:null,
    // Code -> {packed: ISO date, bestBefore: ISO date, storage: [en,hi,mr]}.
    batches:{}, ingredients:null, allergens:null, announcement:null
  };
  const digits = text => text.replace(/[०-९]/g,d=>String(d.charCodeAt(0)-2406));
  const phone = text => digits(text).replace(/[\s()-]/g,'').replace(/^(?:\+?91|0)(?=\d{10}$)/,'');
  const pin = text => digits(text).replace(/\s/g,'');
  const validPin = value => /^[1-9]\d{5}$/.test(value);
  const integer = n => Number.isInteger(n) && n>=0;
  function read(key,fallback){
    try{return JSON.parse(localStorage.getItem('aai.'+key))??fallback}catch{return fallback}
  }
  function save(key,value){
    try{localStorage.setItem('aai.'+key,JSON.stringify(value));return true}catch{return false}
  }
  function cart(){
    const saved=read('cart',{});
    return config.packs.map(p=>{
      const n=saved?.[p.grams];
      return p.enabled && integer(n) ? Math.min(n,99) : 0;
    });
  }
  function persist(counts){
    return save('cart',Object.fromEntries(config.packs.map((p,i)=>[p.grams,counts[i]])));
  }
  function area(code,c=config){
    if(!validPin(code))return 'invalid';
    if(c.closedPins.includes(code))return 'outside';
    if(Object.hasOwn(c.zones,code))return 'served';
    return c.restrictToZones?'outside':'unknown';
  }
  function quote(subtotal,method,code,coupon='',c=config){
    const rule=Object.hasOwn(c.discounts,coupon)?c.discounts[coupon]:null;
    const eligible=!!(subtotal && rule && integer(rule.minimum) && subtotal>=rule.minimum &&
      integer(rule.percent) && rule.percent>0 && rule.percent<=100);
    const discount=eligible?Math.round(subtotal*rule.percent/100):0;
    const rate=area(code,c)==='served'?c.zones[code].fee:null;
    const fee=method==='pickup'?0:method==='delivery'&&integer(rate)?rate:null;
    return {eligible,discount,fee,net:subtotal-discount,total:fee===null?null:subtotal-discount+fee};
  }
  function plan(people,meals,uses,grams,business=false){
    if(![people,meals,uses,grams].every(n=>Number.isFinite(n)&&n>0) || uses>meals)return null;
    const perMeal=people*grams,monthly=perMeal*uses*30/7;
    const options=config.packs.filter(p=>p.enabled);
    const pack=options.find(p=>p.grams>=monthly)??options.at(-1);
    if(!pack)return null;
    return {monthly,perMeal,pack,count:Math.ceil(monthly/pack.grams),
      cost:perMeal*pack.price/pack.grams,meals:pack.grams/perMeal,bulk:business || monthly>250};
  }
  function shareURL(path=''){
    const base=typeof document!=='undefined' && document.querySelector('link[rel="canonical"]')?.href;
    return base?new URL(path||'.',base).href:'https://wa.me/'+config.phone;
  }
  return {shareURL,config,digits,phone,pin,validPin,read,save,cart,persist,area,quote,plan};
})();
if(typeof module!=='undefined')module.exports=Store;
