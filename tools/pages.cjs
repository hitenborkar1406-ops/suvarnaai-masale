const {tr,link,heading,para,field,select}=require('./markup.cjs');
const {labels,chat}=require('./layout.cjs');
const {config}=require('../website/store.js');
const pages={};
function page(slug,title,description,body,script=''){
  pages[slug]={title,description,body,script};
}
const shop=link('../#prices',labels.shop,'cta');
const contact=link('../contact/',labels.contact);
const sample=config.sample.enabled?link('../samples/',labels.samples):'';
const block=(title,copy)=>heading(...title)+para(...copy);
const pending=para('Draft for owner review before sales open. Confirm the current terms in writing before ordering.','बिक्री से पहले मालिक की मंज़ूरी बाकी है। ऑर्डर से पहले लिखित पुष्टि लें।','विक्रीपूर्वी मालकाची मंजुरी बाकी आहे. मागणीपूर्वी लेखी खात्री करा.');
const intro=copy=>'<p class="intro">'+tr(...copy)+'</p>';
page('story',labels.story,'How Suvarna’s school tiffin inspired our homemade garam masala business in Nagpur.',
  '<img class="storyPhoto" src="../tiffin-600.webp" width="600" height="400" alt="">'+
  intro(['It started with my school tiffin.','शुरुआत मेरे स्कूल के टिफ़िन से हुई।','सुरुवात माझ्या शाळेच्या डब्यापासून झाली.'])+
  para('When we shared lunch, my friends would ask what made my food taste that way. They still ask. The answer is my mother Suvarna and the garam masala she makes at home in Nagpur.','खाना बाँटते समय दोस्त पूछते थे कि मेरे खाने में इतना स्वाद कैसे आता है। आज भी पूछते हैं। इसका जवाब है मेरी माँ सुवर्णा और उनका नागपुर में घर पर बनाया गरम मसाला।','डबा वाटून खाताना मित्र विचारायचे, तुझ्या जेवणाला एवढी चव कशी? आजही विचारतात. उत्तर आहे माझी आई सुवर्णा आणि तिने नागपुरात घरी बनवलेला गरम मसाला.')+
  block(['Why SuvarnAai?','सुवर्णाई क्यों?','सुवर्णाई नाव का?'],['Suvarna means gold. Aai is what I call my mother. I brought the two together because I want other families to know whose recipe they are bringing home.','सुवर्णा का अर्थ है सोना। मैं माँ को आई कहता हूँ। दोनों को जोड़ा ताकि हर परिवार जान सके कि यह किसकी रेसिपी है।','सुवर्णा म्हणजे सोनं. तिला मी आई म्हणतो. इतर कुटुंबांनाही ही पाककृती कुणाची आहे हे कळावं म्हणून हे दोन्ही शब्द जोडले.'])+
  block(['Where we hope to go','हमारा सपना','आमचं स्वप्न'],['We’re starting with families in Nagpur. As we grow, we hope to hire local women and have Aai personally train them to make the blend consistently.','हम नागपुर के परिवारों से शुरुआत कर रहे हैं। आगे हम स्थानीय महिलाओं को काम देना चाहते हैं, जिन्हें आई खुद मसाला बनाना सिखाएँगी।','सुरुवात नागपूरच्या कुटुंबांपासून करतोय. पुढे स्थानिक महिलांना काम द्यायचं आहे. चव कायम राहावी म्हणून आई स्वतः त्यांना शिकवेल.'])+shop);
const phone='<a class="textLink" href="tel:+'+config.phone+'">+91 82086 68789</a>';
const chatLink=link(chat,['Chat on WhatsApp','WhatsApp पर बात करें','WhatsApp वर बोला'],'cta');
const status=link(chat+'?text='+encodeURIComponent('SuvarnAai · Order status / ऑर्डर की स्थिति / ऑर्डरची स्थिती'),['Ask about order status','ऑर्डर की स्थिति पूछें','ऑर्डरची स्थिती विचारा']);
page('contact',labels.contact,'Contact SuvarnAai Masale for Nagpur pickup, order updates, sample requests or wholesale enquiries.',
  intro(['Call or message us in English, Hindi or Marathi. Please confirm the pickup point before travelling.','हिंदी, मराठी या अंग्रेज़ी में बात करें। आने से पहले पिकअप का पता पूछें।','मराठी, हिंदी किंवा इंग्रजीत बोला. येण्याआधी पिकअपचा पत्ता विचारा.'])+
  '<div class="actions">'+phone+chatLink+status+'</div>'+
  block(['Already ordered?','ऑर्डर कर चुके हैं?','ऑर्डर दिली आहे?'],['Reply in the original WhatsApp chat with the order date and pack size. We check status manually.','मूल WhatsApp चैट में तारीख और पैक का साइज़ भेजें। हम स्थिति जाँचकर बताएँगे।','मूळ WhatsApp चॅटमध्ये तारीख व पाकिटाचे वजन पाठवा. आम्ही तपासून माहिती देऊ.'])+
  '<div class="actions">'+sample+link('../bulk/',labels.bulk)+link('../partner/',labels.partner)+link('../refunds/',labels.refunds)+'</div>');
page('card',['SuvarnAai Masale','सुवर्णाई मसाले','सुवर्णाई मसाले'],'Nagpur homemade garam masala. Quick links from our business card.',
  '<div class="panel digital">'+intro(['Made by Aai. Loved around the table.','माँ के हाथों का स्वाद, हर घर के लिए।','आईच्या हातची चव, प्रत्येक घरासाठी.'])+
  para('Homemade garam masala · Nagpur','घर का गरम मसाला · नागपुर','घरगुती गरम मसाला · नागपूर')+
  '<div class="actions">'+shop+sample+link('../bulk/',labels.bulk)+link('../partner/',labels.partner)+'</div><div class="actions">'+chatLink+phone+'</div></div>'+
  '<a href="../card.png" download><img class="digitalArt" width="1050" height="600" src="../card.png" alt="SuvarnAai Masale · Nagpur">'+tr('Save digital card','कार्ड सेव करें','कार्ड जतन करा')+'</a> · '+link('../card.pdf',['Print card','कार्ड प्रिंट करें','कार्ड छापा']));
const customer=['Customer type','ग्राहक का प्रकार','ग्राहकाचा प्रकार'];
const kitchenTypes=[['restaurant','Restaurant or hotel','रेस्तराँ या होटल','हॉटेल'],['tiffin','Tiffin service','टिफ़िन सेवा','खानावळ'],['catering','Caterer','केटरर','केटरर'],['cloud','Cloud kitchen','क्लाउड किचन','क्लाउड किचन']];
const shops=[['shop','Kirana or grocery','किराना दुकान','किराणा दुकान'],['mill','Chakki','चक्की','गिरणी'],['distributor','Distributor','वितरक','वितरक']];
const samples=[['home','Household','घर','घर'],...kitchenTypes,...shops];
const options=config.bulkGrams.map(n=>[n,n+' g',n+' ग्राम',n+' ग्रॅम']);
function enquiry(kind){
  const isSample=kind==='samples',bulk=kind==='bulk';
  const leads=[['register','Register my interest','रुचि दर्ज करें','इच्छा नोंदवा'],['rates','Wholesale terms','थोक शर्तें','घाऊक अटी'],['distribution','Distribution enquiry','वितरण की जानकारी','वितरण चौकशी']];
  return '<form id="lead" method="post" action="./" class="panel" aria-labelledby="pageTitle">'+
    para('Required fields have a star. Review the draft before opening WhatsApp.','तारे वाले खाने ज़रूरी हैं। WhatsApp खोलने से पहले संदेश देखें।','तारेची माहिती आवश्यक आहे. WhatsApp उघडण्यापूर्वी संदेश तपासा.')+
    '<div class="formGrid">'+select('type',customer,isSample?samples:bulk?kitchenTypes:shops)+
    field('business',isSample?['Your name','आपका नाम','तुमचे नाव']:['Business name','व्यवसाय का नाम','व्यवसायाचे नाव'],'required maxlength="70" autocomplete="'+(isSample?'name':'organization')+'"')+
    field('mobile',['Mobile number','मोबाइल नंबर','मोबाईल क्रमांक'],'required type="tel" inputmode="tel" autocomplete="tel" maxlength="18"')+
    field('locality',['Locality','इलाका','परिसर'],'required maxlength="60" autocomplete="address-level3"')+
    (isSample?'':select('purpose',['Request','अनुरोध','विनंती'],bulk?[...options,['custom','Custom quantity','अन्य मात्रा','इतर प्रमाण']]:leads)+
    field('volume',['Estimated kg per month','अनुमानित किलो प्रति माह','दर महिन्याला अंदाजे किलो'],'type="number" min="0.01" step="0.01" max="100000" '+(bulk?'required':''))+
    (bulk?select('repeat',['Supply','सप्लाई','पुरवठा'],[['once','Once','एक बार','एकदा'],['weekly','Weekly','साप्ताहिक','साप्ताहिक'],['monthly','Monthly','मासिक','मासिक']]):'')+
    (config.sample.enabled?'<label class="check"><input name="sample" id="wantSample" type="checkbox">'+tr(...labels.samples)+'</label>':''))+
    field('note',['Notes (optional)','अन्य जानकारी (वैकल्पिक)','सूचना (ऐच्छिक)'],'maxlength="180" rows="2"','textarea')+'</div>'+
    '<p id="formError" role="alert"></p><button class="cta" type="submit">'+tr('Review request','संदेश देखें','विनंती तपासा')+'</button>'+
    '<div id="leadReview" hidden><p class="message" id="leadText" tabindex="-1"></p>'+para('Opening WhatsApp passes this draft to WhatsApp. Press Send there. We’ll confirm separately.','WhatsApp खोलते ही ड्राफ़्ट वहाँ जाता है। भेजें दबाएँ। पुष्टि अलग से होगी।','WhatsApp उघडल्यावर मसुदा तिथे जातो. पाठवा दाबा. पुष्टी वेगळी मिळेल.')+
    '<a id="sendLead" class="cta" target="_blank" rel="noopener noreferrer">'+tr('Open WhatsApp','WhatsApp खोलें','WhatsApp उघडा')+'</a></div></form>'+phone;
}
page('bulk',['For restaurants & kitchens','रेस्तराँ और रसोई के लिए','हॉटेल व खानावळींसाठी'],'Garam masala for restaurants, hotels, caterers, cloud kitchens and tiffin services in Nagpur.',
  intro(['Compare a trial dish before committing to a larger pack. Tell us how often you cook so we can discuss pack sizes, lead time and a supply schedule.','बड़ा पैक लेने से पहले एक डिश में आज़माएँ। अपने इस्तेमाल के अनुसार पैक, समय और नियमित सप्लाई की बात करें।','मोठे पाकीट घेण्याआधी एका पदार्थात वापरा. तुमच्या वापरानुसार वजन, वेळ आणि पुरवठा ठरवूया.'])+
  para('500 g · 1 kg · Custom quantities on request','500 ग्राम · 1 किलो · अन्य मात्रा पूछें','500 ग्रॅम · 1 किलो · इतर प्रमाणासाठी विचारा')+link('../partner/',labels.partner)+enquiry('bulk'),'lead');
const terms=Object.values(config.trade).filter(Boolean).map(value=>para(...value)).join('');
page('partner',['Become a retail partner','विक्रेता बनें','विक्रेता व्हा'],'Wholesale garam masala in Nagpur for kirana stores, flour mills and distributors.',
  intro(['Tell us about your shop, mill or distribution area. Ask which packs are available, how to trial a small order and what wholesale terms apply. Registration is a request for a conversation.','दुकान, चक्की या वितरण क्षेत्र बताएँ। उपलब्ध पैक, छोटी शुरुआत और थोक शर्तें पूछें। यह बातचीत के लिए अनुरोध है।','दुकान, गिरणी किंवा वितरण क्षेत्र सांगा. उपलब्ध पाकिटे, छोटी सुरुवात व घाऊक अटी विचारा. ही चर्चेसाठी विनंती आहे.'])+terms+enquiry('partner'),'lead');
page('samples',labels.samples,'Request a garam masala sample in Nagpur for your home, kitchen or shop.',
  !config.sample.enabled?para('Sample requests are paused.','सैंपल अभी उपलब्ध नहीं हैं।','सध्या नमुने उपलब्ध नाहीत.')+contact:
  intro(['For homes, restaurants and shops. We’ll confirm sample size, price and pickup or delivery before you decide.','घर, रेस्तराँ और दुकानों के लिए। निर्णय से पहले मात्रा, कीमत और डिलीवरी की पुष्टि करेंगे।','घर, हॉटेल व दुकानांसाठी. आधी प्रमाण, किंमत आणि पिकअप किंवा घरपोच सेवा कळवू.'])+
  (config.sample.price===null?'':'<p>₹'+config.sample.price+'</p>')+enquiry('samples'),'lead');
const policies={
  privacy:[['Privacy policy','गोपनीयता नीति','गोपनीयता धोरण'],
    ['This device remembers pack counts and language. Empty the cart to clear quantities, or clear site data in your browser to remove both. Contact details stay in this page until cleared or reloaded. Your browser may offer autofill.','इस डिवाइस पर पैक की संख्या और भाषा रहती है। कार्ट खाली करें या ब्राउज़र का साइट डेटा मिटाएँ। संपर्क जानकारी पेज पर रहती है जब तक आप उसे मिटाएँ या पेज फिर खोलें। ब्राउज़र अपने आप जानकारी भर सकता है।','या उपकरणावर पाकिटांची संख्या आणि भाषा राहते. कार्ट रिकामी करा किंवा ब्राउझरचा साइट डेटा पुसा. संपर्क माहिती पुसल्यावर किंवा पेज पुन्हा उघडल्यावर जाते. ब्राउझर माहिती आपोआप भरू शकतो.'],
    ['Opening WhatsApp puts the draft in a link that may remain in browser history. Send only what is necessary. We use received details to answer requests and arrange orders. The host may keep access logs. Contact us about corrections or deletion.','WhatsApp खोलने पर संदेश लिंक में जाता है जो ब्राउज़र इतिहास में रह सकता है। सिर्फ ज़रूरी जानकारी भेजें। हम जवाब और ऑर्डर के लिए इसका उपयोग करते हैं। होस्ट लॉग रख सकता है। बदलाव या हटाने के लिए संपर्क करें।','WhatsApp उघडल्यावर मसुदा दुव्यात जातो जो ब्राउझरच्या इतिहासात राहू शकतो. फक्त आवश्यक माहिती पाठवा. उत्तर आणि ऑर्डरसाठी ती वापरतो. होस्ट नोंदी ठेवू शकतो. दुरुस्ती किंवा माहिती पुसण्यासाठी संपर्क करा.']],
  terms:[['Terms and conditions','नियम और शर्तें','नियम व अटी'],
    ['This is a pre-launch catalogue. Prices are provisional in INR. Packaging and food images are illustrations. Messages are requests. We must confirm stock, product details, charges and payment in writing before a sale.','यह शुरुआती सूची है। कीमतें रुपये में प्रस्तावित हैं। पैक और भोजन के चित्र उदाहरण हैं। संदेश सिर्फ अनुरोध है। बिक्री से पहले स्टॉक, उत्पाद, शुल्क और भुगतान की लिखित पुष्टि ज़रूरी है।','ही प्राथमिक यादी आहे. किंमती रुपयांत प्रस्तावित आहेत. पाकिटे आणि अन्नाची चित्रे नमुन्यासाठी आहेत. संदेश केवळ विनंती आहे. विक्रीपूर्वी उपलब्धता, उत्पादन, शुल्क आणि पैसे यांची लेखी पुष्टी आवश्यक आहे.'],
    ['Sample fees, retailer terms and recurring supply are agreed separately. This site does not take payments. Never send a payment PIN or one-time password.','सैंपल शुल्क, थोक शर्तें और नियमित सप्लाई अलग से तय होंगे। यहाँ भुगतान नहीं होता। भुगतान पिन या ओटीपी न भेजें।','नमुना शुल्क, घाऊक अटी आणि नियमित पुरवठा स्वतंत्रपणे ठरवू. येथे पैसे घेतले जात नाहीत. पेमेंट पिन किंवा ओटीपी पाठवू नका.']],
  refunds:[labels.refunds,
    ['To cancel or change a request, reply in your original chat or call as soon as possible. Ask us to confirm the change before dispatch.','बदलाव या रद्द करने के लिए मूल चैट में जवाब दें या तुरंत कॉल करें। भेजने से पहले पुष्टि लें।','बदल किंवा रद्द करण्यासाठी मूळ चॅटमध्ये उत्तर द्या किंवा लगेच फोन करा. पाठवण्यापूर्वी खात्री करा.'],
    ['Report damaged, incorrect or missing items with the order details and, if available, a photo and batch code. We’ll review replacement or refund options and confirm the method and timeline in writing. Your statutory rights remain unaffected.','गलत, खराब या न मिले पैक की जानकारी दें। हो तो फोटो और बैच कोड भेजें। बदलने या रिफ़ंड के विकल्प, तरीका और समय लिखित में बताएँगे। आपके कानूनी अधिकार सुरक्षित हैं।','खराब, चुकीचे किंवा न मिळालेले पाकीट कळवा. शक्य असल्यास फोटो व बॅच कोड पाठवा. बदल किंवा परताव्याचे पर्याय, पद्धत आणि वेळ लेखी कळवू. तुमचे कायदेशीर हक्क कायम राहतील.']],
  shipping:[['Nagpur delivery & pickup','नागपुर डिलीवरी और पिकअप','नागपूर घरपोच सेवा व पिकअप'],
    ['We start in Nagpur. Choose delivery and enter your PIN at checkout. If coverage is unknown, ask us to check the locality. We confirm any fee and estimated arrival before payment.','शुरुआत नागपुर में है। डिलीवरी चुनकर पिन भरें। उपलब्धता पता न हो तो इलाका पूछें। भुगतान से पहले शुल्क और समय बताएँगे।','सुरुवात नागपुरात. घरपोच सेवा निवडून पिन भरा. उपलब्धता माहीत नसल्यास परिसर विचारा. पैसे देण्याआधी शुल्क आणि वेळ सांगू.'],
    ['Pickup is by arrangement. Wait for the agreed place and time. For updates, reply in the same chat.','पिकअप पहले तय करें। पते और समय की पुष्टि का इंतज़ार करें। जानकारी के लिए उसी चैट में पूछें।','पिकअप आधी ठरवा. पत्ता आणि वेळ मिळेपर्यंत थांबा. माहितीसाठी त्याच चॅटमध्ये विचारा.']],
  safety:[['Food safety & product information','खाद्य सुरक्षा और उत्पाद जानकारी','अन्न सुरक्षा आणि उत्पादन माहिती'],
    ['Homemade garam masala from Nagpur. Before buying, request the verified pack label, ingredients, allergen and shared-equipment information, dates and applicable registration details.','नागपुर का घर में बना गरम मसाला। खरीद से पहले लेबल, सामग्री, एलर्जी, साझा उपकरण, तारीख और पंजीकरण की पुष्टि माँगें।','नागपुरात घरी तयार केलेला गरम मसाला. खरेदीपूर्वी लेबल, घटक, अ‍ॅलर्जी, सामायिक यंत्रे, तारखा आणि नोंदणीची खात्री मागा.'],
    ['Keep the pack closed, cool and dry. Follow the label for your batch. The images do not identify ingredients.','पैक बंद करके ठंडी और सूखी जगह रखें। बैच का लेबल देखें। चित्र से सामग्री का अनुमान न लगाएँ।','पाकीट बंद करून थंड, कोरड्या जागी ठेवा. बॅचचे लेबल पाळा. चित्रावरून घटक ठरवू नका.']]
};
for(const [slug,[title,first,second]] of Object.entries(policies)){
  page(slug,title,first[0],intro(first)+para(...second)+pending+'<div class="actions">'+contact+
    (slug==='shipping'?link('../#shipping',labels.shipping)+status:slug==='safety'?link('../batch/',labels.batch):shop)+'</div>');
}
page('batch',labels.batch,'Look up the verified packing date, best-before date and storage notes for a SuvarnAai batch.',
  intro(['Enter the code printed on your pack. Only confirmed records appear here.','पैक पर छपा कोड भरें। सिर्फ़ पुष्टि किए रिकॉर्ड दिखेंगे।','पाकिटावरचा कोड टाका. फक्त खात्री केलेल्या नोंदी दिसतील.'])+
  '<form id="batchForm" class="panel" method="get" action="./"><div class="formGrid">'+field('code',['Batch code','बैच कोड','बॅच कोड'],'required maxlength="40" autocapitalize="characters" spellcheck="false"')+'</div><button class="cta">'+tr('Check batch','बैच देखें','बॅच तपासा')+'</button><p class="message" role="status" id="record"></p></form>'+chatLink,'batch');
page('guide',['Find your masala pack','अपना पैक चुनें','योग्य पाकीट निवडा'],'Estimate monthly garam masala use, cost per meal and the next refill for your kitchen.',
  intro(['Enter your own cooking habits. The starting values are examples, not serving instructions. We estimate a 30-day month.','अपनी आदतों के अनुसार भरें। शुरुआती अंक उदाहरण हैं, खुराक की सलाह नहीं। अनुमान 30 दिन का है।','तुमच्या सवयीनुसार भरा. सुरुवातीचे आकडे फक्त उदाहरणे आहेत. अंदाज 30 दिवसांचा आहे.'])+
  '<form id="finder" class="panel" action="./" method="get"><div class="formGrid">'+
  select('audience',customer,[['home','Household','घर','घर'],['business','Business','व्यवसाय','व्यवसाय']])+
  field('people',['People per meal','प्रति भोजन लोग','एका जेवणातील व्यक्ती'],'required type="number" min="1" max="10000" value="4"')+
  field('meals',['Meals cooked per week','सप्ताह में कितनी बार खाना बनता है','आठवड्यातील जेवणांची संख्या'],'type="number" required min="1" max="1000" value="14"')+
  field('uses',['Meals using masala per week','सप्ताह में कितनी बार मसाला डालते हैं','आठवड्यात किती वेळा मसाला वापरता'],'type="number" min="1" max="1000" required value="5"')+
  field('grams',['Grams per person per use','प्रति व्यक्ति हर बार ग्राम','प्रत्येक वेळी प्रति व्यक्ती ग्रॅम'],'type="number" required min="0.01" max="100" step=".01" value="1"')+
  '</div><button class="cta">'+tr('Calculate','गणना करें','हिशेब करा')+'</button><p id="plan" class="message" role="status"></p><div class="planActions"><button id="addPlan" class="cta" type="button" hidden>'+tr('Add to cart','कार्ट में डालें','कार्टमध्ये ठेवा')+'</button><a id="recommended" class="textLink" hidden></a></div><p id="planStatus" role="status"></p></form>'+
  block(['Refill reminder','दोबारा खरीदने की याद','पुन्हा घेण्याची आठवण'],['Pick a date and import the file into your calendar. Only your calendar manages the reminder.','तारीख चुनकर फ़ाइल अपने कैलेंडर में जोड़ें। केवल आपका कैलेंडर याद दिलाता है।','तारीख निवडा आणि फाइल कॅलेंडरमध्ये जोडा. केवळ तुमचे कॅलेंडर आठवण करून देईल.'])+
  '<form id="refill" action="./" method="get"><div class="formGrid">'+field('day',['Reminder date','तारीख','तारीख'],'type="date" required')+'</div><button class="cta">'+tr('Download reminder','रिमाइंडर डाउनलोड करें','आठवण डाउनलोड करा')+'</button></form>','finder');
const recipes=require('./recipes.cjs');
page('kitchen',labels.kitchen,'Simple Indian cooking ideas with homemade garam masala for Nagpur kitchens.',
  intro(['Everyday meal ideas. Adjust spices to taste and check the ingredient label before cooking.','रोज़ के खाने के सुझाव। स्वादानुसार मसाला डालें और पहले लेबल जाँचें।','रोजच्या जेवणासाठी कल्पना. चवीनुसार मसाला घाला आणि आधी लेबल पाहा.'])+
  recipes.map(([slug,title,serves,steps,size])=>`<details id="${slug}"><summary>${tr(...title)}</summary>
  ${para('About '+serves+' servings','लगभग '+serves+' लोगों के लिए','अंदाजे '+serves+' जणांसाठी')}
  <ol>${steps.map(step=>'<li>'+tr(...step)+'</li>').join('')}</ol>
  <div class="actions">${link('../#pack-'+size,['Try '+size+' g',size+' ग्राम आज़माएँ',size+' ग्रॅम वापरा'])}
  <a class="textLink recipeShare" href="${chat}">${tr('Share recipe','रेसिपी शेयर करें','पाककृती शेअर करा')} ↗</a></div></details>`).join('')+link('../guide/',labels.guide),'kitchen');
module.exports=pages;
