(() => {
  const form=document.querySelector('#lead');
  if(!form)return;
  const $=id=>document.getElementById(id);
  const pack=new URLSearchParams(location.search).get('grams');
  if($('purpose')&&Store.config.bulkGrams.map(String).includes(pack))$('purpose').value=pack;
  const hide=()=>{
    $('leadReview').hidden=true;
    $('leadText').textContent='';
    $('sendLead').removeAttribute('href');
    $('formError').textContent='';
    for(const el of form.elements){el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby')}
  };
  form.addEventListener('input',hide);
  window.addEventListener('translated',hide);
  form.addEventListener('submit',event=>{
    event.preventDefault();
    hide();
    const lang=['en','hi','mr'].indexOf(document.documentElement.lang);
    const lines=[$('pageTitle').textContent+' · SuvarnAai Garam Masala'];
    for(const el of form.elements){
      if(!el.name)continue;
      let value=el.value.trim().replace(/\s+/g,' ');
      if(el.type==='tel')value=Store.phone(value);
      const bad=el.type==='tel'?!/^[6-9]\d{9}$/.test(value):el.type==='text'&&!/\p{L}/u.test(value);
      if(bad){
        el.setAttribute('aria-invalid','true');
        el.setAttribute('aria-describedby','formError');
        $('formError').textContent=el.type==='tel'?['Enter a 10-digit Indian mobile number.','10 अंकों का भारतीय मोबाइल नंबर दें।','१० अंकी भारतीय मोबाईल क्रमांक द्या.'][lang]:
          ['Enter a name or locality with letters.','नाम या इलाके में अक्षर लिखें।','नाव किंवा परिसर अक्षरांत लिहा.'][lang];
        el.focus();return;
      }
      const label=el.closest('label').querySelector('span').textContent;
      if(el.type==='checkbox'){if(el.checked)lines.push(label);continue}
      if(el.selectedOptions)value=el.selectedOptions[0].textContent;
      if(value)lines.push(label+' — '+value);
    }
    $('leadText').textContent=lines.join('\n');
    $('sendLead').href='https://wa.me/'+Store.config.phone+'?text='+encodeURIComponent($('leadText').textContent);
    $('leadReview').hidden=false;
    $('leadText').focus();
  });
})();
