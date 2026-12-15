(() => {
  const picker=document.querySelector('#language');
  const locales=['en','hi','mr'];
  const language=Store.read('language','en');
  picker.value=locales.includes(language)?language:'en';
  const elements=[...document.querySelectorAll('[data-hi]')];
  const original=elements.map(el=>el.textContent);
  const root=document.body.dataset.root||'./';
  const target='https://wa.me/'+Store.config.phone;
  function translate(){
    const lang=picker.value,index=locales.indexOf(lang);
    document.documentElement.lang=lang;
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
