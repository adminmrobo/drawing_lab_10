/* ===================== 얼굴 그리기 (10 얼굴 기본편) =====================
 표정 값 p = {eye:0~1, brow:-1~1, corner:-1~1, open:0~1}
 형태 값 = {asp: 가로/세로, sq: 각진 정도 0~1, top: 위 너비/턱 너비, age: 처짐 0~1, yaw, pitch(도), eyeK: 눈 크기 배율, head: 머리 키우기}
 who: 머리 모양 (haru, sia, moa, doctor, yeongmi, master, teacher, none) */
var HAIR={haru:'#e78aa8',sia:'#22232b',moa:'#a8743f',doctor:'#2b2e38',yeongmi:'#b9bcc4',master:'#ececec',teacher:'#22305c',none:'#9aa5b1'};
var SKIN={master:'#ecc8ac',doctor:'#f1cfb2',teacher:'#f6d6be'};
function fp(o){o=o||{};var d={eye:0.6,brow:0,corner:0,open:0,asp:0.78,sq:0.25,top:1,age:0,yaw:0,pitch:0,eyeK:1,head:1,who:'none',guide:false,lines:99,wr:false,mark:true,sag:true,bones:0};for(var k in o)d[k]=o[k];return d;}
function headPts(cx,cy,r,p){
  var pts=[],n=2+p.sq*6,W=r*p.asp/0.78*0.92,top=p.top;
  for(var i=0;i<72;i++){var t=i/72*Math.PI*2;var c=Math.cos(t),s=Math.sin(t);
    var x=Math.sign(c)*Math.pow(Math.abs(c),2/n),y=Math.sign(s)*Math.pow(Math.abs(s),2/n);
    var lower=y>0,tp=top;var w;
    if(lower)w=W*(1-0.18*y*(1-p.sq))*(tp>=1?(1-0.45*(tp-1)*y):(1+0.7*(1-tp)*y));
    else w=W*(tp>=1?(1+0.25*(tp-1)):(1-0.35*(1-tp)));
    var hy=lower?r*1.22+(p.jaw||0):r;
    var sagx=p.age*0.06*r*(lower?y:0);pts.push([cx+x*w+(x>0?sagx:-sagx)*0,cy+y*hy+(lower?p.age*0.05*r*y*y:0)]);}
  return pts;}
function polyD(pts){return 'M'+pts.map(function(q){return P2(q[0],q[1]);}).join(' L')+'Z';}
function faceArt(s,cx,cy,r,o){var p=fp(o);var g=el('g',{},s);var yaw=rad(p.yaw||0),pit=rad(p.pitch||0);
  var hc=HAIR[p.who]||HAIR.none,skin=SKIN[p.who]||'#f8dcc6',ink=PC.ink,lw=Math.max(1.2,r/40);
  var R=r*p.head;var jaw=p.open*R*0.15;p.jaw=jaw;var crown=cy-R,chin=cy+R*1.22+jaw;var eyeY=cy+0.11*R+R*Math.sin(pit)*0.55;
  var dx=R*Math.sin(yaw)*0.92;var midX=cx+dx;
  /* 뒷머리 */
  if(p.who==='sia')el('path',{d:'M'+P2(cx-R*0.95,cy-R*0.2)+' Q'+P2(cx-R*1.15,cy+R*1.8)+' '+P2(cx-R*0.7,cy+R*2.1)+' L'+P2(cx+R*0.7,cy+R*2.1)+' Q'+P2(cx+R*1.15,cy+R*1.8)+' '+P2(cx+R*0.95,cy-R*0.2)+'Z',fill:hc,stroke:ink,'stroke-width':lw},g);
  if(p.who==='moa')el('path',{d:'M'+P2(cx-R*1.0,cy-R*0.1)+' Q'+P2(cx-R*1.3,cy+R*1.4)+' '+P2(cx-R*0.9,cy+R*1.9)+' L'+P2(cx+R*0.9,cy+R*1.9)+' Q'+P2(cx+R*1.3,cy+R*1.4)+' '+P2(cx+R*1.0,cy-R*0.1)+'Z',fill:hc,stroke:ink,'stroke-width':lw},g);
  if(p.who==='haru')el('path',{d:'M'+P2(cx-R*0.98,cy)+' Q'+P2(cx-R*1.1,cy+R*1.5)+' '+P2(cx-R*0.8,cy+R*1.7)+' L'+P2(cx+R*0.8,cy+R*1.7)+' Q'+P2(cx+R*1.1,cy+R*1.5)+' '+P2(cx+R*0.98,cy)+'Z',fill:hc,stroke:ink,'stroke-width':lw},g);
  if(p.who==='yeongmi')el('path',{d:'M'+P2(cx-R*1.02,cy-R*0.2)+' Q'+P2(cx-R*1.12,cy+R*0.9)+' '+P2(cx-R*0.85,cy+R*1.05)+' L'+P2(cx+R*0.85,cy+R*1.05)+' Q'+P2(cx+R*1.12,cy+R*0.9)+' '+P2(cx+R*1.02,cy-R*0.2)+'Z',fill:hc,stroke:ink,'stroke-width':lw},g);
  /* 목·어깨 */
  el('path',{d:'M'+P2(cx-R*0.32,chin-R*0.35)+' L'+P2(cx-R*0.36,chin+R*0.45)+' L'+P2(cx+R*0.36,chin+R*0.45)+' L'+P2(cx+R*0.32,chin-R*0.35)+'Z',fill:skin,stroke:ink,'stroke-width':lw},g);
  var col={haru:'#f4f1ea',sia:'#2f3340',moa:'#3b3a46',doctor:'#e9edf2',yeongmi:'#d9c4a3',master:'#24346a',teacher:'#80868e',none:'#cfd6de'}[p.who]||'#cfd6de';
  el('path',{d:'M'+P2(cx-R*1.5,chin+R*0.95)+' Q'+P2(cx-R*1.2,chin+R*0.42)+' '+P2(cx-R*0.36,chin+R*0.4)+' L'+P2(cx+R*0.36,chin+R*0.4)+' Q'+P2(cx+R*1.2,chin+R*0.42)+' '+P2(cx+R*1.5,chin+R*0.95)+'Z',fill:col,stroke:ink,'stroke-width':lw},g);
  if(p.who==='yeongmi')el('path',{d:'M'+P2(cx-R*0.55,chin+R*0.3)+' Q'+P2(cx,chin+R*0.7)+' '+P2(cx+R*0.55,chin+R*0.3)+' L'+P2(cx+R*0.3,chin+R*0.95)+' L'+P2(cx+R*0.12,chin+R*0.95)+' L'+P2(cx+R*0.2,chin+R*0.55)+' Q'+P2(cx,chin+R*0.6)+' '+P2(cx-R*0.4,chin+R*0.45)+'Z',fill:'#7d1f2b',stroke:ink,'stroke-width':lw},g);
  if(p.who==='doctor'){el('path',{d:'M'+P2(cx-R*0.18,chin+R*0.42)+' L'+P2(cx,chin+R*0.95)+' L'+P2(cx+R*0.18,chin+R*0.42)+'Z',fill:'#1f6f6a'},g);}
  if(p.who==='teacher')arrow(g,cx+R*0.95,cy-R*0.25,cx+R*1.15,cy+R*0.2,{stroke:'#d9a33a',w:lw*1.6,head:R*0.12});
  /* 얼굴 윤곽 */
  var pts=headPts(cx,cy,R,p);el('path',{d:polyD(pts),fill:skin,stroke:ink,'stroke-width':lw*1.3},g);
  /* 뼈 드러남(나이·뼈 슬라이더) */
  var bone=Math.max(p.bones,p.age*0.9);
  if(bone>0.2){var bo=Math.min(1,(bone-0.2)/0.6);pth(g,'M'+P2(cx-R*0.62,eyeY+R*0.3)+' Q'+P2(cx-R*0.55,eyeY+R*0.5)+' '+P2(cx-R*0.38,eyeY+R*0.55),{w:lw,op:bo});pth(g,'M'+P2(cx+R*0.62,eyeY+R*0.3)+' Q'+P2(cx+R*0.55,eyeY+R*0.5)+' '+P2(cx+R*0.38,eyeY+R*0.55),{w:lw,op:bo});}
  /* 앞머리 */
  if(p.who!=='none'){var bang;
    if(p.who==='master'){bang='M'+P2(cx-R*0.95,cy-R*0.05)+' Q'+P2(cx-R*0.9,crown-R*0.15)+' '+P2(cx,crown-R*0.12)+' Q'+P2(cx+R*0.9,crown-R*0.15)+' '+P2(cx+R*0.95,cy-R*0.05)+' Q'+P2(cx+R*0.6,crown+R*0.25)+' '+P2(cx,crown+R*0.28)+' Q'+P2(cx-R*0.6,crown+R*0.25)+' '+P2(cx-R*0.95,cy-R*0.05)+'Z';}
    else if(p.who==='doctor'){bang='M'+P2(cx-R*0.98,cy+R*0.05)+' Q'+P2(cx-R*1.05,crown-R*0.1)+' '+P2(cx,crown-R*0.15)+' Q'+P2(cx+R*1.05,crown-R*0.1)+' '+P2(cx+R*0.98,cy+R*0.05)+' Q'+P2(cx+R*0.6,crown+R*0.4)+' '+P2(cx+R*0.1,crown+R*0.45)+' Q'+P2(cx-R*0.5,crown+R*0.3)+' '+P2(cx-R*0.98,cy+R*0.05)+'Z';}
    else{bang='M'+P2(cx-R*1.02,cy+R*0.2)+' Q'+P2(cx-R*1.1,crown-R*0.15)+' '+P2(cx,crown-R*0.18)+' Q'+P2(cx+R*1.1,crown-R*0.15)+' '+P2(cx+R*1.02,cy+R*0.2)+' L'+P2(cx+R*0.75,cy-R*0.4)+' L'+P2(cx+R*0.4,cy-R*0.3)+' L'+P2(cx+R*0.12,cy-R*0.46)+' L'+P2(cx-R*0.2,cy-R*0.3)+' L'+P2(cx-R*0.5,cy-R*0.45)+' L'+P2(cx-R*0.8,cy-R*0.3)+'Z';}
    el('path',{d:bang,fill:hc,stroke:ink,'stroke-width':lw},g);
    if(p.mark){
      if(p.who==='haru'){el('circle',{cx:cx-R*0.55,cy:crown-R*0.12,r:R*0.28,fill:hc,stroke:ink,'stroke-width':lw},g);el('circle',{cx:cx+R*0.55,cy:crown-R*0.12,r:R*0.28,fill:hc,stroke:ink,'stroke-width':lw},g);
        el('path',{d:'M'+P2(cx-R*0.06,crown+R*0.02)+' L'+P2(cx+R*0.06,crown+R*0.02)+' L'+P2(cx+R*0.03,cy-R*0.4)+' L'+P2(cx-R*0.08,cy-R*0.38)+'Z',fill:'#1e2f6e'},g);}
      if(p.who==='moa'){pth(g,'M'+P2(cx-R*0.95,cy-R*0.32)+' Q'+P2(cx,crown-R*0.35)+' '+P2(cx+R*0.95,cy-R*0.32),{stroke:'#ffffff',w:R*0.14});pth(g,'M'+P2(cx-R*0.95,cy-R*0.32)+' Q'+P2(cx,crown-R*0.35)+' '+P2(cx+R*0.95,cy-R*0.32),{stroke:ink,w:lw*0.8,dash:'3 3'});
        var bx=cx+R*0.98,by=cy-R*0.15;el('path',{d:'M'+P2(bx,by)+' L'+P2(bx+R*0.28,by-R*0.18)+' L'+P2(bx+R*0.28,by+R*0.18)+'Z M'+P2(bx,by)+' L'+P2(bx-R*0.28,by-R*0.18)+' L'+P2(bx-R*0.28,by+R*0.18)+'Z',fill:'#ffffff',stroke:ink,'stroke-width':lw},g);}
      if(p.who==='doctor')pth(g,'M'+P2(cx+R*0.3,crown+R*0.05)+' Q'+P2(cx+R*0.45,crown+R*0.2)+' '+P2(cx+R*0.62,crown+R*0.45),{stroke:'#ffffff',w:R*0.07});}}
  /* 아타리 선 */
  if(p.guide){var gp={stroke:PC.guide,w:lw,dash:'5 4'};el('ellipse',{cx:cx,cy:cy,rx:R,ry:R,fill:'none',stroke:PC.guide,'stroke-width':lw,'stroke-dasharray':'5 4'},g);
    var ex=R*Math.cos(yaw);pth(g,'M'+P2(midX,crown)+' Q'+P2(cx+dx*1.3,cy)+' '+P2(midX,chin),gp);
    pth(g,'M'+P2(cx-R,eyeY)+' Q'+P2(cx,eyeY+R*Math.sin(pit)*0.9)+' '+P2(cx+R,eyeY),gp);}
  /* 귀 */
  var earY=eyeY+R*0.12-R*Math.sin(pit)*0.9;
  var earXs=[];[-1,1].forEach(function(sd){var az=sd*90+(p.yaw||0);if(Math.abs(az)>100)return;var ex=cx+R*0.92*Math.sin(rad(az))*(Math.abs(az)>45?1:p.asp/0.78);earXs.push(ex);
    el('ellipse',{cx:ex,cy:earY,rx:R*0.12*Math.max(0.5,Math.abs(Math.sin(rad(az)))),ry:R*0.2,fill:skin,stroke:ink,'stroke-width':lw},g);});
  if(p.who==='yeongmi')earXs.forEach(function(ex){el('circle',{cx:ex,cy:earY+R*0.25,r:R*0.05,fill:'#d9a33a'},g);});
  /* 눈·눈썹 */
  var es=R*0.18*p.eyeK,sep=R*0.38;var eyes=[-1,1].map(function(sd){var az=sd*24+(p.yaw||0);return [sd,cx+R*0.93*Math.sin(rad(az)),Math.cos(rad(az)),az];});
  eyes.forEach(function(E2){var side=E2[0],x=E2[1],sc=Math.max(0.05,E2[2]);if(Math.abs(E2[3])>88)return;
    var w=es*1.15*sc,hgt=es*0.95*Math.max(0.06,p.eye);var smile=p.corner>0.45&&p.eye<0.45;
    if(p.eye<0.08){pth(g,'M'+P2(x-w,eyeY)+' Q'+P2(x,eyeY+es*0.35)+' '+P2(x+w,eyeY),{w:lw*1.4});}
    else if(smile){pth(g,'M'+P2(x-w,eyeY+es*0.2)+' Q'+P2(x,eyeY-es*0.6)+' '+P2(x+w,eyeY+es*0.2),{w:lw*1.6});}
    else{el('ellipse',{cx:x,cy:eyeY,rx:w,ry:hgt,fill:'#ffffff',stroke:ink,'stroke-width':lw*1.2},g);var ir=Math.min(w,hgt)*0.75*(p.eye>0.9?0.6:1);el('circle',{cx:x+dx*0.08,cy:eyeY+hgt*0.05,r:Math.max(1,ir),fill:p.who==='sia'?'#6d7380':'#3a2e2a'},g);
      pth(g,'M'+P2(x-w*1.1,eyeY-hgt*0.85)+' Q'+P2(x,eyeY-hgt*1.35)+' '+P2(x+w*1.1,eyeY-hgt*0.85),{w:lw*1.8});}
    /* 눈썹: brow>0 안쪽이 올라감, brow<0 안쪽이 내려감 */
    var inner=x-side*w*1.1,outer=x+side*w*1.15,by0=eyeY-es*1.55;var ib=by0-p.brow*es*0.75,ob=by0+p.brow*es*0.15-Math.max(0,p.eye-0.8)*es*0.6;
    pth(g,'M'+P2(inner,ib)+' Q'+P2((inner+outer)/2,Math.min(ib,ob)-es*0.25)+' '+P2(outer,ob),{w:lw*2.2*(p.who==='doctor'?1.6:1)});
    if(p.brow<-0.5)pth(g,'M'+P2(cx+dx-side*es*0.25,by0+es*0.2)+' L'+P2(cx+dx-side*es*0.15,by0-es*0.4),{w:lw*0.9});
    if(p.who==='doctor'&&p.mark)el('circle',{cx:x,cy:eyeY,r:w*1.35,fill:'none',stroke:'#2a2a2a','stroke-width':lw*1.1},g);});
  /* 코 */
  var noseY=eyeY+(chin-eyeY)*0.42;
  pth(g,'M'+P2(midX+R*0.02,noseY-R*0.05)+' L'+P2(midX+R*0.06*Math.sign(p.yaw||1),noseY),{w:lw*1.2});
  if(Math.abs(p.yaw)>55){var sg=Math.sign(p.yaw),nx=cx+sg*R*0.95*Math.sin(rad(Math.min(90,Math.abs(p.yaw))));el('path',{d:'M'+P2(nx-sg*R*0.05,noseY-R*0.3)+' L'+P2(nx+sg*R*0.14,noseY)+' L'+P2(nx-sg*R*0.04,noseY+R*0.04)+'Z',fill:skin,stroke:ink,'stroke-width':lw},g);}
  /* 입 */
  var mY=noseY+(chin-noseY)*0.36,mw=R*0.3*Math.cos(yaw*0.8),cU=p.corner*R*0.12,op=p.open*R*0.28;
  if(op>R*0.03){var top_='M'+P2(midX-mw,mY-cU)+' Q'+P2(midX,mY-op*0.35-cU*0.2)+' '+P2(midX+mw,mY-cU);var bot=' Q'+P2(midX,mY+op+(p.corner>0?op*0.3:0))+' '+P2(midX-mw,mY-cU)+'Z';
    el('path',{d:top_+bot,fill:'#8a3442',stroke:ink,'stroke-width':lw*1.2},g);if(p.open>0.4&&p.brow<-0.3)pth(g,'M'+P2(midX-mw*0.8,mY-cU*0.5)+' L'+P2(midX+mw*0.8,mY-cU*0.5),{stroke:'#ffffff',w:lw*1.6});}
  else pth(g,'M'+P2(midX-mw,mY-cU)+' Q'+P2(midX,mY+cU*0.9)+' '+P2(midX+mw,mY-cU),{w:lw*1.4});
  /* 나이 주름 */
  if(p.wr){var W=wrinkleSet(p.ageYears||20);var sg=p.sag?1:0;W.forEach(function(k){var a={w:lw*0.9,stroke:'#8b6f5f'};
    if(k==='under')[-1,1].forEach(function(sd){pth(g,'M'+P2(cx+sd*sep-es,eyeY+es*1.1)+' Q'+P2(cx+sd*sep,eyeY+es*(1.5+0.5*sg))+' '+P2(cx+sd*sep+es,eyeY+es*1.1),a);});
    if(k==='fore')[0,1].forEach(function(i){pth(g,'M'+P2(cx-R*0.45,crown+R*(0.45+i*0.13))+' Q'+P2(cx,crown+R*(0.42+i*0.13))+' '+P2(cx+R*0.45,crown+R*(0.45+i*0.13)),a);});
    if(k==='naso')[-1,1].forEach(function(sd){pth(g,'M'+P2(cx+sd*R*0.18,noseY)+' Q'+P2(cx+sd*R*(0.34+0.06*sg),noseY+R*0.18)+' '+P2(cx+sd*R*(0.3+0.05*sg),mY+R*0.12*sg+R*0.05),a);});
    if(k==='glab')[-1,1].forEach(function(sd){pth(g,'M'+P2(cx+sd*R*0.05,eyeY-es*1.8)+' L'+P2(cx+sd*R*0.06,eyeY-es*1.1),a);});
    if(k==='crow')[-1,1].forEach(function(sd){var x0=cx+sd*(sep+es*1.3);pth(g,'M'+P2(x0,eyeY-es*0.4)+' L'+P2(x0+sd*es*0.5,eyeY-es*(0.6-0.4*sg))+' M'+P2(x0,eyeY)+' L'+P2(x0+sd*es*0.6,eyeY+es*0.3*sg)+' M'+P2(x0,eyeY+es*0.4)+' L'+P2(x0+sd*es*0.5,eyeY+es*(0.6+0.3*sg)),a);});
    if(k==='jowl')[-1,1].forEach(function(sd){pth(g,'M'+P2(cx+sd*R*0.4,mY+R*0.05)+' Q'+P2(cx+sd*R*0.45,mY+R*(0.2+0.12*sg))+' '+P2(cx+sd*R*0.3,chin-R*0.05+R*0.08*sg),a);});
    if(k==='neck')[-1,1].forEach(function(sd){pth(g,'M'+P2(cx+sd*R*0.12,chin+R*0.05)+' L'+P2(cx+sd*R*0.16,chin+R*0.38),a);});});}
  if(p.who==='master'&&p.mark){el('path',{d:'M'+P2(midX-R*0.32,mY+R*0.05)+' Q'+P2(midX,chin+R*0.25)+' '+P2(midX+R*0.32,mY+R*0.05)+' Q'+P2(midX,mY+R*0.25)+' '+P2(midX-R*0.32,mY+R*0.05)+'Z',fill:'#f1f1f1',stroke:ink,'stroke-width':lw},g);}
  return {eyeY:eyeY,noseY:noseY,mouthY:mY,chin:chin,crown:crown,midX:midX,earY:earY};}
/* 나이별 주름 자리 (예시값, 나이 문턱) */
var WRK=[['under','눈 밑',38],['fore','이마',42],['naso','팔자주름',45],['glab','미간',50],['crow','눈꼬리',52],['jowl','턱선 처짐',58],['neck','목',62]];
function wrinkleSet(age){return WRK.filter(function(w){return age>=w[2];}).map(function(w){return w[0];});}
function vtxt4(v){return '('+v.map(function(x){return num(x,2);}).join(', ')+')';}
function d4(a,b,dims){var s=0;(dims||[0,1,2,3]).forEach(function(i){s+=(a[i]-b[i])*(a[i]-b[i]);});return Math.sqrt(s);}
function toFace(v){return {eye:v[0],brow:v[1],corner:v[2],open:v[3]};}
