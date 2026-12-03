/* ===================== 실험 패널 (10 얼굴 기본편) — M은 model.py에서 온 값 ===================== */
function EV(k){return M.EMO[k][1];}
function ENAME(k){return M.EMO[k][0];}
function nearestE(v,dims,keys){keys=keys||M.SIX;var b=null,bd=1e9;keys.forEach(function(k){var d=d4(v,EV(k),dims);if(d<bd){bd=d;b=k;}});return [b,bd];}
function judgeLine(win,txt){var who={T:['작화 선생님','#22305c'],R:['주판봇','#e8731a'],H:['합작','#0f8f84']}[win];return '<div style="margin-top:6px;padding:6px 10px;border-radius:8px;background:#f4f7fa"><b style="color:'+who[1]+'">초파리의 판정 → '+who[0]+'</b> · '+txt+'</div>';}

/* 목차: 얼굴 조종판 */
P.p0_face=function(h){var c=ctl(h);function up(){var v=[rv(h,'eye'),rv(h,'brow'),rv(h,'corner'),rv(h,'open')];var s=svgOf(h,640,330);bg(s,640,330);
  faceArt(s,170,140,80,{eye:v[0],brow:v[1],corner:v[2],open:v[3],who:rv(h,'who'),yaw:rv(h,'yaw'),guide:rv(h,'guide')});
  var n=nearestE(v);ktxt(s,340,60,'작화 선생님이 보는 것',{size:14,fill:'#22305c',weight:700});
  wtxt(s,340,84,(v[1]<-0.4?'눈썹 안쪽이 내려가 미간에 힘이 들어갔다. ':v[1]>0.5?'눈썹 안쪽이 올라갔다. ':'눈썹은 편하다. ')+(v[2]>0.4?'입꼬리가 올라갔다.':v[2]<-0.3?'입꼬리가 처졌다.':'입은 평평하다.'),26,18,{size:12.5,fill:C.ink});
  ktxt(s,340,170,'주판봇이 보는 것',{size:14,fill:C.orange,weight:700});ktxt(s,340,194,'표정 벡터 '+vtxt4(v),{size:12.5,fill:C.ink});
  ktxt(s,340,216,'가장 가까운 기본 감정: '+ENAME(n[0])+' (거리 '+num(n[1],3)+')',{size:12.5,fill:C.ink});
  out(h).innerHTML='같은 얼굴을 선생님은 <b>말</b>로, 주판봇은 <b>숫자 네 개</b>로 적습니다. 어느 쪽이 쓸모 있는지는 부마다 초파리가 실험으로 판정합니다.';}
  allIn(h,up);up();};

/* 1-1 표정이 생긴 까닭 */
P.p1_cause=function(h){function up(){var i=+rv(h,'case'),cs=M.CAUSE[i],v=cs[2],n=nearestE(v);var s=svgOf(h,640,300);bg(s,640,300);
  faceArt(s,150,120,72,Object.assign(toFace(v),{who:'haru'}));
  var tRight=0,rRight=0;M.CAUSE.forEach(function(c){tRight++;if(c[1]==='감정')rRight++;});
  ktxt(s,300,50,'상황: '+cs[0],{size:15,fill:C.ink,weight:700});
  ktxt(s,300,90,'주판봇: 표정 벡터가 '+ENAME(n[0])+'에 가장 가깝다(거리 '+num(n[1],3)+')',{size:12.5,fill:C.orange});
  ktxt(s,300,112,'→ 까닭도 "'+ENAME(n[0])+'이라는 감정"이라고 답함',{size:12.5,fill:C.orange});
  ktxt(s,300,150,'선생님: 앞뒤 상황부터 떠올린다',{size:12.5,fill:'#22305c'});ktxt(s,300,172,'→ 까닭은 "'+cs[1]+'"',{size:12.5,fill:'#22305c'});
  ktxt(s,300,220,'여덟 상황 전체 — 까닭 맞힘: 선생님 '+tRight+'/8 · 주판봇 '+rRight+'/8',{size:13,fill:C.ink,weight:700});
  out(h).innerHTML=(cs[1]==='감정'?verdict(true,'이 상황은 감정이 까닭이라 둘 다 맞습니다.'):verdict(false,'얼굴만 보면 '+ENAME(n[0])+'처럼 보이지만 까닭은 '+cs[1]+'입니다. 표 하나로는 까닭을 가를 수 없습니다.'));}
  allIn(h,up);up();};

/* 1-2 기본 감정 여섯 가지 */
P.p1_six=function(h){function up(){var v=[rv(h,'eye'),rv(h,'brow'),rv(h,'corner'),rv(h,'open')];var s=svgOf(h,640,330);bg(s,640,330);
  faceArt(s,120,130,70,toFace(v));var n=nearestE(v);ktxt(s,120,300,'내가 만든 얼굴 '+vtxt4(v),{size:12,anchor:'middle',fill:C.ink});
  M.SIX.forEach(function(k,i){var x=290+(i%3)*120,y=60+Math.floor(i/3)*150;faceArt(s,x,y,32,toFace(EV(k)));var d=d4(v,EV(k));
    ktxt(s,x,y+94,ENAME(k)+' · '+num(d,2),{size:12.5,anchor:'middle',fill:k===n[0]?C.orange:C.muted,weight:k===n[0]?700:'normal'});
    if(k===n[0])el('rect',{x:x-50,y:y-42,width:100,height:136,fill:'none',stroke:C.orange,'stroke-width':2,rx:8},s);});
  out(h).innerHTML='가장 가까운 기본 감정은 <b>'+ENAME(n[0])+'</b>(거리 '+num(n[1],3)+')입니다.'+(n[1]>0.5?' 다만 어느 견본과도 0.5 넘게 떨어져 있어, 기본 감정 밖의 얼굴(무표정 등)로 보는 편이 맞습니다.':'')+' 여섯 견본 가운데 가장 가까운 두 개는 놀람–공포(0.648), 가장 먼 두 개는 분노–놀람(1.975)입니다.';}
  allIn(h,up);up();};

/* 1-3 감정의 바퀴 */
P.p1_wheel=function(h){var ang=157.5,rr=0.8;function faceAt(a,r){var seg=((a%360)+360)%360/45,i=Math.floor(seg)%8,t=seg-Math.floor(seg);var A=EV(M.WHEEL[i][0]),B=EV(M.WHEEL[(i+1)%8][0]),N=EV('neutral');
    var st=1-r;var mixv=A.map(function(x,j){return lerp(x,B[j],t);});return [mixv.map(function(x,j){return N[j]+(x-N[j])*clamp(st/0.5,0,1.6);}),i,t,st];}
  function up(){var s=svgOf(h,640,330);bg(s,640,330);var cx=165,cy=165,R0=135;
    M.WHEEL.forEach(function(w,i){var a0=rad(i*45-22.5-90),a1=rad(i*45+22.5-90);[1,0.66,0.33].forEach(function(f,j){el('path',{d:'M'+P2(cx,cy)+' L'+P2(cx+Math.cos(a0)*R0*f,cy+Math.sin(a0)*R0*f)+' A'+R0*f+' '+R0*f+' 0 0 1 '+P2(cx+Math.cos(a1)*R0*f,cy+Math.sin(a1)*R0*f)+'Z',fill:'hsl('+(50-i*45)+',70%,'+(85-j*14)+'%)',stroke:'#fff','stroke-width':1},s);});
      var am=rad(i*45-90);ktxt(s,cx+Math.cos(am)*R0*0.5,cy+Math.sin(am)*R0*0.5+4,w[1],{size:12,anchor:'middle',fill:C.ink,weight:700});});
    var px=cx+Math.cos(rad(ang-90))*R0*rr,py=cy+Math.sin(rad(ang-90))*R0*rr;el('circle',{cx:px,cy:py,r:7,fill:C.orange,stroke:'#fff','stroke-width':2},s);
    var F=faceAt(ang,rr);faceArt(s,470,120,62,Object.assign(toFace(F[0]),{who:'haru'}));
    var lvl=rr<0.33?2:rr<0.66?1:0;var nm=(F[2]<0.25?M.WHEEL[F[1]][2][lvl]:F[2]>0.75?M.WHEEL[(F[1]+1)%8][2][lvl]:M.DYAD[F[1]]+' ('+M.WHEEL[F[1]][1]+'+'+M.WHEEL[(F[1]+1)%8][1]+')');
    ktxt(s,470,275,nm,{size:15,anchor:'middle',fill:C.ink,weight:700});ktxt(s,470,300,'각도 '+num(ang,1)+'° · 세기 '+num(F[3],2)+' (= 1 − 가운데에서의 거리 '+num(rr,2)+')',{size:12.5,anchor:'middle'});
    out(h).innerHTML='바퀴 위를 누르거나 끌어 보세요. 가운데에 가까울수록 센 감정입니다. 주판봇은 감정을 <b>(각도, 세기)</b> 두 숫자로 적고, 이웃한 두 감정은 비율로 섞습니다. 선생님은 그 자리에 맞는 <b>낱말</b>(설렘, 서운함…)을 붙여 표정을 떠올립니다.';
    s.addEventListener('pointerdown',pick);s.addEventListener('pointermove',function(e){if(e.buttons)pick(e);});
    function pick(e){var q=svgPt(s,e);var dx=q.x-cx,dy=q.y-cy;if(Math.hypot(dx,dy)>R0+10)return;ang=(Math.atan2(dy,dx)*180/Math.PI+90+360)%360;rr=clamp(Math.hypot(dx,dy)/R0,0.05,1);up();}}
  up();};

/* 1-4 눈·눈썹·입 가리기 */
P.p1_parts=function(h){function up(){var k=rv(h,'hide');var dims=M.DIMS[k];var T=[];M.SIX.forEach(function(e){M.OFF.forEach(function(o){T.push([e,EV(e).map(function(x,i){return x+o[i];})]);});});
  var ok=0;T.forEach(function(t){if(nearestE(t[1],dims)[0]===t[0])ok++;});var s=svgOf(h,640,300);bg(s,640,300);
  M.SIX.forEach(function(e,i){var x=60+i*104,y=90;var f=toFace(EV(e));faceArt(s,x,y,34,f);
    if(k==='no_eye')el('rect',{x:x-34,y:y-14,width:68,height:22,fill:'#2d3440'},s);if(k==='no_brow')el('rect',{x:x-34,y:y-34,width:68,height:18,fill:'#2d3440'},s);if(k==='no_mouth')el('rect',{x:x-26,y:y+20,width:52,height:26,fill:'#2d3440'},s);
    ktxt(s,x,y+88,ENAME(e),{size:12.5,anchor:'middle'});});
  var res={all:20,no_eye:20,no_brow:13,no_mouth:15};var lab={all:'다 보임',no_eye:'눈 가림',no_brow:'눈썹 가림',no_mouth:'입 가림'};
  Object.keys(res).forEach(function(q,i){var x=80+i*140,w=110*res[q]/24;el('rect',{x:x,y:230,width:110,height:16,fill:'#eef2f6',rx:4},s);el('rect',{x:x,y:230,width:w,height:16,fill:q===k?C.orange:C.teal,rx:4},s);ktxt(s,x+55,270,lab[q]+' '+res[q]+'/24',{size:12.5,anchor:'middle',fill:C.ink});});
  out(h).innerHTML='시험 얼굴 24개(여섯 감정 × 흔들림 넷)를 가장 가까운 견본으로 맞힙니다. 지금: <b>'+ok+'/24</b>. 눈썹을 가리면 13/24로 가장 크게 떨어집니다.';}
  allIn(h,up);up();};

/* 2-1 드러나는 뼈 */
P.p2_bones=function(h){function up(){var b=rv(h,'bone'),age=rv(h,'age');var s=svgOf(h,640,300);bg(s,640,300);
  faceArt(s,170,120,74,{who:'doctor',bones:b,age:sag(age)});
  var sk=0.6-0.5*sag(age);var vis=[['광대뼈',b>sk],['아래턱 모서리',b>sk+0.1],['눈썹뼈',b>sk-0.1]];
  vis.forEach(function(v,i){ktxt(s,340,80+i*30,v[0]+': '+(v[1]?'선으로 드러남':'살에 묻힘'),{size:13,fill:v[1]?C.ink:C.muted,weight:v[1]?700:'normal'});});
  ktxt(s,340,190,'살 두께(예시) = 0.6 − 0.5 × 처짐 = '+num(sk,2),{size:12.5});ktxt(s,340,212,'뼈 돌출이 살 두께보다 크면 선이 보인다',{size:12.5});
  out(h).innerHTML='박사의 얼굴로 실험합니다. 나이가 들면 살이 얇아져 같은 뼈도 선으로 드러납니다. 선생님은 "자기 얼굴을 만져 보면 어디가 튀어나왔는지 안다"고 합니다.';}
  allIn(h,up);up();};
function sag(age){return clamp((age-30)/50,0,1);}

/* 2-2 근육이 당기는 방향 */
P.p2_pull=function(h){function up(){var a={Z:rv(h,'Z'),Ri:rv(h,'Ri'),D:rv(h,'D')};var x=0,y=0;Object.keys(a).forEach(function(k){x+=a[k]*M.PULL[k][1][0];y+=a[k]*M.PULL[k][1][1];});
  var s=svgOf(h,640,300);bg(s,640,300);var corner=clamp(-y*0.9,-1,1);faceArt(s,150,120,70,{corner:corner,eye:a.Z>0.6?0.4:0.6,who:'haru'});
  var ox=430,oy=150,k=90;el('circle',{cx:ox,cy:oy,r:5,fill:C.ink},s);ktxt(s,ox+8,oy+18,'입꼬리',{size:12});
  var colr={Z:C.teal,Ri:C.purple,D:C.blue};Object.keys(a).forEach(function(m){if(a[m]>0.01)arrow(s,ox,oy,ox+a[m]*M.PULL[m][1][0]*k,oy+a[m]*M.PULL[m][1][1]*k,{stroke:colr[m],w:2.4});});
  if(Math.hypot(x,y)>0.02)arrow(s,ox,oy,ox+x*k,oy+y*k,{stroke:C.orange,w:4,head:14});
  ktxt(s,300,40,'합친 힘 = ('+num(x,3)+', '+num(y,3)+')',{size:13,fill:C.orange,weight:700});ktxt(s,300,62,y<-0.05?'입꼬리가 올라간다':y>0.05?'입꼬리가 내려간다':'위아래로는 거의 안 움직인다',{size:12.5,fill:C.ink});
  out(h).innerHTML='근육 하나하나가 입꼬리를 당기는 방향은 정해져 있습니다(화면 기준, 위쪽이 −). 주판봇은 세기를 곱해 <b>더하기만</b> 하면 입꼬리가 어디로 갈지 계산합니다.';}
  allIn(h,up);up();};

/* 2-3 감정마다 쓰는 근육 */
P.p2_au=function(h){function up(){var e=rv(h,'emo');var a=M.ACT[e];var v=mus2face(a);var s=svgOf(h,640,320);bg(s,640,320);faceArt(s,140,130,70,Object.assign(toFace(v),{who:'doctor'}));
  M.MUS.forEach(function(m,i){var y=40+i*36,val=a[m]||0;ktxt(s,300,y+12,M.MUSN[m],{size:12.5,fill:C.ink});el('rect',{x:430,y:y,width:170,height:16,fill:'#eef2f6',rx:4},s);el('rect',{x:430,y:y,width:170*val,height:16,fill:C.teal,rx:4},s);ktxt(s,606,y+12,num(val,2),{size:12});});
  out(h).innerHTML=ENAME(e)+' — 근육 세기 일곱 개에서 표정 벡터 '+vtxt4(v)+'가 나옵니다. 식: 눈 = 0.6 + 0.4×윗눈꺼풀올림근 − 0.35×눈둘레근, 눈썹 = 이마근 − 눈썹주름근, 입꼬리 = 큰광대근 − 입꼬리내림근, 입 = 턱 내림.';}
  allIn(h,up);up();};
function mus2face(a){var g=function(k){return a[k]||0;};return [clamp(0.6+0.4*g('L')-0.35*g('O'),0,1),g('F')-g('Cor'),g('Z')-g('D'),g('J')];}

/* 2-4 움직이지 않는 곳 */
P.p2_fixed=function(h){function up(){var bad=rv(h,'bad');var s=svgOf(h,640,320);bg(s,640,320);var marks=[];
  M.SIX.forEach(function(e,i){var x=60+i*104,y=110,v=EV(e);var stretch=bad?1+v[3]*0.25:1;var L=faceArt(s,x,y-(stretch-1)*30,34*stretch,toFace(v));marks.push([e,L]);ktxt(s,x,y+104,ENAME(e),{size:12.5,anchor:'middle'});});
  var ref=marks[0][1];var mv={eye:0,ear:0,mouth:0,chin:0};marks.forEach(function(m){var L=m[1];mv.eye=Math.max(mv.eye,Math.abs(L.eyeY-ref.eyeY));mv.ear=Math.max(mv.ear,Math.abs(L.earY-ref.earY));mv.mouth=Math.max(mv.mouth,Math.abs(L.mouthY-ref.mouthY));mv.chin=Math.max(mv.chin,Math.abs(L.chin-ref.chin));});
  [['눈 높이',mv.eye],['귀 높이',mv.ear],['입 높이',mv.mouth],['턱끝',mv.chin]].forEach(function(r,i){ktxt(s,70+i*150,250,r[0]+' 최대 이동 '+num(r[1],1)+'px',{size:12.5,fill:r[1]>0.5&&i<2?C.red:C.ink});});
  out(h).innerHTML=(bad?verdict(false,'주판봇의 실수: 입을 벌릴 때 얼굴 전체를 늘렸더니 눈과 귀까지 움직였습니다.'):verdict(true,'여섯 감정 모두 눈·귀·머리선 자리는 그대로이고, 움직이는 곳은 눈꺼풀·눈썹·입·턱뿐입니다.'));}
  allIn(h,up);up();};

/* 3-1 정면 비율 */
P.p3_front=function(h){function up(){var e=rv(h,'eyeR'),m=rv(h,'mouthR'),sex=rv(h,'sex');var s=svgOf(h,640,320);bg(s,640,320);var top=30,chin=290,cx=170;
  var H=chin-top,ey=top+H*e,ny=ey+(chin-ey)*0.42,my=ny+(chin-ny)*m;el('ellipse',{cx:cx,cy:top+105,rx:105,ry:105,fill:'none',stroke:PC.guide,'stroke-dasharray':'5 4','stroke-width':1.5},s);
  pth(s,'M'+P2(cx-100,top+120)+' Q'+P2(cx-90,chin-20)+' '+P2(cx,chin)+' Q'+P2(cx+90,chin-20)+' '+P2(cx+100,top+120),{w:2});ln(s,cx,top,cx,chin,{stroke:PC.guide,dash:'5 4',w:1.2});
  [[ey,'눈'],[ny,'코 아래'],[my,'입']].forEach(function(r){ln(s,cx-110,r[0],cx+110,r[0],{stroke:C.teal,w:1.4});ktxt(s,cx+118,r[0]+4,r[1],{size:12});});
  el('ellipse',{cx:cx-40,cy:ey,rx:15,ry:9,fill:'#fff',stroke:C.ink,'stroke-width':2},s);el('ellipse',{cx:cx+40,cy:ey,rx:15,ry:9,fill:'#fff',stroke:C.ink,'stroke-width':2},s);
  var ideal=1/3;var e1=Math.abs(e-0.5)*H,e2=Math.abs(m-ideal)*(chin-ny);
  ktxt(s,360,60,'머리 높이 '+H+'px (정수리 ~ 턱끝)',{size:12.5});ktxt(s,360,90,'눈 높이: 위에서 '+num(e*100,0)+'% (기준 50%) · 어긋남 '+num(e1,1)+'px',{size:12.5,fill:e1<4?C.green:C.red});
  ktxt(s,360,120,'입: 코 아래~턱의 '+num(m*100,0)+'% (기준 1/3 ≈ 33%) · '+num(e2,1)+'px',{size:12.5,fill:e2<3?C.green:C.red});
  ktxt(s,360,160,sex==='m'?'아랫입술 아래 끝: 코 아래~턱의 1/2':'아랫입술 아래 끝: 코 아래~턱의 2/3',{size:12.5});
  out(h).innerHTML='눈 높이 기준선은 정수리와 턱끝의 한가운데(260px이면 130px)입니다. 선생님은 "눈과 눈 사이에 눈 하나"를 덧붙입니다.';}
  allIn(h,up);up();};

/* 3-2 비스듬히 — 구와 사인 */
P.p3_yaw=function(h){function up(){var y=rv(h,'yaw');var s=svgOf(h,640,300);bg(s,640,300);var r=90;
  faceArt(s,150,120,70,{yaw:y,guide:true,who:'sia'});
  var sph=Math.sin(rad(y)),flat=y/90;ktxt(s,320,50,'중심선이 옆으로 옮겨 간 정도 (반지름 = 1)',{size:13,fill:C.ink,weight:700});
  [['구로 보면 sin('+y+'°)',sph,C.teal],['평면으로 밀면 '+y+'/90',flat,C.orange]].forEach(function(q,i){var yy=90+i*50;el('rect',{x:320,y:yy,width:260,height:18,fill:'#eef2f6',rx:4},s);el('rect',{x:320,y:yy,width:260*Math.abs(q[1]),height:18,fill:q[2],rx:4},s);ktxt(s,320,yy-6,q[0]+' = '+num(q[1],3),{size:12.5});});
  ktxt(s,320,210,'차이 '+num(Math.abs(sph-flat),3)+' × 반지름',{size:13,fill:Math.abs(sph-flat)>0.1?C.red:C.green,weight:700});
  out(h).innerHTML='선생님은 "원이 아니라 구를 그려라"라고 하고, 주판봇은 구 위의 점이 옆으로 옮겨 가는 거리를 sin으로 계산합니다. 30°에서 0.5 대 0.333입니다.';}
  allIn(h,up);up();};

/* 3-3 내려다보기·올려다보기 */
P.p3_pitch=function(h){function up(){var p=rv(h,'pitch');var s=svgOf(h,640,300);bg(s,640,300);var L=faceArt(s,160,120,70,{pitch:p,guide:true,who:'sia'});
  var b=Math.sin(rad(p));ktxt(s,320,50,p>0?'내려다보기(부감)':p<0?'올려다보기(앙각)':'눈높이',{size:15,fill:C.ink,weight:700});
  ktxt(s,320,85,'눈 선이 휘는 깊이 = sin('+p+'°) = '+num(b,3),{size:12.5,fill:C.orange});
  ktxt(s,320,115,'귀: 눈보다 '+(L.earY<L.eyeY-1?'위':L.earY>L.eyeY+1?'아래':'같은 높이'),{size:12.5,fill:'#22305c'});
  ktxt(s,320,140,p>0?'정수리가 보이고, 코끝과 입이 아래를 향한다':p<0?'턱 아래와 목 사이 공간이 보인다':'',{size:12.5,fill:'#22305c'});
  out(h).innerHTML='주판봇의 숫자는 눈 선이 얼마나 휘는지 알려 주지만, 독자가 각도를 알아보는 단서는 <b>귀의 높이·정수리·턱 아래</b>입니다. 선생님은 "눈썹·코끝·턱끝에 평행한 선을 그어라"라고 합니다.';}
  allIn(h,up);up();};

/* 3-4 옆과 뒤 */
P.p3_side=function(h){function up(){var y=rv(h,'yaw');var s=svgOf(h,640,300);bg(s,640,300);var cx=150,cy=130,r=72;
  if(y<=100){faceArt(s,cx,cy,r,{yaw:Math.min(y,85),who:'teacher',mark:true});}
  else{el('ellipse',{cx:cx,cy:cy,rx:r,ry:r*1.05,fill:HAIR.teacher,stroke:PC.ink,'stroke-width':2},s);el('path',{d:'M'+P2(cx-r*0.3,cy+r*1.0)+' L'+P2(cx-r*0.35,cy+r*1.7)+' L'+P2(cx+r*0.35,cy+r*1.7)+' L'+P2(cx+r*0.3,cy+r*1.0)+'Z',fill:'#f6d6be',stroke:PC.ink,'stroke-width':2},s);
    ln(s,cx,cy+r*0.9,cx,cy+r*1.7,{stroke:PC.guide,dash:'5 4'});pth(s,'M'+P2(cx-r*1.5,cy+r*2)+' Q'+P2(cx-r*0.6,cy+r*1.45)+' '+P2(cx,cy+r*1.55)+' Q'+P2(cx+r*0.6,cy+r*1.45)+' '+P2(cx+r*1.5,cy+r*2),{w:2});
    var ex=(y<160)?1:0;el('ellipse',{cx:cx-r*0.95,cy:cy+10,rx:10,ry:18,fill:'#f6d6be',stroke:PC.ink,'stroke-width':2},s);el('ellipse',{cx:cx+r*0.95,cy:cy+10,rx:10,ry:18,fill:'#f6d6be',stroke:PC.ink,'stroke-width':2},s);}
  var eyes=y<30?2:y<100?1:0,nose=y<120?1:0,mouth=y<110?1:0;var feat=eyes+nose+mouth;var cues=y>=100?3:y>=60?2:1;
  ktxt(s,320,60,'돌아간 각도 '+y+'°',{size:15,fill:C.ink,weight:700});ktxt(s,320,95,'주판봇이 세는 얼굴 부위(눈·코·입): '+feat+'개',{size:12.5,fill:C.orange});
  ktxt(s,320,125,'선생님이 보는 단서(귀·목선·어깨 근육): '+cues+'개',{size:12.5,fill:'#22305c'});
  out(h).innerHTML=(feat===0?verdict(false,'뒤에서는 얼굴 부위가 0개 — 숫자로는 쥘 것이 없습니다. 목의 중심선, 귀 모양, 어깨 근육의 마름모가 대신 말해 줍니다.'):'옆얼굴은 코끝과 턱끝을 이은 선 안쪽에 입이 들어오면 자연스럽습니다.');}
  allIn(h,up);up();};

/* 4-1 윤곽 세 무리 */
P.p4_shape=function(h){function up(){var a=rv(h,'asp'),q=rv(h,'sq');var s=svgOf(h,640,320);bg(s,640,320);faceArt(s,140,120,70,{asp:a,sq:q,who:'yeongmi'});
  var best=null,bd=9;Object.keys(M.SHAPE).forEach(function(k){var c=M.SHAPE[k][1],d=Math.hypot(a-c[0],q-c[1]);if(d<bd){bd=d;best=k;}});
  var X0=330,Y0=270,W=280,Hh=220;el('rect',{x:X0,y:Y0-Hh,width:W,height:Hh,fill:'#fff',stroke:C.grid},s);ktxt(s,X0+W/2,Y0+20,'가로세로비 (0.55 ~ 1.0)',{size:12,anchor:'middle'});ktxt(s,X0-6,Y0-Hh-8,'각진 정도',{size:12});
  function X(v){return X0+(v-0.55)/0.45*W;}function Y(v){return Y0-v*Hh;}
  Object.keys(M.SHAPE).forEach(function(k){var c=M.SHAPE[k][1];el('circle',{cx:X(c[0]),cy:Y(c[1]),r:7,fill:k===best?C.orange:C.teal},s);ktxt(s,X(c[0])+10,Y(c[1])+4,M.SHAPE[k][0],{size:12.5,fill:C.ink});});
  el('circle',{cx:X(a),cy:Y(q),r:6,fill:'#fff',stroke:C.ink,'stroke-width':2},s);ln(s,X(a),Y(q),X(M.SHAPE[best][1][0]),Y(M.SHAPE[best][1][1]),{stroke:C.orange,dash:'4 3'});
  out(h).innerHTML='유영미의 얼굴 윤곽을 바꿔 봅니다. 두 숫자로 찍은 점에서 가장 가까운 무리는 <b>'+M.SHAPE[best][0]+'</b>(거리 '+num(bd,3)+')입니다.';}
  allIn(h,up);up();};

/* 4-2 특수형 — 세 번째 축 */
P.p4_special=function(h){function up(){var a=rv(h,'A'),b=rv(h,'B'),use3=rv(h,'z');var s=svgOf(h,640,300);bg(s,640,300);var A=M.SPECIAL[a],B=M.SPECIAL[b];
  [[A,140],[B,330]].forEach(function(q){faceArt(s,q[1],95,52,{asp:q[0][1][0],sq:q[0][1][1],top:q[0][1][2],who:'master',mark:false});ktxt(s,q[1],282,q[0][0]+' '+vtxt4(q[0][1]),{size:12,anchor:'middle',fill:C.ink});});
  var d2=Math.hypot(A[1][0]-B[1][0],A[1][1]-B[1][1]),d3=Math.hypot(d2,A[1][2]-B[1][2]);
  ktxt(s,470,90,'두 축 거리 '+num(d2,3),{size:13,fill:C.orange,weight:700});ktxt(s,470,120,'세 축 거리 '+num(d3,3),{size:13,fill:C.teal,weight:700});
  out(h).innerHTML=(use3?'세 번째 축(위 너비 ÷ 턱 너비)을 넣었습니다.':'두 축만 씁니다.')+' 역삼각형과 아래가 넓은 꼴은 두 축 거리 0.05로 거의 같은 점이지만, 세 번째 축을 넣으면 0.951로 갈라집니다.';}
  allIn(h,up);up();};

/* 4-3 주름이 생기는 곳 */
P.p4_wrinkle=function(h){function up(){var age=rv(h,'age'),sg=rv(h,'sag');var s=svgOf(h,640,320);bg(s,640,320);faceArt(s,150,125,78,{who:'doctor',wr:true,ageYears:age,age:sg?sag(age):0,sag:sg});
  var w=wrinkleSet(age);M.WRK.forEach(function(r,i){var on=age>=r[2];ktxt(s,330,50+i*28,(on?'● ':'○ ')+r[1]+' ('+r[2]+'세부터)',{size:12.5,fill:on?C.ink:C.muted,weight:on?700:'normal'});});
  ktxt(s,330,260,age+'세 · 주름 자리 '+w.length+'곳 · 처짐 '+num(sag(age),2),{size:13,fill:C.ink,weight:700});
  out(h).innerHTML=(sg?'처짐 방향을 켰습니다. 선이 아래로 늘어지며 나이가 읽힙니다.':verdict(false,'처짐 방향을 끄면 선의 개수는 같아도 얼굴이 지저분해 보일 뿐 나이가 덜 읽힙니다.'));}
  allIn(h,up);up();};

/* 4-4 나이 더하기 */
P.p4_age=function(h){function up(){var plus=+rv(h,'plus'),bone=rv(h,'bone');var age=35+plus;var s=svgOf(h,640,320);bg(s,640,320);
  faceArt(s,120,110,56,{who:'doctor',wr:true,ageYears:35,age:sag(35)});ktxt(s,120,300,'박사 지금(35세)',{size:12.5,anchor:'middle'});
  faceArt(s,330,110,56,{who:'doctor',wr:true,ageYears:age,age:sag(age),bones:bone?sag(age)+0.3:0});ktxt(s,330,300,'박사 '+plus+'년 후(추정) · '+age+'세',{size:12.5,anchor:'middle',fill:C.ink,weight:700});
  faceArt(s,530,110,56,{who:'master',wr:true,ageYears:75,age:sag(75),bones:0.9});ktxt(s,530,300,'사부님(75세)',{size:12.5,anchor:'middle'});
  out(h).innerHTML='주판봇: 처짐 = (나이 − 30) ÷ 50. 35세 0.1 → '+age+'세 '+num(sag(age),2)+'. 선생님: "뼈를 더 세게 그려라." '+(bone?'뼈 강조를 켜서 같은 처짐에서도 나이가 더 또렷합니다.':'뼈 강조를 켜 보세요.');}
  allIn(h,up);up();};

/* 5-1 선 줄이기 */
P.p5_lines=function(h){function up(){var k=rv(h,'k');var L=M.LINES.map(function(l,i){return [i].concat(l);});
  var byLen=L.slice().sort(function(a,b){return b[2]-a[2]||a[0]-b[0];}).slice(0,k),byImp=L.slice().sort(function(a,b){return b[3]-a[3]||b[2]-a[2];}).slice(0,k);
  var s=svgOf(h,640,330);bg(s,640,330);[[byLen,'주판봇: 긴 선부터 남김',C.orange,30],[byImp,'선생님: 중요한 선부터 남김','#22305c',330]].forEach(function(q){var keep=q[0].map(function(x){return x[0];});
    ktxt(s,q[3],26,q[1],{size:13,fill:q[2],weight:700});L.forEach(function(l,i){var on=keep.indexOf(l[0])>=0;ktxt(s,q[3]+(i%2)*150,52+Math.floor(i/2)*30,(on?'■ ':'□ ')+l[1]+(l[4]?' ★':''),{size:12,fill:on?C.ink:'#c2c9d1'});});
    var marks=q[0].filter(function(x){return x[4];}).length;ktxt(s,q[3],282,'남은 표지 '+marks+'/2 · 눈 '+q[0].filter(function(x){return x[1]==='왼눈'||x[1]==='오른눈';}).length+'/2',{size:12.5,fill:marks<2?C.red:C.green,weight:700});});
  out(h).innerHTML='모아 얼굴의 선 14개 가운데 <b>'+k+'개</b>만 남깁니다. ★는 캐릭터 표지(머리띠·왼쪽 리본)입니다. 8개만 남기면 주판봇은 리본을 잃습니다(길이 18로 10번째).';}
  allIn(h,up);up();};

/* 5-2 머리 키우기·과장 */
P.p5_chibi=function(h){function up(){var k=rv(h,'k'),n=rv(h,'n');var e=M.AVG_EYE+k*(M.MOA_EYE-M.AVG_EYE);var s=svgOf(h,640,320);bg(s,640,320);
  faceArt(s,150,110,55,{who:'moa'});ktxt(s,150,250,'원래(눈 0.6)',{size:12.5,anchor:'middle'});
  var Ht=260,hd=Ht/n,top=20;el('rect',{x:420-hd*0.65,y:top+hd*0.9,width:hd*1.3,height:Ht-hd*0.9,rx:hd*0.3,fill:'#c9a27a',stroke:PC.ink,'stroke-width':1.5},s);
  faceArt(s,420,top+hd*0.42,hd/2.5,{who:'moa',eyeK:e/M.MOA_EYE,corner:0.5,eye:0.8});
  ktxt(s,560,150,n+'등신',{size:13,anchor:'middle',fill:C.ink,weight:700});ktxt(s,560,175,'눈 크기 '+num(e,2),{size:13,anchor:'middle',fill:C.ink,weight:700});
  out(h).innerHTML='주판봇의 과장 식: 새 값 = 평균 + k × (내 값 − 평균). 눈: 0.5 + '+k+' × (0.6 − 0.5) = '+num(e,2)+'. 평균에서 <b>벗어난 쪽으로만</b> 키우니 모아다움(큰 눈)이 더 커집니다.';}
  allIn(h,up);up();};

/* 5-3 그리는 순서 */
P.p5_order=function(h){function up(){var ord=rv(h,'ord'),e=rv(h,'e');var s=svgOf(h,640,300);bg(s,640,300);var names=['눈','코','입','귀','턱'];
  var acc=0,worst=0;names.forEach(function(nm,i){var chain=e*(i+1),guide=e;var x=80+i*110;el('rect',{x:x-30,y:200-chain*8,width:24,height:chain*8,fill:C.orange,rx:3},s);el('rect',{x:x+4,y:200-guide*8,width:24,height:guide*8,fill:C.teal,rx:3},s);ktxt(s,x,222,nm,{size:12.5,anchor:'middle'});});
  ktxt(s,40,40,'주황: 앞 부위에 기대어 이어 그리기 · 청록: 아타리에 맞춰 그리기',{size:12.5,fill:C.ink});
  var chain=e*names.length,rand=e*Math.sqrt(names.length);ktxt(s,40,260,'5번째 부위의 어긋남 — 이어 그리기 최대 '+num(chain,1)+'px (보통 '+num(rand,2)+'px) · 아타리 '+num(e,1)+'px',{size:13,fill:C.ink,weight:700});
  out(h).innerHTML=(ord==='chain'?'부위를 앞 부위에 기대어 하나씩 그리면 어긋남이 쌓입니다.':'모든 부위를 같은 아타리 선에 맞추면 어긋남이 쌓이지 않습니다.')+' 선생님: "순서는 자유지만 아타리부터." 주판봇: "오차가 쌓이지 않는 순서가 아타리부터."';}
  allIn(h,up);up();};

/* 5-4 성격이 보이는 얼굴 */
P.p5_persona=function(h){function up(){var a=rv(h,'tilt'),c=rv(h,'corner'),m=rv(h,'msmile');var s=svgOf(h,640,320);bg(s,640,320);
  faceArt(s,150,125,72,{who:'yeongmi',corner:c,eye:m>0.5?0.3:0.6,brow:-a/40});
  var bright=0.5*c+0.5*m,gap=Math.abs(c-m);ktxt(s,330,60,'주판봇의 밝음 점수 = 0.5×입꼬리 + 0.5×눈웃음 = '+num(bright,2),{size:12.5,fill:C.orange});
  ktxt(s,330,90,'→ '+(bright>0.6?'밝은 사람':bright>0.25?'조금 밝은 사람':bright>-0.2?'무덤덤한 사람':'어두운 사람'),{size:12.5,fill:C.orange});
  ktxt(s,330,130,'선생님: 입과 눈이 엇갈린 정도 = |입꼬리 − 눈웃음| = '+num(gap,2),{size:12.5,fill:'#22305c'});
  ktxt(s,330,160,'→ '+(gap>0.5&&c>m?'입만 웃는다 — 속을 감춘 사람으로 보인다':a>8?'눈꼬리가 올라가 차갑고 단단해 보인다':a<-8?'눈꼬리가 처져 순하고 지쳐 보인다':'엇갈림 없음'),{size:12.5,fill:'#22305c'});
  out(h).innerHTML='입꼬리 0.8, 눈웃음 0이면 주판봇은 "조금 밝음(0.4)"이라고 하지만, 선생님은 "눈이 웃지 않으니 거짓 웃음"이라고 읽습니다.';}
  allIn(h,up);up();};

/* 6-1 진단표 */
var DIAG=['① 까닭·감정 — 왜 이 얼굴인지 정했나','② 부위·근육 — 근육 묶음과 고정점이 맞나','③ 아타리·각도 — 중심선·귀 높이가 각도와 맞나','④ 윤곽·나이 — 얼굴형과 나이 표현이 설정과 맞나','⑤ 디폴메·성격 — 표지가 남고 부위가 서로 맞나'];
var FAILAT=[0,1,1,2,2,3,4,4];
P.p6_diag=function(h){function up(){var i=+rv(h,'f'),at=FAILAT[i];var s=svgOf(h,640,300);bg(s,640,300);
  DIAG.forEach(function(d,k){var y=30+k*50;var st=k<at?'예':k===at?'아니오 → 여기서 멈춤':'(확인 안 함)';var col=k<at?C.green:k===at?C.red:'#c2c9d1';
    el('rect',{x:20,y:y,width:600,height:40,rx:8,fill:k===at?'#fdeceb':'#fbfcfd',stroke:col,'stroke-width':k===at?2:1},s);ktxt(s,34,y+25,d,{size:13,fill:k>at?'#9aa5b1':C.ink,weight:k===at?700:'normal'});ktxt(s,606,y+25,st,{size:12.5,anchor:'end',fill:col,weight:700});});
  out(h).innerHTML='이 사례는 <b>'+DIAG[at].split(' — ')[0]+'</b>에서 처음 걸립니다. 아래 실패 카드에서 그림과 고치는 문장 조각을 확인하세요.';}
  allIn(h,up);up();};
