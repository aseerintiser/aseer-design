import sys,subprocess
from playwright.sync_api import sync_playwright as P
# the text-free card films: 4:3 for cards and 16:9 for wide places, both cut from film.html
part=int(sys.argv[1]);F=30;V=1.3
ts=[];t=15.0
while t<32.0:ts.append(t);t+=V/F
t=12.45
while t<15.0:ts.append(t);t+=V/F
half=len(ts)//2+30;rng=(0,half) if part==0 else (half,len(ts))
def s(t,a,b,x,y):
    k=min(1,max(0,(t-a)/(b-a)));k=k*k*(3-2*k);return x+(y-x)*k
def cx(t): # 4:3 window, 1440 wide
    if t<16.1:return 240
    if t<20.3:return s(t,16.1,17.1,240,20)
    if t<22:return s(t,20.3,21.15,20,240)
    if t<27.1:return s(t,22,22.7,240,480)
    return s(t,27.1,28.3,480,240) if t<28.4 else s(t,28.4,31,240,265)
JS="""t=>{__seek(t);$('#black').style.opacity=Math.max(+$('#black').style.opacity||0,t>31.4&&t<32.1?Math.min(1,(t-31.4)/.55):t<12.9?Math.max(0,1-(t-12.45)/.4):0)}"""
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--force-color-profile=srgb']);g=b.new_page(viewport={'width':1920,'height':1080})
    g.goto('http://localhost:3301/film.html');g.evaluate('window.__ready')
    g.evaluate("()=>{for(const k in T)T[k]=()=>{};LG.style.visibility='hidden';[...document.querySelectorAll('#words>*')].forEach(e=>{if(e!==Q)e.style.visibility='hidden'})}")
    def enc(o,w,h):return subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-preset','medium','-crf','14','-pix_fmt','yuv420p','-vf',f'scale={w}:{h}:flags=lanczos','-r','30',o],stdin=subprocess.PIPE)
    if len(sys.argv)>2:
        for t in map(float,sys.argv[2].split(',')):
            g.evaluate(JS,t);g.screenshot(path=f'/tmp/k-{t}.jpg',type='jpeg',quality=90,clip={'x':cx(t),'y':0,'width':1440,'height':1080});g.screenshot(path=f'/tmp/w-{t}.jpg',type='jpeg',quality=90,clip={'x':0,'y':0,'width':1920,'height':1080})
        sys.exit()
    A=enc(f'k{part}.mp4',960,720);B=enc(f'w{part}.mp4',1600,900)
    for t in ts[rng[0]:rng[1]]:
        g.evaluate(JS,t)
        A.stdin.write(g.screenshot(type='jpeg',quality=92,clip={'x':round(cx(t),2),'y':0,'width':1440,'height':1080}))
        B.stdin.write(g.screenshot(type='jpeg',quality=92,clip={'x':0,'y':0,'width':1920,'height':1080}))
    A.stdin.close();B.stdin.close();A.wait();B.wait();print('done',part,rng)
