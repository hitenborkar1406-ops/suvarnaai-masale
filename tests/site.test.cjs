const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('website/index.html','utf8');
const js=fs.readFileSync('website/site.js','utf8');
test('All web assets resolve locally',()=>{
  for(const [,path] of html.matchAll(/(?:src="|url\()([^")]+)/g))
    assert.ok(fs.existsSync('website/'+path),path);
});
test('All nine enquiry combinations render and copy unique messages',async()=>{
  const fields=[...html.matchAll(/data-i="(\w+)"/g)].map(([,i])=>({dataset:{i}}));
  const options=['home','food','shop'].map(()=>({setAttribute(k,v){this[k]=v}}));
  const nodes={'#language':{value:'en'},'#sun':{setAttribute(){}},'#msg':{},'#copy':{},'.status':{}};
  const document={documentElement:{},querySelector:s=>nodes[s],querySelectorAll:s=>s==='[data-i]'?fields:options};
  let stored;const navigator={clipboard:{writeText:async text=>{stored=text}}};
  vm.runInNewContext(js,{document,navigator});
  const samples=new Set();
  for(const lang of ['en','hi','mr']){
    nodes['#language'].value=lang;nodes['#language'].onchange();
    assert.equal(document.documentElement.lang,lang);
    for(const field of fields)assert.ok(field.textContent?.trim(),field.dataset.i);
    for(const option of options){
      option.onclick();assert.equal(option['aria-pressed'],'true');
      assert.equal(options.filter(o=>o['aria-pressed']==='true').length,1);
      await nodes['#copy'].onclick();assert.equal(stored,nodes['#msg'].textContent);
      samples.add(stored);
    }
  }
  assert.equal(samples.size,9);
});
