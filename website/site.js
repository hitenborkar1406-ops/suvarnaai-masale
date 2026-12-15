const businessPhone = Store.config.phone;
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
const config=Store.config;
const packs=config.packs;
const locales=['en','hi','mr'];
Object.assign(translations.en,{
  lead:'The garam masala my friends loved in my school tiffin, made by my mum Suvarna in Nagpur.',
  prices:'Packs & prices', view:'View packs', from:'From', faq:'FAQs', contact:'Enquire',
  bulk:'Bulk & shop enquiries', sub:'One family recipe, three pack sizes. Select the quantities you’d like to try.',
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
  bulk:'घाऊक दर विचारा',sub:'एकच घरगुती मसाला, तीन आकारांत. तुम्हाला किती पाकिटे हवी आहेत ते निवडा.',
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
  bulk:'थोक भाव पूछें', sub:'एक ही घरेलू मसाला, तीन साइज़ में। अपनी ज़रूरत के हिसाब से पैकेट चुनें।',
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

Object.assign(translations.en,{
  shipping:'Delivery', shipTitle:'Delivery, pickup or enquiry', review:'Review options',
  illustration:'AI illustration · Product appearance may vary', packLine:'One blend', offer:'Same weight for less', save:'Switch and save', lowest:'Lowest price per 100 g',
  confirm:'Ask about prices', retail:'Retail estimate', ingredientRequest:'Ask for ingredients and allergen details',
  ingredientLine:'Please share the ingredients, allergen information and details of any shared grinding equipment.',
  imageAlt:'Garam masala in a brass bowl beside a school tiffin',
  intro:'Serving Nagpur. Choose delivery or pickup, or ask about a sample or wholesale rates without entering an address.',
  choose:'How would you like to get your masala?', delivery:'Delivery',pickup:'Pickup',askOnly:'Enquiry only',
  deliveryHelp:'Local delivery in Nagpur. We’ll confirm your PIN code, delivery fee and arrival time on WhatsApp before you pay.',
  pickupHelp:'Collect in Nagpur by arrangement. We’ll share the pickup address and agree on a time with you on WhatsApp before you travel.',
  askHelp:'Just checking prices or availability? No address or phone number is needed here.',
  recipient:'Contact details',clearFields:'Clear details', fullName:'Full name',mobile:'Mobile number',addressTitle:'Shipping address',
  street:'Flat or house number, building and street',area:'Area or locality',pin:'PIN code',landmark:'Landmark (optional)',city:'Nagpur, Maharashtra',
  instructions:'Notes or special requests (optional)',buyer:'Who is this for?',summary:'Order summary',preview:'Review WhatsApp message',
  fee:'Delivery fee',arrange:'Confirm in chat',pickupAt:'Pickup in Nagpur',byTime:'By arrangement',
  noPacks:'Select a pack above, or ask for a sample or quote here.',sampleOnly:'Sample request',quoteOnly:'Price enquiry',
  estimate:'We’ll confirm availability, timing, payment options and your final total on WhatsApp. Opening a chat does not place an order.',
  privacy:'WhatsApp receives the details shown above when you open the chat. Review them and tap Send. This site does not save your address.',
  required:'Please complete the highlighted fields.',needPack:'Choose a pack or request a sample. For a quote, select Enquiry only.',
  nameError:'Enter your name.', mobileError:'Enter a 10-digit Indian mobile number.', streetError:'Enter your building or house number and street.',areaError:'Enter your locality.',pinError:'Enter a 6-digit PIN code.',
  request:'I’d like to order SuvarnAai Garam Masala.',address:'Address',near:'Landmark',notes:'Notes',
  deliveryEnd:'Please confirm availability, the delivery fee, expected arrival and final price.',pickupEnd:'Please confirm the pickup address, time and final price.',
  support:'Customer care',chat:'Chat on WhatsApp',
  f3:'Where do you deliver?',r3:'We currently serve Nagpur. Share your area or PIN code to check availability, timing and the fee. For pickup, we’ll send the address in chat.',
  f5:'How do I pay?',r5:'We’ll agree on the total and payment method with you on WhatsApp. This website does not collect payments or card details.',
  f6:'Can I change an order or report an issue?',r6:'Call us or reply in the same WhatsApp chat as soon as possible. For a damaged or incorrect pack, include a photo and the batch number if available.',
  f7:'Who receives my details?',r7:'This website builds the message on your device. Opening WhatsApp passes the draft to WhatsApp. Tap Send to share it with SuvarnAai. If you use Copy or Share, check the recipient before sending.'
});
Object.assign(translations.mr,{
  shipping:'वितरण',shipTitle:'घरपोच सेवा, पिकअप किंवा चौकशी',review:'पर्याय पाहा',
  illustration:'एआयने तयार केलेले चित्र · प्रत्यक्ष मसाला वेगळा दिसू शकतो', packLine:'एकच मसाला', offer:'तेवढेच वजन, कमी किंमत', save:'पाकिटे बदलून बचत करा', lowest:'प्रति 100 ग्रॅम सर्वात कमी दर',
  confirm:'दर विचारा', retail:'अंदाजे किरकोळ किंमत', ingredientRequest:'घटक आणि अ‍ॅलर्जीबद्दल माहिती मागवा',
  ingredientLine:'कृपया घटक, अ‍ॅलर्जी होऊ शकणारे पदार्थ आणि त्याच यंत्रावर इतर काय दळले जाते ते कळवा.',
  imageAlt:'शाळेच्या डब्याजवळ पितळेच्या वाटीत गरम मसाला',
  intro:'नागपूरमध्ये घरपोच सेवा किंवा स्वतः येऊन घेण्याचा पर्याय निवडा. नमुना किंवा घाऊक दर विचारण्यासाठी पत्ता आवश्यक नाही.',
  choose:'मसाला कसा घ्यायचा आहे?',delivery:'घरपोच',pickup:'पिकअप',askOnly:'फक्त चौकशी',
  deliveryHelp:'आम्ही तुमच्या पिन कोडवर सेवा उपलब्ध आहे का ते तपासून शुल्क व वेळ WhatsApp वर कळवू.',
  pickupHelp:'स्वतः येऊन घेण्यासाठी नागपूरमधील पत्ता आणि वेळ आधी WhatsApp वर ठरवा.',
  askHelp:'दर किंवा उपलब्धता विचारण्यासाठी इथे पत्ता किंवा फोन नंबर देण्याची गरज नाही.',
  recipient:'संपर्क तपशील',clearFields:'तपशील पुसा',fullName:'पूर्ण नाव',mobile:'मोबाईल क्रमांक',addressTitle:'घरपोच वितरणाचा पत्ता',
  street:'घर किंवा फ्लॅट क्रमांक, इमारत आणि रस्ता',area:'परिसर किंवा वस्ती',pin:'पिन कोड',landmark:'जवळची खूण (ऐच्छिक)',city:'नागपूर, महाराष्ट्र',
  instructions:'इतर सूचना (ऐच्छिक)',buyer:'मसाला कोणासाठी हवा आहे?',summary:'ऑर्डरचा तपशील',preview:'WhatsApp संदेश तपासा',
  fee:'घरपोच सेवेचे शुल्क',arrange:'चॅटमध्ये कळवू',pickupAt:'नागपूरमध्ये पिकअप',byTime:'वेळ ठरवून',
  noPacks:'वर पाकीट निवडा किंवा इथे नमुना किंवा दर विचारा.',sampleOnly:'नमुन्याची विनंती',quoteOnly:'दराची चौकशी',
  estimate:'उपलब्धता, वेळ, पैसे देण्याची पद्धत आणि अंतिम रक्कम WhatsApp वर ठरवू. फक्त चॅट उघडल्याने ऑर्डर नोंदवली जात नाही.',
  privacy:'चॅट उघडल्यावर वरील माहिती WhatsApp कडे जाते. संदेश तपासून पाठवा. ही वेबसाइट तुमचा पत्ता जतन करत नाही.',
  required:'कृपया दाखवलेली माहिती पूर्ण भरा.',needPack:'पाकीट निवडा किंवा नमुना मागा. दर विचारण्यासाठी ‘फक्त चौकशी’ निवडा.',
  nameError:'कृपया नाव लिहा.',mobileError:'१० अंकी भारतीय मोबाईल क्रमांक लिहा.',streetError:'घर क्रमांक व रस्त्याचे नाव लिहा.',areaError:'परिसराचे नाव लिहा.',pinError:'६ अंकी पिन कोड लिहा.',
  request:'मला सुवर्णाई गरम मसाला मागवायचा आहे.',address:'पत्ता',near:'जवळची खूण',notes:'सूचना',
  deliveryEnd:'कृपया उपलब्धता, घरपोच सेवेचे शुल्क, वेळ आणि अंतिम किंमत कळवा.',pickupEnd:'कृपया पिकअपचा पत्ता, वेळ आणि अंतिम किंमत कळवा.',
  support:'ग्राहक सेवा',chat:'WhatsApp वर बोला',
  f3:'घरपोच सेवा कुठे उपलब्ध आहे?',r3:'सध्या आम्ही नागपूरमध्ये सेवा देतो. तुमचा परिसर किंवा पिन कोड कळवा. आम्ही वेळ आणि शुल्क सांगू. स्वतः येऊन घ्यायचे असल्यास पत्ता चॅटमध्ये पाठवू.',
  f5:'पैसे कसे द्यायचे?',r5:'अंतिम रक्कम आणि पैसे देण्याची पद्धत WhatsApp वर ठरवू. इथे पैसे घेतले जात नाहीत किंवा कार्डची माहिती मागितली जात नाही.',
  f6:'ऑर्डर बदलायची असल्यास किंवा काही अडचण आल्यास काय करावे?',r6:'शक्य तितक्या लवकर फोन करा किंवा त्याच WhatsApp चॅटमध्ये कळवा. चुकीचे किंवा खराब पाकीट मिळाल्यास त्याचा फोटो व उपलब्ध असल्यास बॅच क्रमांक पाठवा.',
  f7:'माझी माहिती कोणाला मिळते?',r7:'संदेश तुमच्या उपकरणावर तयार होतो. चॅट उघडल्यावर तो WhatsApp कडे जातो. तुम्ही पाठवल्यावर तो सुवर्णाईला मिळतो. कॉपी किंवा शेअर करताना कोणाला पाठवत आहात ते तपासा.'
});
Object.assign(translations.hi,{
  shipping:'डिलीवरी',shipTitle:'डिलीवरी, पिकअप या पूछताछ',review:'विकल्प देखें',
  illustration:'एआई से बना चित्र · असली मसाला अलग दिख सकता है', packLine:'एक ही मसाला', offer:'उतना ही वज़न, कम कीमत', save:'पैक बदलकर बचाएँ', lowest:'प्रति 100 ग्राम सबसे कम कीमत',
  confirm:'भाव पूछें', retail:'अनुमानित खुदरा कीमत', ingredientRequest:'सामग्री और एलर्जी की जानकारी माँगें',
  ingredientLine:'कृपया सामग्री, एलर्जी पैदा करने वाली चीज़ों और उसी चक्की में पिसने वाले दूसरे पदार्थों की जानकारी दें।',
  imageAlt:'स्कूल के टिफ़िन के पास पीतल की कटोरी में गरम मसाला',
  intro:'नागपुर में होम डिलीवरी या पिकअप चुनें। बिना पता दिए सैंपल या थोक भाव के बारे में भी पूछ सकते हैं।',
  choose:'आप मसाला कैसे लेना चाहेंगे?',delivery:'डिलीवरी',pickup:'पिकअप',askOnly:'सिर्फ़ पूछताछ',
  deliveryHelp:'आपके पिन कोड पर डिलीवरी की उपलब्धता, शुल्क और समय की पुष्टि हम भुगतान से पहले WhatsApp पर करेंगे।',
  pickupHelp:'खुद लेने आने से पहले नागपुर में पिकअप का पता और समय WhatsApp पर तय करें।',
  askHelp:'भाव या उपलब्धता पूछने के लिए यहाँ पता या मोबाइल नंबर देने की ज़रूरत नहीं है।',
  recipient:'संपर्क विवरण',clearFields:'जानकारी मिटाएँ',fullName:'पूरा नाम',mobile:'मोबाइल नंबर',addressTitle:'डिलीवरी का पता',
  street:'घर या फ़्लैट नंबर, इमारत और सड़क',area:'इलाका या मोहल्ला',pin:'पिन कोड',landmark:'पास की पहचान (वैकल्पिक)',city:'नागपुर, महाराष्ट्र',
  instructions:'अन्य निर्देश (वैकल्पिक)',buyer:'मसाला किसके लिए है?',summary:'ऑर्डर का विवरण',preview:'WhatsApp संदेश देखें',
  fee:'डिलीवरी शुल्क',arrange:'चैट में पुष्टि होगी',pickupAt:'नागपुर में पिकअप',byTime:'समय तय करके',
  noPacks:'ऊपर पैकेट चुनें या यहाँ सैंपल या भाव के बारे में पूछें।',sampleOnly:'सैंपल का अनुरोध',quoteOnly:'कीमत की पूछताछ',
  estimate:'उपलब्धता, समय, भुगतान का तरीका और अंतिम रकम WhatsApp पर तय करेंगे। सिर्फ़ चैट खोलने से ऑर्डर दर्ज नहीं होता।',
  privacy:'चैट खोलने पर ऊपर दी गई जानकारी WhatsApp को मिलती है। संदेश जाँचकर भेजें। यह वेबसाइट आपका पता सेव नहीं करती।',
  required:'कृपया चिह्नित जानकारी भरें।',needPack:'पैकेट चुनें या सैंपल माँगें। भाव के लिए “सिर्फ़ पूछताछ” चुनें।',
  nameError:'अपना नाम लिखें।',mobileError:'भारत का 10 अंकों वाला मोबाइल नंबर लिखें।',streetError:'घर नंबर और सड़क का नाम लिखें।',areaError:'अपने इलाके का नाम लिखें।',pinError:'6 अंकों का पिन कोड लिखें।',
  request:'मुझे सुवर्णाई गरम मसाला मँगवाना है।',address:'पता',near:'पास की पहचान',notes:'निर्देश',
  deliveryEnd:'कृपया उपलब्धता, डिलीवरी शुल्क, समय और अंतिम कीमत बताइए।',pickupEnd:'कृपया पिकअप का पता, समय और अंतिम कीमत बताइए।',
  support:'ग्राहक सेवा',chat:'WhatsApp पर बात करें',
  f3:'डिलीवरी कहाँ होती है?',r3:'फ़िलहाल हम नागपुर में सेवा देते हैं। अपना इलाका या पिन कोड बताइए ताकि हम डिलीवरी का समय और शुल्क बता सकें। पिकअप का पता चैट में भेजेंगे।',
  f5:'भुगतान कैसे करूँ?',r5:'अंतिम रकम और भुगतान का तरीका हम WhatsApp पर तय करेंगे। यह वेबसाइट भुगतान या कार्ड की जानकारी नहीं लेती।',
  f6:'ऑर्डर में बदलाव या शिकायत कैसे करूँ?',r6:'जल्द से जल्द कॉल करें या उसी WhatsApp चैट में जवाब दें। गलत या क्षतिग्रस्त पैकेट के लिए फ़ोटो और उपलब्ध हो तो बैच नंबर भेजें।',
  f7:'मेरी जानकारी किसे मिलती है?',r7:'संदेश आपके डिवाइस पर तैयार होता है। चैट खोलने पर ड्राफ़्ट WhatsApp को मिलता है। भेजने पर वह सुवर्णाई तक पहुँचता है। कॉपी या शेयर करते समय पाने वाले का नाम जाँचें।'
});

for(const [key,values] of Object.entries(checkoutCopy)){
  locales.forEach((id,i)=>translations[id][key]=values[i]);
}
const $ = s => document.querySelector(s);
const options = [...document.querySelectorAll('.options button')];
const qty = Store.cart();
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

const methods = ['delivery','pickup','ask'];
const contactKeys = ['fullName','mobile'];
const addressKeys = ['street','area','pin','landmark'];
const inputs = [...contactKeys,...addressKeys,'instructions'];
const activeKeys = () => method === 'ask' ? [] : method === 'pickup' ? contactKeys : [...contactKeys,...addressKeys];
const readField = id => ($('#'+id).value || '').trim().replace(/\s+/g,' ');
const normalizePhone = Store.phone;
const pinCode = () => Store.pin(readField('pin'));
let method = 'ask', showErrors = false, lastCart;
const notesByMethod = {delivery:'',pickup:'',ask:''};
function errors(){
  const issues = {};
  if(method === 'ask') return issues;
  if(!/\p{L}/u.test(readField('fullName'))) issues.fullName=t.nameError;
  if(!/^[6-9][0-9]{9}$/.test(normalizePhone(readField('mobile')))) issues.mobile=t.mobileError;
  if(method === 'delivery'){
    if(readField('street').length<3 || !/[\p{L}\p{N}]/u.test(readField('street'))) issues.street=t.streetError;
    if(!/\p{L}/u.test(readField('area'))) issues.area=t.areaError;
    if(!Store.validPin(pinCode())) issues.pin=t.pinError;
    else if(Store.area(pinCode())==='outside')issues.pin=t.outside;
  }
  return issues;
}
function paintErrors(focus=false){
  const issues=errors();
  const missing = method!=='ask' && !qty.some(Boolean) && !$('#sample').checked;
  for(const key of [...contactKeys,'street','area','pin']){
    const error=showErrors && issues[key];
    $('#'+key+'Error').textContent=error||'';
    $('#'+key).setAttribute('aria-describedby',error?key+'Error':'');
    $('#'+key).setAttribute('aria-invalid',String(Boolean(error)));
  }
  const first=Object.keys(issues)[0];
  $('#validation').hidden=!showErrors || !(missing||first);
  $('#validation').textContent=missing?t.needPack:first?t.required:'';
  if (focus && missing) $('#plus0').focus();
  else if (focus && first) $('#'+first).focus();
  return !(first || missing);
}
function setMethod(value){
  notesByMethod[method]=$('#instructions').value;
  method=value;
  payments();
  $('#instructions').value=notesByMethod[method];
  showErrors=false;
  update();
}
function details(lines){
  const active=activeKeys();
  methods.forEach(id=>$('#'+id).checked=method===id);
  $('#recipient').hidden=method==='ask';
  $('#addressFields').hidden=method!=='delivery';
  $('#methodHelp').textContent=t[method+'Help'];
  for(const id of [...contactKeys,...addressKeys]) $('#'+id).disabled=!active.includes(id);
  lines.push(t[method==='ask'?'askOnly':method]);
  if (method!=='ask'){
    if(readField('fullName'))lines.push(t.fullName+' — '+readField('fullName'));
    if(readField('mobile'))lines.push(t.mobile+' — +91 '+normalizePhone(readField('mobile')));
    if(method==='delivery'){
      lines.push(t.address+' — '+[readField('street'),readField('area'),t.city,pinCode()].filter(Boolean).join(', '));
      if(readField('landmark'))lines.push(t.near+' — '+readField('landmark'));
    }
  }
  if(readField('instructions'))lines.push(t.notes+' — '+readField('instructions'));
  lines.push(method==='ask'?t.end:t[method+'End']);
}
// Suggest an exact-weight alternative only. Never replace the buyer's pack sizes automatically.
function cheaperPacks(grams, total){
  const [small,medium,large]=packs;
  let best=null;
  for(let l=0;l<=99 && l*large.grams<=grams;l++){
    const rest=grams-l*large.grams;
    for(let m=0;m<=99 && m*medium.grams<=rest;m++){
      const n=(rest-m*medium.grams)/small.grams;
      if(!Number.isInteger(n) || n>99)continue;
      const cost=n*small.price+m*medium.price+l*large.price;
      if((n&&!small.enabled)||(m&&!medium.enabled)||(l&&!large.enabled))continue;
      if(cost<total && (!best || cost<best.cost))best={counts:[n,m,l],cost};
    }
  }
  return best;
}
let alternative;
function showAlternative(grams,total){
  alternative=grams ? cheaperPacks(grams,total) : null;
  $('#saving').hidden=!alternative;
  if(!alternative)return;
  const packList=alternative.counts.map((n,i)=>n ? n+' × '+weight(packs[i].grams) : '').filter(Boolean);
  $('#suggestion').textContent=t.offer+' · '+packList.join(' + ')+' — '+rupees(alternative.cost);
  $('#swap').textContent=t.save+' '+rupees(total-alternative.cost);
}
function change(i,amount){
  qty[i]=packs[i].enabled?Math.max(0,Math.min(99,qty[i]+amount)):0;
  update();
  $('#cartStatus').textContent=qty[i]===99?t.limit:weight(packs[i].grams)+' × '+qty[i]+' · '+$('#cost').textContent;
}
function cartRows(count){
  $('#empty').hidden=!!count;
  $('#basketTools').hidden=$('#checkout').hidden=!count;
  $('#basketRows').innerHTML=packs.map((pack,i)=>qty[i]?`
    <div class="cartRow"><div><strong>${weight(pack.grams)} · ${rupees(pack.price*qty[i])}</strong>
    <button class="plain" id="delete${i}" aria-label="${t.removeItem} ${weight(pack.grams)}">${t.removeItem}</button></div>
    <div class="counter"><button id="less${i}" aria-label="${t.remove} ${weight(pack.grams)}">−</button>
    <output>${qty[i]}</output><button id="more${i}" aria-label="${t.add} ${weight(pack.grams)}" ${qty[i]===99?'disabled':''}>+</button></div></div>`:'').join('');
  qty.forEach((n,i)=>{
    if(!n)return;
    for(const [key,delta] of [['delete',-n],['less',-1],['more',1]]){
      $('#'+key+i).onclick=()=>{
        change(i,delta);
        $(qty[i]?'#'+(qty[i]===99?'less':key)+i:'#cart').focus();
      };
    }
  });
}
function pinMessage(){
  const code=pinCode(),state=Store.area(code);
  const zone=config.zones[code];
  return [state==='invalid'?t.pinError:t[state],state==='served'?
    (zone.fee==null?t.arrange:rupees(zone.fee)):null, state==='served'?zone.eta?.[locales.indexOf(lang)]:null].filter(Boolean).join(' · ');
}
function billing(total,lines){
  const coupon=readField('coupon').toUpperCase();
  const bill=Store.quote(total,method,pinCode(),coupon);
  const notes=[];
  $('#couponStatus').textContent=coupon?(bill.eligible?t.discount+' −'+rupees(bill.discount):t.wrong):'';
  $('#cartNet').textContent=rupees(bill.net);
  $('#paymentBlock').hidden=method==='ask';
  $('#feeText').textContent=method==='pickup'?t.byTime:bill.fee===null?t.arrange:rupees(bill.fee);
  $('#pinStatus').textContent=Store.validPin(pinCode())?pinMessage():'';
  if(total){
    if(bill.eligible) notes.push(t.discount+' '+coupon+' −'+rupees(bill.discount));
    if(method==='delivery'&&bill.fee!==null)notes.push(t.fee+' '+rupees(bill.fee));
    if(bill.total!==null)notes.push(t.grand+' '+rupees(bill.total));
    else {
      if(bill.discount)notes.push(t.total+' '+rupees(bill.net));
      notes.push(t.awaiting);
    }
  }
  if(method!=='ask')notes.push(t.pref+' — '+paymentName($('#payment').value));
  $('#breakdown').textContent=notes.join(' · ');
  lines.push(...notes);
}
function paymentName(key){return key==='cash'?t.cash:key==='upi'?t.upi:t.arrange}
function payments(){
  const el=$('#payment'),prev=el.value;
  const allowed=config.payments.filter(k=>k!=='cash'||method==='delivery');
  el.innerHTML=allowed.map(k=>`<option value="${k}">${paymentName(k)}</option>`).join('');
  el.value=allowed.includes(prev)?prev:allowed[0];
}
function update(){
  let total=0,grams=0;
  const count=qty.reduce((sum,n)=>sum+n,0);
  const lines=[count && method!=='ask' && mode===0 ? t.request : t.hello[mode]];
  const cartKey=[lang,method,$('#sample').checked,...qty].join('|');
  const rows=[];
  packs.forEach((pack,i)=>{
    const n=qty[i];
    $('#count'+i).textContent=n;
    $('#minus'+i).disabled=n===0;
    $('#plus'+i).disabled=n>=99;
    if(!n)return;
    total+=pack.price*n;
    grams+=pack.grams*n;
    lines.push(n+' × '+weight(pack.grams)+' — '+rupees(pack.price*n));
    if(lastCart!==cartKey)rows.push(`<div class="productRow">${pouch(pack,'summary'+i)}
      <div class="itemName">${t.a} ${t.b}<small>${n} × ${weight(pack.grams)} · ${rupees(pack.price)}</small></div>
      <strong>${rupees(pack.price*n)}</strong></div>`);
  });
  $('#bagCount').textContent=count;
  const hasRequest=count || $('#sample').checked;
  $('.bag').href='#cart';
  $('#bagLabel').textContent=t.cart;
  $('#continue').textContent=count?t.cart:t.confirm;
  $('#continue').href=count?'#cart':'#shipping';
  $('#cost').textContent=grams?rupees(total)+' · '+weight(grams):rupees(0);
  const totalLabel=mode===0?t.total:t.retail;
  $('#totalLabel').textContent=totalLabel;
  if(grams)lines.push(totalLabel+' — '+rupees(total));
  if($('#ingredients').checked)lines.push(t.ingredientLine);
  if($('#sample').checked){
    lines.push(t.sampleLine+(config.sample.price==null?'':' '+rupees(config.sample.price)+' · '+t.arrange));
    rows.push('<div class="productRow">'+t.sampleOnly+'</div>');
  }
  if(!grams && !rows.length && method==='ask')rows.push('<div class="productRow">'+t.quoteOnly+'</div>');
  if(lastCart!==cartKey){
    showAlternative(grams,total);
    cartRows(count);
    Store.persist(qty);
    $('#items').innerHTML=rows.join('');
    lastCart=cartKey;
  }
  $('#subtotal').textContent=rupees(total);
  $('#estimate').hidden=!grams;
  $('#feeLabel').textContent=method==='pickup'?t.pickupAt:t.fee;
  billing(total,lines);
  $('.minor').hidden=method==='ask';
  $('#estimateInfo').textContent=hasRequest || method==='ask' ? t.estimate : t.noPacks;
  details(lines);
  $('#msg').textContent=lines.join('\n');
  $('.status').textContent='';
  options.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===mode)));
  paintErrors();
}
function reviewDraft(){
  showErrors=true;
  update();
  if(!paintErrors(true))return null;
  return $('#msg').textContent;
}
function render(){
  lang = $('#language').value;
  document.documentElement.lang = lang;
  t = translations[lang];
  Store.save('language',lang);
  payments();
  $('#cartStatus').textContent='';
  $('#pickup').parentElement.hidden=!config.pickup;
  if(!config.sample.enabled)$('#sample').checked=false;
  $('.sample').hidden=$('#sample').parentElement.hidden=!config.sample.enabled;
  $('#sampleNote').textContent=!config.sample.enabled?'':config.sample.price===null?t.sampleAsk:t.sampleNote+' · '+rupees(config.sample.price)+' · '+t.arrange;
  $('#tradeStrip').innerHTML=config.bulkGrams.map(g=>`<a href="bulk/?grams=${g}">${g===1000?'1 kg':weight(g)} · ${t.quote} ↗</a>`).join('');
  document.querySelectorAll('[data-i]').forEach(el=>el.textContent=t[el.dataset.i]);
  $('.hero img').alt=t.imageAlt;
  document.title=t.brand+' · '+t.a+' '+t.b+' · '+t.city;
  $('#packLine').textContent=[t.packLine,...packs.map(p=>weight(p.grams))].join('  ·  ');
  const bestRate=Math.min(...packs.filter(p=>p.enabled).map(p=>p.price/p.grams));
  const lowest = rupees(Math.min(...packs.filter(p=>p.enabled).map(p=>p.price)));
  $('#from').textContent = !packs.some(p=>p.enabled)?t.sold:lang==='en' ? t.from+' '+lowest : lowest+' '+t.from;
  $('#packs').innerHTML = packs.map((pack,i)=>`
    <article class="pack" id="pack-${pack.grams}">
      <div class="art${pack.price/pack.grams===bestRate?' best':''}" style="--tint:${pack.tint}">${pack.photo?`<img src="${pack.photo}" alt="${t.a} ${t.b} ${weight(pack.grams)}" loading="lazy" width="240" height="240">`:pouch(pack,i)}
        ${pack.price/pack.grams===bestRate?'<span class="value">'+t.lowest+'</span>':''}
      </div>
      <div class="info"><h3>${t.names[i]}</h3>
        <p><strong>${weight(pack.grams)}</strong> <b>${rupees(pack.price)}</b></p>
        <small>${rupees(pack.price*100/pack.grams)} ${t.unit}</small>
        <p class="packDesc">${t.desc[i]}</p>
        <div class="counter" ${pack.enabled?'':'hidden'}>
          <button id="minus${i}" aria-label="${t.remove} · ${weight(pack.grams)}">−</button>
          <output id="count${i}" aria-label="${weight(pack.grams)}">0</output>
          <button id="plus${i}" aria-label="${t.add} · ${weight(pack.grams)}">+</button>
        </div>
        <div class="purchase" ${pack.enabled?'':'hidden'}>
          <button class="cta" id="add${i}">${t.addCart}</button>
          <a id="buy${i}" href="#shipping">${t.buy}</a>
        </div>
        ${pack.enabled?'':'<strong>'+t.sold+'</strong>'}
        <details><summary>${t.details}</summary><p>${t.care}</p><p>${[config.ingredients,config.allergens].map(v=>v?.[locales.indexOf(lang)]).filter(Boolean).join(' ')||t.r4}</p>
        <a href="https://wa.me/?text=${encodeURIComponent(t.brand+' · '+t.a+' '+t.b+' · '+weight(pack.grams)+' · '+rupees(pack.price)+' '+Store.shareURL('#pack-'+pack.grams))}">${t.sharePack} ↗</a></details>
      </div>
    </article>`).join('');
  packs.forEach((_,i)=>{
    $('#plus'+i).onclick=$('#add'+i).onclick=()=>change(i,1);
    $('#minus'+i).onclick=()=>change(i,-1);
    $('#buy'+i).onclick=()=>{
      if(!qty[i])change(i,1);
      mode=0;
      if(method==='ask')setMethod('delivery');else update();
    };
  });
  update();
}
$('#number').textContent = $('#footPhone').textContent = displayPhone;
$('#phone').href = $('#footPhone').href = 'tel:+' + businessPhone;
$('#language').onchange=render;
$('#checkPin').onclick=()=>{$('#pinStatus').textContent=pinMessage()};
$('#coupon').oninput=$('#payment').onchange=update;
$('#emptyCart').onclick=()=>{
  qty.fill(0);
  $('#coupon').value='';
  update();
  $('#cart').focus();
};
$('#checkout').onclick=()=>{if(method==='ask' && mode===0)setMethod('delivery')};
options.forEach((el,i)=>el.onclick=()=>{mode=i;update()});
$('#chat').href='https://wa.me/'+businessPhone;
methods.forEach(id=>$('#'+id).onchange=()=>setMethod(id));
for(const id of inputs)$('#'+id).oninput=update;
$('#clearFields').onclick=()=>{
  for(const id of inputs)$('#'+id).value='';
  for(const key of methods) notesByMethod[key]='';
  showErrors=false;
  update();
  $(method==='ask'?'#instructions':'#fullName').focus();
};
$('#swap').onclick=()=>{
  if(!alternative)return;
  alternative.counts.forEach((n,i)=>qty[i]=n);
  update();
  $('#continue').focus();
};
$('#continue').onclick=()=>{
  if(!qty.some(Boolean) && !$('#sample').checked)setMethod('ask');
};
$('.bulk').onclick=()=>{if($('.bulk').getAttribute?.('href')==='bulk/')return;mode=1;setMethod('ask')};
$('.sample').onclick=()=>{if($('.sample').getAttribute?.('href')==='samples/')return;$('#sample').checked=true;setMethod('ask')};
$('#sample').onchange=update;
$('#ingredients').onchange=update;
$('#whatsapp').onclick=()=>{
  const draft=reviewDraft();
  if(!draft)return;
  window.open('https://wa.me/'+businessPhone+'?text='+encodeURIComponent(draft),'_blank','noopener,noreferrer');
};
$('#copy').onclick=async()=>{
  const draft=reviewDraft();
  if(!draft)return;
  try{
    await navigator.clipboard.writeText(draft);
    $('.status').textContent=t.ok;
  }catch{
    $('#messagePreview').open=true;
    const range=document.createRange();
    range.selectNodeContents($('#msg'));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $('.status').textContent=t.fail;
  }
};
$('#share').hidden=typeof navigator.share!=='function';
$('#share').onclick=async()=>{
  const draft=reviewDraft();
  if(!draft)return;
  try{await navigator.share({text:draft})}
  catch(error){if(error.name!=='AbortError'){$('#messagePreview').open=true;$('.status').textContent=t.fail}}
};
$('#sun').setAttribute('d',Array.from({length:48},(_,i)=>{
  const a=i*Math.PI/24,r=i%2?71:80;
  return (i?'L':'M')+(80+Math.cos(a)*r)+' '+(80+Math.sin(a)*r)
}).join('')+'Z');
if(typeof location!=='undefined'){
  const code=new URLSearchParams(location.search).get('ref');
  if(code && code===config.referral && Object.hasOwn(config.discounts,code))$('#coupon').value=code;
}
const savedLanguage=Store.read('language','en');
$('#language').value=locales.includes(savedLanguage)?savedLanguage:'en';
render();
document.body.classList.remove('loading');
