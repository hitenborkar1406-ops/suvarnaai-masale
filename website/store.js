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
  // Fill a 30-day estimate at the lowest retail price. Bound the search by
  // weight ratios, not by diners, so even a bulk kitchen needs very few checks.
  function cover(target,options=config.packs){
    if(!Number.isFinite(target)||target<=0)return null;
    const available=options.filter(p=>p.enabled).sort((a,b)=>a.price*b.grams-b.price*a.grams||b.grams-a.grams);
    const [base,...others]=available;
    if(!base)return null;
    const gcd=(a,b)=>b?gcd(b,a%b):a;
    let best;
    function search(index,weight,price,items){
      const pack=others[index];
      if(!pack || weight>=target){
        const count=Math.max(0,Math.ceil((target-weight)/base.grams));
        const total=price+count*base.price,grams=weight+count*base.grams;
        if(!best || total<best.total || (total===best.total && grams<best.grams)){
          best={total,grams,items:count?[{pack:base,count},...items]:items};
        }
        return;
      }
      // At this many packs we could substitute an equal weight of the
      // lowest unit-price size, so larger quantities never improve the price.
      const limit=base.grams/gcd(base.grams,pack.grams);
      for(let n=0;n<limit;n++){
        search(index+1,weight+n*pack.grams,price+n*pack.price,n?[...items,{pack,count:n}]:items);
      }
    }
    search(0,0,0,[]);
    return best;
  }
  function plan(people,meals,uses,grams,business=false){
    if(![people,meals,uses,grams].every(n=>Number.isFinite(n)&&n>0) || uses>meals)return null;
    const perMeal=people*grams,monthly=Number((perMeal*uses*30/7).toFixed(8));
    const order=cover(monthly);
    if(!order)return null;
    return {monthly,perMeal,order,cost:perMeal*order.total/order.grams,
      meals:order.grams/perMeal,bulk:business || monthly>250};
  }
  function shareURL(path=''){
    const base=typeof document!=='undefined' && document.querySelector('link[rel="canonical"]')?.href;
    return base?new URL(path||'.',base).href:'https://wa.me/'+config.phone;
  }
  return {shareURL,config,digits,phone,pin,validPin,read,save,cart,persist,area,quote,cover,plan};
})();
if(typeof module!=='undefined')module.exports=Store;
