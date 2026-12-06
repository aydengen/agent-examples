// Each dimension is explored twice. Scores come from choices, not chance.
export const dimensions = [
  ['现实', '想象'], ['疏离', '温情'], ['克制', '浓烈'],
  ['日常', '哲思'], ['线性', '迷宫'], ['个体', '众生'],
];

export const writers = [
  { name: '余华', english: 'YU HUA', role: '在苦难里，看见活着的力量', tags: ['悲悯现实', '冷静叙述', '生命韧性'], profile: [0, 2, 2, 1, 0, 3], color: '#994937', book: '《活着》', reason: '去读一个人如何承受生活，也如何继续生活。', description: '你不急着替生活粉饰。你愿意直视命运的粗粝，也能看见普通人在困境里不肯熄灭的微光。你的故事不靠宏大的道理动人，而是让一个具体的人，好好地活在纸上。' },
  { name: '张爱玲', english: 'EILEEN CHANG', role: '在人情缝隙里，读懂隐秘的心', tags: ['人间清醒', '细节敏感', '苍凉美学'], profile: [0, 0, 2, 0, 1, 0], color: '#73604e', book: '《倾城之恋》', reason: '在时代的风声里，细看两个人的试探与靠近。', description: '你对人心的微妙变化格外敏感。一句没有说完的话、一件旧衣裳、一次不动声色的退让，都可能成为你的故事。你不轻易许诺圆满，却能把繁华背后的寂寞写得清晰。' },
  { name: '汪曾祺', english: 'WANG ZENGQI', role: '把平常日子，过成一首小诗', tags: ['烟火人间', '温柔目光', '日常诗意'], profile: [0, 3, 0, 0, 0, 2], color: '#65735b', book: '《人间草木》', reason: '从一餐一饭、一花一木里，重新发现生活的滋味。', description: '你相信好故事不一定惊天动地。早市的叫卖、一碗热汤、老街上熟悉的背影，都值得郑重记录。你的文字有耐心，也有体温，让人读着读着，便想认真地生活。' },
  { name: '史铁生', english: 'SHI TIESHENG', role: '从生命的困境，走向辽阔的内心', tags: ['生命追问', '温厚沉思', '精神漫游'], profile: [1, 3, 0, 3, 1, 1], color: '#65716c', book: '《我与地坛》', reason: '让一次与园子的相遇，陪你想一想生命的来处与去处。', description: '你愿意在安静里停留，也愿意面对那些没有简单答案的问题。你笔下的困境不只通向悲伤，更通向理解。你的力量，是在有限的生活里，仍然为心灵寻找自由。' },
  { name: '鲁迅', english: 'LU XUN', role: '用清醒的笔，刺破习以为常', tags: ['锋利观察', '现实关怀', '冷峻反思'], profile: [0, 0, 1, 2, 0, 3], color: '#454e4c', book: '《呐喊》', reason: '看看短篇小说如何照见一个时代，也照见沉默的人。', description: '你对被忽略的不公、被重复的套话有一种警觉。你不会满足于描摹表面，而总想追问：为什么会这样？你的文字也许锋利，但锋利之下，是对人的处境难以放下的关切。' },
  { name: '莫言', english: 'MO YAN', role: '让大地的故事，长出野性的想象', tags: ['乡土史诗', '浓烈感官', '野性想象'], profile: [2, 1, 3, 1, 1, 3], color: '#a35735', book: '《红高粱家族》', reason: '走入气味、色彩与声音交织的乡土叙事。', description: '你的想象力扎根于土地，却从不受现实的边界约束。你喜欢浓烈的颜色、旺盛的生命力和代代相传的故事。人物在你的笔下，不是安静的剪影，而是带着泥土与呼吸的人。' },
  { name: '卡夫卡', english: 'FRANZ KAFKA', role: '在荒诞的日常里，辨认孤独', tags: ['荒诞寓言', '孤独个体', '不安秩序'], profile: [3, 0, 0, 2, 2, 0], color: '#4d5359', book: '《变形记》', reason: '从一个不可能的清晨，读出熟悉而真实的疏离。', description: '你能感觉到日常秩序里那些不易言说的裂缝。一个荒诞的设定，往往比直接的解释更接近你的感受。你用冷静的语气描绘不安，让习以为常的世界忽然显出陌生的一面。' },
  { name: '村上春树', english: 'HARUKI MURAKAMI', role: '越过日常边界，听见内心回声', tags: ['都市漫游', '隐秘入口', '孤独共鸣'], profile: [2, 1, 0, 1, 2, 0], color: '#4b6d77', book: '《海边的卡夫卡》', reason: '跟着两条交错的线索，走过现实与隐喻的边界。', description: '你喜欢独处，也留意那些忽然偏离轨道的时刻。一首歌、一口井、一条无人的街，可能藏着通往内心的入口。你的故事不急于解释一切，而是让读者与某种情绪并肩走一段路。' },
  { name: '加缪', english: 'ALBERT CAMUS', role: '世界没有答案，仍选择认真活着', tags: ['荒诞意识', '清醒克制', '存在追问'], profile: [0, 0, 0, 3, 0, 1], color: '#b08a50', book: '《局外人》', reason: '从简洁而疏离的叙述里，思考人与世界的距离。', description: '你偏爱直面问题，不愿借漂亮的话逃离现实。即使世界并不提供现成的意义，你也相信人能够作出自己的选择。你的叙述清晰、节制，平静的表面下藏着有分量的追问。' },
  { name: '博尔赫斯', english: 'JORGE LUIS BORGES', role: '在一页纸上，建造无限的迷宫', tags: ['时间迷宫', '思想实验', '无限想象'], profile: [3, 0, 0, 3, 3, 1], color: '#76594b', book: '《小径分岔的花园》', reason: '推开一扇门，看看时间、选择与故事的无穷可能。', description: '你着迷于那些会自我折叠的念头：如果时间可以分岔，如果一本书容得下整个宇宙？你喜欢短小却深远的叙述，让故事既是故事，也成为一场有关真实与无限的思想实验。' },
  { name: '伍尔夫', english: 'VIRGINIA WOOLF', role: '沿着意识的潮汐，打捞细微的光', tags: ['意识流动', '细腻感受', '内心时间'], profile: [1, 2, 1, 2, 3, 0], color: '#7b7184', book: '《到灯塔去》', reason: '把脚步放慢，感受一个瞬间如何容纳漫长的人生。', description: '比起发生了什么，你更在意一个人如何感受到它。光线、记忆、转瞬即逝的念头，会在你的文字里自然交汇。你的故事不必沿直线行走，因为心灵本就有自己的时间。' },
  { name: '马尔克斯', english: 'GABRIEL GARCÍA MÁRQUEZ', role: '把不可思议，写成家族的日常', tags: ['魔幻日常', '家族记忆', '循环时间'], profile: [3, 2, 3, 2, 3, 3], color: '#747845', book: '《百年孤独》', reason: '走进马孔多，让一个家族的命运慢慢展开。', description: '在你眼里，现实与奇迹之间没有森严的门。你愿意讲述一个家族、一座小城漫长的记忆，让爱、孤独与历史在时间里回响。最奇异的事，也能被你讲得像昨天刚刚发生。' },
];

export const questions = [
  { category: '故事的起点', dimension: 0, title: '如果现在动笔，你的故事会从哪里开始？', options: ['一条真实街巷，和里面平凡的人', '熟悉的生活里，一件微妙的怪事', '一扇通向另一个世界的门', '某天醒来，世界的规则彻底改变'], values: [0, 1, 2, 3] },
  { category: '看人的目光', dimension: 1, title: '写一个犯过错的人，你会怎么靠近他？', options: ['保持距离，让他的行为自己说话', '看见他的矛盾，但不替他辩解', '试着理解，他走到了怎样的困境', '写出他的脆弱，也留一个温暖的出口'], values: [0, 1, 2, 3] },
  { category: '语言的温度', dimension: 2, title: '一场暴雨，你更想把它写成哪一种？', options: ['雨下了一夜。第二天，他没有来。', '雨水沿着旧窗，慢慢洇湿信纸', '整座城市，像一颗失眠的心', '雷声撕开天幕，雨水淹没了所有旧梦'], values: [0, 1, 2, 3] },
  { category: '在意的事情', dimension: 3, title: '走进一座陌生小城，你最想记下什么？', options: ['早餐摊的热气，和摊主的闲话', '老街的变迁，与那些离开的人', '人们如何面对孤独、选择与命运', '人为什么存在，又为何继续生活'], values: [0, 1, 2, 3] },
  { category: '时间的形状', dimension: 4, title: '你希望读者怎样走进你的故事？', options: ['顺着一条清晰的线，走到结尾', '偶尔回望过去，再回到此刻', '跟着线索，拼出被打散的真相', '在记忆与意识中穿行，不必分清先后'], values: [0, 1, 2, 3] },
  { category: '镜头之外', dimension: 5, title: '你最想为谁留下一段文字？', options: ['一个有着隐秘内心的孤独者', '两个彼此靠近，又难以理解的人', '一条街、一家人，那些熟悉的面孔', '时代浪潮里，许多未被记住的人'], values: [0, 1, 2, 3] },
  { category: '想象的边界', dimension: 0, title: '故事里出现了一件无法解释的事，你会？', options: ['让它保持神秘，成为生活的暗门', '寻找现实中的原因，慢慢揭晓', '让不可能变成这个世界的常识', '用一点象征，让日常多一层意味'], values: [2, 0, 3, 1] },
  { category: '遗憾的余温', dimension: 1, title: '写到一次告别，你会把最后一笔留给？', options: ['彼此理解后，一个轻轻的拥抱', '关上的门，和没有回头的背影', '多年以后，偶尔仍会想起的瞬间', '一个微小动作，藏起没说出口的关心'], values: [3, 0, 1, 2] },
  { category: '落笔的力度', dimension: 2, title: '人物的悲伤，你倾向于怎样表达？', options: ['让整片风景，也跟着他的内心燃烧', '他照常吃饭，只是忘了放盐', '一句平静的话，忽然停顿了很久', '让回忆、气味与情绪一起涌上来'], values: [3, 0, 1, 2] },
  { category: '问题的深处', dimension: 3, title: '一本书读完很久，什么最可能留下来？', options: ['一个悬而未决、关于人生的问题', '几个人物，像认识了很久的朋友', '一种看待世界与自我的全新方式', '一个有余味的细节，一段真实的生活'], values: [3, 0, 2, 1] },
  { category: '叙事的自由', dimension: 4, title: '如果把故事比作一条路，你更喜欢？', options: ['一座迷宫，每条岔路都是另一种可能', '一条长街，从清晨一直走到日落', '一条河流，偶尔被回忆带往支流', '一片群岛，由读者连起彼此的线索'], values: [3, 0, 1, 2] },
  { category: '最后的一页', dimension: 5, title: '写到最后，你最希望文字留下什么？', options: ['让那些被时代淹没的声音被听见', '让一个人的内心，终于被真正看见', '让普通生活里的温情被记住', '让读者更懂得，爱与关系有多复杂'], values: [3, 0, 2, 1] },
];

export function getResult(answers) {
  if (!Array.isArray(answers) || answers.length !== questions.length || answers.some(a => !Number.isInteger(a) || a < 0 || a > 3)) throw new TypeError('Expected twelve answers from 0 to 3');
  const profile = Array(6).fill(0);
  questions.forEach((question, index) => { profile[question.dimension] += question.values[answers[index]] / 2; });
  // Stable order breaks exact ties, so a shared answer set is reproducible.
  const ranked = writers.map(writer => ({ writer, distance: writer.profile.reduce((sum, value, i) => sum + (value - profile[i]) ** 2, 0) })).sort((a, b) => a.distance - b.distance);
  return { writer: ranked[0].writer, profile };
}

export function parseAnswers(hash) {
  const match = /^#answers=([0-3]{12})$/.exec(hash);
  return match ? [...match[1]].map(Number) : null;
}
