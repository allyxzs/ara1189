#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif (PIL, offline, deterministic)."""
import math, os
from PIL import Image, ImageDraw, ImageFont
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..")
BG=(2, 26, 25); ACC=(45, 212, 191); ACC2=(103, 232, 249); TXT=(245,247,255); MUT=(190,198,220)
def font(s):
    for p in ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf","/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"):
        if os.path.exists(p): return ImageFont.truetype(p,s)
    return ImageFont.load_default()
def rr(d,box,r,fill,outline=None): d.rounded_rectangle(box,radius=r,fill=fill,outline=outline,width=2)
def motif(d,W,H,t):
    rr(d,[W-360,70,W-50,300 if H>500 else 250],28,(45,212,191,36),(103,232,249,220))
    for i in range(9):
        bx=W-330+i*34; by=(270 if H>500 else 220)-((t*220+i*37)%180)
        d.ellipse([bx,by,bx+16,by+16],outline=(236,254,255,220),width=3)
    for (fx,fy,s) in [(W-300,150,1),(W-190,215,0.7)]:
        fx+=int(30*math.sin(t*6.28+fy)); d.ellipse([fx,fy,fx+90*s,fy+42*s],fill=(45,212,191,255))
        d.polygon([(fx+90*s,fy+21*s),(fx+122*s,fy),(fx+122*s,fy+42*s)],fill=(45,212,191,255))
        d.ellipse([fx+16*s,fy+14*s,fx+24*s,fy+22*s],fill=(4,47,46,255))
def frame(W,H,t):
    im=Image.new("RGB",(W,H),BG); d=ImageDraw.Draw(im,"RGBA")
    for i in range(7):
        rr(d,[W*0.55+i*38,-80+i*18,W*0.55+260+i*38,180+i*18],90,ACC+(14,))
    motif(d,W,H,t)
    d.text((48,42),"ARA 1189",font=font(26),fill=ACC)
    d.text((48,84),'Loneliness Plan',font=font(52 if W>800 else 34),fill=TXT)
    d.text((50,150 if W>800 else 132),'Seven small steps, one calm week — like fish finding the current',font=font(24 if W>800 else 17),fill=MUT)
    labels=['minutes/week', 'adherence', 'comfort ramp']; vals=['141', '57%', '2 → 4']
    cw=(W-130)//3
    for i,(lab,val) in enumerate(zip(labels,vals)):
        x=48+i*(cw+18); y=H-230 if W>800 else H-150
        rr(d,[x,y,x+cw,y+(150 if W>800 else 105)],26,(255,255,255,24),(255,255,255,60))
        d.text((x+22,y+20),val,font=font(42 if W>800 else 28),fill=ACC)
        d.text((x+22,y+(86 if W>800 else 62)),lab,font=font(20 if W>800 else 14),fill=MUT)
        bw=int((cw-44)*(0.35+0.55*((i+1)/3))*(0.85+0.15*math.sin(t*6.28+i)))
        rr(d,[x+22,y+(118 if W>800 else 86),x+22+bw,y+(132 if W>800 else 96)],7,ACC2+(255,))
    for i,lab in enumerate(("EN","PT","ES")):
        x=W-250+i*66; rr(d,[x,42,x+54,82],20,ACC+(255,) if i==0 else (255,255,255,28))
        d.text((x+13,52),lab,font=font(18),fill=(17,24,39) if i==0 else TXT)
    return im
def main():
    os.makedirs(os.path.join(ROOT,"assets"),exist_ok=True)
    frame(1200,760,0.25).save(os.path.join(ROOT,"assets","print.png"))
    frames=[frame(720,405,i/12) for i in range(12)]
    frames[0].save(os.path.join(ROOT,"assets","demo.gif"),save_all=True,append_images=frames[1:],duration=140,loop=0)
    print("wrote assets/print.png assets/demo.gif")
if __name__=="__main__": main()
