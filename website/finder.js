(() => {
  const $=id=>document.getElementById(id);
  const text=(...labels)=>labels[['en','hi','mr'].indexOf(document.documentElement.lang)];
  function compute(){
    const result=Store.plan(...['people','meals','uses','grams'].map(id=>$(id).valueAsNumber),$('audience').value==='business');
    const link=$('recommended');
    link.hidden=!result;
    if(!result){
      $('plan').textContent=text('Check meal counts. Uses cannot exceed meals cooked.','मसाले का उपयोग भोजन की संख्या से अधिक नहीं हो सकता।','वापर जेवणांच्या संख्येपेक्षा जास्त असू शकत नाही.');return;
    }
    const {monthly,cost,meals,pack,count,bulk}=result;
    const weight=pack.grams+' '+text('g','ग्राम','ग्रॅम');
    const rate='₹'+cost.toFixed(2);
    const suggestion=count+' × '+weight+' · ₹'+pack.price*count;
    $('plan').textContent=[
      text('Approx. grams per month','अनुमानित ग्राम प्रति माह','महिन्याला अंदाजे ग्रॅम')+' · '+Math.ceil(monthly),
      text('Retail packs to cover 30 days','30 दिनों के पैक','30 दिवसांची पाकिटे')+' · '+suggestion,
      text('Cost per meal','प्रति भोजन खर्च','एका जेवणाचा खर्च')+' · '+rate,
      text('Meals per pack','प्रति पैक भोजन','प्रति पाकीट जेवणे')+' · '+Number(meals.toFixed(2)),
      text('People × grams × weekly uses × 30/7. Retail rates exclude delivery.','लोग × ग्राम × साप्ताहिक उपयोग × 30/7। डिलीवरी अलग।','व्यक्ती × ग्रॅम × साप्ताहिक वापर × 30/7. वितरण वेगळे.')
    ].join('\n');
    link.textContent=bulk?text('Ask about bulk rates','थोक भाव पूछें','घाऊक दर विचारा'):text('View pack','पैक देखें','पाकीट पाहा')+' · '+weight;
    link.href=bulk?'../bulk/':'../#pack-'+pack.grams;
  }
  $('finder').addEventListener('submit',event=>{event.preventDefault();compute()});
  $('finder').addEventListener('input',()=>{$('plan').textContent='';$('recommended').hidden=true});
  window.addEventListener('translated',()=>{if($('plan').textContent) compute()});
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
