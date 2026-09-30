from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'docs'
OUT.mkdir(exist_ok=True)
im = Image.new('RGB', (2200, 1550), 'white')
d = ImageDraw.Draw(im)
font_dir = Path('C:/Windows/Fonts')
def font(size, bold=False):
    return ImageFont.truetype(str(font_dir / ('arialbd.ttf' if bold else 'arial.ttf')), size)
title, heading, body, small = font(38, True), font(26, True), font(23), font(21)
W, HEADER, ROW = 560, 52, 37
boxes = {}
def box(name, x, y, fields):
    h = HEADER + ROW * len(fields)
    boxes[name] = (x, y, h, fields)
    d.rectangle((x, y, x+W, y+h), fill='white', outline='#778b95', width=2)
    d.rectangle((x+1, y+1, x+W-1, y+HEADER), fill='#e0f0e8')
    d.text((x+18, y+11), name, fill='#154c38', font=heading)
    for i, (key, typ) in enumerate(fields):
        yy = y + HEADER + ROW*i
        if i % 2 == 0:
            d.rectangle((x+2, yy, x+W-2, yy+ROW), fill='#f0f2f3')
        d.text((x+18, yy+6), key, fill='#172d38', font=body)
        d.text((x+W-18, yy+6), typ, fill='#53656e', font=body, anchor='ra')
def point(name, field, side):
    x,y,h,fields=boxes[name]
    idx = [f[0] for f in fields].index(field)
    return (x if side=='left' else x+W, y+HEADER+ROW*idx+ROW//2)
def edge(points, dashed=False):
    color = '#396ab5' if dashed else '#16844d'
    for a,b in zip(points,points[1:]):
        if dashed:
            length = ((b[0]-a[0])**2+(b[1]-a[1])**2)**.5
            for s in range(0,int(length),17):
                t=min(s+10,length)
                d.line((a[0]+(b[0]-a[0])*s/length,a[1]+(b[1]-a[1])*s/length,a[0]+(b[0]-a[0])*t/length,a[1]+(b[1]-a[1])*t/length),fill=color,width=3)
        else:
            d.line((a,b),fill=color,width=3)
    for x,y in (points[0],points[-1]):
        d.ellipse((x-5,y-5,x+5,y+5),fill=color)

box('users',55,150,[('_id','ObjectId'),('firstName','String'),('lastName','String'),('email','String · unique'),('passwordHash','String'),('role','String'),('banned','Boolean'),('emailVerified','Boolean'),('alertPreferences','Array<Object>'),('createdAt / updatedAt','Date')])
box('posts',820,150,[('_id','ObjectId'),('authorEmail','String'),('title','String'),('category','String'),('location','String'),('content','String'),('price','Number'),('images','Array<String>'),('status','String'),('reviewedBy','String'),('reportCount','Number'),('createdAt / updatedAt','Date')])
box('reports',1585,150,[('_id','ObjectId'),('postId','ObjectId → Post'),('reporterEmail','String · optional'),('reason','String'),('status','String'),('reporterSource','String'),('createdAt / updatedAt','Date')])
box('auditlogs',55,780,[('_id','ObjectId'),('actorEmail','String'),('actorRole','String'),('action','String'),('targetType / targetId','String'),('details','String'),('createdAt / updatedAt','Date')])
box('notifications',820,780,[('_id','ObjectId'),('userEmail','String'),('relatedPostId','ObjectId → Post'),('type','String'),('title','String'),('message','String'),('read','Boolean'),('createdAt / updatedAt','Date')])
box('ads',1585,780,[('_id','ObjectId'),('text','String'),('imageUrl','String'),('businessName','String'),('email','String'),('adType','String'),('paymentStatus','String'),('active / featured','Boolean'),('campaignStart / campaignEnd','Date'),('createdAt / updatedAt','Date')])
box('settings',55,1160,[('_id','ObjectId'),('key','String · unique'),('aboutText','String'),('sponsorAds','Array<String>'),('customNews','Array<Object>')])

# Solid lines: explicit Mongoose references. Dashed: application email associations.
a=point('users','email','right'); b=point('posts','authorEmail','left')
edge([a,(720,a[1]),(720,b[1]),b],True)
a=point('posts','_id','right'); b=point('reports','postId','left')
edge([a,(1460,a[1]),(1460,b[1]),b])
a=point('posts','_id','right'); b=point('notifications','relatedPostId','right')
edge([a,(1430,a[1]),(1430,b[1]),b])
a=point('users','email','right'); b=point('notifications','userEmail','left')
edge([a,(675,a[1]),(675,b[1]),b],True)
a=point('users','email','left'); b=point('auditlogs','actorEmail','left')
edge([a,(25,a[1]),(25,b[1]),b],True)
a=point('users','email','right'); b=point('reports','reporterEmail','left')
edge([a,(645,a[1]),(645,710),(1510,710),(1510,b[1]),b],True)

im = im.crop((0, 125, 2175, 1420))
dest=OUT/'GjilanHub-tabelat-lidhjet.png'
im.save(dest)
print(dest)
