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
function svgOf(h,W,H,label){h.innerHTML='';return el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Tajriba rasmi: '+(label||noteOf(h))},h);}
function noteOf(h){var n=h.parentNode&&h.parentNode.querySelector('.ph small');return n?n.textContent:'';}
function canvasOf(h,W,H,mw){h.innerHTML='';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.width='100%';c.style.maxWidth=(mw||W*1.2)+'px';c.style.margin='0 auto';c.style.height='auto';c.style.display='block';c.style.borderRadius='10px';c.setAttribute('role','img');c.setAttribute('aria-label','Tajriba rasmi: '+noteOf(h));h.appendChild(c);return c;}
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

var M={"EMO": {"joy": ["Quvonch", [0.3, 0.1, 0.9, 0.5]], "anger": ["Gʻazab", [0.8, -0.9, -0.4, 0.6]], "sad": ["Qaygʻu", [0.4, 0.8, -0.7, 0.2]], "surprise": ["Hayrat", [1.0, 1.0, 0.0, 0.9]], "fear": ["Qoʻrquv", [0.9, 0.6, -0.4, 0.6]], "disgust": ["Jirkanish", [0.4, -0.4, -0.5, 0.1]], "trust": ["Ishonch", [0.55, 0.1, 0.4, 0.0]], "anticip": ["Kutish", [0.8, -0.2, 0.2, 0.1]], "neutral": ["Ifodasiz", [0.6, 0.0, 0.0, 0.0]]}, "SIX": ["joy", "anger", "sad", "surprise", "fear", "disgust"], "CAUSE": [["Jahli chiqdi", "His", [0.8, -0.8, -0.4, 0.5]], ["Qoʻrqib ketdi", "His", [0.9, 0.6, -0.3, 0.5]], ["Alamdan yigʻlayapti", "His", [0.3, 0.7, -0.7, 0.3]], ["Sovuq", "Tana", [0.95, 0.5, -0.4, 0.4]], ["Issiq", "Tana", [0.35, 0.5, -0.6, 0.3]], ["Esnayapti", "Tana", [0.0, 0.6, 0.0, 1.0]], ["Bemaza", "Ovqat", [0.35, -0.5, -0.5, 0.0]], ["Mazali", "Ovqat", [0.2, 0.2, 0.8, 0.0]]], "OFF": [[0.15, 0.25, 0.2, -0.15], [-0.15, -0.25, -0.2, 0.15], [0.2, -0.3, 0.25, 0.2], [-0.2, 0.3, -0.25, -0.2]], "DIMS": {"all": [0, 1, 2, 3], "no_eye": [1, 2, 3], "no_brow": [0, 2, 3], "no_mouth": [0, 1]}, "WHEEL": [["joy", "Quvonch", ["Osoyishtalik", "Quvonch", "Vajd"]], ["trust", "Ishonch", ["Qabul", "Ishonch", "Sigʻinish"]], ["fear", "Qoʻrquv", ["Xavotir", "Qoʻrquv", "Dahshat"]], ["surprise", "Hayrat", ["Gangish", "Hayrat", "Lol qolish"]], ["sad", "Qaygʻu", ["Xomushlik", "Qaygʻu", "Motam"]], ["disgust", "Jirkanish", ["Zerikish", "Jirkanish", "Nafrat"]], ["anger", "Gʻazab", ["Asabiylik", "Gʻazab", "Qahr"]], ["anticip", "Kutish", ["Qiziqish", "Kutish", "Hushyorlik"]]], "DYAD": ["Muhabbat", "Itoat", "Ehtirom", "Hafsala pirligi", "Pushaymonlik", "Mensimaslik", "Tajovuz", "Nekbinlik"], "PULL": {"Z": ["Katta yonoq muskuli", [-0.5, -0.866]], "Ri": ["Ogʻiz burchagi tortqichi", [-1.0, 0.0]], "D": ["Ogʻiz burchagi tushirgichi", [-0.259, 0.966]]}, "MUS": ["F", "Cor", "L", "O", "Z", "D", "J"], "MUSN": {"F": "Peshona muskuli", "Cor": "Qosh burishtirgich", "L": "Yuqori qovoq koʻtargich", "O": "Koʻz aylana muskuli", "Z": "Katta yonoq muskuli", "D": "Ogʻiz burchagi tushirgichi", "J": "Jagʻ tushishi (ogʻiz ochish)"}, "ACT": {"joy": {"O": 0.8, "Z": 0.9, "J": 0.5, "F": 0.1}, "anger": {"Cor": 0.9, "L": 0.5, "D": 0.4, "J": 0.6}, "sad": {"F": 0.8, "O": 0.57, "D": 0.7, "J": 0.2}, "surprise": {"F": 1.0, "L": 1.0, "J": 0.9}, "fear": {"F": 0.9, "Cor": 0.3, "L": 0.75, "D": 0.4, "J": 0.6}, "disgust": {"Cor": 0.4, "O": 0.57, "D": 0.5, "J": 0.1}}, "SHAPE": {"oval": ["Oval", [0.72, 0.2]], "round": ["Doira", [0.95, 0.15]], "rect": ["Choʻziq toʻrtburchak", [0.78, 0.85]]}, "SPECIAL": {"tri": ["Teskari uchburchak", [0.75, 0.6, 1.6]], "wide": ["Pasti keng shakl", [0.8, 0.6, 0.65]], "penta": ["Beshburchak", [0.8, 0.7, 1.1]], "hexa": ["Oltiburchak", [0.82, 0.75, 1.0]], "long": ["Ingichka oval", [0.6, 0.2, 1.0]], "cube": ["Kubsimon", [0.98, 0.8, 1.0]]}, "WRK": [["under", "Koʻz osti", 38], ["fore", "Peshona", 42], ["naso", "Burun-lab burmasi", 45], ["glab", "Qosh orasi", 50], ["crow", "Koʻz chekkasi", 52], ["jowl", "Jagʻ chizigʻi osilishi", 58], ["neck", "Boʻyin", 62]], "AGES": {"yeongmi": 35, "doctor": 35, "doctor10": 45, "doctor20": 55, "master": 75}, "LINES": [["Yuz konturi", 100, 10, false], ["Peshona sochi toʻplami", 60, 9, false], ["Bosh bogʻich burmasi", 40, 9, true], ["Soch tolasi 1", 30, 2, false], ["Soch tolasi 2", 29, 2, false], ["Soch tolasi 3", 28, 2, false], ["Chap koʻz", 21, 10, false], ["Oʻng koʻz", 21, 10, false], ["Boʻyin muskul chizigʻi", 20, 3, false], ["Chap lenta", 18, 10, true], ["Qosh", 15, 8, false], ["Ikki qavat qovoq", 14, 3, false], ["Ogʻiz", 12, 8, false], ["Burun", 6, 5, false]], "AVG_EYE": 0.5, "MOA_EYE": 0.6, "STEP_ERR": 2.0, "N_PARTS": 5};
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
var WRK=[['under','Koʻz osti',38],['fore','Peshona',42],['naso','Burun-lab burmasi',45],['glab','Qosh orasi',50],['crow','Koʻz chekkasi',52],['jowl','Jagʻ chizigʻi osilishi',58],['neck','Boʻyin',62]];
function wrinkleSet(age){return WRK.filter(function(w){return age>=w[2];}).map(function(w){return w[0];});}
function vtxt4(v){return '('+v.map(function(x){return num(x,2);}).join(', ')+')';}
function d4(a,b,dims){var s=0;(dims||[0,1,2,3]).forEach(function(i){s+=(a[i]-b[i])*(a[i]-b[i]);});return Math.sqrt(s);}
function toFace(v){return {eye:v[0],brow:v[1],corner:v[2],open:v[3]};}
/* ===================== 실험 패널 (10 얼굴 기본편) — M은 model.py에서 온 값 ===================== */
function EV(k){return M.EMO[k][1];}
function ENAME(k){return M.EMO[k][0];}
function nearestE(v,dims,keys){keys=keys||M.SIX;var b=null,bd=1e9;keys.forEach(function(k){var d=d4(v,EV(k),dims);if(d<bd){bd=d;b=k;}});return [b,bd];}
function judgeLine(win,txt){var who={T:['Rassom ustoz','#22305c'],R:['AbaBot','#e8731a'],H:['Hamkorlik','#0f8f84']}[win];return '<div style="margin-top:6px;padding:6px 10px;border-radius:8px;background:#f4f7fa"><b style="color:'+who[1]+'">Meva pashshasining hukmi → '+who[0]+'</b> · '+txt+'</div>';}

/* 목차: 얼굴 조종판 */
P.p0_face=function(h){var c=ctl(h);function up(){var v=[rv(h,'eye'),rv(h,'brow'),rv(h,'corner'),rv(h,'open')];var s=svgOf(h,640,330);bg(s,640,330);
  faceArt(s,170,140,80,{eye:v[0],brow:v[1],corner:v[2],open:v[3],who:rv(h,'who'),yaw:rv(h,'yaw'),guide:rv(h,'guide')});
  var n=nearestE(v);ktxt(s,340,60,'Rassom ustoz koʻradigan narsa',{size:14,fill:'#22305c',weight:700});
  wtxt(s,340,84,(v[1]<-0.4?'Qosh ichki uchlari tushib, qosh orasi tarang. ':v[1]>0.5?'Qosh ichki uchlari koʻtarilgan. ':'Qoshlar boʻshashgan. ')+(v[2]>0.4?'Ogʻiz burchaklari koʻtarilgan.':v[2]<-0.3?'Ogʻiz burchaklari osilgan.':'Ogʻiz tekis.'),26,18,{size:12.5,fill:C.ink});
  ktxt(s,340,170,'AbaBot koʻradigan narsa',{size:14,fill:C.orange,weight:700});ktxt(s,340,194,'Ifoda vektori '+vtxt4(v),{size:12.5,fill:C.ink});
  ktxt(s,340,216,'Eng yaqin asosiy his: '+ENAME(n[0])+' (masofa '+num(n[1],3)+')',{size:12.5,fill:C.ink});
  out(h).innerHTML='Bir xil yuzni Ustoz <b>soʻz</b> bilan, AbaBot esa <b>toʻrtta son</b> bilan yozadi. Qaysi biri foydali ekanini har qismda Meva pashshasi tajriba bilan hal qiladi.';}
  allIn(h,up);up();};

/* 1-1 표정이 생긴 까닭 */
P.p1_cause=function(h){function up(){var i=+rv(h,'case'),cs=M.CAUSE[i],v=cs[2],n=nearestE(v);var s=svgOf(h,640,300);bg(s,640,300);
  faceArt(s,150,120,72,Object.assign(toFace(v),{who:'haru'}));
  var tRight=0,rRight=0;M.CAUSE.forEach(function(c){tRight++;if(c[1]==='His')rRight++;});
  ktxt(s,300,50,'Vaziyat: '+cs[0],{size:15,fill:C.ink,weight:700});
  ktxt(s,300,90,'AbaBot: ifoda vektori '+ENAME(n[0])+'ga eng yaqin (masofa '+num(n[1],3)+')',{size:12.5,fill:C.orange});
  ktxt(s,300,112,'→ sababini ham "'+ENAME(n[0])+' hissi" deb javob berdi',{size:12.5,fill:C.orange});
  ktxt(s,300,150,'Ustoz: avval oldin-keyingi vaziyatni eslaydi',{size:12.5,fill:'#22305c'});ktxt(s,300,172,'→ sababi "'+cs[1]+'"',{size:12.5,fill:'#22305c'});
  ktxt(s,300,220,'Sakkiz vaziyat — sababni topdi: Ustoz '+tRight+'/8 · AbaBot '+rRight+'/8',{size:13,fill:C.ink,weight:700});
  out(h).innerHTML=(cs[1]==='His'?verdict(true,'Bu vaziyatda sabab his-tuygʻuning oʻzi, shuning uchun ikkalasi ham toʻgʻri.'):verdict(false,'Faqat yuzga qarasangiz '+ENAME(n[0])+' kabi koʻrinadi, lekin sababi '+cs[1]+'. Bitta ifodaning oʻzidan sababni ajratib boʻlmaydi.'));}
  allIn(h,up);up();};

/* 1-2 기본 감정 여섯 가지 */
P.p1_six=function(h){function up(){var v=[rv(h,'eye'),rv(h,'brow'),rv(h,'corner'),rv(h,'open')];var s=svgOf(h,640,330);bg(s,640,330);
  faceArt(s,120,130,70,toFace(v));var n=nearestE(v);ktxt(s,120,300,'Men yasagan yuz '+vtxt4(v),{size:12,anchor:'middle',fill:C.ink});
  M.SIX.forEach(function(k,i){var x=290+(i%3)*120,y=60+Math.floor(i/3)*150;faceArt(s,x,y,32,toFace(EV(k)));var d=d4(v,EV(k));
    ktxt(s,x,y+94,ENAME(k)+' · '+num(d,2),{size:12.5,anchor:'middle',fill:k===n[0]?C.orange:C.muted,weight:k===n[0]?700:'normal'});
    if(k===n[0])el('rect',{x:x-50,y:y-42,width:100,height:136,fill:'none',stroke:C.orange,'stroke-width':2,rx:8},s);});
  out(h).innerHTML='Eng yaqin asosiy his: <b>'+ENAME(n[0])+'</b> (masofa '+num(n[1],3)+').'+(n[1]>0.5?' Biroq u har qanday namunadan 0.5 dan koʻproq uzoq, shuning uchun uni asosiy hislardan tashqaridagi yuz (ifodasiz va h.k.) deb koʻrgan maʼqul.':'')+' Olti namuna ichida eng yaqin ikkitasi hayrat–qoʻrquv (0.648), eng uzoq ikkitasi gʻazab–hayrat (1.975).';}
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
    ktxt(s,470,275,nm,{size:15,anchor:'middle',fill:C.ink,weight:700});ktxt(s,470,300,'Burchak '+num(ang,1)+'° · kuch '+num(F[3],2)+' (= 1 − markazdan masofa '+num(rr,2)+')',{size:12.5,anchor:'middle'});
    out(h).innerHTML='Gʻildirak ustini bosing yoki suring. Markazga qanchalik yaqin boʻlsa, his shunchalik kuchli. AbaBot hisni <b>(burchak, kuch)</b> degan ikki son bilan yozadi va qoʻshni ikki hisni nisbat bilan aralashtiradi. Ustoz esa oʻsha joyga mos <b>soʻz</b> (hayajon, ranjish…) qoʻyib, ifodani tasavvur qiladi.';
    s.addEventListener('pointerdown',pick);s.addEventListener('pointermove',function(e){if(e.buttons)pick(e);});
    function pick(e){var q=svgPt(s,e);var dx=q.x-cx,dy=q.y-cy;if(Math.hypot(dx,dy)>R0+10)return;ang=(Math.atan2(dy,dx)*180/Math.PI+90+360)%360;rr=clamp(Math.hypot(dx,dy)/R0,0.05,1);up();}}
  up();};

/* 1-4 눈·눈썹·입 가리기 */
P.p1_parts=function(h){function up(){var k=rv(h,'hide');var dims=M.DIMS[k];var T=[];M.SIX.forEach(function(e){M.OFF.forEach(function(o){T.push([e,EV(e).map(function(x,i){return x+o[i];})]);});});
  var ok=0;T.forEach(function(t){if(nearestE(t[1],dims)[0]===t[0])ok++;});var s=svgOf(h,640,300);bg(s,640,300);
  M.SIX.forEach(function(e,i){var x=60+i*104,y=90;var f=toFace(EV(e));faceArt(s,x,y,34,f);
    if(k==='no_eye')el('rect',{x:x-34,y:y-14,width:68,height:22,fill:'#2d3440'},s);if(k==='no_brow')el('rect',{x:x-34,y:y-34,width:68,height:18,fill:'#2d3440'},s);if(k==='no_mouth')el('rect',{x:x-26,y:y+20,width:52,height:26,fill:'#2d3440'},s);
    ktxt(s,x,y+88,ENAME(e),{size:12.5,anchor:'middle'});});
  var res={all:20,no_eye:20,no_brow:13,no_mouth:15};var lab={all:'Hammasi koʻrinadi',no_eye:'Koʻz yopiq',no_brow:'Qosh yopiq',no_mouth:'Ogʻiz yopiq'};
  Object.keys(res).forEach(function(q,i){var x=80+i*140,w=110*res[q]/24;el('rect',{x:x,y:230,width:110,height:16,fill:'#eef2f6',rx:4},s);el('rect',{x:x,y:230,width:w,height:16,fill:q===k?C.orange:C.teal,rx:4},s);ktxt(s,x+55,270,lab[q]+' '+res[q]+'/24',{size:12.5,anchor:'middle',fill:C.ink});});
  out(h).innerHTML='24 ta sinov yuzini (olti his × toʻrt tebranish) eng yaqin namunaga qarab topamiz. Hozir: <b>'+ok+'/24</b>. Qoshlar yopilsa, natija eng koʻp tushadi: 13/24.';}
  allIn(h,up);up();};

/* 2-1 드러나는 뼈 */
P.p2_bones=function(h){function up(){var b=rv(h,'bone'),age=rv(h,'age');var s=svgOf(h,640,300);bg(s,640,300);
  faceArt(s,170,120,74,{who:'doctor',bones:b,age:sag(age)});
  var sk=0.6-0.5*sag(age);var vis=[['Yonoq suyagi',b>sk],['Pastki jagʻ burchagi',b>sk+0.1],['Qosh suyagi',b>sk-0.1]];
  vis.forEach(function(v,i){ktxt(s,340,80+i*30,v[0]+': '+(v[1]?'Chiziq boʻlib koʻrinadi':'Et ichida qoladi'),{size:13,fill:v[1]?C.ink:C.muted,weight:v[1]?700:'normal'});});
  ktxt(s,340,190,'Et qalinligi (misol) = 0.6 − 0.5 × osilish = '+num(sk,2),{size:12.5});ktxt(s,340,212,'Suyak boʻrtigʻi et qalinligidan katta boʻlsa, chiziq koʻrinadi',{size:12.5});
  out(h).innerHTML='Doktorning yuzida tajriba qilamiz. Yosh oʻtgan sari et yupqalashadi va oʻsha suyakning oʻzi chiziq boʻlib koʻrinadi. Ustoz: "Oʻz yuzingizni ushlab koʻrsangiz, qayeri boʻrtib turganini bilasiz", deydi.';}
  allIn(h,up);up();};
function sag(age){return clamp((age-30)/50,0,1);}

/* 2-2 근육이 당기는 방향 */
P.p2_pull=function(h){function up(){var a={Z:rv(h,'Z'),Ri:rv(h,'Ri'),D:rv(h,'D')};var x=0,y=0;Object.keys(a).forEach(function(k){x+=a[k]*M.PULL[k][1][0];y+=a[k]*M.PULL[k][1][1];});
  var s=svgOf(h,640,300);bg(s,640,300);var corner=clamp(-y*0.9,-1,1);faceArt(s,150,120,70,{corner:corner,eye:a.Z>0.6?0.4:0.6,who:'haru'});
  var ox=430,oy=150,k=90;el('circle',{cx:ox,cy:oy,r:5,fill:C.ink},s);ktxt(s,ox+8,oy+18,'Ogʻiz burchagi',{size:12});
  var colr={Z:C.teal,Ri:C.purple,D:C.blue};Object.keys(a).forEach(function(m){if(a[m]>0.01)arrow(s,ox,oy,ox+a[m]*M.PULL[m][1][0]*k,oy+a[m]*M.PULL[m][1][1]*k,{stroke:colr[m],w:2.4});});
  if(Math.hypot(x,y)>0.02)arrow(s,ox,oy,ox+x*k,oy+y*k,{stroke:C.orange,w:4,head:14});
  ktxt(s,300,40,'Umumiy kuch = ('+num(x,3)+', '+num(y,3)+')',{size:13,fill:C.orange,weight:700});ktxt(s,300,62,y<-0.05?'Ogʻiz burchagi koʻtariladi':y>0.05?'Ogʻiz burchagi tushadi':'Yuqori-pastga deyarli qimirlamaydi',{size:12.5,fill:C.ink});
  out(h).innerHTML='Har bir muskul ogʻiz burchagini qaysi tomonga tortishi oldindan belgilangan (ekran boʻyicha, yuqori −). AbaBot kuchlarni koʻpaytirib, <b>faqat qoʻshib</b> ogʻiz burchagi qayerga borishini hisoblaydi.';}
  allIn(h,up);up();};

/* 2-3 감정마다 쓰는 근육 */
P.p2_au=function(h){function up(){var e=rv(h,'emo');var a=M.ACT[e];var v=mus2face(a);var s=svgOf(h,640,320);bg(s,640,320);faceArt(s,140,130,70,Object.assign(toFace(v),{who:'doctor'}));
  M.MUS.forEach(function(m,i){var y=40+i*36,val=a[m]||0;ktxt(s,300,y+12,M.MUSN[m],{size:12.5,fill:C.ink});el('rect',{x:430,y:y,width:170,height:16,fill:'#eef2f6',rx:4},s);el('rect',{x:430,y:y,width:170*val,height:16,fill:C.teal,rx:4},s);ktxt(s,606,y+12,num(val,2),{size:12});});
  out(h).innerHTML=ENAME(e)+' — yetti muskul kuchidan ifoda vektori '+vtxt4(v)+'hosil boʻladi. Formula: koʻz = 0.6 + 0.4×yuqori qovoq koʻtargich − 0.35×koʻz aylana muskuli, qosh = peshona muskuli − qosh burishtirgich, ogʻiz burchagi = katta yonoq muskuli − ogʻiz burchagi tushirgichi, ogʻiz = jagʻ tushishi.';}
  allIn(h,up);up();};
function mus2face(a){var g=function(k){return a[k]||0;};return [clamp(0.6+0.4*g('L')-0.35*g('O'),0,1),g('F')-g('Cor'),g('Z')-g('D'),g('J')];}

/* 2-4 움직이지 않는 곳 */
P.p2_fixed=function(h){function up(){var bad=rv(h,'bad');var s=svgOf(h,640,320);bg(s,640,320);var marks=[];
  M.SIX.forEach(function(e,i){var x=60+i*104,y=110,v=EV(e);var stretch=bad?1+v[3]*0.25:1;var L=faceArt(s,x,y-(stretch-1)*30,34*stretch,toFace(v));marks.push([e,L]);ktxt(s,x,y+104,ENAME(e),{size:12.5,anchor:'middle'});});
  var ref=marks[0][1];var mv={eye:0,ear:0,mouth:0,chin:0};marks.forEach(function(m){var L=m[1];mv.eye=Math.max(mv.eye,Math.abs(L.eyeY-ref.eyeY));mv.ear=Math.max(mv.ear,Math.abs(L.earY-ref.earY));mv.mouth=Math.max(mv.mouth,Math.abs(L.mouthY-ref.mouthY));mv.chin=Math.max(mv.chin,Math.abs(L.chin-ref.chin));});
  [['Koʻz balandligi',mv.eye],['Quloq balandligi',mv.ear],['Ogʻiz balandligi',mv.mouth],['Iyak uchi',mv.chin]].forEach(function(r,i){ktxt(s,70+i*150,250,r[0]+' eng katta siljish '+num(r[1],1)+'px',{size:12.5,fill:r[1]>0.5&&i<2?C.red:C.ink});});
  out(h).innerHTML=(bad?verdict(false,'AbaBotning xatosi: ogʻiz ochilganda butun yuzni choʻzdi, natijada koʻz va quloq ham siljib ketdi.'):verdict(true,'Olti hisning barchasida koʻz, quloq va soch chizigʻi joyida qoladi; faqat qovoq, qosh, ogʻiz va jagʻ harakatlanadi.'));}
  allIn(h,up);up();};

/* 3-1 정면 비율 */
P.p3_front=function(h){function up(){var e=rv(h,'eyeR'),m=rv(h,'mouthR'),sex=rv(h,'sex');var s=svgOf(h,640,320);bg(s,640,320);var top=30,chin=290,cx=170;
  var H=chin-top,ey=top+H*e,ny=ey+(chin-ey)*0.42,my=ny+(chin-ny)*m;el('ellipse',{cx:cx,cy:top+105,rx:105,ry:105,fill:'none',stroke:PC.guide,'stroke-dasharray':'5 4','stroke-width':1.5},s);
  pth(s,'M'+P2(cx-100,top+120)+' Q'+P2(cx-90,chin-20)+' '+P2(cx,chin)+' Q'+P2(cx+90,chin-20)+' '+P2(cx+100,top+120),{w:2});ln(s,cx,top,cx,chin,{stroke:PC.guide,dash:'5 4',w:1.2});
  [[ey,'Koʻz'],[ny,'Burun osti'],[my,'Ogʻiz']].forEach(function(r){ln(s,cx-110,r[0],cx+110,r[0],{stroke:C.teal,w:1.4});ktxt(s,cx+118,r[0]+4,r[1],{size:12});});
  el('ellipse',{cx:cx-40,cy:ey,rx:15,ry:9,fill:'#fff',stroke:C.ink,'stroke-width':2},s);el('ellipse',{cx:cx+40,cy:ey,rx:15,ry:9,fill:'#fff',stroke:C.ink,'stroke-width':2},s);
  var ideal=1/3;var e1=Math.abs(e-0.5)*H,e2=Math.abs(m-ideal)*(chin-ny);
  ktxt(s,360,60,'Bosh balandligi '+H+'px (tepa ~ iyak uchi)',{size:12.5});ktxt(s,360,90,'Koʻz balandligi: yuqoridan '+num(e*100,0)+'% (meʼyor 50%) · farq '+num(e1,1)+'px',{size:12.5,fill:e1<4?C.green:C.red});
  ktxt(s,360,120,'Ogʻiz: burun osti~iyakning '+num(m*100,0)+'% (meʼyor 1/3 ≈ 33%) · '+num(e2,1)+'px',{size:12.5,fill:e2<3?C.green:C.red});
  ktxt(s,360,160,sex==='m'?'Pastki lab uchi: burun osti~iyakning 1/2':'Pastki lab uchi: burun osti~iyakning 2/3',{size:12.5});
  out(h).innerHTML='Koʻz balandligi meʼyor chizigʻi bosh tepasi bilan iyak uchining qoq oʻrtasida (260px boʻlsa, 130px). Ustoz bunga "ikki koʻz orasida bitta koʻz sigʻadi" degan qoidani qoʻshadi.';}
  allIn(h,up);up();};

/* 3-2 비스듬히 — 구와 사인 */
P.p3_yaw=function(h){function up(){var y=rv(h,'yaw');var s=svgOf(h,640,300);bg(s,640,300);var r=90;
  faceArt(s,150,120,70,{yaw:y,guide:true,who:'sia'});
  var sph=Math.sin(rad(y)),flat=y/90;ktxt(s,320,50,'Markaz chizigʻi yonga qancha siljigani (radius = 1)',{size:13,fill:C.ink,weight:700});
  [['Sfera deb qarasak sin('+y+'°)',sph,C.teal],['Tekislikda sursak '+y+'/90',flat,C.orange]].forEach(function(q,i){var yy=90+i*50;el('rect',{x:320,y:yy,width:260,height:18,fill:'#eef2f6',rx:4},s);el('rect',{x:320,y:yy,width:260*Math.abs(q[1]),height:18,fill:q[2],rx:4},s);ktxt(s,320,yy-6,q[0]+' = '+num(q[1],3),{size:12.5});});
  ktxt(s,320,210,'Farq '+num(Math.abs(sph-flat),3)+' × radius',{size:13,fill:Math.abs(sph-flat)>0.1?C.red:C.green,weight:700});
  out(h).innerHTML='Ustoz "doira emas, sfera chizing" deydi, AbaBot esa sfera ustidagi nuqta yonga qancha siljishini sin bilan hisoblaydi. 30° da 0.5 ga 0.333.';}
  allIn(h,up);up();};

/* 3-3 내려다보기·올려다보기 */
P.p3_pitch=function(h){function up(){var p=rv(h,'pitch');var s=svgOf(h,640,300);bg(s,640,300);var L=faceArt(s,160,120,70,{pitch:p,guide:true,who:'sia'});
  var b=Math.sin(rad(p));ktxt(s,320,50,p>0?'Yuqoridan qarash':p<0?'Pastdan qarash':'Koʻz darajasi',{size:15,fill:C.ink,weight:700});
  ktxt(s,320,85,'Koʻz chizigʻi egilish chuqurligi = sin('+p+'°) = '+num(b,3),{size:12.5,fill:C.orange});
  ktxt(s,320,115,'Quloq: koʻzdan '+(L.earY<L.eyeY-1?'yuqorida':L.earY>L.eyeY+1?'pastda':'bir balandlikda'),{size:12.5,fill:'#22305c'});
  ktxt(s,320,140,p>0?'Bosh tepasi koʻrinadi, burun uchi va ogʻiz pastga qaraydi':p<0?'Iyak osti bilan boʻyin orasidagi boʻshliq koʻrinadi':'',{size:12.5,fill:'#22305c'});
  out(h).innerHTML='AbaBotning sonlari koʻz chizigʻi qanchalik egilishini aytadi, ammo oʻquvchi burchakni <b>quloq balandligi, bosh tepasi va iyak osti</b>dan taniydi. Ustoz "qosh, burun uchi va iyak uchiga parallel chiziqlar torting" deydi.';}
  allIn(h,up);up();};

/* 3-4 옆과 뒤 */
P.p3_side=function(h){function up(){var y=rv(h,'yaw');var s=svgOf(h,640,300);bg(s,640,300);var cx=150,cy=130,r=72;
  if(y<=100){faceArt(s,cx,cy,r,{yaw:Math.min(y,85),who:'teacher',mark:true});}
  else{el('ellipse',{cx:cx,cy:cy,rx:r,ry:r*1.05,fill:HAIR.teacher,stroke:PC.ink,'stroke-width':2},s);el('path',{d:'M'+P2(cx-r*0.3,cy+r*1.0)+' L'+P2(cx-r*0.35,cy+r*1.7)+' L'+P2(cx+r*0.35,cy+r*1.7)+' L'+P2(cx+r*0.3,cy+r*1.0)+'Z',fill:'#f6d6be',stroke:PC.ink,'stroke-width':2},s);
    ln(s,cx,cy+r*0.9,cx,cy+r*1.7,{stroke:PC.guide,dash:'5 4'});pth(s,'M'+P2(cx-r*1.5,cy+r*2)+' Q'+P2(cx-r*0.6,cy+r*1.45)+' '+P2(cx,cy+r*1.55)+' Q'+P2(cx+r*0.6,cy+r*1.45)+' '+P2(cx+r*1.5,cy+r*2),{w:2});
    var ex=(y<160)?1:0;el('ellipse',{cx:cx-r*0.95,cy:cy+10,rx:10,ry:18,fill:'#f6d6be',stroke:PC.ink,'stroke-width':2},s);el('ellipse',{cx:cx+r*0.95,cy:cy+10,rx:10,ry:18,fill:'#f6d6be',stroke:PC.ink,'stroke-width':2},s);}
  var eyes=y<30?2:y<100?1:0,nose=y<120?1:0,mouth=y<110?1:0;var feat=eyes+nose+mouth;var cues=y>=100?3:y>=60?2:1;
  ktxt(s,320,60,'Burilish burchagi '+y+'°',{size:15,fill:C.ink,weight:700});ktxt(s,320,95,'AbaBot sanaydigan yuz qismlari (koʻz·burun·ogʻiz): '+feat+' ta',{size:12.5,fill:C.orange});
  ktxt(s,320,125,'Ustoz koʻradigan belgilar (quloq·boʻyin chizigʻi·yelka muskuli): '+cues+' ta',{size:12.5,fill:'#22305c'});
  out(h).innerHTML=(feat===0?verdict(false,'Orqadan yuz qismlari 0 ta — sonlar bilan ushlaydigan narsa yoʻq. Uning oʻrniga boʻyinning markaz chizigʻi, quloq shakli va yelka muskulining rombi gapirib beradi.'):'Yon tomondan yuzda ogʻiz burun uchi bilan iyak uchini tutashtirgan chiziq ichida boʻlsa, tabiiy koʻrinadi.');}
  allIn(h,up);up();};

/* 4-1 윤곽 세 무리 */
P.p4_shape=function(h){function up(){var a=rv(h,'asp'),q=rv(h,'sq');var s=svgOf(h,640,320);bg(s,640,320);faceArt(s,140,120,70,{asp:a,sq:q,who:'yeongmi'});
  var best=null,bd=9;Object.keys(M.SHAPE).forEach(function(k){var c=M.SHAPE[k][1],d=Math.hypot(a-c[0],q-c[1]);if(d<bd){bd=d;best=k;}});
  var X0=330,Y0=270,W=280,Hh=220;el('rect',{x:X0,y:Y0-Hh,width:W,height:Hh,fill:'#fff',stroke:C.grid},s);ktxt(s,X0+W/2,Y0+20,'Eni-boʻyi nisbati (0.55 ~ 1.0)',{size:12,anchor:'middle'});ktxt(s,X0-6,Y0-Hh-8,'Burchaklilik',{size:12});
  function X(v){return X0+(v-0.55)/0.45*W;}function Y(v){return Y0-v*Hh;}
  Object.keys(M.SHAPE).forEach(function(k){var c=M.SHAPE[k][1];el('circle',{cx:X(c[0]),cy:Y(c[1]),r:7,fill:k===best?C.orange:C.teal},s);ktxt(s,X(c[0])+10,Y(c[1])+4,M.SHAPE[k][0],{size:12.5,fill:C.ink});});
  el('circle',{cx:X(a),cy:Y(q),r:6,fill:'#fff',stroke:C.ink,'stroke-width':2},s);ln(s,X(a),Y(q),X(M.SHAPE[best][1][0]),Y(M.SHAPE[best][1][1]),{stroke:C.orange,dash:'4 3'});
  out(h).innerHTML='Yu Yongmining yuz konturini oʻzgartirib koʻramiz. Ikki son bilan qoʻyilgan nuqtaga eng yaqin guruh: <b>'+M.SHAPE[best][0]+'</b> (masofa '+num(bd,3)+').';}
  allIn(h,up);up();};

/* 4-2 특수형 — 세 번째 축 */
P.p4_special=function(h){function up(){var a=rv(h,'A'),b=rv(h,'B'),use3=rv(h,'z');var s=svgOf(h,640,300);bg(s,640,300);var A=M.SPECIAL[a],B=M.SPECIAL[b];
  [[A,140],[B,330]].forEach(function(q){faceArt(s,q[1],95,52,{asp:q[0][1][0],sq:q[0][1][1],top:q[0][1][2],who:'master',mark:false});ktxt(s,q[1],282,q[0][0]+' '+vtxt4(q[0][1]),{size:12,anchor:'middle',fill:C.ink});});
  var d2=Math.hypot(A[1][0]-B[1][0],A[1][1]-B[1][1]),d3=Math.hypot(d2,A[1][2]-B[1][2]);
  ktxt(s,470,90,'Ikki oʻq masofasi '+num(d2,3),{size:13,fill:C.orange,weight:700});ktxt(s,470,120,'Uch oʻq masofasi '+num(d3,3),{size:13,fill:C.teal,weight:700});
  out(h).innerHTML=(use3?'Uchinchi oʻq (yuqori kenglik ÷ iyak kengligi) qoʻshildi.':'Faqat ikki oʻq ishlatiladi.')+' Teskari uchburchak bilan pasti keng shakl ikki oʻqda 0.05 masofada — deyarli bir nuqta, ammo uchinchi oʻq qoʻshilsa 0.951 ga ajraladi.';}
  allIn(h,up);up();};

/* 4-3 주름이 생기는 곳 */
P.p4_wrinkle=function(h){function up(){var age=rv(h,'age'),sg=rv(h,'sag');var s=svgOf(h,640,320);bg(s,640,320);faceArt(s,150,125,78,{who:'doctor',wr:true,ageYears:age,age:sg?sag(age):0,sag:sg});
  var w=wrinkleSet(age);M.WRK.forEach(function(r,i){var on=age>=r[2];ktxt(s,330,50+i*28,(on?'● ':'○ ')+r[1]+' ('+r[2]+' yoshdan)',{size:12.5,fill:on?C.ink:C.muted,weight:on?700:'normal'});});
  ktxt(s,330,260,age+' yosh · ajin joylari '+w.length+' ta · osilish '+num(sag(age),2),{size:13,fill:C.ink,weight:700});
  out(h).innerHTML=(sg?'Osilish yoʻnalishi yoqildi. Chiziqlar pastga osilib, yosh oʻqiladi.':verdict(false,'Osilish yoʻnalishi oʻchirilsa, chiziqlar soni bir xil boʻlsa ham yuz faqat iflos koʻrinadi, yosh kamroq oʻqiladi.'));}
  allIn(h,up);up();};

/* 4-4 나이 더하기 */
P.p4_age=function(h){function up(){var plus=+rv(h,'plus'),bone=rv(h,'bone');var age=35+plus;var s=svgOf(h,640,320);bg(s,640,320);
  faceArt(s,120,110,56,{who:'doctor',wr:true,ageYears:35,age:sag(35)});ktxt(s,120,300,'Doktor hozir (35 yosh)',{size:12.5,anchor:'middle'});
  faceArt(s,330,110,56,{who:'doctor',wr:true,ageYears:age,age:sag(age),bones:bone?sag(age)+0.3:0});ktxt(s,330,300,'Doktor '+plus+' yildan keyin (taxmin) · '+age+' yosh',{size:12.5,anchor:'middle',fill:C.ink,weight:700});
  faceArt(s,530,110,56,{who:'master',wr:true,ageYears:75,age:sag(75),bones:0.9});ktxt(s,530,300,'Ustozim (75 yosh)',{size:12.5,anchor:'middle'});
  out(h).innerHTML='AbaBot: osilish = (yosh − 30) ÷ 50. 35 yosh 0.1 → '+age+' yosh '+num(sag(age),2)+'. Ustoz: "Suyakni kuchliroq chizing." '+(bone?'Suyak urgʻusi yoqilgani uchun bir xil osilishda ham yosh aniqroq.':'Suyak urgʻusini yoqib koʻring.');}
  allIn(h,up);up();};

/* 5-1 선 줄이기 */
P.p5_lines=function(h){function up(){var k=rv(h,'k');var L=M.LINES.map(function(l,i){return [i].concat(l);});
  var byLen=L.slice().sort(function(a,b){return b[2]-a[2]||a[0]-b[0];}).slice(0,k),byImp=L.slice().sort(function(a,b){return b[3]-a[3]||b[2]-a[2];}).slice(0,k);
  var s=svgOf(h,640,330);bg(s,640,330);[[byLen,'AbaBot: uzun chiziqlarni qoldiradi',C.orange,30],[byImp,'Ustoz: muhim chiziqlarni qoldiradi','#22305c',330]].forEach(function(q){var keep=q[0].map(function(x){return x[0];});
    ktxt(s,q[3],26,q[1],{size:13,fill:q[2],weight:700});L.forEach(function(l,i){var on=keep.indexOf(l[0])>=0;ktxt(s,q[3]+(i%2)*150,52+Math.floor(i/2)*30,(on?'■ ':'□ ')+l[1]+(l[4]?' ★':''),{size:12,fill:on?C.ink:'#c2c9d1'});});
    var marks=q[0].filter(function(x){return x[4];}).length;ktxt(s,q[3],282,'Qolgan belgilar '+marks+'/2 · koʻz '+q[0].filter(function(x){return x[1]==='Chap koʻz'||x[1]==='Oʻng koʻz';}).length+'/2',{size:12.5,fill:marks<2?C.red:C.green,weight:700});});
  out(h).innerHTML='Moa yuzidagi 14 ta chiziqdan faqat <b>'+k+' tasi</b> qoladi. ★ — qahramon belgisi (bosh bogʻich, chap lenta). Faqat 8 ta qoldirilsa, AbaBot lentani yoʻqotadi (uzunligi 18, 10-oʻrinda).';}
  allIn(h,up);up();};

/* 5-2 머리 키우기·과장 */
P.p5_chibi=function(h){function up(){var k=rv(h,'k'),n=rv(h,'n');var e=M.AVG_EYE+k*(M.MOA_EYE-M.AVG_EYE);var s=svgOf(h,640,320);bg(s,640,320);
  faceArt(s,150,110,55,{who:'moa'});ktxt(s,150,250,'Asl (koʻz 0.6)',{size:12.5,anchor:'middle'});
  var Ht=260,hd=Ht/n,top=20;el('rect',{x:420-hd*0.65,y:top+hd*0.9,width:hd*1.3,height:Ht-hd*0.9,rx:hd*0.3,fill:'#c9a27a',stroke:PC.ink,'stroke-width':1.5},s);
  faceArt(s,420,top+hd*0.42,hd/2.5,{who:'moa',eyeK:e/M.MOA_EYE,corner:0.5,eye:0.8});
  ktxt(s,560,150,n+' bosh',{size:13,anchor:'middle',fill:C.ink,weight:700});ktxt(s,560,175,'Koʻz kattaligi '+num(e,2),{size:13,anchor:'middle',fill:C.ink,weight:700});
  out(h).innerHTML='AbaBotning boʻrttirish formulasi: yangi qiymat = oʻrtacha + k × (mening qiymatim − oʻrtacha). Koʻz: 0.5 + '+k+' × (0.6 − 0.5) = '+num(e,2)+'. Faqat oʻrtachadan <b>chetga chiqqan tomonga</b> kattalashtirgani uchun Moaga xos jihat (katta koʻz) yanada kuchayadi.';}
  allIn(h,up);up();};

/* 5-3 그리는 순서 */
P.p5_order=function(h){function up(){var ord=rv(h,'ord'),e=rv(h,'e');var s=svgOf(h,640,300);bg(s,640,300);var names=['Koʻz','Burun','Ogʻiz','Quloq','Iyak'];
  var acc=0,worst=0;names.forEach(function(nm,i){var chain=e*(i+1),guide=e;var x=80+i*110;el('rect',{x:x-30,y:200-chain*8,width:24,height:chain*8,fill:C.orange,rx:3},s);el('rect',{x:x+4,y:200-guide*8,width:24,height:guide*8,fill:C.teal,rx:3},s);ktxt(s,x,222,nm,{size:12.5,anchor:'middle'});});
  ktxt(s,40,40,'Toʻq sariq: oldingi qismga tayanib chizish · Moviy-yashil: atariga moslab chizish',{size:12.5,fill:C.ink});
  var chain=e*names.length,rand=e*Math.sqrt(names.length);ktxt(s,40,260,'5-qismdagi farq — ketma-ket chizishda eng koʻpi '+num(chain,1)+'px (odatda '+num(rand,2)+'px) · atari '+num(e,1)+'px',{size:13,fill:C.ink,weight:700});
  out(h).innerHTML=(ord==='chain'?'Qismlarni oldingisiga tayanib birma-bir chizsangiz, farq toʻplanib boradi.':'Hamma qismlarni bitta atari chizigʻiga moslasangiz, farq toʻplanmaydi.')+' Ustoz: "Tartib erkin, lekin avval atari." AbaBot: "Xato toʻplanmaydigan tartib — avval atari."';}
  allIn(h,up);up();};

/* 5-4 성격이 보이는 얼굴 */
P.p5_persona=function(h){function up(){var a=rv(h,'tilt'),c=rv(h,'corner'),m=rv(h,'msmile');var s=svgOf(h,640,320);bg(s,640,320);
  faceArt(s,150,125,72,{who:'yeongmi',corner:c,eye:m>0.5?0.3:0.6,brow:-a/40});
  var bright=0.5*c+0.5*m,gap=Math.abs(c-m);ktxt(s,330,60,'AbaBotning yorqinlik bali = 0.5×ogʻiz burchagi + 0.5×koʻz kulgusi = '+num(bright,2),{size:12.5,fill:C.orange});
  ktxt(s,330,90,'→ '+(bright>0.6?'Yorqin odam':bright>0.25?'Biroz yorqin odam':bright>-0.2?'Befarq odam':'Xomush odam'),{size:12.5,fill:C.orange});
  ktxt(s,330,130,'Ustoz: ogʻiz va koʻzning nomuvofiqligi = |ogʻiz burchagi − koʻz kulgusi| = '+num(gap,2),{size:12.5,fill:'#22305c'});
  ktxt(s,330,160,'→ '+(gap>0.5&&c>m?'Faqat ogʻiz kuladi — ichini yashirgan odamdek koʻrinadi':a>8?'Koʻz chekkasi koʻtarilib, sovuq va qatʼiy koʻrinadi':a<-8?'Koʻz chekkasi osilib, yumshoq va charchagan koʻrinadi':'Nomuvofiqlik yoʻq'),{size:12.5,fill:'#22305c'});
  out(h).innerHTML='Ogʻiz burchagi 0.8, koʻz kulgusi 0 boʻlsa, AbaBot "biroz yorqin (0.4)" deydi, ammo Ustoz "koʻz kulmayapti, demak soxta tabassum" deb oʻqiydi.';}
  allIn(h,up);up();};

/* 6-1 진단표 */
var DIAG=['① Sabab·his — bu yuz nega shunday, aniqladingizmi','② Qism·muskul — muskul guruhi va qoʻzgʻalmas nuqtalar toʻgʻrimi','③ Atari·burchak — markaz chizigʻi va quloq balandligi burchakka mosmi','④ Kontur·yosh — yuz shakli va yosh ifodasi sozlamaga mosmi','⑤ Deformatsiya·xarakter — belgilar qoldimi, qismlar bir-biriga mosmi'];
var FAILAT=[0,1,1,2,2,3,4,4];
P.p6_diag=function(h){function up(){var i=+rv(h,'f'),at=FAILAT[i];var s=svgOf(h,640,300);bg(s,640,300);
  DIAG.forEach(function(d,k){var y=30+k*50;var st=k<at?'Ha':k===at?'Yoʻq → shu yerda toʻxtang':'(tekshirilmagan)';var col=k<at?C.green:k===at?C.red:'#c2c9d1';
    el('rect',{x:20,y:y,width:600,height:40,rx:8,fill:k===at?'#fdeceb':'#fbfcfd',stroke:col,'stroke-width':k===at?2:1},s);ktxt(s,34,y+25,d,{size:13,fill:k>at?'#9aa5b1':C.ink,weight:k===at?700:'normal'});ktxt(s,606,y+25,st,{size:12.5,anchor:'end',fill:col,weight:700});});
  out(h).innerHTML='Bu holat <b>'+DIAG[at].split(' — ')[0]+'</b> bosqichida birinchi boʻlib toʻxtaydi. Pastdagi xato kartasida rasm va tuzatish uchun gap boʻlaklarini koʻring.';}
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
    board(S.querySelector('.board'),[['Maqsad '+ENAME(t)+'gacha masofa 0.25 yoki kam ('+num(d,3)+')',d<=0.25?'Toʻgʻri':'Hali emas',d<=0.25],['Eng yaqin his '+ENAME(t)+' (hozir '+ENAME(n[0])+')',n[0]===t?'Toʻgʻri':'Hali emas',n[0]===t]]);
    var s=sv(S,'.g1',430,300,'Mening ifodam');faceArt(s,215,120,72,Object.assign(toFace(v),{who:'haru'}));ktxt(s,215,280,'Mening ifodam '+vtxt4(v),{size:12.5,anchor:'middle',fill:C.ink});
    var s2=sv(S,'.g2',430,300,'Maqsad namuna');faceArt(s2,215,120,72,Object.assign(toFace(EV(t)),{who:'haru'}));ktxt(s2,215,280,'Maqsad: '+ENAME(t)+' '+vtxt4(EV(t)),{size:12.5,anchor:'middle'});
    say(S.querySelector('.talk'),[ok?['teacher','e01','Rassom ustoz','Yaxshi, '+ENAME(t)+' boʻlib oʻqilyapti. Keyingi safar sababini (vaziyatni) ham bir qator yozib koʻring.']:['jupanbot','e16','AbaBot','Masofa '+num(d,3)+'! Eng koʻp farq qilgan sondan boshlab oʻzgartirib koʻring. Eng koʻp narsani qosh aytadi.']]);
    missions(S.querySelector('.missions'),[!!hit.joy,!!hit.fear,Object.keys(hit).length>=6],touched);}
  wire(S,upd);upd();}

/* 근육 당기기 */
var PULLT={smile:['Keng tabassum',[-0.5,-0.866]],hold:['Kulgini bosish',[-0.63,-0.383]],wide:['Tish qisib yonga tortish',[-1,0]],down:['Osilgan ogʻiz',[-0.259,0.966]]};
function pullDesk(){var S=document.getElementById('pull');if(!S)return;var touched=false,hit={};
  function upd(e){if(e&&!envChange(e))touched=true;var t=qv(S,'target'),T=PULLT[t][1],a={Z:qv(S,'Z'),Ri:qv(S,'Ri'),D:qv(S,'D')};var x=0,y=0;Object.keys(a).forEach(function(k){x+=a[k]*M.PULL[k][1][0];y+=a[k]*M.PULL[k][1][1];});
    var d=Math.hypot(x-T[0],y-T[1]);var ok=d<=0.1;if(ok&&touched)hit[t]=1;
    board(S.querySelector('.board'),[['Maqsad '+PULLT[t][0]+' ('+num(T[0],3)+', '+num(T[1],3)+')','',true],['Mening umumiy kuchim ('+num(x,3)+', '+num(y,3)+') · farq '+num(d,3),ok?'Toʻgʻri':'0.1 gacha',ok]]);
    var s=sv(S,'.g1',430,300,'Ogʻiz burchagi strelkasi');var ox=215,oy=150,k=110;el('circle',{cx:ox,cy:oy,r:5,fill:C.ink},s);
    el('circle',{cx:ox+T[0]*k,cy:oy+T[1]*k,r:11,fill:'none',stroke:C.green,'stroke-width':2,'stroke-dasharray':'4 3'},s);if(Math.hypot(x,y)>0.02)arrow(s,ox,oy,ox+x*k,oy+y*k,{stroke:C.orange,w:4,head:14});ktxt(s,215,285,'Yashil doira = maqsad · toʻq sariq = mening ogʻiz burchagim',{size:12.5,anchor:'middle'});
    var s2=sv(S,'.g2',430,300,'Doktorning ogʻzi');faceArt(s2,215,120,72,{who:'doctor',corner:clamp(-y*0.9,-1,1),eye:a.Z>0.6&&t!=='hold'?0.4:0.6});
    say(S.querySelector('.talk'),[ok?['doctor','e08','Doktor','Ogʻiz burchagi maqsad joyiga keldi. Muskul nisbatini ifoda varagʻiga yozib qoʻying.']:['jupanbot','e16','AbaBot','Strelkalarni qoʻshib koʻring. Yuqoriga kamroq borishi kerak boʻlsa, ogʻiz burchagi tushirgichini biroz qoʻshing.']]);
    missions(S.querySelector('.missions'),[!!hit.hold,Object.keys(hit).length>=3,Object.keys(hit).length>=4],touched);}
  wire(S,upd);upd();}

/* 아타리 작업대 */
function atariDesk(){var S=document.getElementById('atari');if(!S)return;var touched=false,yaws={},ears={};
  function upd(e){if(e&&!envChange(e))touched=true;var yaw=+qv(S,'yaw'),pit=+qv(S,'pitch'),off=qv(S,'off'),ear=qv(S,'ear');var want=Math.sin(rad(yaw)),we=pit>0?'up':pit<0?'down':'same';
    var o1=Math.abs(off-want)<=0.05,o2=ear===we;if(o1&&o2&&touched){yaws[yaw]=1;if(pit!==0)ears[pit>0?'up':'down']=1;}
    board(S.querySelector('.board'),[['Markaz chizigʻi siljishi sin('+yaw+'°) = '+num(want,3)+' (mening qiymatim '+num(off,2)+')',o1?'Toʻgʻri':'Hali emas',o1],['Quloq balandligi ('+(pit>0?'Yuqoridan qarash':pit<0?'Pastdan qarash':'Koʻz darajasi')+')',o2?'Toʻgʻri':'Hali emas',o2]]);
    var s=sv(S,'.g1',430,300,'Mening qoralamam');var cx=215,cy=140,r=95;el('circle',{cx:cx,cy:cy,r:r,fill:'#fff',stroke:PC.ink,'stroke-width':2},s);
    var mx=cx+off*r;pth(s,'M'+P2(mx,cy-r*0.99*Math.cos(Math.asin(clamp(off,0,0.99))))+' Q'+P2(cx+off*r*1.3,cy)+' '+P2(mx,cy+r*0.99*Math.cos(Math.asin(clamp(off,0,0.99)))),{stroke:PC.guide,w:2.4,dash:'6 4'});
    var ey=cy+Math.sin(rad(pit))*r*0.55;pth(s,'M'+P2(cx-r,ey)+' Q'+P2(cx,ey+Math.sin(rad(pit))*r*0.9)+' '+P2(cx+r,ey),{stroke:PC.guide,w:2,dash:'6 4'});
    var eyY=ear==='up'?ey-22:ear==='down'?ey+22:ey;el('ellipse',{cx:cx+r*0.92*(off>0.5?-1:1)*(1-off*0.3),cy:eyY,rx:9,ry:15,fill:'#f6d6be',stroke:PC.ink,'stroke-width':2},s);ktxt(s,215,288,'Pushti punktir = men chizgan markaz chizigʻi·koʻz chizigʻi',{size:12.5,anchor:'middle'});
    var s2=sv(S,'.g2',430,300,'Toʻgʻri javob yuzi');faceArt(s2,215,130,80,{who:'sia',yaw:yaw,pitch:pit,guide:true});
    say(S.querySelector('.talk'),[o1&&o2?['teacher','e01','Rassom ustoz','Chiziqlar sferaga yaxshi oʻraldi. Endi shu chiziqlarga moslab koʻz, burun va ogʻizni joylashtirsangiz boʻladi.']:['jupanbot','e16','AbaBot',!o1?'Markaz chizigʻi radius × sin(burchak) qadar siljiydi.':'Yuqoridan qarasangiz quloq yuqorida, pastdan qarasangiz quloq pastda boʻladi.']]);
    missions(S.querySelector('.missions'),[!!yaws[30],Object.keys(yaws).length>=3,!!ears.up&&!!ears.down],touched);}
  wire(S,upd);upd();}

/* 나이 저울 */
var AGEW={yeongmi:['Yu Yongmi (30 yoshlar oʻrtasi, 35 yosh)',35,'yeongmi'],doctor10:['Doktor 10 yildan keyin (taxmin, 45 yosh)',45,'doctor'],master:['Ustozim (75 yosh)',75,'master']};
function ageDesk(){var S=document.getElementById('age');if(!S)return;var touched=false,hit={};
  function upd(e){if(e&&!envChange(e))touched=true;var w=qv(S,'who'),A=AGEW[w],age=A[1];var sg=qv(S,'sag'),wn=+qv(S,'wn'),bone=qv(S,'bone');var want=sag(age),wantN=wrinkleSet(age).length,wantB=age>=45;
    var c1=Math.abs(sg-want)<=0.05,c2=wn===wantN,c3=bone===wantB;var ok=c1&&c2&&c3;if(ok&&touched)hit[w]=1;
    board(S.querySelector('.board'),[['Osilish = (yosh − 30) ÷ 50 = '+num(want,2)+' (mening qiymatim '+num(sg,2)+')',c1?'Toʻgʻri':'Hali emas',c1],['Ajin joylari '+wantN+' ta (mening qiymatim '+wn+')',c2?'Toʻgʻri':'Hali emas',c2],['Suyak urgʻusi '+(wantB?'Yoqish':'Oʻchirish'),c3?'Toʻgʻri':'Hali emas',c3]]);
    var s=sv(S,'.g1',430,300,'Mening rasmim');var fake=wn>0?WRK[Math.min(6,wn-1)][2]:20;faceArt(s,215,120,72,{who:A[2],wr:true,ageYears:fake,age:sg,bones:bone?sg+0.3:0});ktxt(s,215,285,A[0],{size:12.5,anchor:'middle',fill:C.ink});
    var s2=sv(S,'.g2',430,300,'Ajin joylari xaritasi');M.WRK.forEach(function(r,i){var on=age>=r[2];ktxt(s2,40,40+i*32,(on?'● ':'○ ')+r[1]+' ('+r[2]+' yoshdan)',{size:13,fill:on?C.ink:C.muted,weight:on?700:'normal'});});
    say(S.querySelector('.talk'),[ok?['master','e01','Ustozim','Ana shunday, yoshni miqdor, yoʻnalish va suyak bilan chizasiz.']:w==='yeongmi'&&wn>0?['yeongmi','e01','Yu Yongmi','Men 30 yoshlar oʻrtasidaman. Birorta ham ajin qoʻshmang, iltimos.']:['teacher','e01','Rassom ustoz','Osilishni son bilan moslang, suyakni boʻrttirish-boʻrttirmaslikni hal qiling.']]);
    missions(S.querySelector('.missions'),[!!hit.yeongmi,!!hit.doctor10,Object.keys(hit).length>=3],touched);}
  wire(S,upd);upd();}
/* ===================== 퀴즈·지식 색인·꾸러미 ===================== */
function quiz(q){var ans=+q.getAttribute('data-ans');var fb=q.querySelector('.fb');var OK=q.querySelector('.qok'),NO=q.querySelector('.qno');q.querySelectorAll('.opts button').forEach(function(b,i){b.addEventListener('click',function(){q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});b.classList.add(i===ans?'ok':'no');fb.innerHTML=i===ans?'⭕ '+OK.innerHTML:'❌ '+NO.innerHTML;});});}
function kg(){var raw=document.getElementById('kg-raw');var mount=document.getElementById('kg-mount');if(!raw||!mount)return;var K=JSON.parse(raw.textContent);
  mount.innerHTML='<input class="kg-search" type="search"><div class="kg-list"></div>';var list=mount.querySelector('.kg-list'),inp=mount.querySelector('input');inp.placeholder='Tushuncha qidirish (masalan: masofa, oʻrtacha, interpolyatsiya)';inp.setAttribute('aria-label','Bilimlar indeksida qidirish');
  var TY={Concept:'Tushuncha',Method:'Usul',Analogy:'Oʻxshatish',Application:'Qoʻllanilishi',OpenQuestion:'Ochiq savollar'};var pre=document.body.getAttribute('data-root')||'';
  function render(){var qv=inp.value.trim().toLowerCase();list.innerHTML=K.nodes.filter(function(n){return !qv||((n.label['uz']||'')+' '+n.label.ko+' '+n.label.en+' '+(n.definition['uz']||'')+' '+n.definition.ko).toLowerCase().indexOf(qv)>=0;}).map(function(n){
    var nb=K.edges.filter(function(e){return e.s===n.id||e.o===n.id;}).map(function(e){var o=e.s===n.id?e.o:e.s;var m=K.nodes.filter(function(x){return x.id===o;})[0];return m?(m.label['uz']||m.label.ko):'';}).filter(Boolean);
    return '<div class="kg-item"><span class="t">'+(TY[n.type]||n.type)+'</span><b>'+(n.label['uz']||n.label.ko)+'</b><span class="muted">'+n.label.en+'</span><div>'+(n.definition['uz']||n.definition.ko)+'</div>'+(nb.length?'<div class="muted" style="font-size:12.5px">Qoʻshni: '+nb.join(', ')+'</div>':'')+'<a href="'+pre+n.page+n.anchor+'">Tushuntirishni koʻrish →</a></div>';}).join('');}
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

function boot(){document.querySelectorAll('[data-panel]').forEach(function(h){var k=h.getAttribute('data-panel');if(P[k]){try{P[k](h);}catch(e){h.textContent='Tajribani yuklab boʻlmadi.';if(window.console)console.warn(k,e);}}});
  document.querySelectorAll('.quiz').forEach(quiz);kg();practice();
  var pr=document.getElementById('prog');if(pr)window.addEventListener('scroll',function(){var d=document.documentElement;pr.style.width=(100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%';},{passive:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* i18n: 번역판에서 그림 안 글자가 그림 밖으로 넘치지 않게 줄인다 */
(function(){
function fit(t){try{var s=t.ownerSVGElement;if(!s)return;var sb=s.getBoundingClientRect(),r=t.getBoundingClientRect();if(!r.width||!sb.width)return;
  if(r.right<=sb.right+1&&r.left>=sb.left-1)return;
  var a=t.getAttribute('text-anchor')||getComputedStyle(t).textAnchor||'start',f;
  if(a==='middle'){var c=(r.left+r.right)/2;f=2*Math.min(c-sb.left,sb.right-c)/r.width;}
  else if(a==='end')f=(r.right-sb.left-2)/r.width;else f=(sb.right-2-r.left)/r.width;
  if(!(f>0&&f<1))return;var fs=parseFloat(t.getAttribute('font-size'))||parseFloat(getComputedStyle(t).fontSize)||13;
  t.setAttribute('font-size',(fs*Math.max(f,.55)).toFixed(2));
  if(f<.55){var L=t.getComputedTextLength();t.setAttribute('textLength',(L*f/.55).toFixed(1));t.setAttribute('lengthAdjust','spacingAndGlyphs');}}catch(e){}}
var q=0;function run(){q=0;document.querySelectorAll('svg text').forEach(fit);}
function later(){if(!q)q=requestAnimationFrame(run);}
if(window.MutationObserver)new MutationObserver(later).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
window.addEventListener('load',later);window.addEventListener('resize',later);later();
})();

/* ---------- 외국어판: 그림 안 글자가 상자·옆 글자·그림 밖으로 넘치면 글자 크기만 줄인다 ---------- */
(function(){
  var T=0;
  function bb(e){try{return e.getBBox();}catch(x){return null;}}
  function shrink(t,k){var b=+t.dataset.fs0||parseFloat(getComputedStyle(t).fontSize)||12;t.dataset.fs0=b;var c=parseFloat(t.style.fontSize)||b;t.style.fontSize=Math.max(b*0.55,c*k).toFixed(2)+'px';}
  function one(svg){
    var vb=svg.viewBox&&svg.viewBox.baseVal;if(!vb||!vb.width||!svg.getClientRects().length)return;
    var ts=[].slice.call(svg.querySelectorAll('text')).filter(function(t){return !t.closest('[transform],defs')&&t.textContent.trim().length>1;});if(!ts.length)return;
    var rs=[].slice.call(svg.querySelectorAll('rect')).filter(function(r){return !r.closest('[transform],defs');}).map(bb).filter(function(r){return r&&r.width>24&&r.height>12&&r.height<90&&r.width<vb.width*0.8;});
    ts.forEach(function(t){t.style.fontSize='';
      var b=bb(t);if(!b||!b.width)return;
      var L=vb.x+2,R=vb.x+vb.width-2,an=getComputedStyle(t).textAnchor,x=an==='middle'?b.x+b.width/2:an==='end'?b.x+b.width:b.x;
      var room=an==='middle'?2*Math.min(x-L,R-x):an==='end'?x-L:R-x;if(room>20&&b.width>room)shrink(t,room/b.width);
      b=bb(t);var cy=b.y+b.height/2;
      rs.forEach(function(r){if(cy<r.y||cy>r.y+r.height||x<r.x-1||x>r.x+r.width+1)return;if(an!=='middle'&&b.width>r.width*2.2)return;
        var w=an==='middle'?2*Math.min(x-r.x,r.x+r.width-x)-4:an==='end'?x-r.x-3:r.x+r.width-x-3;
        if(w>r.width*0.5&&b.width>w){shrink(t,w/b.width);b=bb(t);}});
    });
    for(var n=0;n<3;n++){var B=ts.map(bb),hit=false;
      for(var i=0;i<ts.length;i++)for(var j=i+1;j<ts.length;j++){var p=B[i],q=B[j];if(!p||!q)continue;
        var oy=Math.min(p.y+p.height,q.y+q.height)-Math.max(p.y,q.y),ox=Math.min(p.x+p.width,q.x+q.width)-Math.max(p.x,q.x);
        if(oy>Math.min(p.height,q.height)*0.5&&ox>-4&&ox<Math.min(p.width,q.width)*0.9){var k=Math.max(0.7,1-(ox+6)/(p.width+q.width));shrink(ts[i],k);shrink(ts[j],k);B[i]=bb(ts[i]);B[j]=bb(ts[j]);hit=true;}}
      if(!hit)break;}
  }
  function run(){T=0;document.querySelectorAll('svg[viewBox]').forEach(function(s){if(s.querySelector('text'))one(s);});}
  function ask(){if(!T)T=requestAnimationFrame(run);}
  ['input','change','click'].forEach(function(e){document.addEventListener(e,ask);});
  window.addEventListener('load',function(){ask();setTimeout(ask,400);});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ask);
  if('IntersectionObserver' in window)document.addEventListener('DOMContentLoaded',function(){var o=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;}))ask();});document.querySelectorAll('.panel,.scene').forEach(function(p){o.observe(p);});});
})();
