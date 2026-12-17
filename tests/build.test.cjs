const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const {test}=require('node:test');
const assert=require('node:assert/strict');
const pages=require('../tools/pages.cjs');
const {config}=require('../website/store.js');
function build(t,url='',index=false,hostEnv={}){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'suvarnaai-build-'));
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  for(const sub of ['website','tools','print'])fs.cpSync(sub,path.join(dir,sub),{recursive:true});
  fs.writeFileSync(path.join(dir,'print/card-target.json'),JSON.stringify({url:'https://wa.me/'+config.phone}));
  const result=spawnSync(process.execPath,['tools/build.cjs'],{
    cwd:dir,env:{...process.env,NETLIFY:'',VERCEL_ENV:'',VERCEL_PROJECT_PRODUCTION_URL:'',...hostEnv,SITE_URL:url,INDEX_SITE:String(index)},encoding:'utf8'
  });
  return {result,read:file=>fs.readFileSync(path.join(dir,'dist',file),'utf8')};
}
test('Draft contains all pages and verified structured data, without offers or placeholder URLs',t=>{
  const {read,result}=build(t);
  assert.equal(result.status,0,result.stderr);
  for(const slug of ['',...Object.keys(pages)]){
    const source=read(slug?slug+'/index.html':'index.html');
    assert.match(source,/noindex,nofollow/);
    assert.doesNotMatch(source,/rel="canonical"|<!--navigation-->|undefined/);
    assert.equal(source.match(/<h1\b/g).length,1);
    const data=JSON.parse(source.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
    assert.equal(data['@graph'][0].telephone,'+'+config.phone);
    if(!slug)assert.equal(data['@graph'].length,4);
    assert.doesNotMatch(JSON.stringify(data),/offers|rating|address/i);
  }
  assert.equal(JSON.parse(read('app.webmanifest')).start_url,'./');
});
test('Deployment subpaths are preserved in sitemap, robots and canonical tags',t=>{
  const url='https://example.org/preview';
  const {read,result}=build(t,url,true);
  assert.equal(result.status,0,result.stderr);
  assert.match(read('robots.txt'),/preview\/sitemap.xml/);
  const sitemap=read('sitemap.xml');
  for(const slug of Object.keys(pages)){
    const target=url+'/'+slug+'/';
    assert.ok(sitemap.includes('<loc>'+target+'</loc>'));
    assert.ok(read(slug+'/index.html').includes('rel="canonical" href="'+target+'"'));
  }
});
test('Use the stable Vercel domain for production only and respect an explicit site URL',t=>{
  const env={VERCEL_ENV:'production',VERCEL_PROJECT_PRODUCTION_URL:'store.example.org'};
  const live=build(t,'',false,env);
  assert.equal(live.result.status,0,live.result.stderr);
  assert.match(live.read('kitchen/index.html'),/rel="canonical" href="https:\/\/store\.example\.org\/kitchen\/"/);
  assert.match(live.read('index.html'),/noindex,nofollow/);
  const preview=build(t,'',false,{...env,VERCEL_ENV:'preview'});
  assert.doesNotMatch(preview.read('index.html'),/rel="canonical"/);
  assert.ok(build(t,'https://example.org',true,env).read('robots.txt').includes('https://example.org/sitemap.xml'));
});
test('Netlify production uses the main URL and ignores draft URLs',t=>{
  const env={NETLIFY:'true',CONTEXT:'production',URL:'https://store.example.org/'};
  const live=build(t,'',false,env);
  assert.equal(live.result.status,0,live.result.stderr);
  assert.ok(live.read('index.html').includes('rel="canonical" href="https://store.example.org/"'));
  assert.ok(live.read('sitemap.xml').includes('<loc>https://store.example.org/kitchen/</loc>'));
  assert.doesNotMatch(build(t,'',false,{...env,CONTEXT:'deploy-preview'}).read('index.html'),/rel="canonical"/);
});
test('Prevent accidental indexing with no public URL',t=>{
  assert.notEqual(build(t,'',true).result.status,0);
  assert.notEqual(build(t,'http://example.org').result.status,0);
});
