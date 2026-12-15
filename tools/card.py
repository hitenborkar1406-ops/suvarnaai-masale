"""Generate a print PDF and matching digital card. No network requests."""
import argparse
import json
import re
import subprocess
from io import BytesIO
from pathlib import Path
from urllib.parse import urlsplit

from fontTools.ttLib import TTFont as WebFont
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
import qrcode
from PIL import Image
import zxingcpp

parser = argparse.ArgumentParser()
parser.add_argument('--site', default='')
parser.add_argument('--output', default='print')
args = parser.parse_args()
out = Path(args.output)
out.mkdir(exist_ok=True, parents=True)
phone = re.search(r"phone:'(91[0-9]{10})'", Path('website/store.js').read_text()).group(1)
site = args.site.rstrip('/')
if site:
    u = urlsplit(site)
    if u.scheme != 'https' or not u.hostname or u.username or u.query or u.fragment or not site.isascii():
        raise ValueError('Use the approved public HTTPS base URL without query or fragment')
url = site+'/card/' if site else 'https://wa.me/'+phone
for key, file in [('title', 'Fraunces_700Bold'), ('body', 'DMSans_400Regular'), ('bold', 'DMSans_700Bold')]:
    font = WebFont('website/'+file+'.woff')
    font.flavor = None
    buf = BytesIO()
    font.save(buf)
    buf.seek(0)
    pdfmetrics.registerFont(TTFont(key, buf))

pdf = out/'SuvarnAai-Card.pdf'
c = Canvas(str(pdf), pagesize=(252, 144), invariant=1)
c.setTitle('SuvarnAai Masale | Nagpur | 3.5 x 2 inches')
red, gold, cream = '#721909', '#ffcc66', '#fff6df'

def fill(colour):
    c.setFillColor(HexColor(colour))

def line(x, y, text, size, face='body', colour=cream, width=144):
    actual = pdfmetrics.stringWidth(text, face, size)
    size *= min(1, width / actual)
    if size < 6:
        raise ValueError('Use a shorter public URL on this card')
    c.setFont(face, size)
    fill(colour)
    c.drawString(x, y, text)

fill(red)
c.rect(0, 0, 252, 144, stroke=0, fill=1)
fill(cream)
c.roundRect(154, 24, 88, 102, 11, stroke=0, fill=1)
line(11, 121, 'N A G P U R    /    M A S A L E', 7.5, 'bold', gold)
line(10, 95, 'SuvarnAai', 25, 'title')
line(11, 80, 'Homemade Garam Masala', 10, 'bold', gold)
line(11, 65, 'Made by Aai. Loved around the table.', 8.2)
line(11, 51, 'Homes   /   Restaurants   /   Bulk orders', 7.5)
line(11, 30, '+91 '+phone[2:7]+' '+phone[7:], 14, 'bold')
line(11, 10, url if site else 'CALL OR WHATSAPP   •   NAGPUR', 7.4, 'bold', gold, 229)
c.linkURL('tel:+'+phone, (9, 26, 149, 45))
c.linkURL(url, (10, 6, 238, 20))
qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=4)
qr.add_data(url)
qr.make(fit=True)
matrix = qr.get_matrix()
step = 78 / len(matrix)
fill('#ffffff')
c.rect(159, 43, 78, 78, fill=1, stroke=0)
fill('#220c09')
for i,row in enumerate(matrix):
    for j,cell in enumerate(row):
        if cell:
            c.rect(159+j*step, 121-(i+1)*step, step+.02, step+.02, fill=1, stroke=0)
line(166, 31, 'SCAN TO VISIT' if site else 'SCAN TO CHAT', 8, 'bold', red, 66)
c.linkURL(url,(154,24,242,126))
c.showPage()
c.save()
png = pdf.with_suffix('.png')
subprocess.run(['pdftoppm','-png','-r','300','-singlefile',str(pdf),str(pdf.with_suffix(''))], check=True)
decoded=zxingcpp.read_barcode(Image.open(png))
if not decoded or decoded.text != url:
    raise ValueError('Rendered QR did not match its destination')
(out/'card-target.json').write_text(json.dumps({'url':url})+'\n')
print('Decoded printed card:',decoded.text)
