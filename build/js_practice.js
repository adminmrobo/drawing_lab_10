/* ===================== 실전 연습장 (10 얼굴 기본편) ===================== */
function practice(){var root=document.getElementById('practice');if(!root)return;var tabs=root.querySelectorAll('.tabs button'),scenes=root.querySelectorAll('.scene');
  function show(id){tabs.forEach(function(b){b.classList.toggle('on',b.dataset.t===id);});scenes.forEach(function(s){s.classList.toggle('on',s.id===id);});if(history.replaceState)history.replaceState(null,'','#'+id);}
  tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t);});});var hsh=(location.hash||'').slice(1);show([].some.call(scenes,function(s){return s.id===hsh;})?hsh:'emo');
  emoDesk();pullDesk();atariDesk();ageDesk();}
function wire(S,f){S.querySelectorAll('.ctrl input,.ctrl select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function sv(S,cls,W,H,label){var s=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':label});var g=S.querySelector(cls);g.innerHTML='';g.appendChild(s);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);return s;}
function qv(S,n){var e=S.querySelector('[name='+n+']');return e.type==='checkbox'?e.checked:(e.tagName==='SELECT'?e.value:+e.value);}
function envChange(e){return e&&e.target&&e.target.closest&&e.target.closest('.ctl-env');}

/* 감정 조율대 */
function emoDesk(){var S=document.getElementById('emo');if(!S)return;var touched=false,hit={};
  function upd(e){if(e&&!envChange(e))touched=true;var t=qv(S,'target'),v=[qv(S,'eye'),qv(S,'brow'),qv(S,'corner'),qv(S,'open')];var d=d4(v,EV(t)),n=nearestE(v);var ok=d<=0.25&&n[0]===t;if(ok&&touched)hit[t]=1;
    board(S.querySelector('.board'),[['목표 '+ENAME(t)+'까지 거리 0.25 이하 ('+num(d,3)+')',d<=0.25?'맞음':'아직',d<=0.25],['가장 가까운 감정이 '+ENAME(t)+' (지금 '+ENAME(n[0])+')',n[0]===t?'맞음':'아직',n[0]===t]]);
    var s=sv(S,'.g1',430,300,'내 표정');faceArt(s,215,120,72,Object.assign(toFace(v),{who:'haru'}));ktxt(s,215,280,'내 표정 '+vtxt4(v),{size:12.5,anchor:'middle',fill:C.ink});
    var s2=sv(S,'.g2',430,300,'목표 견본');faceArt(s2,215,120,72,Object.assign(toFace(EV(t)),{who:'haru'}));ktxt(s2,215,280,'목표: '+ENAME(t)+' '+vtxt4(EV(t)),{size:12.5,anchor:'middle'});
    say(S.querySelector('.talk'),[ok?['teacher','e01','작화 선생님','좋아요, '+ENAME(t)+'로 읽혀요. 다음엔 까닭(상황)도 한 줄 적어 보세요.']:['jupanbot','e16','주판봇','거리 '+num(d,3)+'! 가장 많이 다른 숫자부터 움직여 보세요. 눈썹이 가장 많이 말해요.']]);
    missions(S.querySelector('.missions'),[!!hit.joy,!!hit.fear,Object.keys(hit).length>=6],touched);}
  wire(S,upd);upd();}

/* 근육 당기기 */
var PULLT={smile:['활짝 웃음',[-0.5,-0.866]],hold:['웃음 참기',[-0.63,-0.383]],wide:['이를 악문 옆 당김',[-1,0]],down:['처진 입',[-0.259,0.966]]};
function pullDesk(){var S=document.getElementById('pull');if(!S)return;var touched=false,hit={};
  function upd(e){if(e&&!envChange(e))touched=true;var t=qv(S,'target'),T=PULLT[t][1],a={Z:qv(S,'Z'),Ri:qv(S,'Ri'),D:qv(S,'D')};var x=0,y=0;Object.keys(a).forEach(function(k){x+=a[k]*M.PULL[k][1][0];y+=a[k]*M.PULL[k][1][1];});
    var d=Math.hypot(x-T[0],y-T[1]);var ok=d<=0.1;if(ok&&touched)hit[t]=1;
    board(S.querySelector('.board'),[['목표 '+PULLT[t][0]+' ('+num(T[0],3)+', '+num(T[1],3)+')','',true],['내 합친 힘 ('+num(x,3)+', '+num(y,3)+') · 차이 '+num(d,3),ok?'맞음':'0.1 이하로',ok]]);
    var s=sv(S,'.g1',430,300,'입꼬리 화살표');var ox=215,oy=150,k=110;el('circle',{cx:ox,cy:oy,r:5,fill:C.ink},s);
    el('circle',{cx:ox+T[0]*k,cy:oy+T[1]*k,r:11,fill:'none',stroke:C.green,'stroke-width':2,'stroke-dasharray':'4 3'},s);if(Math.hypot(x,y)>0.02)arrow(s,ox,oy,ox+x*k,oy+y*k,{stroke:C.orange,w:4,head:14});ktxt(s,215,285,'초록 원 = 목표 · 주황 = 내 입꼬리',{size:12.5,anchor:'middle'});
    var s2=sv(S,'.g2',430,300,'박사의 입');faceArt(s2,215,120,72,{who:'doctor',corner:clamp(-y*0.9,-1,1),eye:a.Z>0.6&&t!=='hold'?0.4:0.6});
    say(S.querySelector('.talk'),[ok?['doctor','e08','박사','입꼬리가 목표 자리에 왔습니다. 근육 비율을 표정 시트에 적어 두세요.']:['jupanbot','e16','주판봇','화살표를 더해 봐요. 위로 덜 가야 하면 입꼬리내림근을 조금 넣어요.']]);
    missions(S.querySelector('.missions'),[!!hit.hold,Object.keys(hit).length>=3,Object.keys(hit).length>=4],touched);}
  wire(S,upd);upd();}

/* 아타리 작업대 */
function atariDesk(){var S=document.getElementById('atari');if(!S)return;var touched=false,yaws={},ears={};
  function upd(e){if(e&&!envChange(e))touched=true;var yaw=+qv(S,'yaw'),pit=+qv(S,'pitch'),off=qv(S,'off'),ear=qv(S,'ear');var want=Math.sin(rad(yaw)),we=pit>0?'up':pit<0?'down':'same';
    var o1=Math.abs(off-want)<=0.05,o2=ear===we;if(o1&&o2&&touched){yaws[yaw]=1;if(pit!==0)ears[pit>0?'up':'down']=1;}
    board(S.querySelector('.board'),[['중심선 이동 sin('+yaw+'°) = '+num(want,3)+' (내 값 '+num(off,2)+')',o1?'맞음':'아직',o1],['귀 높이 ('+(pit>0?'내려다보기':pit<0?'올려다보기':'눈높이')+')',o2?'맞음':'아직',o2]]);
    var s=sv(S,'.g1',430,300,'내 밑그림');var cx=215,cy=140,r=95;el('circle',{cx:cx,cy:cy,r:r,fill:'#fff',stroke:PC.ink,'stroke-width':2},s);
    var mx=cx+off*r;pth(s,'M'+P2(mx,cy-r*0.99*Math.cos(Math.asin(clamp(off,0,0.99))))+' Q'+P2(cx+off*r*1.3,cy)+' '+P2(mx,cy+r*0.99*Math.cos(Math.asin(clamp(off,0,0.99)))),{stroke:PC.guide,w:2.4,dash:'6 4'});
    var ey=cy+Math.sin(rad(pit))*r*0.55;pth(s,'M'+P2(cx-r,ey)+' Q'+P2(cx,ey+Math.sin(rad(pit))*r*0.9)+' '+P2(cx+r,ey),{stroke:PC.guide,w:2,dash:'6 4'});
    var eyY=ear==='up'?ey-22:ear==='down'?ey+22:ey;el('ellipse',{cx:cx+r*0.92*(off>0.5?-1:1)*(1-off*0.3),cy:eyY,rx:9,ry:15,fill:'#f6d6be',stroke:PC.ink,'stroke-width':2},s);ktxt(s,215,288,'분홍 점선 = 내가 그은 중심선·눈 선',{size:12.5,anchor:'middle'});
    var s2=sv(S,'.g2',430,300,'정답 얼굴');faceArt(s2,215,130,80,{who:'sia',yaw:yaw,pitch:pit,guide:true});
    say(S.querySelector('.talk'),[o1&&o2?['teacher','e01','작화 선생님','구 위에 선이 잘 감겼어요. 이제 이 선에 맞춰 눈·코·입을 얹으면 됩니다.']:['jupanbot','e16','주판봇',!o1?'중심선은 반지름 × sin(각도)만큼 옮겨 가요.':'내려다보면 귀가 위, 올려다보면 귀가 아래예요.']]);
    missions(S.querySelector('.missions'),[!!yaws[30],Object.keys(yaws).length>=3,!!ears.up&&!!ears.down],touched);}
  wire(S,upd);upd();}

/* 나이 저울 */
var AGEW={yeongmi:['유영미 (30대 중반, 35세)',35,'yeongmi'],doctor10:['박사의 10년 후 (추정, 45세)',45,'doctor'],master:['사부님 (75세)',75,'master']};
function ageDesk(){var S=document.getElementById('age');if(!S)return;var touched=false,hit={};
  function upd(e){if(e&&!envChange(e))touched=true;var w=qv(S,'who'),A=AGEW[w],age=A[1];var sg=qv(S,'sag'),wn=+qv(S,'wn'),bone=qv(S,'bone');var want=sag(age),wantN=wrinkleSet(age).length,wantB=age>=45;
    var c1=Math.abs(sg-want)<=0.05,c2=wn===wantN,c3=bone===wantB;var ok=c1&&c2&&c3;if(ok&&touched)hit[w]=1;
    board(S.querySelector('.board'),[['처짐 = (나이 − 30) ÷ 50 = '+num(want,2)+' (내 값 '+num(sg,2)+')',c1?'맞음':'아직',c1],['주름 자리 '+wantN+'곳 (내 값 '+wn+')',c2?'맞음':'아직',c2],['뼈 강조 '+(wantB?'켜기':'끄기'),c3?'맞음':'아직',c3]]);
    var s=sv(S,'.g1',430,300,'내 그림');var fake=wn>0?WRK[Math.min(6,wn-1)][2]:20;faceArt(s,215,120,72,{who:A[2],wr:true,ageYears:fake,age:sg,bones:bone?sg+0.3:0});ktxt(s,215,285,A[0],{size:12.5,anchor:'middle',fill:C.ink});
    var s2=sv(S,'.g2',430,300,'주름 자리표');M.WRK.forEach(function(r,i){var on=age>=r[2];ktxt(s2,40,40+i*32,(on?'● ':'○ ')+r[1]+' ('+r[2]+'세부터)',{size:13,fill:on?C.ink:C.muted,weight:on?700:'normal'});});
    say(S.querySelector('.talk'),[ok?['master','e01','사부님','그렇지, 나이는 양과 방향과 뼈로 그리는 걸세.']:w==='yeongmi'&&wn>0?['yeongmi','e01','유영미','저는 30대 중반이에요. 주름은 하나도 넣지 마세요.']:['teacher','e01','작화 선생님','숫자로 처짐을 맞추고, 뼈를 세울지 정하세요.']]);
    missions(S.querySelector('.missions'),[!!hit.yeongmi,!!hit.doctor10,Object.keys(hit).length>=3],touched);}
  wire(S,upd);upd();}
