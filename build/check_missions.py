# 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요). 직접 조작하기 전에는 미션이 판정되지 않아야 하고, 조작하면 판정돼야 한다.
import asyncio, math, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from model import EMO, SIX, PULL
from playwright.async_api import async_playwright
async def setr(page,sc,name,v):
    await page.evaluate("([sc,n,v])=>{const e=document.querySelector('#'+sc+' [name=\"'+n+'\"]');if(e.type==='checkbox'){e.checked=v;}else e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}",[sc,name,v])
async def done(page,sc): return await page.evaluate("sc=>[...document.querySelectorAll('#'+sc+' .missions li')].map(l=>l.classList.contains('done'))",sc)
PT={'smile':{'Z':1},'hold':{'Z':1,'D':0.5},'wide':{'Ri':1},'down':{'D':1}}
AGE={'yeongmi':(0.1,0,False),'doctor10':(0.3,3,True),'master':(0.9,7,True)}
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        page=await b.new_page();await page.route('**/fonts.g*/**',lambda r: r.abort())
        errs=[];page.on("pageerror",lambda e: errs.append(str(e)))
        await page.goto("http://localhost:8765/practice/index.html#emo");await page.wait_for_timeout(800)
        r0=await done(page,'emo');print('emo before',r0);ok&=not any(r0)
        for k in SIX:
            await setr(page,'emo','target',k)
            for n,v in zip(['eye','brow','corner','open'],EMO[k][1]): await setr(page,'emo',n,v)
        r=await done(page,'emo');print('emo after',r);ok&=all(r)
        await page.click('.tabs button[data-t=pull]')
        r0=await done(page,'pull');print('pull before',r0);ok&=not any(r0)
        for t,v in PT.items():
            await setr(page,'pull','target',t)
            for m in ['Z','Ri','D']: await setr(page,'pull',m,v.get(m,0))
        r=await done(page,'pull');print('pull after',r);ok&=all(r)
        await page.click('.tabs button[data-t=atari]')
        r0=await done(page,'atari');print('atari before',r0);ok&=not any(r0)
        for yaw,pit in [('30','0'),('45','20'),('60','-20')]:
            await setr(page,'atari','yaw',yaw);await setr(page,'atari','pitch',pit)
            await setr(page,'atari','off',round(math.sin(math.radians(int(yaw))),2))
            await setr(page,'atari','ear','up' if pit=='20' else 'down' if pit=='-20' else 'same')
        r=await done(page,'atari');print('atari after',r);ok&=all(r)
        await page.click('.tabs button[data-t=age]')
        r0=await done(page,'age');print('age before',r0);ok&=not any(r0)
        for w,(sg,wn,bone) in AGE.items():
            await setr(page,'age','who',w);await setr(page,'age','sag',sg);await setr(page,'age','wn',wn);await setr(page,'age','bone',bone)
        r=await done(page,'age');print('age after',r);ok&=all(r)
        print('errors',errs);ok&=not errs
        await b.close()
    print('미션 점검 통과' if ok else '미션 점검 실패')
asyncio.run(main())
