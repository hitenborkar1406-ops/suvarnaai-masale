const {tr,link,heading,para,icon,chatIcon}=require('./markup.cjs');
const {config}=require('../website/store.js');
const chat='https://wa.me/'+config.phone;
const labels={
 home:['Home','होम','मुख्यपृष्ठ'],shop:['Shop','खरीदें','खरेदी'],cart:['Cart','कार्ट','कार्ट'],contact:['Contact','संपर्क','संपर्क'],
 kitchen:['Aai’s Kitchen','आई की रसोई','आईचे स्वयंपाकघर'],story:['Our story','हमारी कहानी','आमची गोष्ट'],
 guide:['Pack finder','पैक चुनें','पाकीट निवडा'],bulk:['Bulk orders','थोक ऑर्डर','घाऊक मागणी'],partner:['Retail partners','दुकानदार','विक्रेते'],
 samples:['Request a sample','सैंपल माँगें','नमुना मागवा'],faq:['FAQs','सवाल','प्रश्नोत्तरे'],batch:['Know your batch','बैच जाँचें','बॅच तपासा'],
 shipping:['Delivery & pickup','डिलीवरी और पिकअप','घरपोच व पिकअप'],terms:['Terms','शर्तें','अटी'],privacy:['Privacy','गोपनीयता','गोपनीयता'],refunds:['Cancellations & refunds','रद्द करना और रिफ़ंड','रद्द करणे व परतावा'],
 safety:['Food information','खाद्य जानकारी','अन्नविषयक माहिती'],card:['Digital card','डिजिटल कार्ड','डिजिटल कार्ड']
};
const path={home:'',shop:'#prices',cart:'#cart',faq:'#faq'};
const paths=['M3 10 12 3l9 7v11h-6v-7H9v7H3Z','M4 9v12h16V9M2 9l2-6h16l2 6q-2 4-5 0-2 4-5 0-3 4-5 0-3 4-5 0ZM9 21v-6h6v6','M3 8h18l-1 13H4ZM8 10V6a4 4 0 0 1 8 0v4','M4 4l4-1 3 6-3 2q2 3 5 5l2-3 6 3-1 4Q7 22 4 4Z'];
function layout(root){
  const url=k=>root+(path[k]??k+'/');
  const list=keys=>keys.map(k=>link(url(k),labels[k],'')).join('');
  const nav='<nav class="primary" aria-label="Main">'+list(['shop','kitchen','story','bulk'])+'</nav>';
  const bottom='<nav class="dock" aria-label="Mobile">'+['home','shop','cart','contact'].map((k,i)=>`<a href="${url(k)}">${icon(paths[i])}${tr(...labels[k])}</a>`).join('')+'</nav>';
  const footer=`<footer class="siteFoot"><div class="wrap footInner">
    <div><a href="${root}" class="brand"><img width="46" height="46" src="${root}dabba.svg" alt=""><span>SuvarnAai<small>Masale</small></span></a>
    <p lang="mr">आईच्या हातची चव, प्रत्येक घरासाठी.</p>
    <a id="footPhone" href="tel:+${config.phone}">+91 82086 68789</a><a id="chat" href="${chat}">WhatsApp ↗</a>
    ${link(url('card'),labels.card)}<a id="refer" href="https://wa.me/?text=${encodeURIComponent('SuvarnAai Masale · Nagpur '+chat)}">${tr('Tell a friend','दोस्त को बताएं','मित्राला सांगा')} ↗</a></div>
    <div><strong>${tr('Explore','जानिए','जाणून घ्या')}</strong>${list(['shop','guide','kitchen','samples','story','batch','faq'])}</div>
    <div><strong>${tr('Work with us','साझेदारी','भागीदारी')}</strong>${list(['bulk','partner','contact','shipping'])}</div>
    <div><strong>${tr('Information','जानकारी','माहिती')}</strong>${list(['safety','privacy','terms','refunds'])}</div>
    </div>${bottom}
    <a class="floatChat" href="${chat}" aria-label="WhatsApp">${chatIcon}</a></footer>`;
  return {nav,footer};
}
function highlights(){
  const cards=[
    ['01','Aai’s own recipe','आई की अपनी रेसिपी','आईची स्वतःची पाककृती','Suvarna makes this garam masala at home in Nagpur. It’s the same family recipe that inspired our school tiffin story.','सुवर्णा नागपुर में घर पर वही गरम मसाला बनाती हैं जो मेरे स्कूल के टिफ़िन की पहचान था।','शाळेच्या डब्यातल्या भाजीची चव देणारा हा गरम मसाला सुवर्णा नागपुरात घरी बनवते.'],
    ['02','How it’s made','कैसे बनता है','कसा बनतो','Aai measures and blends spices to her recipe. For the ingredient list, grinding arrangements and allergen details, ask about the batch you plan to buy.','आई अपनी रेसिपी से मसाले मापकर मिलाती हैं। सामग्री, पिसाई और एलर्जी के बारे में अपने बैच की जानकारी माँगें।','आई तिच्या पद्धतीने मसाले मोजून मिसळते. घटक, दळण आणि अ‍ॅलर्जीबाबत तुमच्या बॅचची माहिती विचारा.'],
    ['03','Try it your way','अपनी पसंद से आज़माएँ','तुमच्या पद्धतीने वापरा','Start with a familiar dish. Ask us about a sample or calculate a pack size for the way you cook.','अपने रोज़ के पकवान से शुरू करें। सैंपल पूछें या अपने परिवार के लिए पैक चुनें।','नेहमीच्या पदार्थात वापरून पाहा. नमुना विचारा किंवा गरजेनुसार पाकीट निवडा.']
  ];
  return `<section class="wrap feature">${heading('Why SuvarnAai?','सुवर्णाई क्यों?','सुवर्णाई का निवडावी?')}
    <div class="columns">${cards.map(([n,en,hi,mr,...body])=>`<article><b>${n}</b><h3>${tr(en,hi,mr)}</h3>${para(...body)}</article>`).join('')}</div>
    <div class="actions">${link('guide/',labels.guide,'cta')}${link('kitchen/',labels.kitchen)}${link('batch/',labels.batch)}</div></section>`;
}
function invitations(){
  return `<section class="wrap feature"><div class="invitations">
    <article>${heading('Cooking for a crowd?','कई लोगों के लिए खाना बनाते हैं?','अनेकांसाठी स्वयंपाक करता?')}
    ${para('Ask about 500 g, 1 kg or a regular supply for your kitchen in Nagpur.','नागपुर में 500 ग्राम, 1 किलो या नियमित सप्लाई की जानकारी लें।','नागपुरात 500 ग्रॅम, 1 किलो किंवा नियमित पुरवठ्यासाठी विचारा.')}
    ${link('bulk/',labels.bulk)}</article>
    <article>${heading('Stock SuvarnAai','सुवर्णाई बेचें','सुवर्णाईची विक्री करा')}
    ${para('Run a kirana, chakki or distribution business? Ask about stocking our packs.','किराना, चक्की या वितरण व्यवसाय के लिए हमारे पैक के बारे में पूछें।','किराणा दुकान, चक्की किंवा वितरण व्यवसायासाठी पाकिटांची चौकशी करा.')}
    ${link('partner/',labels.partner)}</article></div></section>
    <section class="feedback"><div class="wrap">${heading('What did you cook?','आपने क्या बनाया?','तुम्ही काय बनवलं?')}
    ${para('Tell Aai the dish, how much you used and what you’d change. Include your batch number if you have it.','आई को पकवान, मात्रा और सुझाव बताएँ। हो सके तो बैच नंबर दें।','आईला पदार्थ, वापरलेले प्रमाण आणि सूचना कळवा. शक्य असल्यास बॅच क्रमांक द्या.')}
    <a class="cta" id="feedback" href="${chat}">${tr('Send feedback','राय दें','अभिप्राय द्या')} ↗</a></div></section>`;
}
module.exports={layout,labels,chat,highlights,invitations};
