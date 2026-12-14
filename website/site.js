const businessPhone = '918208668789';
const displayPhone = '+' + businessPhone.slice(0,2) + ' ' + businessPhone.slice(2,7) + ' ' + businessPhone.slice(7);
const translations = {
  "en": {
    "place": "Homemade in Nagpur",
    "a": "Garam",
    "b": "Masala",
    "ask": "Ask for a sample",
    "story": "Our story",
    "title": "It started with my school tiffin.",
    "body": "Whenever I shared lunch at school, my friends would ask about the masala. They still do. My mum, Suvarna, makes it at home. Her name means gold, and I call her Aai. I put the two together to name this little business after her.",
    "local": "Nagpur enquiries",
    "home": "Home",
    "food": "Restaurant or tiffin",
    "shop": "Shop",
    "copy": "Copy message",
    "ok": "Copied. Paste it into your WhatsApp chat.",
    "fail": "Select the message above and copy it manually."
  },
  "mr": {
    "place": "नागपुरात घरी बनवलेला",
    "a": "गरम",
    "b": "मसाला",
    "ask": "नमुना मागवा",
    "story": "आमची गोष्ट",
    "title": "सुरुवात झाली शाळेच्या डब्यापासून.",
    "body": "शाळेत डबा वाटून खाताना मित्र नेहमी मसाल्याबद्दल विचारायचे. आजही विचारतात. हा मसाला माझी आई घरी बनवते. तिचं नाव सुवर्णा, म्हणजे सोनं. तिचं नाव आणि ‘आई’ हे दोन शब्द जोडून मी या व्यवसायाला नाव दिलं, सुवर्णाई.",
    "local": "नागपूर",
    "home": "घरी",
    "food": "हॉटेल किंवा खानावळ",
    "shop": "दुकान",
    "copy": "संदेश कॉपी करा",
    "ok": "संदेश कॉपी झाला. आता तो WhatsApp वर पाठवा.",
    "fail": "वरील संदेश निवडून कॉपी करा."
  },
  "hi": {
    "place": "नागपुर में घर पर बना",
    "a": "गरम",
    "b": "मसाला",
    "ask": "सैंपल माँगें",
    "story": "हमारी कहानी",
    "title": "शुरुआत स्कूल के टिफ़िन से हुई।",
    "body": "स्कूल में जब भी हम टिफ़िन बाँटकर खाते थे, मेरे दोस्त मसाले के बारे में पूछते थे। आज भी पूछते हैं। यह मसाला मेरी माँ घर पर बनाती हैं। उनका नाम सुवर्णा है, यानी सोना। मैं उन्हें आई बुलाता हूँ। दोनों को जोड़कर मैंने इस कारोबार का नाम रखा, सुवर्णाई।",
    "local": "नागपुर",
    "home": "घर",
    "food": "रेस्तराँ या टिफ़िन सेवा",
    "shop": "दुकान",
    "copy": "संदेश कॉपी करें",
    "ok": "संदेश कॉपी हो गया। अब WhatsApp पर भेजें।",
    "fail": "ऊपर दिया संदेश चुनकर कॉपी करें।"
  }
};
const packs = [
  {grams:50, price:65, colour:'#ae3215', tint:'#f7c789'},
  {grams:100, price:120, colour:'#8d2815', tint:'#e89c67'},
  {grams:250, price:270, colour:'#304e3b', tint:'#d3d4a6'}
];
Object.assign(translations.en,{
  lead:'The garam masala my friends loved in my school tiffin, made by my mum Suvarna in Nagpur.',
  prices:'Packs & prices', view:'View packs', from:'From', faq:'FAQs', contact:'Enquire',
  bulk:'Buying for a restaurant or shop?', sub:'One family recipe, three pack sizes. Select the quantities you’d like to try.',
  names:['First taste','Everyday cooking','Family pack'], grams:'g', unit:'per 100 g', add:'Add one', remove:'Remove one',
  total:'Estimated subtotal', review:'Review enquiry', empty:'No packs selected',
  terms:'Proposed launch prices. Delivery is extra if applicable. Packaging shown is a design preview.',
  q:'What would you like to try?',intro:'Choose your kitchen or shop. We’ll confirm the price, availability and delivery options for your area in Nagpur.',
  draft:'Your message',edit:'Change packs',include:'Ask about a sample',share:'Share message',
  whatsapp:'Open in WhatsApp', call:'Call',
  note:'Review the message and tap Send in WhatsApp. We’ll confirm availability and the final price in chat.',
  hello:['Namaste! I’d like to try SuvarnAai Garam Masala at home.','Namaste! I run a restaurant or tiffin service. Please share your bulk price per kg for SuvarnAai Garam Masala.','Namaste! I run a shop. Please share the retailer price, MRP and minimum order for SuvarnAai Garam Masala.'],
  sampleLine:'Is a sample available?', end:'Please confirm the price and pickup or delivery options in Nagpur.',
  brand:'SuvarnAai Masale',questions:'Good to know',
  f1:'Which pack should I start with?',r1:'The 50 g pack is a good way to try the blend in a favourite dish. For regular cooking, compare the price per 100 g across the three sizes.',
  f2:'Can I get a sample first?',r2:'Select “Ask about a sample” in your enquiry. You can leave all pack quantities at zero. We’ll confirm availability and any charges.',
  f3:'Where can I collect my pack?',r3:'We’re starting in Nagpur. Include your neighbourhood in your message so we can confirm pickup or delivery and any delivery fee.',
  f4:'What about ingredients and allergens?',r4:'Ask for the ingredient list and information about shared grinding equipment before ordering, especially if you have a food allergy.'
});
Object.assign(translations.mr,{
  lead:'शाळेत माझ्या मित्रांना डब्यातली भाजी खूप आवडायची. त्यातला गरम मसाला माझी आई सुवर्णा नागपुरात घरी बनवते.',
  prices:'पाकिटे आणि किंमती',view:'पाकिटे पाहा',from:'पासून',faq:'प्रश्नोत्तरे',contact:'चौकशी करा',
  bulk:'हॉटेल किंवा दुकानासाठी हवे आहे?',sub:'एकच घरगुती मसाला, तीन आकारांत. तुम्हाला किती पाकिटे हवी आहेत ते निवडा.',
  names:['चव पाहण्यासाठी','रोजच्या स्वयंपाकासाठी','कुटुंबासाठी'],grams:'ग्रॅम',unit:'प्रति 100 ग्रॅम',add:'एक पाकीट वाढवा',remove:'एक पाकीट कमी करा',
  total:'अंदाजे रक्कम', review:'चौकशीचा संदेश पाहा',empty:'पाकीट निवडलेले नाही',
  terms:'या सुरुवातीच्या प्रस्तावित किंमती आहेत. लागू असल्यास घरपोच सेवेचे शुल्क वेगळे असेल. पाकिटाचे चित्र केवळ नमुन्यासाठी आहे.',
  q:'मसाला कुठे वापरणार आहात?',intro:'योग्य पर्याय निवडा. तुमच्या भागातील उपलब्धता, किंमत आणि घरपोच सेवेची माहिती आम्ही कळवू.',
  draft:'तुमचा संदेश',edit:'पाकिटे बदला',include:'नमुन्याबद्दल विचारा',share:'संदेश शेअर करा',
  whatsapp:'WhatsApp वर उघडा', call:'फोन करा',
  note:'WhatsApp वर संदेश तपासून पाठवा. उपलब्धता आणि अंतिम किंमत आम्ही तिथेच कळवू.',
  hello:['नमस्कार! मला घरी सुवर्णाई गरम मसाला वापरून बघायचा आहे.','नमस्कार! आमच्या खानावळीसाठी सुवर्णाई गरम मसाल्याचा घाऊक दर प्रति किलो किती आहे?','नमस्कार! माझं दुकान आहे. कृपया सुवर्णाई गरम मसाल्याची छापील किंमत, दुकानदाराचा दर आणि किमान किती पाकिटे घ्यावी लागतील ते सांगा.'],
  sampleLine:'नमुना मिळेल का?',end:'कृपया किंमत, नागपुरात मसाला कुठे मिळेल आणि घरपोच सेवेची माहिती कळवा.',
  brand:'सुवर्णाई मसाले',questions:'नेहमीचे प्रश्न',
  f1:'पहिल्यांदा कोणते पाकीट घ्यावे?',r1:'चव पाहण्यासाठी 50 ग्रॅमचे पाकीट घेऊन तुमच्या आवडत्या पदार्थात वापरून बघा. रोजच्या वापरासाठी प्रत्येक पाकिटाचा 100 ग्रॅमचा दर पाहा.',
  f2:'आधी नमुना मिळेल का?',r2:'‘नमुन्याबद्दल विचारा’ हा पर्याय निवडा. त्यासाठी पाकीट निवडण्याची गरज नाही. उपलब्धता आणि काही शुल्क असल्यास ते आम्ही कळवू.',
  f3:'मसाला कुठे मिळेल?',r3:'आम्ही नागपुरातून सुरुवात करत आहोत. संदेशात तुमच्या परिसराचे नाव लिहा. मसाला कुठून घेता येईल किंवा घरपोच सेवेचे शुल्क किती असेल ते आम्ही सांगू.',
  f4:'घटक आणि अ‍ॅलर्जीबद्दल काय माहिती मिळेल?',r4:'अ‍ॅलर्जी असल्यास खरेदीपूर्वी घटकांची यादी मागा. मसाला दळण्याच्या यंत्रावर आणखी कोणते पदार्थ दळले जातात याचीही चौकशी करा.'
});
Object.assign(translations.hi,{
  lead:'मेरे स्कूल के टिफ़िन में दोस्तों को जिस गरम मसाले का स्वाद पसंद था, उसे मेरी माँ सुवर्णा नागपुर में घर पर बनाती हैं।',
  prices:'पैक और कीमतें',view:'पैक देखें',from:'से शुरू',faq:'सवाल',contact:'पूछताछ करें',
  bulk:'रेस्तराँ या दुकान के लिए चाहिए?', sub:'एक ही घरेलू मसाला, तीन साइज़ में। अपनी ज़रूरत के हिसाब से पैकेट चुनें।',
  names:['चखने के लिए','रोज़ की रसोई','परिवार के लिए'],grams:'ग्राम',unit:'प्रति 100 ग्राम',add:'एक पैकेट जोड़ें',remove:'एक पैकेट हटाएँ',
  total:'अनुमानित रकम',review:'संदेश देखें',empty:'कोई पैकेट नहीं चुना',
  terms:'ये प्रस्तावित शुरुआती कीमतें हैं। डिलीवरी शुल्क लागू होने पर अलग से लगेगा। पैकेट का डिज़ाइन केवल उदाहरण है।',
  q:'आप मसाला कहाँ आज़माएँगे?',intro:'सही विकल्प चुनें। हम आपके इलाके में उपलब्धता, कीमत और डिलीवरी की जानकारी देंगे।',
  draft:'आपका संदेश',edit:'पैक बदलें',include:'सैंपल के बारे में पूछें',share:'संदेश शेयर करें',
  whatsapp:'WhatsApp पर खोलें', call:'कॉल करें',
  note:'WhatsApp में संदेश जाँचकर भेजें। हम वहीं उपलब्धता और अंतिम कीमत की पुष्टि करेंगे।',
  hello:['नमस्ते! मुझे घर के लिए सुवर्णाई गरम मसाला आज़माना है।','नमस्ते! मैं रेस्तराँ या टिफ़िन सेवा चलाता हूँ। कृपया सुवर्णाई गरम मसाले का थोक भाव प्रति किलो बताइए।','नमस्ते! मेरी दुकान है। कृपया सुवर्णाई गरम मसाले की एमआरपी, दुकानदार के लिए भाव और न्यूनतम ऑर्डर बताइए।'],
  sampleLine:'सैंपल मिल सकता है?',end:'कृपया कीमत और नागपुर में पिकअप या डिलीवरी के विकल्प बताइए।',
  brand:'सुवर्णाई मसाले',questions:'अक्सर पूछे जाने वाले सवाल',
  f1:'पहली बार कौन सा पैक लूँ?',r1:'पहली बार अपनी पसंदीदा डिश में 50 ग्राम वाला पैक आज़माएँ। रोज़ के इस्तेमाल के लिए तीनों पैक की प्रति 100 ग्राम कीमत देखें।',
  f2:'क्या पहले सैंपल मिल सकता है?',r2:'“सैंपल के बारे में पूछें” चुनें। इसके लिए पैकेट चुनना ज़रूरी नहीं है। हम उपलब्धता और किसी भी शुल्क की जानकारी देंगे।',
  f3:'मसाला कहाँ से ले सकते हैं?',r3:'हम नागपुर से शुरुआत कर रहे हैं। संदेश में अपने इलाके का नाम बताइए। हम पिकअप की जगह या डिलीवरी और उसके शुल्क की जानकारी देंगे।',
  f4:'सामग्री और एलर्जी के बारे में कैसे जानूँ?',r4:'खरीदने से पहले सामग्री की सूची माँगें। अगर आपको एलर्जी है तो पूछें कि उसी चक्की में और क्या पीसा जाता है।'
});

const $ = s => document.querySelector(s);
const options = [...document.querySelectorAll('.options button')];
const qty = packs.map(() => 0);
let mode = 0, t, lang;
const rupees = value => '₹' + value.toLocaleString('en-IN',{maximumFractionDigits:2});
const weight = grams => grams + ' ' + t.grams;
function pouch({grams,colour},i) {
  return `<svg class="pouch" viewBox="0 0 180 226" aria-hidden="true">
  <defs><linearGradient id="gloss${i}"><stop stop-color="#260600" stop-opacity=".42"/>
    <stop offset=".06" stop-color="white" stop-opacity=".15"/><stop offset=".17" stop-color="#300" stop-opacity=".05"/>
    <stop offset=".48" stop-color="white" stop-opacity=".04"/><stop offset=".87" stop-opacity=".13"/>
    <stop offset=".96" stop-color="white" stop-opacity=".21"/><stop offset="1" stop-opacity=".4"/></linearGradient>
    <path id="shape${i}" d="M18 8Q18 4 23 4H157Q162 4 162 8V31L159 34L162 37Q156 151 164 208Q165 215 158 216Q90 224 22 216Q15 215 16 208Q24 159 18 37L21 34L18 31Z"/>
  </defs>
  <use href="#shape${i}" fill="${colour}"/>
  <path d="M19 18H161M19 22H161M19 27H161M18 208H162" stroke="#ffdfa1" opacity=".5"/>
  <path d="M29 143V105a61 61 0 0 1 122 0V164H29Z" fill="#fff2c9" stroke="#ffcb57" stroke-width="3"/>
  <g color="#8e2818"><use href="#dabba" width="34" height="34" x="73" y="53"/></g>
  <g fill="#8e2818" text-anchor="middle" font-family="Fraunces" font-weight="700">
    <text x="90" y="107" font-size="20">SuvarnAai</text>
    <text x="91" y="121" font-family="DM" font-size="9" letter-spacing="3">MASALE</text>
    <path d="M52 130H128" stroke="currentColor" opacity=".4"/>
    <text x="90" y="150" font-size="14">Garam Masala</text>
    <text x="90" y="191" fill="#ffdda1" font-family="DM" font-size="14">${grams} g</text>
  </g>
  <use href="#shape${i}" fill="url(#gloss${i})"/>
  </svg>`;
}

function update() {
  const lines = [t.hello[mode]];
  let total = 0, grams = 0;
  packs.forEach((pack,i)=>{
    const count = qty[i];
    $('#count'+i).textContent = count;
    $('#minus'+i).disabled = count === 0;
    $('#plus'+i).disabled = count >= 99;
    if (!count) return;
    total += pack.price*count;
    grams += pack.grams*count;
    lines.push(count+' × '+weight(pack.grams)+' — '+rupees(pack.price*count));
  });
  $('#cost').textContent = grams ? rupees(total)+' · '+weight(grams) : rupees(0);
  if (grams) lines.push(t.total+' — '+rupees(total));
  if ($('#sample').checked) lines.push(t.sampleLine);
  lines.push(t.end);
  $('#msg').textContent = lines.join('\n');
  $('#whatsapp').href = 'https://wa.me/' + businessPhone + '?text=' + encodeURIComponent($('#msg').textContent);
  $('.status').textContent = '';
  options.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===mode)));
}
function render(){
  lang = $('#language').value;
  document.documentElement.lang = lang;
  t = translations[lang];
  document.querySelectorAll('[data-i]').forEach(el=>el.textContent=t[el.dataset.i]);
  const lowest = rupees(Math.min(...packs.map(p=>p.price)));
  $('#from').textContent = lang==='en' ? t.from+' '+lowest : lowest+' '+t.from;
  $('#packs').innerHTML = packs.map((pack,i)=>`
    <article class="pack">
      <div class="art" style="--tint:${pack.tint}">${pouch(pack,i)}</div>
      <div class="info"><h3>${t.names[i]}</h3>
        <p><strong>${weight(pack.grams)}</strong> <b>${rupees(pack.price)}</b></p>
        <small>${rupees(pack.price*100/pack.grams)} ${t.unit}</small>
        <div class="counter">
          <button id="minus${i}" aria-label="${t.remove} · ${weight(pack.grams)}">−</button>
          <output id="count${i}" aria-label="${weight(pack.grams)}">0</output>
          <button id="plus${i}" aria-label="${t.add} · ${weight(pack.grams)}">+</button>
        </div>
      </div>
    </article>`).join('');
  packs.forEach((_,i)=>{
    $('#plus'+i).onclick=()=>{qty[i]=Math.min(99,qty[i]+1);update()};
    $('#minus'+i).onclick=()=>{qty[i]=Math.max(0,qty[i]-1);update()};
  });
  update();
}
$('#number').textContent = $('#footPhone').textContent = displayPhone;
$('#phone').href = $('#footPhone').href = 'tel:+' + businessPhone;
$('#language').onchange=render;
options.forEach((el,i)=>el.onclick=()=>{mode=i;update()});
$('.bulk').onclick=()=>{mode=1;update()};
$('.sample').onclick=()=>{$('#sample').checked=true;update()};
$('#sample').onchange=update;
$('#copy').onclick=async()=>{
  try {
    await navigator.clipboard.writeText($('#msg').textContent);
    $('.status').textContent=t.ok;
  } catch {
    const range=document.createRange();
    range.selectNodeContents($('#msg'));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $('.status').textContent=t.fail;
  }
};
$('#share').hidden=typeof navigator.share!=='function';
$('#share').onclick=async()=>{
  try { await navigator.share({text:$('#msg').textContent}) }
  catch(error){if(error.name!=='AbortError')$('.status').textContent=t.fail}
};
$('#sun').setAttribute('d',Array.from({length:48},(_,i)=>{
  const a=i*Math.PI/24,r=i%2?71:80;
  return (i?'L':'M')+(80+Math.cos(a)*r)+' '+(80+Math.sin(a)*r)
}).join('')+'Z');
render();
