/* 구조 먼저 그리기 연구실 09 · 헤어 캐스팅 편 — 실험 패널 모음 (외부 라이브러리 없음) */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var C={teal:'#0f8f84',orange:'#e8731a',navy:'#1e2f6e',blue:'#2458d6',green:'#13733a',red:'#c9302c',purple:'#6b4fb0',grid:'#e3e8ee',muted:'#5b6874',ink:'#16212b'};
var KFONT='"IBM Plex Sans KR","Malgun Gothic","Noto Sans KR",sans-serif';
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var P={};

/* ---------- 공용 도구 ---------- */
function el(tag,a,parent){var e=document.createElementNS(NS,tag);for(var k in a){if(a[k]!=null)e.setAttribute(k,a[k]);}if(parent)parent.appendChild(e);return e;}
function ktxt(p,x,y,s,a){a=a||{};var t=el('text',{x:x,y:y,'font-size':a.size||13,fill:a.fill||C.muted,'font-family':KFONT,'text-anchor':a.anchor||'start','font-weight':a.weight||'normal'},p);t.textContent=s;return t;}
function svgOf(h,W,H,label){h.innerHTML='';return el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'실험 그림: '+(label||noteOf(h))},h);}
function noteOf(h){var n=h.parentNode&&h.parentNode.querySelector('.ph small');return n?n.textContent:'';}
function canvasOf(h,W,H,mw){h.innerHTML='';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.width='100%';c.style.maxWidth=(mw||W*1.2)+'px';c.style.margin='0 auto';c.style.height='auto';c.style.display='block';c.style.borderRadius='10px';c.setAttribute('role','img');c.setAttribute('aria-label','실험 그림: '+noteOf(h));h.appendChild(c);return c;}
function out(h){return h.parentNode.querySelector('.readout');}
function ctl(h){return h.parentNode.querySelector('.ctrl');}
function f2(v,d){d=d==null?2:d;if(d===0)return String(Math.round(v));var m=Math.pow(10,d);var s=(Math.round(v*m)/m).toFixed(d);s=s.replace(/\.?0+$/,'');if(s==='-0')s='0';return s;}
function num(v,d){return v<0?'−'+f2(-v,d):f2(v,d);}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lerp(a,b,t){return a+(b-a)*t;}
function hex(c){c=c.replace('#','');return[parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)];}
function rgb(a){return 'rgb('+a.map(function(v){return Math.round(clamp(v,0,255));}).join(',')+')';}
function mix(c1,c2,t){var a=hex(c1),b=hex(c2);return rgb([lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]);}
function shade(c,k){var a=hex(c);return rgb([a[0]*k,a[1]*k,a[2]*k]);}
function rad(d){return d*Math.PI/180;}
function seg(h,sel,cb){var bs=ctl(h).querySelectorAll(sel);bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b);});});}
function rng(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function onIn(inp,f){inp.addEventListener('input',f);}
function svgPt(s,e){var m=s.getScreenCTM().inverse();var q=s.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(m);}

var M={"EMO": {"joy": ["기쁨", [0.3, 0.1, 0.9, 0.5]], "anger": ["분노", [0.8, -0.9, -0.4, 0.6]], "sad": ["슬픔", [0.4, 0.8, -0.7, 0.2]], "surprise": ["놀람", [1.0, 1.0, 0.0, 0.9]], "fear": ["공포", [0.9, 0.6, -0.4, 0.6]], "disgust": ["혐오", [0.4, -0.4, -0.5, 0.1]], "trust": ["신뢰", [0.55, 0.1, 0.4, 0.0]], "anticip": ["기대", [0.8, -0.2, 0.2, 0.1]], "neutral": ["무표정", [0.6, 0.0, 0.0, 0.0]]}, "SIX": ["joy", "anger", "sad", "surprise", "fear", "disgust"], "CAUSE": [["화가 났다", "감정", [0.8, -0.8, -0.4, 0.5]], ["겁이 났다", "감정", [0.9, 0.6, -0.3, 0.5]], ["억울해서 운다", "감정", [0.3, 0.7, -0.7, 0.3]], ["춥다", "몸", [0.95, 0.5, -0.4, 0.4]], ["덥다", "몸", [0.35, 0.5, -0.6, 0.3]], ["하품한다", "몸", [0.0, 0.6, 0.0, 1.0]], ["맛없다", "식사", [0.35, -0.5, -0.5, 0.0]], ["맛있다", "식사", [0.2, 0.2, 0.8, 0.0]]], "OFF": [[0.15, 0.25, 0.2, -0.15], [-0.15, -0.25, -0.2, 0.15], [0.2, -0.3, 0.25, 0.2], [-0.2, 0.3, -0.25, -0.2]], "DIMS": {"all": [0, 1, 2, 3], "no_eye": [1, 2, 3], "no_brow": [0, 2, 3], "no_mouth": [0, 1]}, "WHEEL": [["joy", "기쁨", ["평온", "기쁨", "황홀"]], ["trust", "신뢰", ["수용", "신뢰", "숭배"]], ["fear", "공포", ["걱정", "공포", "두려움에 질림"]], ["surprise", "놀람", ["얼떨떨함", "놀람", "경악"]], ["sad", "슬픔", ["시무룩", "슬픔", "비탄"]], ["disgust", "혐오", ["지겨움", "혐오", "증오"]], ["anger", "분노", ["짜증", "분노", "격노"]], ["anticip", "기대", ["관심", "기대", "경계"]]], "DYAD": ["사랑", "순종", "경외", "실망", "후회", "경멸", "공격성", "낙관"], "PULL": {"Z": ["큰광대근", [-0.5, -0.866]], "Ri": ["입꼬리당김근", [-1.0, 0.0]], "D": ["입꼬리내림근", [-0.259, 0.966]]}, "MUS": ["F", "Cor", "L", "O", "Z", "D", "J"], "MUSN": {"F": "이마근", "Cor": "눈썹주름근", "L": "윗눈꺼풀올림근", "O": "눈둘레근", "Z": "큰광대근", "D": "입꼬리내림근", "J": "턱 내림(입 벌림)"}, "ACT": {"joy": {"O": 0.8, "Z": 0.9, "J": 0.5, "F": 0.1}, "anger": {"Cor": 0.9, "L": 0.5, "D": 0.4, "J": 0.6}, "sad": {"F": 0.8, "O": 0.57, "D": 0.7, "J": 0.2}, "surprise": {"F": 1.0, "L": 1.0, "J": 0.9}, "fear": {"F": 0.9, "Cor": 0.3, "L": 0.75, "D": 0.4, "J": 0.6}, "disgust": {"Cor": 0.4, "O": 0.57, "D": 0.5, "J": 0.1}}, "SHAPE": {"oval": ["타원", [0.72, 0.2]], "round": ["원", [0.95, 0.15]], "rect": ["긴 네모", [0.78, 0.85]]}, "SPECIAL": {"tri": ["역삼각형", [0.75, 0.6, 1.6]], "wide": ["아래가 넓은 꼴", [0.8, 0.6, 0.65]], "penta": ["오각형", [0.8, 0.7, 1.1]], "hexa": ["육각형", [0.82, 0.75, 1.0]], "long": ["가는 타원", [0.6, 0.2, 1.0]], "cube": ["정육면체꼴", [0.98, 0.8, 1.0]]}, "WRK": [["under", "눈 밑", 38], ["fore", "이마", 42], ["naso", "팔자주름", 45], ["glab", "미간", 50], ["crow", "눈꼬리", 52], ["jowl", "턱선 처짐", 58], ["neck", "목", 62]], "AGES": {"yeongmi": 35, "doctor": 35, "doctor10": 45, "doctor20": 55, "master": 75}, "LINES": [["얼굴 윤곽", 100, 10, false], ["앞머리 덩어리", 60, 9, false], ["머리띠 프릴", 40, 9, true], ["머리카락 가닥 1", 30, 2, false], ["머리카락 가닥 2", 29, 2, false], ["머리카락 가닥 3", 28, 2, false], ["왼눈", 21, 10, false], ["오른눈", 21, 10, false], ["목 근육선", 20, 3, false], ["왼쪽 리본", 18, 10, true], ["눈썹", 15, 8, false], ["쌍꺼풀", 14, 3, false], ["입", 12, 8, false], ["코", 6, 5, false]], "AVG_EYE": 0.5, "MOA_EYE": 0.6, "STEP_ERR": 2.0, "N_PARTS": 5};
function board(el_,items){el_.innerHTML=items.map(function(it){return '<div class="'+(it[2]?'good':'bad')+'"><span>'+it[0]+'</span><b>'+it[1]+'</b></div>';}).join('');}
function say(el_,lines){el_.innerHTML=lines.map(function(l){return '<div class="line"><img src="../assets/chars/'+l[0]+'_'+l[1]+'.webp" alt="" width="48" height="48"><div class="bub"><b>'+l[2]+'</b>'+l[3]+'</div></div>';}).join('');}
function missions(el_,state,touched){el_.querySelectorAll('li').forEach(function(li,i){if(touched&&state[i])li.classList.add('done');});}
var DONE={};
var PC={ink:'#3a3f47',soft:'#9aa5b1',guide:'#e0337f',paper:'#ffffff',hot:'#e8731a',fill:'#dfe6ee'};
function pth(s,d,a){a=a||{};return el('path',{d:d,fill:a.fill||'none',stroke:a.stroke||PC.ink,'stroke-width':a.w||2,'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function ln(s,x1,y1,x2,y2,a){a=a||{};return el('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:a.stroke||PC.ink,'stroke-width':a.w||2,'stroke-linecap':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function P2(x,y){return x.toFixed(1)+','+y.toFixed(1);}
function wrapT(t,n){var out=[],cur='';t.split(' ').forEach(function(w){if((cur+' '+w).trim().length>n&&cur){out.push(cur);cur=w;}else cur=(cur?cur+' ':'')+w;});if(cur)out.push(cur);var o2=[];out.forEach(function(l){while(l.length>n+2){o2.push(l.slice(0,n));l=l.slice(n);}o2.push(l);});return o2;}
function wtxt(s,x,y,t,n,lh,a){wrapT(t,n).forEach(function(l,i){ktxt(s,x,y+i*lh,l,a);});}
function pick(h,sel){return ctl(h).querySelector(sel);}
function rv(h,name){var e=pick(h,'[name='+name+']');return e?(e.type==='checkbox'?e.checked:(e.tagName==='SELECT'?e.value:+e.value)):null;}
function allIn(h,f){ctl(h).querySelectorAll('input,select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function bg(s,W,H){el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);}
function seg2(h,cb){var bs=ctl(h).querySelectorAll('button[data-v]');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b.dataset.v);});});}
function verdict(ok,txt){return '<span style="color:'+(ok?C.green:C.red)+';font-weight:700">'+(ok?'✔ ':'⚠ ')+txt+'</span>';}
function frame(s,x,y,w,h,a){a=a||{};return el('rect',{x:x,y:y,width:w,height:h,fill:a.fill||PC.paper,stroke:a.stroke||PC.ink,'stroke-width':a.w||1.6,rx:a.rx||0},s);}
var CLIPN=0;
function clipTo(s,x,y,w,h){var id='cl'+(++CLIPN)+'_'+Math.floor(Math.random()*1e6);var d=el('defs',{},s);var c=el('clipPath',{id:id},d);el('rect',{x:x,y:y,width:w,height:h},c);return el('g',{'clip-path':'url(#'+id+')'},s);}
function arrow(s,x1,y1,x2,y2,a){a=a||{};var col=a.stroke||PC.ink,w=a.w||2.4,ang=Math.atan2(y2-y1,x2-x1),L=a.head||10;
  if(a.hollow){var nx=-Math.sin(ang)*w*1.6,ny=Math.cos(ang)*w*1.6;var bx=x2-Math.cos(ang)*L,by=y2-Math.sin(ang)*L;
    el('path',{d:'M'+P2(x1+nx,y1+ny)+' L'+P2(bx+nx,by+ny)+' L'+P2(bx+nx*2.6,by+ny*2.6)+' L'+P2(x2,y2)+' L'+P2(bx-nx*2.6,by-ny*2.6)+' L'+P2(bx-nx,by-ny)+' L'+P2(x1-nx,y1-ny)+'Z',fill:'#fff',stroke:col,'stroke-width':1.8,'stroke-linejoin':'round'},s);return;}
  ln(s,x1,y1,x2-Math.cos(ang)*L*0.6,y2-Math.sin(ang)*L*0.6,{stroke:col,w:w,dash:a.dash});
  el('path',{d:'M'+P2(x2,y2)+' L'+P2(x2-Math.cos(ang-0.45)*L,y2-Math.sin(ang-0.45)*L)+' L'+P2(x2-Math.cos(ang+0.45)*L,y2-Math.sin(ang+0.45)*L)+'Z',fill:col},s);}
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
/* ===================== 퀴즈·지식 색인·꾸러미 ===================== */
function quiz(q){var ans=+q.getAttribute('data-ans');var fb=q.querySelector('.fb');var OK=q.querySelector('.qok'),NO=q.querySelector('.qno');q.querySelectorAll('.opts button').forEach(function(b,i){b.addEventListener('click',function(){q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});b.classList.add(i===ans?'ok':'no');fb.innerHTML=i===ans?'⭕ '+OK.innerHTML:'❌ '+NO.innerHTML;});});}
function kg(){var raw=document.getElementById('kg-raw');var mount=document.getElementById('kg-mount');if(!raw||!mount)return;var K=JSON.parse(raw.textContent);var LG=(document.documentElement.lang||'ko').slice(0,2);function tx(o){o=o||{};return o[LG]||o.en||o.ko||'';}
  mount.innerHTML='<input class="kg-search" type="search"><div class="kg-list"></div>';var list=mount.querySelector('.kg-list'),inp=mount.querySelector('input');inp.placeholder='개념 찾기 (예: 거리, 평균, 보간)';inp.setAttribute('aria-label','지식 색인 검색');
  var TY={Concept:'개념',Method:'방법',Analogy:'비유',Application:'쓰임',OpenQuestion:'열린 질문'};var pre=document.body.getAttribute('data-root')||'';
  function render(){var qv=inp.value.trim().toLowerCase();list.innerHTML=K.nodes.filter(function(n){return !qv||(n.label.ko+' '+n.label.en+' '+tx(n.label)+' '+tx(n.definition)).toLowerCase().indexOf(qv)>=0;}).map(function(n){
    var nb=K.edges.filter(function(e){return e.s===n.id||e.o===n.id;}).map(function(e){var o=e.s===n.id?e.o:e.s;var m=K.nodes.filter(function(x){return x.id===o;})[0];return m?tx(m.label):'';}).filter(Boolean);
    return '<div class="kg-item"><span class="t">'+(TY[n.type]||n.type)+'</span><b>'+tx(n.label)+'</b><span class="muted">'+(tx(n.label)===n.label.en?'':n.label.en)+'</span><div>'+tx(n.definition)+'</div>'+(nb.length?'<div class="muted" style="font-size:12.5px">이웃: '+nb.join(', ')+'</div>':'')+'<a href="'+pre+n.page+n.anchor+'">설명 보러 가기 →</a></div>';}).join('');}
  inp.addEventListener('input',render);render();var ex=document.getElementById('export-mount');if(!ex)return;
  ex.innerHTML='<div class="exp-btns"><button class="btn" data-x="json">kg.json</button><button class="btn" data-x="ld">JSON-LD</button><button class="btn" data-x="ttl">Turtle (Protégé)</button><button class="btn" data-x="csv">CSV (Neo4j·Gephi)</button><button class="btn" data-x="bib">BibTeX</button><button class="btn" data-x="ris">RIS</button></div>';
  function dl(name,text,type){var b=new Blob([text],{type:type||'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
  var base=K.page;var refs=JSON.parse((document.getElementById('refs-csl')||{textContent:'[]'}).textContent);
  ex.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var x=b.getAttribute('data-x');
    if(x==='json')dl(base+'.kg.json',JSON.stringify(K,null,2),'application/json');
    if(x==='ld')dl(base+'.jsonld',document.getElementById('kg-ld').textContent,'application/ld+json');
    if(x==='ttl'){var t='@prefix lab: <urn:lab:> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n@prefix skos: <http://www.w3.org/2004/02/skos/core#> .\n\n';K.nodes.forEach(function(n){t+='<urn:'+n.id+'> a lab:'+n.type+' ;\n  skos:prefLabel "'+n.label.ko+'"@ko , "'+n.label.en+'"@en ;\n  rdfs:comment "'+n.definition.ko.replace(/"/g,'\\"')+'"@ko .\n\n';});K.edges.forEach(function(e){t+='<urn:'+e.s+'> lab:'+e.p+' <urn:'+e.o+'> .\n';});dl(base+'.ttl',t,'text/turtle');}
    if(x==='csv'){var c='id,type,label_ko,label_en,anchor\n'+K.nodes.map(function(n){return [n.id,n.type,n.label.ko,n.label.en,n.page+n.anchor].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(',');}).join('\n');c+='\n\nsource,relation,target\n'+K.edges.map(function(e){return [e.s,e.p,e.o].join(',');}).join('\n');dl(base+'.csv',c,'text/csv');}
    if(x==='bib')dl(base+'.bib',refs.map(function(r){return '@misc{'+r.id+',\n  title = {'+r.title+'},\n  author = {'+r.author+'},\n  note = {'+(r.note||'')+'},\n  year = {'+r.year+'}\n}';}).join('\n\n'));
    if(x==='ris')dl(base+'.ris',refs.map(function(r){return 'TY  - GEN\nTI  - '+r.title+'\nAU  - '+r.author+'\nPY  - '+r.year+'\nN1  - '+(r.note||'')+'\nER  - ';}).join('\n'));});});}

function boot(){document.querySelectorAll('[data-panel]').forEach(function(h){var k=h.getAttribute('data-panel');if(P[k]){try{P[k](h);}catch(e){h.textContent='실험을 불러오지 못했습니다.';if(window.console)console.warn(k,e);}}});
  document.querySelectorAll('.quiz').forEach(quiz);kg();practice();
  var pr=document.getElementById('prog');if(pr)window.addEventListener('scroll',function(){var d=document.documentElement;pr.style.width=(100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%';},{passive:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
