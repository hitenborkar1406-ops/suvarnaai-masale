(() => {
  const picker=document.querySelector('#language');
  const locales=['en','hi','mr'];
  const language=Store.read('language','en');
  picker.value=locales.includes(language)?language:'en';
  const elements=[...document.querySelectorAll('[data-hi]')];
  const original=elements.map(el=>el.textContent);
  const root=document.body.dataset.root||'./';
  const target='https://wa.me/'+Store.config.phone;
  const links=[...document.querySelectorAll('nav a')];
  function markLocation(){
    const section=location.hash.startsWith('#pack-')?'#prices':location.hash;
    for(const link of links){
      const current=link.pathname===location.pathname && link.hash===section;
      if(current)link.setAttribute('aria-current',section?'location':'page');
      else link.removeAttribute('aria-current');
    }
  }
  function refreshCart(){
    // On the shop page the checkout renders its own count, even without storage.
    if(document.querySelector('#cart'))return;
    document.querySelector('#bagCount').textContent=Store.cart().reduce((sum,n)=>sum+n,0);
  }
  window.addEventListener('hashchange',markLocation);
  window.addEventListener('pageshow',refreshCart);
  window.addEventListener('storage',e=>{if(!e.key||e.key==='aai.cart')refreshCart()});
  markLocation();
  refreshCart();
  function translate(){
    const lang=picker.value,index=locales.indexOf(lang);
    document.documentElement.lang=lang;
    document.querySelector('.primary').ariaLabel=['Main','मुख्य','मुख्य'][index];
    document.querySelector('.dock').ariaLabel=['Quick links','त्वरित लिंक','द्रुत दुवे'][index];
    Store.save('language',lang);
    elements.forEach((el,i)=>el.textContent=lang==='en'?original[i]:el.dataset[lang]);
    const refer=document.querySelector('#refer');
    const site=document.querySelector('link[rel="canonical"]')?.href;
    const referred=site?new URL(root,site):null;
    const code=Store.config.referral;
    if(referred && code && Object.hasOwn(Store.config.discounts,code))referred.searchParams.set('ref',code);
    const url=referred?.href||target;
    const title=document.querySelector('#pageTitle');
    if(title)document.title=title.textContent+' · SuvarnAai Masale · Nagpur';
    if(refer)refer.href='https://wa.me/?text='+encodeURIComponent(['Try SuvarnAai Garam Masala from Nagpur','नागपुर का सुवर्णाई गरम मसाला आज़माएँ','नागपूरचा सुवर्णाई गरम मसाला वापरून पाहा'][index]+' · '+url);
    const feedback=document.querySelector('#feedback');
    if(feedback)feedback.href=target+'?text='+encodeURIComponent(['My feedback for SuvarnAai\nDish • Quantity • Batch • Comments','सुवर्णाई के लिए मेरी राय\nपकवान • मात्रा • बैच • सुझाव','सुवर्णाईसाठी अभिप्राय\nपदार्थ • प्रमाण • बॅच • सूचना'][index]);
    const bar=document.querySelector('#announcement');
    if(bar)bar.textContent=Store.config.announcement?.[index]||'';
    window.dispatchEvent(new CustomEvent('translated',{detail:index}));
  }
  picker.addEventListener('change',translate);
  translate();
})();
