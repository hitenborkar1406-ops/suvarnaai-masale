const {test}=require('node:test');
const assert=require('node:assert/strict');
const store=require('../website/store.js');
const zones={'440001':{fee:25},'440002':{fee:0}};
const c={...store.config,zones,closedPins:['400001'],discounts:{PILOT:{minimum:100,percent:10}}};
test('Unknown charges stay unresolved, explicit zero and pickup work',()=>{
  assert.equal(store.quote(120,'delivery','440003','',c).total,null);
  assert.equal(store.quote(120,'delivery','440002','',c).total,120);
  assert.equal(store.quote(120,'pickup','440001','',c).total,120);
  assert.equal(store.area('400001',c),'outside');
  assert.equal(store.area('440003',{...c,restrictToZones:true}),'outside');
  assert.equal(store.area('440003',c),'unknown');
  assert.equal(store.area('000000',c),'invalid');
});
test('Discount before shipping, rounded to whole rupees, no stacked or inherited codes',()=>{
  assert.deepEqual(store.quote(185,'delivery','440001','PILOT',c),{discount:19,net:166,eligible:true,fee:25,total:191});
  assert.equal(store.quote(65,'delivery','440001','PILOT',c).total,90);
  for(const code of ['constructor','__proto__','bad'])assert.equal(store.quote(120,'pickup','',code,c).discount,0);
});
test('Pack estimate scales with diners and frequency',()=>{
  const plan=store.plan(4,7,5,1);
  assert.equal(plan.order.items[0].pack.grams,100);
  assert.equal(plan.meals,25);
  assert.equal(plan.cost,4.8);
  assert.equal(store.plan(4,2,5,1),null);
  assert.equal(store.plan(50,14,14,1,true).bulk,true);
});
test('Corrupt cart data and blocked storage are safe',()=>{
  global.localStorage={getItem:()=>JSON.stringify({50:3,100:-2,250:10000}),setItem(){throw Error()}};
  assert.deepEqual(store.cart(),[3,0,99]);
  assert.equal(store.persist([1,1,1]),false);
  global.localStorage.getItem=()=>'{';
  assert.deepEqual(store.cart(),[0,0,0]);
  delete global.localStorage;
});
test('Pack finder covers monthly demand with the cheapest available sizes',()=>{
  const plan=store.plan(4,14,7,1);
  assert.equal(plan.monthly,120);
  assert.equal(plan.order.total,185);
  assert.equal(plan.order.grams,150);
  assert.equal(plan.meals,37.5);
  assert.equal(store.cover(200).total,240);
  assert.equal(store.cover(201).total,270);
  assert.equal(store.cover(301).total,390);
  assert.equal(store.cover(120,store.config.packs.slice(1)).total,240);
  assert.equal(store.cover(120,[]),null);
  assert.equal(store.cover(1000000).total,1080000);
});
test('Retail estimates match exhaustive pricing across stock combinations',()=>{
  for(let mask=1;mask<8;mask++){
    const packs=store.config.packs.map((p,i)=>({...p,enabled:Boolean(mask & (1<<i))}));
    const min=[0];
    for(let grams=1;grams<=1200;grams++){
      min.push(Math.min(...packs.filter(p=>p.enabled).map(p=>p.price+min[Math.max(0,grams-p.grams)])));
      const offer=store.cover(grams,packs);
      assert.ok(offer.grams>=grams);
      assert.equal(offer.total,min[grams]);
    }
  }
});
