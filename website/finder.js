(() => {
  const $=id=>document.getElementById(id);
  const text=(...labels)=>labels[['en','hi','mr'].indexOf(document.documentElement.lang)];
  let selection;
  function compute(){
    const result=Store.plan(...['people','meals','uses','grams'].map(id=>$(id).valueAsNumber),$('audience').value==='business');
    const link=$('recommended');
    selection=result?.bulk?null:result?.order.items;
    $('planStatus').textContent='';
    $('addPlan').hidden=!selection;
    link.hidden=!result;
    if(!Store.config.packs.some(p=>p.enabled)){
      $('plan').textContent=text('Retail packs are currently unavailable.','अभी पैक उपलब्ध नहीं हैं।','सध्या पाकिटे उपलब्ध नाहीत.');return;
    }
    if(!result){
      $('plan').textContent=text('Check meal counts. Uses cannot exceed meals cooked.','मसाले का उपयोग भोजन की संख्या से अधिक नहीं हो सकता।','वापर जेवणांच्या संख्येपेक्षा जास्त असू शकत नाही.');return;
    }
    const {monthly,cost,meals,order,bulk}=result;
    const unit=text('g','ग्राम','ग्रॅम');
    const rate='₹'+cost.toFixed(2);
    const suggestion=order.items.map(({pack,count})=>count+' × '+pack.grams+' '+unit).join(' + ')+' · ₹'+order.total;
    $('plan').textContent=[
      text('Approx. grams per month','अनुमानित ग्राम प्रति माह','महिन्याला अंदाजे ग्रॅम')+' · '+Math.ceil(monthly),
      text('Retail packs to cover 30 days','30 दिनों के पैक','30 दिवसांची पाकिटे')+' · '+suggestion,
      text('Cost per meal','प्रति भोजन खर्च','एका जेवणाचा खर्च')+' · '+rate,
      text('Meals with these packs','इन पैक से भोजन','या पाकिटांतील जेवणे')+' · '+Number(meals.toFixed(2)),
      text('People × grams × weekly uses × 30/7. Retail rates exclude delivery.','लोग × ग्राम × साप्ताहिक उपयोग × 30/7। डिलीवरी अलग।','व्यक्ती × ग्रॅम × साप्ताहिक वापर × 30/7. वितरण वेगळे.')
    ].join('\n');
    const single=order.items.length===1 && order.items[0].pack;
    link.textContent=bulk?text('Ask about bulk rates','थोक भाव पूछें','घाऊक दर विचारा'):single?text('View pack','पैक देखें','पाकीट पाहा')+' · '+single.grams+' '+unit:text('Compare packs','पैक देखें','पाकिटे पहा');
    link.href=bulk?'../bulk/':single?'../#pack-'+single.grams:'../#prices';
  }
  $('finder').addEventListener('submit',event=>{event.preventDefault();compute()});
  $('finder').addEventListener('input',()=>{
    selection=null;
    $('plan').textContent=$('planStatus').textContent='';
    $('recommended').hidden=$('addPlan').hidden=true;
  });
  $('addPlan').addEventListener('click',()=>{
    if(!selection)return;
    const counts=Store.cart();
    for(const {pack,count} of selection)counts[Store.config.packs.indexOf(pack)]+=count;
    if(counts.some(n=>n>99)){
      $('planStatus').textContent=text('Limit of 99 per size. Please check your cart.','प्रति साइज़ 99 पैक की सीमा है। अपना कार्ट देखें।','प्रत्येक आकाराची मर्यादा 99 पाकिटे आहे. कार्ट तपासा.');return;
    }
    if(!Store.persist(counts)){
      $('planStatus').textContent=text('Cart storage is blocked. Choose packs on the shop page.','कार्ट सेव नहीं हुआ। दुकान के पेज पर पैक चुनें।','कार्ट जतन झाले नाही. खरेदी पानावर पाकिटे निवडा.');return;
    }
    selection=null;
    location.assign('../#cart');
  });
  window.addEventListener('translated',()=>{if($('plan').textContent) compute()});
  window.addEventListener('pageshow',event=>{
    if(event.persisted && $('plan').textContent)compute();
  });
  compute();
  const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  const date=new Date();
  $('day').min=iso(date);
  date.setDate(date.getDate()+28);
  $('day').value=iso(date);
  $('refill').addEventListener('submit',event=>{
    event.preventDefault();
    const day=$('day').value.replaceAll('-','');
    const now=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
    const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//SuvarnAai//Refill//EN','BEGIN:VEVENT',
      'UID:'+Date.now()+'-refill@suvarnaai.local','DTSTAMP:'+now,'DTSTART;VALUE=DATE:'+day,
      'SUMMARY:SuvarnAai refill','URL:https://wa.me/'+Store.config.phone,'BEGIN:VALARM',
      'TRIGGER:PT9H','ACTION:DISPLAY','DESCRIPTION:Check your garam masala','END:VALARM','END:VEVENT','END:VCALENDAR',''];
    const a=document.createElement('a');
    a.download='SuvarnAai-refill.ics';
    a.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}));
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
  });
})();
