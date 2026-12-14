"""Build both PDFs from the repo root with Python, ReportLab, FontTools and Pillow with RAQM.
Install static fonts as in README.md. The business number comes from the website."""
from reportlab.pdfgen.canvas import Canvas
from reportlab import rl_config
rl_config.useA85 = 0
from reportlab.lib.colors import HexColor as C
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import ImageReader
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
from io import BytesIO
from reportlab.graphics.barcode.qr import QrCodeWidget
from reportlab.graphics.shapes import Drawing
from reportlab.graphics import renderPDF
import re
import os
F=Path(os.getenv("FONT_ROOT","/usr/share/fonts/truetype/artifacts"))
for k,p in [('d','dm-sans/DMSans_400Regular'),('b','dm-sans/DMSans_700Bold'),('f','fraunces/Fraunces_700Bold')]:
    fm.registerFont(TTFont(k,str(F/(p+'.ttf'))))
def dev(text,size):
    font=ImageFont.truetype(str(F/'eczar/Eczar_700Bold.ttf'),size*8)
    x,y,r,b=font.getbbox(text)
    img=Image.new('RGBA',(r-x+10,b-y+10))
    ImageDraw.Draw(img).text((5-x,5-y),text,font=font,fill='#822510')
    return ImageReader(img),img.width/8,img.height/8
red='#8c2412'; brown='#411910'; gold='#ffbd39';cream='#fff6df';line='#dabfa4'
def rect(x,y,w,h,col):
    c.setFillColor(C(col));c.rect(x,y,w,h,stroke=0,fill=1)
def txt(x,y,t,sz=11,ft='d',col=brown):
    c.setFillColor(C(col));c.setFont(ft,sz);c.drawString(x,y,t)
def rule(x,y,w,col=line):
    c.setStrokeColor(C(col));c.setLineWidth(.65);c.line(x,y,x+w,y)
phone = re.search(r"const businessPhone = '(91[0-9]{10})'",Path('website/site.js').read_text()).group(1)
chat = 'https://wa.me/' + phone
c=Canvas('print/SuvarnAai-Card.pdf',pagesize=(252,144))
c.setTitle('SuvarnAai Masale | Nagpur | 3.5 x 2 inch card')
rect(0,0,252,144,cream)
c.saveState()
p=c.beginPath();p.moveTo(166,0);p.lineTo(166,92);p.curveTo(166,125,195,144,226,144);p.lineTo(252,144);p.lineTo(252,0);p.close()
photo=BytesIO()
Image.open('website/masala.webp').convert('RGB').save(photo,format='JPEG',quality=90)
c.clipPath(p,stroke=0);c.drawImage(ImageReader(photo),134,-4,150,150);c.restoreState()
txt(11,116,'SuvarnAai',22,'f',red)
txt(12,103,'M A S A L E     /     N A G P U R',7.8,'b',red)
im,w,h=dev('आईच्या हातची सोनेरी चव',10);c.drawImage(im,11,83,w,h,mask='auto')
rule(12,75,140)
txt(11,59,'Homemade Garam Masala',10.6,'b')
txt(11,46,'Samples for homes, kitchens & shops',8.3)
txt(11,30,'CALL OR WHATSAPP',7.7,'b',red)
txt(11,12,f'+91 {phone[2:7]} {phone[7:]}',13,'b')
c.linkURL('tel:+'+phone,(10,7,153,27),relative=0)
rect(177,9,66,77,'#ffffff')
qr=QrCodeWidget(chat,barWidth=66,barHeight=66,barLevel='M',barBorder=4)
drawing=Drawing(66,66)
drawing.add(qr)
renderPDF.draw(drawing,c,177,20)
txt(185,13,'WHATSAPP',7.9,'b',red)
c.linkURL(chat,(177,9,243,86),relative=0)
c.showPage();c.save()
W,H=A4
c=Canvas('guide/Nagpur-Launch-Guide.pdf',pagesize=A4)
c.setTitle('SuvarnAai Masale | Nagpur launch guide')
def page(n,topic,title,sub):
    global y
    rect(0,H-135,W,135,red)
    txt(39,H-32,'SuvarnAai    /    NAGPUR     +     '+topic.upper(),10,'b',gold)
    txt(39,H-77,title,27,'f',cream)
    txt(40,H-107,sub,11.5,'d',cream)
    rule(40,44,515)
    txt(40,25,'SuvarnAai Masale    /    Working plan    /    13 December 2026',9,'b',red)
    txt(518,25,str(n)+'   /   4',9,'b',red)
    y=H-164
def head(t):
    global y
    txt(40,y,t,15.2,'f',red);y-=21
def para(s,sz=11.3,width=508):
    global y
    row=''
    for word in s.split():
        if fm.stringWidth(row+' '+word,'d',sz)>width:
            txt(40,y,row,sz);y-=sz*1.4;row=''
        row=(row+' '+word).lstrip()
    txt(40,y,row,sz);y-=sz*1.4+14
def table(data,ws,h=27,sz=10.5):
    global y
    for i,row in enumerate(data):
        rect(40,y-h+10,515,h,red if not i else cream if i%2 else '#fffdfa')
        x=40
        for w,s in zip(ws,row):
            f='b' if i==0 or x==40 else 'd'
            assert fm.stringWidth(s,f,sz)<w-9,(s,w)
            txt(x+7,y-h/2+6,s,sz,f,cream if not i else brown);x+=w
        y-=h
    y-=19
def links(data):
    global y
    x=40
    for label,link in data:
        w=fm.stringWidth(label,'b',10)
        if x+w>555:x=40;y-=19
        txt(x,y,label,10,'b',red);rule(x,y-2,w,red)
        c.linkURL(link,(x,y-4,x+w,y+11),relative=0);x+=w+20
    y-=23
def end():
    print('Space above footer',round(y-44))
    c.showPage()
page(1,'First customers','Would they buy a second pack?','Start in one neighbourhood near home. Keep one blend and one retail pack.')
head('First, sit down with Suvarna')
para('Ask whether she wants her name and recipe used, how much time she wants to give and what she should earn. Agree who owns the brand, who pays for supplies and who approves each batch. Keep the recipe weights private. You can run orders, deliveries and accounts around college.')
head('Start with the dish your friends remember')
para('Choose the dish that got the most compliments. At home, make two portions from one base. Use your usual shop blend in one and Suvarna’s in the other. Keep the salt, oil and portion size the same. Mark the bowls A and B, switch their order and ask which one people prefer before revealing the story.')
head('A small Nagpur pilot')
para('Complete the checks on page 2 before business production, public samples or sales. Start the trial clock when you are ready. These quantities are suggested limits, not demand forecasts.')
table([['When','People to reach','What to learn'],['Week 1','20 households, half outside friends','Who cooks with it and pays for 50 g?'],['Week 2','3 tiffin cooks and 2 restaurants','Can one dish justify the cost per plate?'],['Week 3','2 kiranas and 1 chakki','Who can sell five packs or refer a buyer?'],['Week 4 onward','First buyers near their run-out date','Who places a second paid order?']],[92,196,227],29,10.3)
head('Decide how much to make next')
para('A useful first target is 5 paying households out of 20 and 2 repeat buyers when their packs run low. Track kitchen reorders separately. If people like the sample but stop at the price, try a smaller pack. If only your mother’s dish wins, test clearer cooking instructions before changing the blend.')
head('Hold off on a permanent hire')
para('First record three consistent batches. If repeat orders exceed family capacity, pay a helper for a supervised trial. Agree on hours, pay, hygiene and confidentiality in writing. Start with packing, then let Suvarna teach the process and approve the result. Check local employment requirements.')
end()
page(2,'Food business checks','Before the first sample','Use this as a checklist. Confirm your exact kitchen, product and packaging with the authorities.')
head('Register the business activity')
para('Use FoSCoS to check your actual manufacturing premises and food category. For new applications from 1 April 2026, FSSAI’s general registration band covers annual turnover up to ₹1.5 crore. Small businesses still need registration or the appropriate licence. Check whether an outside grinder or a future online sales channel changes your requirements.')
para('Ask your Nagpur Municipal Corporation zone whether a home kitchen needs trade permission or an NOC. Ask Maharashtra Legal Metrology about manufacturer/packer registration, weighing scale verification and pack declarations. Ask a local accountant about GST and invoices for your sales model.')
head('Control each batch')
para('Keep supplier invoices and lot numbers. Reject damp, mouldy or infested spices. Use clean, dry equipment and food-contact pouches. If using a shared chakki, check cleaning, contamination risks and handling of allergens. Do not rely on roasting or smell alone to prove safety.')
para('Record the weights, roast and cooling steps, grind, final yield, date, handler and pack count. Store a sealed reference pack. Ask a qualified food laboratory about testing and shelf life for your exact blend and pouch before choosing a date. If a safety complaint arises, pause the batch, isolate stock and promptly seek food safety guidance on notification and recall.')
head('Have the label checked before you order printed pouches')
para('Review the food name, ingredient declaration, allergens, veg symbol as applicable, FSSAI logo and number, business names and addresses, net quantity, MRP, unit price where applicable, consumer care, lot code, manufacture or packing date, expiry or use-by and storage. Check nutrition rules, type size and any exemptions for your formulation. Ask separately about samples and kitchen packs.')
para('Supply required product details before a direct or online sale. Confirm the name in Class 30 using similar spellings and phonetic searches. Change the draft photo to your actual product before launch.')
head('Official starting points   /   tap to open')
links([('FoSCoS','https://foscos.fssai.gov.in/'),('2026 thresholds','https://www.fssai.gov.in/upload/advisories/2026/03/69c6a23234827order_27032026.pdf'),('Spice hygiene','https://www.fssai.gov.in/upload/uploadfiles/files/Guidance_Document_Spices_23_10_2018.pdf'),('Food labels','https://www.fssai.gov.in/food-law/regulations/amendments/labelling-display'),('NMC','https://nmcnagpur.gov.in/nmc-rts'),('Maharashtra packers','https://legalmetrology.maharashtra.gov.in/en/form/registration-of-manufacturer-packer-importer/'),('IP India search','https://tmrsearch.ipindia.gov.in/tmrpublicsearch/')])
end()
page(3,'Costing','What does one pack earn?','Illustrative rupee amounts only. Replace them with actual bills, output and retailer terms.')
head('Measure finished powder after grinding')
para('Suppose spices cost ₹560, grinding and fuel ₹60, and family labour ₹100. The finished batch weighs 1,000 g. That is ₹720 per kg, or ₹0.72 per gram. Measure the powder you actually get, even when you bought more than 1 kg of whole spices.')
table([['One 50 g pack','Direct pickup','Through a kirana'],['Consumer price at full MRP','₹65','₹65'],['Shop share, assumed 20%','₹0','₹13'],['Amount you receive','₹65','₹52'],['Masala cost at ₹0.72/g','₹36','₹36'],['Pouch and label','₹5','₹5'],['Left before other costs','₹24','₹11']],[216,142,157],27)
head('A ₹25 delivery can wipe out a ₹24 contribution')
para('Contribution means the amount available to cover remaining costs and profit. The example excludes tax effects, samples, returns, delivery, equipment and fixed costs. Offer pickup, charge delivery separately or group nearby orders on two days. Avoid a citywide promise of free delivery.')
head('Budget the samples as marketing')
para('Twenty 10 g household samples and five 30 g kitchen samples use 350 g. At ₹0.72 per gram plus an assumed ₹3 per sample pouch, that costs ₹327. At ₹24 per direct pickup pack it takes 14 paid packs just to recover those samples. In a 1 kg batch only 13 full 50 g packs remain before any retained sample or extra losses. Reserve enough stock or reduce the sample count.')
head('Set a price you can defend')
para('Check three nearby kiranas for price, pack size and actual sales. Online reference only, BigBasket listed Everest Garam Masala at ₹52 for 50 g. The example ₹65 price is a test. For a kitchen using 20 g for 40 plates at a hypothetical ₹900/kg, the spice costs ₹18 per pot or ₹0.45 per plate. Compare with their current cost and the taste at the dose they actually use.')
links([('Online comparison | Everest 50 g','https://www.bigbasket.com/pd/268012/everest-garam-masala-50-g-carton/')])
end()
page(4,'Field notes','What to ask on your first visit','Print copies. Keep completed sheets private and ask before following up on WhatsApp.')
head('For the person who cooks at home')
para('“This is the garam masala my mother Suvarna makes. Would you try it in a dish you already cook? What do you usually buy and how long does one pack last?” Ask for honest feedback after two meals. Then offer the 50 g pack at the actual price.')
head('For a tiffin service or restaurant')
para('“Which dish uses garam masala regularly? Could your cook try this in a small portion and compare it with your usual blend?” Visit outside rush hours. Note grams used, plates served and preferred pack size. Agree on the first paid quantity, delivery day and payment date before grinding more.')
head('For a kirana or chakki owner')
para('“Could we try five sealed packs for a week? I’ll write down your purchase price, MRP, payment date and how we handle unopened stock.” At a chakki, ask whether they would prefer to give interested customers your card. Track shop sales to customers separately from stock left on a shelf.')
head('Sample and order log')
table([['Buyer code','Batch / grams','Dish / comments','Paid amount','Next call'],*[[str(x).zfill(2),'','','',''] for x in range(1,7)]],[80,95,150,98,92],29,10)
head('End-of-week review')
for t in ['Samples tried  _______     First paid orders  _______     Repeat buyers  _______', 'Money received  ₹________     Money owed  ₹________     Total cash spent  ₹________', 'What would you change before the next batch?']:
    txt(40,y,t,11);y-=23
rule(40,y,515);end()
c.save()
