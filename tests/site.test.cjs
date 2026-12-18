const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('website/index.html','utf8');
const js=['store.js','checkout-copy.js','site.js'].map(p=>fs.readFileSync('website/'+p,'utf8')).join('\n');
test('All web assets resolve locally',()=>{
  assert.ok(fs.existsSync('website/shop.css'));
  for(const [,asset] of html.matchAll(/href="([^"]+\.(?:woff|svg))"/g))
    assert.ok(fs.existsSync('website/'+asset),asset);
  for(const [,srcset] of html.matchAll(/srcset="([^"]+)"/g)){
    for(const source of srcset.split(',')){
      const asset=source.trim().split(' ')[0];
      assert.ok(fs.existsSync('website/'+asset),asset);
    }
  }
  for(const [,path] of html.matchAll(/(?:src="|url\()([^")]+)/g))
    assert.ok(fs.existsSync('website/'+path),path);
});
function load(){
  const fields=[...html.matchAll(/data-i="(\w+)"/g)].map(([,i])=>({dataset:{i}}));
  const options=['home','food','shop'].map(()=>({setAttribute(k,v){this[k]=v}}));
  const element=()=>({parentElement:{},value:'',checked:false,setAttribute(k,v){this[k]=v},focus(){this.focused=true}});
  const nodes={'#language':{value:'en'}};
  const document={body:{classList:{remove(){}}},documentElement:{},querySelector:s=>nodes[s]??=element(),querySelectorAll:s=>s==='[data-i]'?fields:options};
  let stored,shared,opened;
  const navigator={clipboard:{writeText:async text=>{stored=text}},share:async ({text})=>{shared=text}};
  vm.runInNewContext(js,{document,navigator,window:{addEventListener(){},open(url){opened=url}}});
  return {nodes,fields,document,options,read:()=>stored,shared:()=>shared,openUrl:()=>opened};
}
test('All nine enquiry combinations render and copy unique messages',async()=>{
  const {nodes,fields,document,options,read}=load();
  nodes['#ask'].onchange();
  const samples=new Set();
  for(const lang of ['en','hi','mr']){
    nodes['#language'].value=lang;nodes['#language'].onchange();
    assert.equal(document.documentElement.lang,lang);
    for(const field of fields)assert.ok(field.textContent?.trim(),field.dataset.i);
    for(const option of options){
      option.onclick();assert.equal(option['aria-pressed'],'true');
      assert.equal(options.filter(o=>o['aria-pressed']==='true').length,1);
      await nodes['#copy'].onclick();assert.equal(read(),nodes['#msg'].textContent);
      samples.add(read());
    }
  }
  assert.equal(samples.size,9);
});
test('Mixed pack totals stay accurate across language changes and removals',()=>{
  const {nodes:n}=load();
  assert.equal(n['#cost'].textContent,'₹0');
  assert.equal(n['#minus0'].disabled,true);
  n['#plus0'].onclick(); n['#plus1'].onclick(); n['#plus2'].onclick();
  assert.equal(n['#cost'].textContent,'₹455 · 400 g');
  assert.match(n['#packs'].innerHTML,/₹108 per 100 g/);
  n['#language'].value='mr'; n['#language'].onchange();
  assert.equal(n['#cost'].textContent,'₹455 · 400 ग्रॅम');
  n['#minus1'].onclick(); n['#minus1'].onclick();
  assert.equal(n['#cost'].textContent,'₹335 · 300 ग्रॅम');
  assert.doesNotMatch(n['#msg'].textContent,/100 ग्रॅम/);
  n['#language'].value='hi'; n['#language'].onchange();
  assert.match(n['#msg'].textContent,/अनुमानित रकम — ₹335/);
});
test('Samples are optional and do not require any packs',()=>{
  const {nodes:n,options}=load();
  n['#sample'].checked=false; n['#sample'].onchange();
  assert.doesNotMatch(n['#msg'].textContent,/sample/);
  n['#sample'].checked=true;n['#sample'].onchange();
  assert.match(n['#msg'].textContent,/sample/);
  options[1].onclick();
  assert.equal(options[1]['aria-pressed'],'true');
  assert.match(n['#msg'].textContent,/per kg/);
  assert.doesNotMatch(n['#msg'].textContent,/₹/);
});
test('Call links and WhatsApp drafts match the public contact in every language',()=>{
  const {nodes:n,options,openUrl}=load();
  n['#ask'].onchange();
  for(const key of ['#phone','#footPhone'])assert.equal(n[key].href,'tel:+918208668789');
  assert.equal(n['#number'].textContent,'+91 82086 68789');
  const checkDraft=()=>{
    n['#whatsapp'].onclick();
    const url=new URL(openUrl());
    assert.equal(url.origin+url.pathname,'https://wa.me/918208668789');
    assert.equal(url.searchParams.get('text'),n['#msg'].textContent);
  };
  checkDraft();
  n['#plus0'].onclick(); n['#plus0'].onclick(); n['#plus2'].onclick();
  for (const lang of ['en','mr','hi']){
    n['#language'].value=lang; n['#language'].onchange();
    for(const option of options){
      option.onclick();
      for(const checked of [true,false]){
        n['#sample'].checked=checked; n['#sample'].onchange();
        checkDraft();
        assert.match(n['#msg'].textContent,/₹400/);
      }
    }
  }
});

function fill(n, fields) {
  for(const [id,value] of Object.entries(fields)){
    n['#'+id].value=value;
    n['#'+id].oninput();
  }
}
const example={
  fullName:'Test Buyer', mobile:'+91 ९०००० ०००००', street:'12 Example Road',
  area:'Test Colony',pin:'४४०००१',landmark:'Example Park',instructions:'Gate B & call ahead'
};
test('Delivery requires a pack or sample and rejects invalid contact and address data',async()=>{
  const {nodes:n,openUrl,read,shared}=load();
  n['#delivery'].onchange();
  assert.equal(n['#delivery'].checked,true);
  fill(n,example);
  n['#whatsapp'].onclick();
  assert.match(n['#validation'].textContent,/Choose a pack/);
  assert.equal(openUrl(),undefined);
  n['#plus1'].onclick();
  fill(n,{fullName:'  ',mobile:'12',street:'-',area:' ',pin:'000000'});
  n['#whatsapp'].onclick();
  await n['#copy'].onclick();
  await n['#share'].onclick();
  for(const field of ['fullName','mobile','street','area','pin']){
    assert.equal(n['#'+field]['aria-invalid'],'true');
    assert.ok(n['#'+field+'Error'].textContent);
  }
  assert.equal(n['#fullName'].focused,true);
  assert.deepEqual([openUrl(),read(),shared()],[undefined,undefined,undefined]);
  fill(n,{...example,pin:'44000'});
  n['#whatsapp'].onclick();
  assert.equal(n['#pin'].focused,true);
  assert.equal(openUrl(),undefined);
});
test('Delivery preserves selections, normalizes digits and agrees across all sharing actions',async()=>{
  const {nodes:n,openUrl,read,shared}=load();
  n['#delivery'].onchange();
  n['#plus2'].onclick(); n['#plus1'].onclick();
  fill(n,example);
  for(const lang of ['hi','mr','en']){
    n['#language'].value=lang; n['#language'].onchange();
    const text=n['#msg'].textContent;
    for(const part of ['Test Buyer','+91 9000000000','440001','₹390','Example Park','Gate B & call ahead'])assert.ok(text.includes(part),part);
    assert.equal(n['#bagCount'].textContent,2);
    assert.equal(n['#subtotal'].textContent,'₹390');
    assert.doesNotMatch(n['#items'].innerHTML,/Test Buyer|Test Colony/);
    n['#whatsapp'].onclick();
    await n['#copy'].onclick(); await n['#share'].onclick();
    assert.equal(new URL(openUrl()).searchParams.get('text'),text);
    assert.equal(read(),text);assert.equal(shared(),text);
    assert.equal(n['#validation'].hidden,true);
  }
});
test('Pickup and enquiry drafts omit hidden details, including notes from other methods',()=>{
  const {nodes:n,openUrl}=load();
  n['#delivery'].onchange();
  n['#plus0'].onclick();
  fill(n,example);
  const draft=()=>{n['#whatsapp'].onclick();return new URL(openUrl()).searchParams.get('text')};
  n['#pickup'].onchange();
  assert.equal(n['#street'].disabled,true);
  assert.equal(n['#addressFields'].hidden,true);
  fill(n,{instructions:'Pickup after lunch'});
  const pickup=draft();
  assert.match(pickup,/Test Buyer/);
  assert.match(pickup,/Pickup after lunch/);
  assert.doesNotMatch(pickup,/Example|Test Colony|440001|Gate B/);
  n['#ask'].onchange();
  assert.equal(n['#recipient'].hidden,true);
  assert.doesNotMatch(draft(),/Buyer|9000000000|Example|Test Colony|440001|Gate B|after lunch/);
  n['#delivery'].onchange();
  assert.match(draft(),/Gate B/);
  n['#clearFields'].onclick();
  for(const id of Object.keys(example))assert.equal(n['#'+id].value,'');
  n['#pickup'].onchange();
  assert.doesNotMatch(n['#msg'].textContent,/Buyer|after lunch/);
});
test('Sample requests work without personal details or pack selections',()=>{
  const {nodes:n,openUrl}=load();
  n['#sample'].checked=true;n['#sample'].onchange(); n['#whatsapp'].onclick();
  assert.match(new URL(openUrl()).searchParams.get('text'),/sample/);
  assert.equal(n['#estimate'].hidden,true);
});

test('Enquiries default to no contact fields and an cart remains accessible',()=>{
  const {nodes:n}=load();
  assert.equal(n['#ask'].checked,true);
  assert.equal(n['#recipient'].hidden,true);
  assert.equal(n['.bag'].href,'#cart');
  n['#plus1'].onclick();
  assert.equal(n['.bag'].href,'#cart');
  n['#delivery'].onchange();
  fill(n,example);
  n['#continue'].onclick();
  assert.equal(n['#delivery'].checked,true);
  n['#minus1'].onclick();
  n['#continue'].onclick();
  assert.equal(n['#ask'].checked,true);
  assert.doesNotMatch(n['#msg'].textContent,/Buyer|Colony|Gate B/);
  n['#clearFields'].onclick();
  assert.equal(n['#instructions'].focused,true);
  n['#delivery'].onchange();
  for(const id of Object.keys(example))assert.equal(n['#'+id].value,'');
});

test('A same-weight saving only applies after the buyer chooses to switch',()=>{
  for(const lang of ['en','mr','hi']){
    const {nodes:n,openUrl}=load();
    n['#plus1'].onclick();n['#plus1'].onclick();n['#plus0'].onclick();
    n['#language'].value=lang;n['#language'].onchange();
    assert.equal(n['#saving'].hidden,false);
    assert.match(n['#swap'].textContent,/₹35/);
    assert.match(n['#suggestion'].textContent,/1 × 250 .*₹270/);
    assert.match(n['#cost'].textContent,/₹305 · 250/);
    n['#swap'].onclick();
    assert.match(n['#cost'].textContent,/₹270 · 250/);
    assert.equal(n['#saving'].hidden,true);
    assert.equal(n['#bagCount'].textContent,1);
    assert.equal(n['#checkout'].focused,true);
    n['#whatsapp'].onclick();
    const message=new URL(openUrl()).searchParams.get('text');
    assert.match(message,/1 × 250 .*₹270/);
    assert.doesNotMatch(message,/₹305|2 × 100/);
  }
});

test('Changing quantities removes obsolete suggestions and respects the 99 pack limit',()=>{
  const {nodes:n}=load();
  n['#plus0'].onclick();n['#plus0'].onclick();
  assert.match(n['#swap'].textContent,/₹10/);
  n['#minus0'].onclick();
  assert.equal(n['#saving'].hidden,true);
  n['#swap'].onclick();
  assert.equal(n['#cost'].textContent,'₹65 · 50 g');
  for(let i=0;i<100;i++)n['#plus2'].onclick();
  assert.equal(n['#plus2'].disabled,true);
  assert.equal(n['#count2'].textContent,99);
  assert.equal(n['#saving'].hidden,true);
});

test('Ingredient questions travel with the draft and trade buyers see retail estimates',()=>{
  const {nodes:n,options}=load();
  n['#plus1'].onclick();
  for(const lang of ['en','hi','mr']){
    n['#language'].value=lang;n['#language'].onchange();
    const original=n['#msg'].textContent;
    n['#ingredients'].checked=true;n['#ingredients'].onchange();
    assert.equal(n['#msg'].textContent.split('\n').length,original.split('\n').length+1);
    n['#ingredients'].checked=false;n['#ingredients'].onchange();
    assert.equal(n['#msg'].textContent,original);
    const homeLabel=n['#totalLabel'].textContent;
    options[2].onclick();
    assert.notEqual(n['#totalLabel'].textContent,homeLabel);
    assert.ok(n['#msg'].textContent.includes(n['#totalLabel'].textContent+' — ₹120'));
    options[0].onclick();
  }
});
