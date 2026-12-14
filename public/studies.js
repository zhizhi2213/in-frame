export const studies = [
  {
    no: 1,
    id: 'misty-path',
    sceneId: 'park',
    title: '让一束斜光，把人接住',
    oneLiner: '人往光里走，你只负责蹲低、等她的脚踩进光柱。',
    lesson: '光柱当主角',
    tags: ['逆光', '光柱', '小人物', '公园小径'],
    level: '入门',
    alt: '晨雾中的公园小径，阳光从左上斜落，穿红外套的人走在光柱里',
    image: 'images/study-misty-path.jpg',
    width: 1400,
    height: 933,
    credit: { author: 'Marek Piwnicki', authorUrl: 'https://unsplash.com/@marekpiwnicki', pageUrl: 'https://unsplash.com/photos/7Md6_JmJJLY', licenseLabel: 'Unsplash License' },
    annotations: [
      { no: 1, label: '人只占一小截', text: '红外套的人只到画面高度的四分之一左右，站在中轴偏右。人一小，光、树和小路才轮得到说话。', shape: { type: 'rect', rect: [45, 60, 10, 22] }, marker: [40, 66] },
      { no: 2, label: '光柱从左上压下来', text: '太阳在左上，光穿过树叶斜着落到小路上。镜头要朝着光拍，光柱才会显出来；顺着光拍，它就消失了。', shape: { type: 'line', points: [12, 0, 52, 62] }, marker: [30, 24] },
      { no: 3, label: '小路指向她', text: '路面从画面下缘一直收进她的脚下。蹲低一点，让两条路沿同时入镜，纵深会更强。', shape: { type: 'line', points: [47, 100, 50, 73] }, marker: [56, 88] }
    ],
    mistake: { text: '沿着路中间把人拍大、拍正，光柱就退成背景，照片跟着变普通。', fix: '让她往远处多走三倍距离，你原地蹲下，人只留四分之一高度。' },
    drill: {
      distance: '8–10 米',
      height: '蹲下，手机到腰以下',
      lens: '1× 主摄',
      steps: ['先找一束斜着落地的光，站在光的对面，让镜头朝着光。', '让她穿一件亮色外套，沿小路往远处走，走到画面里只剩一小截。', '蹲低，用 2× 轻轻放大，把人放在中轴偏右，等她脚踩进光里再按。'],
      say: '往光里走，别回头，走到我喊停。',
      check: '只看人有没有落在光柱和小路的交叉处。',
      avoid: '别开 HDR 硬提亮暗部，光柱里的雾气会被冲淡。'
    }
  },
  {
    no: 2,
    id: 'sea-silhouette',
    sceneId: 'coast',
    title: '日落贴肩，两个人合成一个剪影',
    oneLiner: '让两人并肩贴紧，等太阳落到肩膀的高度，影子自己会说话。',
    lesson: '逆光剪影',
    tags: ['逆光', '剪影', '情侣', '海边日落'],
    level: '入门',
    alt: '日落时的海滩，两个人并肩站在太阳前形成剪影，长影子伸向镜头',
    image: 'images/study-sea-silhouette.jpg',
    width: 1066,
    height: 1600,
    credit: { author: 'Sabina Sturzu', authorUrl: 'https://unsplash.com/@sabinasturzu', pageUrl: 'https://unsplash.com/photos/fRJ-e5O-S8k', licenseLabel: 'Unsplash License' },
    annotations: [
      { no: 1, label: '两人叠成一块剪影', text: '两个人肩并肩、侧脸对侧脸，轮廓合成一个整体，中间不留缝。想拍情侣剪影，先让他们贴紧。', shape: { type: 'rect', rect: [43, 53, 15, 20] }, marker: [62, 50] },
      { no: 2, label: '海平线压到五分之三', text: '天空占上三分之二，海和沙滩留在下面。镜头举到胸口高度，让海平线横穿画面，不要歪。', shape: { type: 'line', points: [0, 62.5, 100, 62.5] }, marker: [14, 58] },
      { no: 3, label: '影子往镜头爬', text: '人物站在湿沙上，长长的影子朝镜头方向铺开。等他们站定两秒、影子完全显出来再按。', shape: { type: 'line', points: [49, 73, 38, 100] }, marker: [36, 88] }
    ],
    mistake: { text: '太阳还高的时候就拍，天发白、人发灰，剪影根本出不来。', fix: '等太阳贴住肩膀再按；日落后十分钟内，天空最橙，剪影最干净。' },
    drill: {
      distance: '6–8 米',
      height: '胸口高度，海平线要平',
      lens: '1× 主摄，可开 2×',
      steps: ['日落前先踩点，找一片退潮后的湿沙，让两人站在你和太阳之间。', '让两人并肩贴紧，侧脸对侧脸，身体不要重叠成一团。', '镜头举到胸口，先让海平线落在画面下方三分之一，再等太阳下沉。'],
      say: '你们俩贴紧，看太阳，别动，我数三下。',
      check: '只看海平线有没有歪、两人的轮廓有没有分开。',
      avoid: '别开闪光灯，也别让人物看镜头，剪影只需要轮廓。'
    }
  },
  {
    no: 3,
    id: 'flower-path',
    sceneId: 'field',
    title: '让小路替她指方向',
    oneLiner: '她往花田深处跑，右前方留出继续跑的空间，小路会替你引导视线。',
    lesson: '引导线',
    tags: ['引导线', '花田', '奔跑', '留白'],
    level: '入门',
    alt: '白裙女生跑在蜿蜒土路上，两侧是薰衣草花垄，右边留出大片空间',
    image: 'images/study-flower-path.jpg',
    width: 1400,
    height: 933,
    credit: { author: 'Bernd Dittrich', authorUrl: 'https://unsplash.com/@hdbernd', pageUrl: 'https://unsplash.com/photos/VxoKdWsR0aI', licenseLabel: 'Unsplash License' },
    annotations: [
      { no: 1, label: '小路从脚下长出来', text: '土路从画面下缘伸到她的脚边，是天然的引导线。你站在路中间偏左，别让路在画面里断掉。', shape: { type: 'line', points: [46, 100, 61, 64] }, marker: [43, 84] },
      { no: 2, label: '她跑向留白', text: '人物在右侧三分之一，右边留出她继续跑的方向。人往哪边动，哪边就多留一点空。', shape: { type: 'rect', rect: [58, 23, 13, 42] }, marker: [76, 34] },
      { no: 3, label: '花垄压住右下角', text: '远处一排排花垄斜着压住右下角，前景有了重量，她才不会像贴上去的。', shape: { type: 'line', points: [100, 34, 70, 54] }, marker: [88, 44] }
    ],
    mistake: { text: '让她面向镜头跑回来、站在路中间，小路就失去方向，照片变成一张花田纪念照。', fix: '让她背对你往远处跑，连拍三张，选脚离地的那一张。' },
    drill: {
      distance: '10–12 米',
      height: '腰部高度',
      lens: '1× 主摄',
      steps: ['先站到小路上，确认路从你脚边一直通到她要去的位置。', '让她穿白色连衣裙，背对你往花田尽头跑，速度不用快。', '把路放在画面左侧，人放在右侧三分之一，右边留白，连拍三张。'],
      say: '往那边花田跑，不要回头，跑到我喊停。',
      check: '只看小路有没有连到她脚下。',
      avoid: '别踩进花垄里当前景，花枝会挡断路的线。'
    }
  },
  {
    no: 4,
    id: 'arch-hall',
    sceneId: 'architecture',
    title: '让一排拱门，把人越推越远',
    oneLiner: '举平手机，让拱顶一圈套一圈，再等一个穿深色的人走进右侧的光。',
    lesson: '重复纵深',
    tags: ['纵深', '拱门', '黑白', '重复线条'],
    level: '进阶',
    alt: '黑白走廊里一排拱门向远处收拢，穿深色衣服的人走在右侧亮处',
    image: 'images/study-arch-hall.jpg',
    width: 1066,
    height: 1600,
    credit: { author: 'Zetong Li', authorUrl: 'https://unsplash.com/@zetong', pageUrl: 'https://unsplash.com/photos/tShk_bW2PtU', licenseLabel: 'Unsplash License' },
    annotations: [
      { no: 1, label: '拱券一圈圈收进尽头', text: '一排拱门从大到小收进画面中心，尽头那块亮就是消失点。手机举平，让每道拱顶都对齐。', shape: { type: 'rect', rect: [44, 42, 13, 12] }, marker: [36, 44] },
      { no: 2, label: '她站在右侧的亮处', text: '人贴着右侧柱间走，全身落在光里，左边留出整排暗拱。人一黑，纵深就断了。', shape: { type: 'rect', rect: [81, 46, 18, 32] }, marker: [74, 66] },
      { no: 3, label: '地上光带斜着切', text: '阳光从左侧柱间落到地面，斜着切出一条亮带。让人沿亮带走，脚别踩进暗部。', shape: { type: 'line', points: [3, 90, 62, 63] }, marker: [24, 82] }
    ],
    mistake: { text: '走到走廊正中、背对尽头站定，纵深线会和人叠成一条，空间立刻变平。', fix: '横向挪到右侧柱间，让身后的柱子错开一根，人只占画面五分之一。' },
    drill: {
      distance: '8–10 米',
      height: '胸口高度，手机保持水平',
      lens: '1× 主摄，黑白模式',
      steps: ['先只拍空走廊，把手机举平，让拱顶一圈套一圈，看不到歪。', '让她从远处沿右侧亮带走来，你原地不动。', '等她走到第三根柱子旁再按，全身入镜，脚不要切掉。'],
      say: '沿着右边亮的地方走过来，别看我。',
      check: '只看尽头最亮的门洞有没有被人挡住。',
      avoid: '别开超广角，拱门会被拉弯；退不开就只拍三圈拱。'
    }
  },
  {
    no: 5,
    id: 'ridge-pair',
    sceneId: 'mountain',
    title: '站在山脊上的人，只剩一个轮廓',
    oneLiner: '等日落把天空烧成粉色，把人留在山脊左侧，让黑坡托住整个画面。',
    lesson: '剪影层次',
    tags: ['剪影', '山脊', '日落', '前景压暗'],
    level: '进阶',
    alt: '日落后的山脊上，站立与坐着的登山者成为剪影，左下是大片暗坡',
    image: 'images/study-ridge-pair.jpg',
    width: 1066,
    height: 1600,
    credit: { author: 'Alexey Fedenkov', authorUrl: 'https://unsplash.com/@alexfedini', pageUrl: 'https://unsplash.com/photos/n_yrROy27tc', licenseLabel: 'Unsplash License' },
    annotations: [
      { no: 1, label: '站起来的人做主角', text: '站着的背包客比坐着的人高出半个身位，剪影最好认。让他站在山脊最高点，别和后面的人重叠。', shape: { type: 'rect', rect: [36, 30, 10, 20] }, marker: [31, 36] },
      { no: 2, label: '山脊线压在下三分之一', text: '天占上三分之二，山脊落在下三分之一。镜头举平，别让地平线正好卡在画面中间。', shape: { type: 'line', points: [30, 49, 82, 51] }, marker: [66, 46] },
      { no: 3, label: '前景黑坡托底', text: '左下大半是压暗的山坡，把人物和天空一起托起来。留一点坡面在脚下，人才站得住。', shape: { type: 'line', points: [66, 50, 100, 64] }, marker: [84, 70] }
    ],
    mistake: { text: '天还亮着就走，或者把人放在正中、和山脊齐平，画面会上下对半，没了层次。', fix: '等到日落后十分钟，把人物放在山脊左侧，让天空占三分之二。' },
    drill: {
      distance: '4–6 米',
      height: '胸口高度，稍低于人物',
      lens: '1× 主摄，关掉 HDR',
      steps: ['日落前找一处平缓山脊，让人站在脊线最高处，你退到坡下。', '让人侧身看远处，背包轮廓朝外，和坐着的人错开位置。', '把山脊放到画面下方三分之一，人放左侧，等天空橙透再按。'],
      say: '站到最高那块石头上，侧身看那边，别动。',
      check: '只看天空占的画面是不是比山多。',
      avoid: '别开闪光补人脸，剪影只要轮廓；也别站到崖边。'
    }
  },
  {
    no: 6,
    id: 'lantern-alley',
    sceneId: 'street',
    title: '让一串红灯笼，把视线带进巷子',
    oneLiner: '找最近的两盏灯笼压住上方，顺着灯串的方向，把眼睛送进深处那片亮。',
    lesson: '灯串引导',
    tags: ['夜市', '灯笼', '引导线', '生活感'],
    level: '入门',
    alt: '挂满红灯笼的老街巷道，灯笼从右上方斜着延伸，行人走在下方',
    image: 'images/study-lantern-alley.jpg',
    width: 1066,
    height: 1600,
    credit: { author: 'Jade Gray', authorUrl: 'https://unsplash.com/@jadderz', pageUrl: 'https://unsplash.com/photos/iHeT6NQuGkw', licenseLabel: 'Unsplash License' },
    annotations: [
      { no: 1, label: '最近的灯笼定调', text: '头顶最近的两盏灯笼最大最红，先让它们压住画面上方。镜头稍微上仰，灯笼才有重量。', shape: { type: 'rect', rect: [36, 18, 18, 22] }, marker: [58, 26] },
      { no: 2, label: '灯串把视线拉进巷子', text: '一串灯笼从右上方斜着收进左边的亮处。顺着灯串拍，深处那块亮就是巷子的出口。', shape: { type: 'line', points: [60, 33, 22, 52] }, marker: [42, 46] },
      { no: 3, label: '前景留一个人', text: '黄衣女生站在右下，背影和侧脸给巷子一个比例尺。等她抬脚、和后面的人错开再按。', shape: { type: 'rect', rect: [50, 64, 16, 34] }, marker: [68, 74] }
    ],
    mistake: { text: '嫌人多、等巷子空了再拍，画面只剩灯笼和招牌，少了夜市的生活气。', fix: '留一个侧身的人在下三分之一，等他迈步、与后面的人错开再按。' },
    drill: {
      distance: '3–4 米',
      height: '胸口高度，稍仰',
      lens: '1× 主摄',
      steps: ['站在巷道一侧，先找头顶最近的一串灯笼，让它们从画面上方斜着进入。', '把远处最亮的店招放在左侧三分之一，镜头稍微上仰。', '等一个穿亮色的人走到右下，抬起一只脚时连拍两张。'],
      say: '你慢慢往前走，不用看我。',
      check: '只看灯串有没有把视线带到最亮的地方。',
      avoid: '别开闪光灯，红光会被压成白色；也别把手机举太高，灯笼会变形。'
    }
  },
  {
    no: 7,
    id: 'cafe-window-night',
    sceneId: 'cafe',
    title: '隔着窗框，拍一盏暖灯下的人',
    oneLiner: '退一步，让深色窗框切出一个画框，等她低头做事的那一秒。',
    lesson: '框景',
    tags: ['框景', '夜景', '窗光', '咖啡店'],
    level: '入门',
    alt: '夜晚隔着深色窗框看咖啡馆，年轻女店员在暖光里低头整理东西',
    image: 'images/study-cafe-window-night.jpg',
    width: 1066,
    height: 1600,
    credit: { author: 'Enfocus Collective', authorUrl: 'https://unsplash.com/@enfocuscollective', pageUrl: 'https://unsplash.com/photos/k292clYitjU', licenseLabel: 'Unsplash License' },
    annotations: [
      { no: 1, label: '窗框切成一个画框', text: '深色窗框把画面切成几块，她正好在中间那格里。先退一步，让整条窗框入镜，别贴着玻璃拍。', shape: { type: 'rect', rect: [37, 8, 36, 58] }, marker: [42, 14] },
      { no: 2, label: '她在暖光里低头', text: '人放在中间窗格的下半部，头不要碰到横框。等她低头做事，侧脸比正脸更自然。', shape: { type: 'rect', rect: [41, 48, 15, 26] }, marker: [59, 57] },
      { no: 3, label: '吊灯是第二个光源', text: '吊灯在左上方亮着，和右边窗帘的冷光形成冷暖对比。曝光往下压一档，灯才不会白成一块。', shape: { type: 'rect', rect: [26, 26, 18, 16] }, marker: [47, 26] }
    ],
    mistake: { text: '隔着玻璃开闪光灯，画面里会多出一块白反光，人也会变僵。', fix: '把镜头贴到玻璃上，或者侧身 30° 让反光落到画面外；关闪光，点屏幕对她的脸测光。' },
    drill: {
      distance: '1.5–2 米',
      height: '胸口高度',
      lens: '1× 主摄',
      steps: ['先在窗外站定，确认窗框的竖线在画面里是直的。', '把她的脸放在中间窗格的偏下位置，头顶留出窗格上沿。', '关闪光，点一下她的脸测光，再往下压一点曝光，保住吊灯。'],
      say: '你继续做你的事，不用看镜头。',
      check: '只看窗框有没有把画面切整齐。',
      avoid: '别让脸贴到横框上，也别让吊灯正好压在头顶。'
    }
  },
  {
    no: 8,
    id: 'forest-glow',
    sceneId: 'park',
    title: '等一束光，从树顶落到她头上',
    oneLiner: '朝光站，让人走到路的中段，点她身后的亮处测光，雾感就出来了。',
    lesson: '林间逆光',
    tags: ['逆光', '树林', '空气感', '小径'],
    level: '进阶',
    alt: '红杉林中小路，阳光从树顶漏下，深色外套的女生走在路中段',
    image: 'images/study-forest-glow.jpg',
    width: 932,
    height: 1400,
    credit: { author: 'De An Sun', authorUrl: 'https://unsplash.com/@andyadcon', pageUrl: 'https://unsplash.com/photos/9SXfi1uJ9jI', licenseLabel: 'Unsplash License' },
    annotations: [
      { no: 1, label: '她在路的尽头', text: '人只占画面高度四分之一，站在小路收窄的地方。人小，树林和光才有空间。', shape: { type: 'rect', rect: [44, 53, 13, 25] }, marker: [60, 60] },
      { no: 2, label: '光从头顶的林缝漏下', text: '太阳在画面外的左上方，光穿过树冠落到她头顶。镜头对着光，画面会起一层雾，这正是氛围。', shape: { type: 'line', points: [18, 0, 47, 53] }, marker: [30, 26] },
      { no: 3, label: '路沿把镜头带进去', text: '左右两条路沿同时入镜，路面从下缘一直收到她脚下。站在路中间拍，不要只拍半边。', shape: { type: 'line', points: [2, 99, 46, 78] }, marker: [20, 88] }
    ],
    mistake: { text: '等云把太阳挡住、想让脸更亮，光雾就没了，画面变得又灰又平。', fix: '在光刚透下来的两分钟里连拍；脸暗一点没关系，留住轮廓和空气感。' },
    drill: {
      distance: '8–10 米',
      height: '腰部高度',
      lens: '1× 主摄',
      steps: ['找一段有坡度的林间路，让阳光从树顶斜着漏下来。', '让她穿深色外套，背对你走到路的中段，停住。', '把两条路沿放成收敛的斜线，点一下她身后的亮处测光。'],
      say: '走到前面停一下，看右边，别回头。',
      check: '只看她头顶有没有一束光落下来。',
      avoid: '别擦镜头，光雾会变成脏点；也别开人像模式虚化树林。'
    }
  },
  {
    no: 9,
    id: 'coast-path',
    sceneId: 'coast',
    title: '让她看海，你拍她的背影',
    oneLiner: '人靠右、路在左，顺着她的视线把整片海岸留进画面。',
    lesson: '视线留白',
    tags: ['背影', '海岸', '留白', '旅行'],
    level: '入门',
    alt: '背登山包的女生站在海岸小径边望向大海，左侧是蜿蜒土路和悬崖',
    image: 'images/study-coast-path.jpg',
    width: 1600,
    height: 1067,
    credit: { author: 'Dominik Bednarz', authorUrl: 'https://unsplash.com/@betno', pageUrl: 'https://unsplash.com/photos/hxcQzqPeziw', licenseLabel: 'Unsplash License' },
    annotations: [
      { no: 1, label: '人放右侧，路在左边', text: '她占右侧三分之一，左边留出小路的起点。人太大就退两步，太小就走近两步。', shape: { type: 'rect', rect: [45, 44, 24, 56] }, marker: [72, 50] },
      { no: 2, label: '让她看画面的空白', text: '她的视线朝左上方的海岸，那边正好是大片留白。想让人像在看风景，就让镜头顺着她的方向。', shape: { type: 'line', points: [50, 50, 12, 26] }, marker: [28, 46] },
      { no: 3, label: '小路从脚下引出', text: '左下的小路从画面外伸进来，交代她从哪里来。让路的边缘入镜，别让人踩在画面正中。', shape: { type: 'line', points: [8, 100, 24, 60] }, marker: [14, 78] }
    ],
    mistake: { text: '绕到她正面、把人放正中比个耶，海岸就成了背景板，故事感也没了。', fix: '保持她的背影，人靠右，让海岸和远处悬崖占画面一半。' },
    drill: {
      distance: '2–3 米',
      height: '腰部高度',
      lens: '1× 主摄',
      steps: ['先确认脚下是开放步道，人和摄影师都别靠近崖边。', '让她背对你站定，视线朝海岸线最远的那块岬角。', '你退后半步，把人和小路一起收进来，海平线保持水平。'],
      say: '看前面那片海，别回头。',
      check: '只看她望出去的方向有没有留白。',
      avoid: '别为了拍全海岸往后退，先看清脚下。'
    }
  },
  {
    no: 10,
    id: 'dusk-field',
    sceneId: 'field',
    title: '黄昏的花田，人只要一个轮廓',
    oneLiner: '关掉闪光，点天空测光，让白裙变成画面里最亮的一块。',
    lesson: '黄昏测光',
    tags: ['黄昏', '花田', '逆光', '测光'],
    level: '进阶',
    alt: '黄昏花田中，长发女生穿白裙背对镜头望向落日，前景花穗虚化',
    image: 'images/study-dusk-field.jpg',
    width: 1066,
    height: 1600,
    credit: { author: 'Olegs Jonins', authorUrl: 'https://unsplash.com/@jo_negatives', pageUrl: 'https://unsplash.com/photos/3MkKqJXO2CQ', licenseLabel: 'Unsplash License' },
    annotations: [
      { no: 1, label: '她在左侧三分之一', text: '人站在左侧，右边整片晚霞都是她的。位置偏一点，画面就有了轻重。', shape: { type: 'rect', rect: [27, 37, 27, 36] }, marker: [20, 52] },
      { no: 2, label: '太阳只剩一个点', text: '太阳快落到山后，只剩右中一个亮点。点一下天空测光，让人物自然暗下去。', shape: { type: 'rect', rect: [62, 49, 12, 9] }, marker: [80, 48] },
      { no: 3, label: '前景的花虚成色块', text: '镜头贴近前景花穗，开启人像模式，花会虚成一层紫雾，托住人物。', shape: { type: 'rect', rect: [0, 82, 100, 18] }, marker: [10, 90] }
    ],
    mistake: { text: '打开闪光灯把脸补亮，黄昏的柔和过渡会立刻消失，人也像贴上去的。', fix: '关闪光，点天空测光后稍微下压曝光，让白裙变成一团亮色。' },
    drill: {
      distance: '2–3 米',
      height: '胸口高度',
      lens: '1× 主摄，人像模式',
      steps: ['赶在日落前二十分钟到，找一片齐腰高的花田，让人站在田埂上。', '让她背对镜头站定，头微微转向太阳的方向。', '镜头贴近前景花穗，点天空测光，把人放在左侧三分之一。'],
      say: '站着别动，看夕阳那边。',
      check: '只看白裙是不是画面里最亮的一块。',
      avoid: '别踩进花丛；也别等天全黑，晚霞一过就收工。'
    }
  },
  {
    no: 11,
    id: 'white-colonnade',
    sceneId: 'architecture',
    title: '让白色拱廊，把人留在出口之外',
    oneLiner: '人贴左侧，出口留给画面中间，再蹲低一点收进地面反光。',
    lesson: '对称与反光',
    tags: ['对称', '拱廊', '倒影', '建筑'],
    level: '进阶',
    alt: '白色拱廊里，白裙女生贴左侧行走，地面倒映拱门，尽头的庭院透光',
    image: 'images/study-white-colonnade.jpg',
    width: 1120,
    height: 1400,
    credit: { author: 'Willian Justen de Vasconcellos', authorUrl: 'https://unsplash.com/@willianjusten', pageUrl: 'https://unsplash.com/photos/tklI4EHE2Aw', licenseLabel: 'Unsplash License' },
    annotations: [
      { no: 1, label: '拱门一圈套一圈', text: '一排拱门从近到远收进中间的亮处。手机举平，让拱顶和地面反光都对齐中轴。', shape: { type: 'rect', rect: [42, 36, 13, 16] }, marker: [55, 33] },
      { no: 2, label: '人在左侧，不挡出口', text: '她贴左边走，把最亮的出口留给画面中间。人挡住出口，纵深就断了。', shape: { type: 'rect', rect: [8, 42, 13, 31] }, marker: [24, 50] },
      { no: 3, label: '地面反光补另一半', text: '抛光地面把拱门倒映了一遍，上下对称。蹲低一点，让反光多进画面。', shape: { type: 'rect', rect: [30, 55, 38, 32] }, marker: [62, 70] }
    ],
    mistake: { text: '走到走廊正中、面朝镜头站定，出口被挡住，对称感全没了。', fix: '让她贴左侧、背对你慢慢走，走到第二根柱子旁再按。' },
    drill: {
      distance: '6–8 米',
      height: '腰部高度，手机水平',
      lens: '1× 主摄',
      steps: ['先找一条对称的柱廊，站到中轴上，确认左右拱门数量接近。', '让她穿浅色长裙，从左侧往出口慢慢走。', '手机举平，蹲低一点收进地面反光，等她走到三分之一处再按。'],
      say: '沿着左边慢慢走，别回头。',
      check: '只看中间出口有没有被挡住。',
      avoid: '别开超广角贴地仰拍，拱门会被拉变形。'
    }
  },
  {
    no: 12,
    id: 'ridge-hiker',
    sceneId: 'mountain',
    title: '把人拍虚，山才会变大',
    oneLiner: '手动点远山对焦，让人只留一个虚掉的轮廓，贴在左边当比例尺。',
    lesson: '虚实分层',
    tags: ['虚实', '前景', '云海', '山脊'],
    level: '进阶',
    alt: '虚化的蓝衣登山者站在左侧，远处雪山与粉色积云清晰，右下是受光草坡',
    image: 'images/study-ridge-hiker.jpg',
    width: 1600,
    height: 964,
    credit: { author: 'Collins Lesulie', authorUrl: 'https://unsplash.com/@clesulie', pageUrl: 'https://unsplash.com/photos/AoI9aU8VdWg', licenseLabel: 'Unsplash License' },
    annotations: [
      { no: 1, label: '虚掉的人做比例尺', text: '前景的人故意失焦，只留一个蓝色轮廓。手动点远山对焦，人越虚，山越显得大。', shape: { type: 'rect', rect: [18, 28, 20, 58] }, marker: [14, 32] },
      { no: 2, label: '云是真正的亮点', text: '右侧积云被夕阳照成粉色，是画面最亮的地方。等云的边缘亮起来再按。', shape: { type: 'rect', rect: [45, 16, 36, 30] }, marker: [84, 22] },
      { no: 3, label: '右下受光的草坡', text: '右下角一条金色草坡压住画面，和人、云形成三层。留一点坡面，前景才不空。', shape: { type: 'rect', rect: [24, 78, 62, 20] }, marker: [88, 80] }
    ],
    mistake: { text: '等对焦到人物、把人拍清楚放正中，人就抢了风景，云和山都白拍了。', fix: '点远山对焦，让人虚掉、贴左边缘，只占画面高度一半。' },
    drill: {
      distance: '1–2 米',
      height: '胸口高度',
      lens: '1× 主摄，点远山对焦',
      steps: ['先确认站的地方平坦，人背对镜头站定。', '用手指点屏幕里的雪山或云，让焦点落在远处。', '把人放在左侧边缘、虚化成剪影，右侧让给云和山脊。'],
      say: '站着别动，看前面那座山。',
      check: '只看远山和云是不是清楚的。',
      avoid: '别用自动人像模式，它会把焦点抢回人脸。'
    }
  },
  {
    no: 13,
    id: 'night-stall',
    sceneId: 'street',
    title: '夜市里，招牌、灯笼和一个人的背影',
    oneLiner: '左边留招牌，右上方留灯笼，等一个背影停在摊前。',
    lesson: '夜市三分法',
    tags: ['夜市', '暖光', '背影', '街头'],
    level: '入门',
    alt: '夜市小吃摊前，红招牌亮着，橙灯笼挂在右上方，顾客背影站在摊位旁',
    image: 'images/study-night-stall.jpg',
    width: 1066,
    height: 1600,
    credit: { author: 'bahareh moradian', authorUrl: 'https://unsplash.com/@bahar_mr', pageUrl: 'https://unsplash.com/photos/ZJiRWo_vemk', licenseLabel: 'Unsplash License' },
    annotations: [
      { no: 1, label: '招牌把左边压亮', text: '红色招牌和亮着的餐台占满左侧，先把曝光压住，别让招牌的红糊成一片。', shape: { type: 'rect', rect: [0, 44, 39, 42] }, marker: [42, 48] },
      { no: 2, label: '灯笼给巷子一个高点', text: '橙色灯笼挂在右上方，是画面里第二个亮点。等它完整入镜，别被雨棚切掉。', shape: { type: 'rect', rect: [41, 24, 15, 18] }, marker: [59, 28] },
      { no: 3, label: '顾客背影连起前后', text: '深色背影站在中右，把摊位和远处人群连起来。等他停住脚步再按。', shape: { type: 'rect', rect: [49, 48, 25, 45] }, marker: [78, 62] }
    ],
    mistake: { text: '只拍摊位和食物、避开人，画面会像一张菜单，夜市的味道就没了。', fix: '留一个背影在中右，人和摊位各占一半，等远处人流错开再按。' },
    drill: {
      distance: '3–4 米',
      height: '胸口高度',
      lens: '1× 主摄',
      steps: ['站在摊位斜前方，让招牌和餐台占左半，街道向右延伸。', '把最近的灯笼放在右上角，等它完整入镜。', '等一个穿深色外套的人停在摊位前，按下快门。'],
      say: '你就站这儿等吃的，不用看我。',
      check: '只看招牌的红有没有过曝。',
      avoid: '别开闪光灯，夜市的脸会被打白；也别贴着摊主拍。'
    }
  },
  {
    no: 14,
    id: 'window-light',
    sceneId: 'cafe',
    title: '一间暗屋子，只留一扇窗的光',
    oneLiner: '关掉室内灯，点窗户测光，让人变成剪影，等门上的光格亮齐。',
    lesson: '窗光剪影',
    tags: ['剪影', '窗光', '室内', '暖色'],
    level: '进阶',
    alt: '昏暗房间里女生侧坐在窗前成为剪影，窗外亮白，右侧木门落着格状阳光',
    image: 'images/study-window-light.jpg',
    width: 1400,
    height: 1400,
    credit: { author: 'Trương Tuyết Ly', authorUrl: 'https://unsplash.com/@liliantruong2603', pageUrl: 'https://unsplash.com/photos/FbsIcf1RbAg', licenseLabel: 'Unsplash License' },
    annotations: [
      { no: 1, label: '窗是唯一的亮面', text: '整间屋子压暗，只留窗户是亮的。点窗户测光，人自然变成剪影。', shape: { type: 'rect', rect: [34, 8, 32, 42] }, marker: [68, 14] },
      { no: 2, label: '她的轮廓贴左边', text: '人物放左侧，脸朝窗，轮廓被光勾出来。别开灯补脸，剪影一破，气氛就散了。', shape: { type: 'rect', rect: [3, 14, 30, 60] }, marker: [35, 62] },
      { no: 3, label: '门上的光格', text: '右边木门落着一格格阳光，是画面里的暖色块。等光斑完整落到门上再按。', shape: { type: 'rect', rect: [73, 26, 18, 22] }, marker: [94, 50] }
    ],
    mistake: { text: '拉上窗帘、开室内灯重拍，窗光会变平，剪影和光斑一起消失。', fix: '关灯关闪光，只留窗和门上的光；人保持侧脸，别转过来。' },
    drill: {
      distance: '2–3 米',
      height: '胸口高度',
      lens: '1× 主摄',
      steps: ['先关掉室内灯，半开窗帘，让光只从一个方向进来。', '让她坐在窗边侧对镜头，脸朝窗，手轻轻搭在桌沿。', '点窗户测光，把人物压成暗部，等门上的光格完整再按。'],
      say: '看窗外就好，不用管我。',
      check: '只看窗和门上的光有没有保留细节。',
      avoid: '别擦掉窗上的雾气和反光，它们也是氛围。'
    }
  },
  {
    no: 15,
    id: 'garden-arch',
    sceneId: 'park',
    title: '把出口框进一道铁艺拱门',
    oneLiner: '退到能看见整个拱顶，让她走向出口正中的亮处，四周的暗叶会替你把视线推过去。',
    lesson: '框景出口',
    tags: ['框景', '拱门', '花园', '剪影'],
    level: '入门',
    alt: '铁艺拱门框住明亮的绿色花园，白裙女生背对镜头走向出口，四周是深绿枝叶',
    image: 'images/study-garden-arch.jpg',
    width: 932,
    height: 1400,
    credit: { author: 'Pourya Gohari', authorUrl: 'https://unsplash.com/@_pourya_', pageUrl: 'https://unsplash.com/photos/4HKPvnx7W0s', licenseLabel: 'Unsplash License' },
    annotations: [
      { no: 1, label: '铁艺拱门做画框', text: '拱门把亮处框在正中，四周全是暗叶子。往后退到能看全拱顶，别贴着门拍。', shape: { type: 'rect', rect: [30, 26, 38, 37] }, marker: [72, 32] },
      { no: 2, label: '她站在出口处', text: '人站在拱门中轴、出口最亮的地方，全身不要碰到门柱。', shape: { type: 'rect', rect: [42, 44, 16, 34] }, marker: [60, 58] },
      { no: 3, label: '前景暗角把视线推出去', text: '脚下和两侧的暗部留住，别裁掉。越暗的边框，越能把人推向亮处。', shape: { type: 'rect', rect: [0, 82, 100, 18] }, marker: [10, 90] }
    ],
    mistake: { text: '退得太远、把整个花园和天空一起拍进去，出口就不亮了，画面也散。', fix: '往前走两步，只留拱门、出口和她，四周的暗叶子越多越好。' },
    drill: {
      distance: '4–6 米',
      height: '腰部高度',
      lens: '1× 主摄',
      steps: ['站在拱门正前方，退到能看见完整拱顶的位置。', '让她穿浅色裙子，背对你走到出口正中，停一下。', '点出口的亮处测光，把四周压暗，等她迈步时按。'],
      say: '走到亮的地方停一下，别回头。',
      check: '只看最亮的出口是不是在画面正中。',
      avoid: '别为了避开游人换到侧面，拱门的对称一破，框就散了。'
    }
  }
];
