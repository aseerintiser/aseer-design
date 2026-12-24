import sys,subprocess
from playwright.sync_api import sync_playwright as P
a,b,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];F=30
with P() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--force-color-profile=srgb']);g=br.new_page(viewport={'width':1920,'height':1080});g.on('pageerror',lambda e:print('ERR',e))
    g.goto('http://localhost:3301/film.html');g.evaluate('window.__ready')
    enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate',str(F),'-i','-','-c:v','libx264','-preset','medium','-crf','16','-pix_fmt','yuv420p','-r',str(F),out+'.tmp.mp4'],stdin=subprocess.PIPE)
    for f in range(a,b):g.evaluate(f'__seek({f/F})');enc.stdin.write(g.screenshot(type='jpeg',quality=92))
    enc.stdin.close();print(out,enc.wait(),b-a)
subprocess.run(['mv',out+'.tmp.mp4',out+'.mp4'])
