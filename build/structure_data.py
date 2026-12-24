# -*- coding: utf-8 -*-
"""구조 분해 페이지의 자료. 좌표는 600×900 그림에서 눈으로 짚은 위치이고, 비율과 각도는 이 좌표로 계산한다."""
import math
def D(a, b): return math.hypot(a[0]-b[0], a[1]-b[1])
def tilt(a, b):
    t = math.degrees(math.atan2(b[1]-a[1], b[0]-a[0])); return "거의 수평" if abs(t) < 1.5 else f"{abs(t):.0f}°, 화면 {'오른쪽' if t > 0 else '왼쪽'}이 낮음"
HARU = "Haru, an adult woman in her twenties, long straight pink hair with navy streaks, one thick navy streak down the center of the bangs, two round hair buns, blue eyes"
SIA = "Sia, an adult woman in her twenties, long straight jet-black hair, gray eyes, small silver drop earrings"
MOA = "Moa, an adult woman in her twenties, long wavy ash-beige hair, white frilled headband, white ribbon over her LEFT ear (viewer's right), amber eyes"
DOC = "the Professor, an adult man in his thirties, spiky charcoal hair with a white streak at the front, very thick black eyebrows, teal rectangular glasses"
TEA = "the Art Teacher, an adult woman in her late thirties, chin-length dark navy bob, a small yellow pencil-shaped hairpin on the viewer's right, calm narrow eyes"
def P(c,*d,w=5): return [("path",q,c,w) for q in d]
def L(c,*p,w=3): return [("line",list(q),c,w) for q in p]
def dots(c,r,*p): return [("dot",q,c,r) for q in p]
def cir(cx,cy,r,c="T"): return P(c,f"M{cx-r},{cy} a{r},{r} 0 1,0 {2*r},0 a{r},{r} 0 1,0 {-2*r},0")
def ew(p): return max(x for x,_ in p)-min(x for x,_ in p)
def eh(p): return max(y for _,y in p)-min(y for _,y in p)
def face_o(cx,top,eye,hw,chin,cc=None):
    k=cx if cc is None else cc
    return P("out",f"M{cx},{top} C{cx-hw*.8:g},{top} {cx-hw-8},{eye-90} {cx-hw},{eye} C{cx-hw+3},{eye+(chin-eye)*.5:g} {k-hw*.6:g},{chin-28} {k},{chin} C{k+hw*.6:g},{chin-28} {cx+hw-3},{eye+(chin-eye)*.5:g} {cx+hw},{eye} C{cx+hw+8},{eye-90} {cx+hw*.8:g},{top} {cx},{top}Z",w=3)
FT="구조 분해 방식은 18편 포즈 구조도에서 이어졌습니다. 자리는 자동 추출이 아니라 그림을 보고 직접 짚었습니다."
APR=", wearing a black dress with a white frilled apron and a gray bow";HOOD=", wearing a lavender hoodie and a white lab coat";CARD=", wearing a camel cardigan over a white blouse with a plaid bow"
def wig(who,style,eyes): return who.split(", an adult")[0]+", an adult woman in her twenties; HAIRSTYLE CHANGE (a wig, ignore the hairstyle of the reference): "+style+"; "+eyes+" eyes"
def hx(*ps): return [("poly",p,"eye",.16) for p in ps]
def br(a,b): return f"{abs(math.degrees(math.atan2(b[1]-a[1],b[0]-a[0]))):.0f}°"
CLOSE="Framing: close-up portrait, the head fills most of the picture, cropped at the upper chest; not a full-body picture."
UP="Framing: upper body from the top of the head to the waist, the figure fills the picture; not a full-body picture."
FULL="Framing: full body, head to toe inside the frame, front view."
FACE_EN="It is a facial expression map: red lines = eyebrows, blue shapes = eyes with filled blue irises, orange shape = mouth, golden dots = sweat drops, golden lines = tears, magenta lines = symbols such as blush, gloom or trembling, golden arrow = gaze direction, green = glasses, yellow = the character's right arm and hand, red limb with dots = left arm and hand, teal = face center and eye level, gray = outlines."
META = dict(repo="drawing_lab_10", series="구조 먼저 그리기 연구실 10 · 얼굴 기본편", short="얼굴 기본편", h1="구조 분해 — 완성된 얼굴에서 자리를 다시 찾는다",
 desc="완성 그림 6장에서 눈 선, 가운데 선, 턱, 귀, 주름의 자리를 재고, 그 구조를 문장으로 옮겨 다시 만듭니다.",
 lead="얼굴을 돌리거나 들어도 눈, 코, 입, 귀의 순서는 그대로입니다. 완성된 그림에 선을 다시 그어 보면 어디가 움직였고 어디가 그대로인지 보입니다.",
 how="그림마다 완성 그림, 구조만, 겹쳐 보기를 나란히 놓았습니다. 청록 선은 얼굴의 가운데와 눈 높이, 보라 선은 귀, 회색은 얼굴 겉선입니다.",
 note="정수리는 머리카락을 포함한 가장 높은 곳으로 잡았습니다. 그래서 머리뼈로 잰 비율보다 눈이 조금 더 아래로 나옵니다.",
 key=[("ln","얼굴 가운데와 눈 높이"),("con","눈썹"),("eye","눈"),("ten","입"),("RL","귀"),("add","주름"),("sun","시선"),("out","얼굴 겉선")],
 guide_en="It is a face placement map: teal lines = face center line and eye level, red lines = eyebrows, blue shapes = eyes with filled blue irises, orange = mouth, purple outlines = ears, gray = face outline.",foot=FT)
def ear(x0,y0,x1,y1): return P("RL",f"M{(x0+x1)/2:g},{y0} C{x1+4},{y0} {x1+2},{(y0+y1)/2:g} {(x0+x1)/2:g},{y1} C{x0},{y1-10} {x0-2},{y0+10} {(x0+x1)/2:g},{y0}",w=4)
A1=[(204,308),(220,287),(248,286),(261,298),(250,322),(222,324)];A2=[(396,290),(382,277),(348,278),(327,293),(343,312),(378,312)]
s1=face_o(302,41,300,108,437)+L("ln",[(302,41),(302,445)],[(170,306),(425,295)])+hx(A1,A2)+dots("eye",13,(236,306),(357,296))+P("con","M213,257 L249,249","M321,248 Q350,238 378,243",w=7)+P("ten","M280,385 Q304,391 327,381",w=5)+[("line",[(294,350),(308,350)],"ln",4)]+ear(158,291,193,365)+ear(417,265,444,338)
B1=[(178,228),(190,205),(212,200),(222,212),(210,232),(190,234)];B2=[(278,168),(290,150),(322,144),(345,152),(330,177),(296,182)]
s2=P("out","M287,7 C200,10 165,90 172,190 L183,240 L205,300 L257,345 L275,358 L363,290 L390,190 C400,90 370,8 287,7",w=3)+P("ln","M287,7 Q262,100 256,190 L228,224 L258,262 L272,356",w=3)+L("ln",[(165,235),(420,113)])+hx(B1,B2)+dots("eye",12,(207,215),(312,164))+P("con","M180,183 L203,167","M263,127 Q300,112 337,119",w=7)+P("ten","M242,268 Q258,256 276,254",w=5)+ear(385,110,422,184)
C1=[(168,262),(180,258),(210,266),(216,280),(206,296),(188,290)];C2=[(264,252),(280,240),(320,237),(336,243),(322,268),(284,276)]
s3=P("out","M295,16 C200,18 158,120 165,240 L175,292 L200,355 L260,407 L333,358 L378,295 C400,200 400,20 295,16",w=3)+P("ln","M295,16 Q240,130 238,262 L213,325 L252,358 L260,407",w=3)+L("ln",[(150,286),(420,234)])+hx(C1,C2)+dots("eye",12,(196,277),(304,256))+P("con","M165,236 L191,234","M245,222 Q280,208 317,213",w=7)+P("ten","M232,356 Q254,363 273,351",w=5)+ear(386,227,422,306)
D1=[(180,300),(198,270),(235,266),(257,292),(245,322),(205,326)];D2=[(379,292),(362,262),(325,260),(303,288),(315,318),(358,321)]
DM=[(262,406),(308,404),(325,450),(318,468),(256,468),(248,450)]
s4=P("out","M285,21 C200,25 165,140 160,300 L175,400 L240,505 L265,524 L335,524 L362,500 L395,400 L404,300 C400,140 370,20 285,21",w=3)+L("ln",[(282,21),(284,530)],[(145,298),(425,292)])+hx(D1,D2)+dots("eye",12,(226,297),(332,293))+P("con","M177,241 Q205,205 254,259","M292,259 Q350,195 383,241",w=13)+[("poly",DM,"ten",.3),("line",[(255,364),(292,364)],"ln",4)]+ear(135,301,170,394)+ear(396,298,440,392)
E1=[(211,246),(225,238),(250,240),(259,252),(245,258),(222,257)];E2=[(302,230),(318,216),(345,212),(363,207),(350,230),(320,236)]
s5=P("out","M318,20 C235,25 205,120 208,225 L217,255 L237,302 L324,363 L378,300 L399,222 C405,110 390,22 318,20",w=3)+P("ln","M318,20 Q275,130 278,236 L286,292 L305,314 L322,363",w=3)+L("ln",[(195,257),(410,206)])+hx(E1,E2)+dots("eye",9,(239,247),(325,226))+P("con","M211,212 L249,216","M283,205 Q320,186 357,185",w=7)+P("ten","M282,319 L327,310",w=6)+P("add","M306,247 Q332,256 354,238","M219,260 Q236,268 250,263","M327,291 Q341,304 342,327","M271,290 Q266,304 272,317",w=5)+ear(402,185,433,250)
F1=[(332,166),(350,161),(377,176),(360,178),(340,175)];F2=[(420,185),(435,180),(452,197),(438,199),(424,194)]
f0=P("out","M380,8 C290,10 245,70 262,190 L276,271 L335,327 L369,353 L399,332 L420,281 L457,217 L470,150 L460,97 C440,30 420,8 380,8",w=3)+P("ln","M385,8 Q412,90 405,182 L404,248 L380,268 L370,352",w=3)+L("ln",[(250,142),(480,201)])+P("ten","M345,259 Q380,274 414,275",w=5)+ear(228,144,263,223)
s6=f0+hx(F1,F2)+dots("eye",6,(357,170),(437,190))+P("con","M324,145 Q365,140 399,161","M425,173 Q445,165 468,177",w=7)+P("add","M388,119 L447,128","M322,172 L334,168","M321,180 L333,176",w=4)
g6=f0+P("eye","M330,175 Q354,160 378,181","M420,192 Q436,181 454,200",w=7)+P("con","M322,150 Q360,132 400,154","M424,166 Q446,158 469,176",w=7)+P("add","M314,172 L326,176","M312,184 L326,183",w=4)
MAS="the Master, an adult man in his seventies, slicked-back white hair, white eyebrows, short white mustache and beard, lean face"
def pos(a,t,c): return f"{(a-t)/(c-t)*100:.0f}%"
yl=lambda a,b,x: a[1]+(b[1]-a[1])/(b[0]-a[0])*(x-a[0])
ITEMS=[
dict(id="front",key="st10_front",img="b3_1_front",vb="120 20 360 540",name="정면의 시아 — 선 두 개로 자리를 잡는다",lead="가운데 선과 눈 선이 만나는 곳에서 나머지 자리가 모두 정해집니다.",**{"from":("03_atari.html","3부")},
 s=s1,n=[("눈의 높이 (정수리 0%, 턱 100%)",pos(300,41,437),"머리카락 두께만큼 정수리가 높아졌습니다."),("코끝의 높이 (눈 0%, 턱 100%)",pos(350,300,437),""),("입의 높이 (눈 0%, 턱 100%)",pos(386,300,437),""),("두 눈 사이 ÷ 눈 너비",f"{(327-261)/((ew(A1)+ew(A2))/2):.1f}배","눈 하나가 들어갈 만큼 벌어집니다.")],
 pr=[("방향","얼굴이 똑바로 앞을 봅니다.","View: straight front view, the face center line is vertical, both ears visible at the same height."),("눈","두 눈 사이를 눈 하나만큼 띄웁니다.","Eyes: the gap between the eyes equals one eye width."),("코와 입","눈과 턱 사이를 셋으로 나눠 놓습니다.","Nose and mouth: the nose tip sits one third and the mouth two thirds of the way from the eyes to the chin.")],
 fix=("화면 왼쪽 눈이 오른쪽 눈보다 조금 낮습니다.","Both eyes sit at exactly the same height."),
 to="박사로 옮기기",who=DOC+", wearing a white lab coat over a black vest, white shirt and black tie",ref="doctor_sheet.png",fr=CLOSE,why="턱이 넓은 남성 얼굴에서도 같은 자리가 통하는지 봅니다."),
dict(id="yaw",key="st10_yaw",img="m3_1a",vb="80 0 380 570",name="옆으로 돌린 시아 — 가운데 선이 먼 쪽으로 간다",lead="얼굴을 돌리면 가운데 선이 휘면서 먼 쪽 볼로 다가갑니다.",**{"from":("03_atari.html","3부")},
 s=s3,n=[("먼 쪽 눈 ÷ 가까운 눈",f"{ew(C1)/ew(C2):.2f}배","너비를 견준 값입니다."),("가운데 선에서 먼 볼 : 가까운 귀 앞",f"1 : {(384-238)/(238-170):.1f}","눈 높이에서 쟀습니다."),("눈 선의 기울기",tilt((196,277),(304,256)),"고개도 조금 기울었습니다."),("보이는 귀","한쪽","가까운 쪽만 보입니다.")],
 pr=[("방향","얼굴을 30도쯤 돌립니다.","View: head turned about 30 degrees toward the viewer's left, only the ear on the viewer's right is visible."),("눈","먼 쪽 눈을 좁게 그립니다.","Eyes: the far eye on the viewer's left is about 65 percent as wide as the near eye."),("가운데 선","코와 입이 먼 쪽 볼에 가깝습니다.","Center line: nose and mouth sit closer to the far cheek; head tilted about 10 degrees.")],
 fix=("먼 쪽 눈의 끝이 머리카락에 가려 좁아진 것인지 가려진 것인지 헷갈립니다.","Hair does not cover the far eye; its whole shape is visible."),
 to="하루로 옮기기",who=HARU+HOOD,ref="haru_anime_base.png",fr=CLOSE,why="앞머리의 남색 줄이 가운데 선을 따라 함께 돌아가는지 봅니다."),
dict(id="up",key="st10_up",img="f5_ear",vb="100 0 400 600",name="올려다보는 시아 — 귀는 눈 선보다 아래에 있다",lead="귀가 눈보다 높아 보이지만, 기운 눈 선을 따라 재면 아래입니다.",**{"from":("06_failure_lab.html","6부")},
 s=s2,n=[("눈의 높이 (정수리 0%, 턱 100%)",pos(191,7,356),"정면에서는 "+pos(300,41,437)+"였습니다. 턱 쪽이 넓어졌습니다."),("눈 선의 기울기",tilt((207,215),(312,164)),""),("귀 가운데와 눈 선의 차이",f"눈 선보다 {147-yl((207,215),(312,164),403):.0f} 아래","그림 높이를 900으로 본 값입니다."),("턱 밑면","보임","고개를 든 신호입니다.")],
 pr=[("방향","고개를 들고 턱 밑면을 보입니다.","View: head tilted back, looking up, the underside of the jaw clearly visible."),("눈","눈이 얼굴의 가운데쯤으로 올라갑니다.","Eyes: placed about halfway between the top of the head and the chin, looking past the viewer."),("귀","귀는 눈 선보다 낮습니다.","Ear: the visible ear on the viewer's right sits slightly below the extended eye line.")],
 fix=("눈동자는 정면을 보고 있어, 올려다보기보다 내려다보는 인상이 납니다.","The irises look upward, touching the upper eyelids."),
 to="모아로 옮기기",who=MOA+CARD,ref="moa_anime_base.png",fr=CLOSE,why="눈동자까지 위로 보내면 내려다보는 인상이 사라지는지 봅니다."),
dict(id="jaw",key="st10_jaw",img="m2_2b",vb="100 0 420 630",name="놀란 박사 — 아래턱만 내려온다",lead="코와 귀는 제자리에 있고, 눈썹은 올라가고 턱은 내려옵니다.",**{"from":("02_muscle.html","2부")},
 s=s4,n=[("눈에서 코까지 : 코에서 턱까지",f"1 : {(524-364)/(364-295):.1f}","턱이 내려와 아래쪽이 길어졌습니다."),("입의 높이 ÷ 너비",f"{eh(DM)/ew(DM):.1f}배",""),("눈동자 ÷ 눈 너비",f"{24/ew(D1):.2f}배","흰자가 둘레로 보입니다."),("귀의 자리","눈부터 입 위까지","표정이 바뀌어도 그대로입니다.")],
 pr=[("그대로인 곳","코와 귀는 움직이지 않습니다.","Fixed parts: nose and ears stay where they are in a calm face."),("움직이는 곳","아래턱이 뚝 떨어집니다.","Moving parts: the lower jaw drops straight down, so the distance from nose to chin is more than twice the distance from eyes to nose; tall open mouth with both rows of teeth."),("눈썹과 눈","눈썹이 올라가고 눈이 커집니다.","Brows and eyes: eyebrows raised in arches, eyes round with small irises.")],
 fix=("눈썹 안쪽이 내려가 있어 화가 난 것처럼도 보입니다.","The inner ends of the eyebrows are raised, not lowered; pure surprise, no anger."),
 to="시아로 옮기기",who=SIA+APR,ref="sia_anime_base.png",fr=CLOSE,why="눈썹 안쪽을 올리면 화난 느낌이 빠지고 놀람만 남는지 봅니다."),
dict(id="age",key="st10_age",img="m4_2b",vb="120 0 360 540",name="나이 든 유영미 — 선 네 개로 나이를 더한다",lead="얼굴을 새로 그리지 않고, 눈 밑과 입 옆에 짧은 선만 더했습니다.",**{"from":("04_shape_age.html","4부")},
 s=s5,n=[("나이를 만드는 선","네 개","눈 밑 두 개, 입 옆 두 개입니다."),("눈의 높이 ÷ 너비",f"{eh(E2)/ew(E2):.1f}배","눈꺼풀이 내려와 눈이 가늘어졌습니다."),("눈의 높이 (정수리 0%, 턱 100%)",pos(236,20,363),"젊은 얼굴의 자리와 거의 같습니다."),("입꼬리","조금 내려감","")],
 pr=[("자리","눈, 코, 입의 자리는 그대로입니다.","Placement: eyes, nose and mouth stay in the same places as in a younger face; the skull does not change."),("주름","눈 밑과 입 옆에만 넣습니다.","Lines: one soft curve under each eye and one nasolabial fold on each side of the mouth, only these four lines."),("눈꺼풀","위 눈꺼풀이 조금 처집니다.","Eyelids: slightly lowered upper lids, corners of the mouth a little lower.")],
 fix=("피부와 볼의 윤곽이 젊은 얼굴 그대로라 주름만 붙인 느낌이 있습니다.","The cheeks are slightly flatter and the jaw line slightly softer than in youth."),
 to="30년 뒤의 작화선생으로 옮기기",who="the Art Teacher thirty years later, an adult woman in her sixties, chin-length dark navy bob now mixed with gray strands, a small yellow pencil-shaped hairpin on the viewer's right, calm narrow eyes, wearing a gray button-up shirt",ref="ref_teacher_sheet.png",fr=CLOSE,why="같은 인물의 나이만 바뀌었는지, 다른 사람이 되어 버리는지 봅니다."),
dict(id="smile",key="st10_smile",img="f8_persona",vb="180 0 320 480",name="웃는 스승 — 눈이 함께 웃지 않는다",lead="입은 웃는데 눈이 그대로라 비꼬는 얼굴로 읽히던 그림입니다.",**{"from":("06_failure_lab.html","6부")},
 s=s6,g=g6,n=[("입꼬리","한쪽만 올라감","화면 왼쪽입니다."),("눈의 높이 ÷ 너비",f"{eh(F1)/ew(F1):.1f}배","가늘지만 휘지 않았습니다."),("눈 선의 기울기",tilt((357,170),(437,190)),"")],
 pr=[("눈","두 눈을 초승달처럼 휘게 합니다.","Eyes: both eyes closed into gentle upward arcs, genuinely smiling."),("눈가","눈꼬리에 짧은 주름을 넣습니다.","Eye corners: two or three short laugh lines at the outer corner of the near eye."),("입","두 입꼬리를 똑같이 올립니다.","Mouth: soft closed smile under the mustache, both corners lifted equally."),("방향","얼굴을 화면 오른쪽으로 돌립니다.","View: three-quarter view, head turned toward the viewer's right.")],
 fix=("입꼬리가 한쪽만 올라가 비웃는 느낌이 납니다. 구조도의 눈도 휘어진 선으로 바꿨습니다.","The smile is symmetrical and warm, not a smirk."),
 to="같은 인물의 표정 고치기",who=MAS+", wearing a dark navy traditional jacket over a white inner collar",ref="ref_master_sheet.png",fr=CLOSE,why="눈의 모양만 바꿔도 비꼬는 얼굴이 칭찬하는 얼굴로 바뀌는지 봅니다."),
]

# 다시 만들기용 구조도: 고친 문장과 어긋나지 않게 바꾼다
_g1=[(204,302),(220,281),(248,280),(263,295),(250,317),(222,318)];_g2=[(604-x,y) for x,y in _g1]
ITEMS[0]["g"]=face_o(302,41,300,108,437)+L("ln",[(302,41),(302,445)],[(170,300),(434,300)])+hx(_g1,_g2)+dots("eye",13,(238,300),(366,300))+P("con","M213,252 Q240,243 262,248","M342,248 Q364,243 391,252",w=7)+P("ten","M279,386 Q302,391 325,386",w=5)+[("line",[(294,350),(310,350)],"ln",4)]+ear(160,280,193,356)+ear(411,280,444,356)
ITEMS[2]["g"]=[x for x in s2 if x[0]!="dot"]+dots("eye",12,(207,208),(312,154))
ITEMS[3]["g"]=[x for x in s4 if not (x[0]=="path" and x[2]=="con")]+P("con","M177,238 Q205,198 252,218","M294,218 Q345,192 383,238",w=8)

# 보충 결과까지 넣은 정리
_T=' A는 요청문에 구도를 적지 않아 온몸이 나왔습니다. 구도 줄을 넣어 다시 만들고 있습니다.'
_N={}
_F={'front': ('B', 'B는 두 눈이 같은 높이에 놓이고 코와 입의 자리도 구조도와 거의 겹칩니다. 턱이 넓은 얼굴에서도 같은 자리가 통했습니다. A는 기준 그림의 활짝 웃는 표정이 따라와 눈을 감았습니다.'), 'yaw': ('B', 'B는 두 눈, 코, 입이 구조도와 거의 겹칩니다. 앞머리의 남색 줄도 가운데 선을 따라 함께 돌아갔습니다. A도 얼굴을 돌렸지만 고개는 거의 기울지 않았습니다.'), 'up': ('B', '눈동자까지 위로 보내자 내려다보는 인상이 사라졌습니다. B는 구조도의 방향대로 비스듬히 올려다봅니다. A는 고개를 더 젖혀 턱 밑면이 넓게 보입니다. 두 그림 모두 적지 않은 웃는 입이 생겼습니다.'), 'jaw': ('B', '눈썹이 고르게 올라가 화난 느낌이 빠지고 놀람만 남았습니다. B는 코와 귀의 자리를 지키고 턱만 내려왔습니다. A는 입이 더 길어져 턱이 지나치게 늘어났습니다.'), 'age': ('=', '두 그림 모두 작화선생으로 보이면서 나이만 들었습니다. 눈 밑과 입 옆의 짧은 선, 섞인 흰머리가 나이를 만듭니다. 고개를 기울인 자세는 B가 구조도와 같습니다.'), 'smile': ('=', '눈의 모양을 바꾸자 비꼬는 얼굴이 따뜻하게 웃는 얼굴이 되었습니다. 두 그림 모두 눈이 초승달처럼 휘고 눈가에 주름이 생겼습니다. 이 고침은 문장만으로도 충분했습니다.')}
for _i in ITEMS:
    if _i["id"] in _N: _i["res"]=(_N[_i["id"]][0], _i["res"][1].replace(_T," "+_N[_i["id"]][1]))
    if _i["id"] in _F: _i["res"]=_F[_i["id"]]
    if _i.get("old"): _i["old"]=(_i["old"][0], _i["old"][1].replace("다시 만들고 있습니다","다시 만든 것이 위의 그림입니다"))
META["found"]=['여섯 얼굴을 견주어 보니', '얼굴의 방향과 눈, 코, 입의 자리는 구조도를 넣은 쪽이 정확했습니다. 여섯 장 모두 자리를 따로 맞추지 않아도 구조도와 대체로 겹쳤습니다.', '표정과 나이는 문장만으로도 잘 바뀌었습니다. 자리는 구조도로, 느낌은 문장으로 나누어 맡기면 됩니다.', '적지 않은 표정은 기준 그림에서 따라옵니다. 정면의 박사와 올려다보는 모아가 웃은 까닭입니다.', '한 문장에 한 번씩만 만들어 본 결과입니다. 다시 만들면 달라질 수 있습니다.']
