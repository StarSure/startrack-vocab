'use strict';

const members = [
  { name: '马嘉祺', mark: '马', accent: '#564387', wash: '#eee8fa' },
  { name: '丁程鑫', mark: '丁', accent: '#964934', wash: '#fae7dd' },
  { name: '宋亚轩', mark: '宋', accent: '#245e8b', wash: '#e0eff9' },
  { name: '刘耀文', mark: '刘', accent: '#43528b', wash: '#e8ebfa' },
  { name: '张真源', mark: '张', accent: '#37684d', wash: '#e2efe4' },
  { name: '严浩翔', mark: '严', accent: '#8a3e55', wash: '#f7e7ed' },
  { name: '贺峻霖', mark: '贺', accent: '#31696c', wash: '#e0f0ed' }
];

const words = [
  ['arrival', 'n.', '到达', 'We waited for the arrival of the last train.', '我们等着末班列车到站。'],
  ['borrow', 'v.', '借入', 'May I borrow your pencil?', '我能借用你的铅笔吗？'],
  ['quiet', 'adj.', '安静的', 'The carriage was quiet after dusk.', '黄昏过后，车厢很安静。'],
  ['platform', 'n.', '站台', 'Meet me on platform three.', '在三号站台见。'],
  ['notice', 'v.', '注意到', 'Did you notice the light in the window?', '你注意到窗里的灯了吗？'],
  ['gentle', 'adj.', '温柔的', 'A gentle breeze came through the door.', '一阵柔和的风从门口吹来。'],
  ['promise', 'v.', '承诺', 'I promise to bring the book tomorrow.', '我保证明天把书带来。'],
  ['remain', 'v.', '留下', 'Two passengers remained on the train.', '两名乘客留在了列车上。'],
  ['journey', 'n.', '旅程', 'The journey took an hour.', '这趟旅程花了一个小时。'],
  ['unfold', 'v.', '展开', 'She unfolded the letter on her desk.', '她在书桌上展开了那封信。'],
  ['familiar', 'adj.', '熟悉的', 'The melody sounded familiar.', '那段旋律听起来很熟悉。'],
  ['gather', 'v.', '聚集', 'People gathered by the station clock.', '人们聚集在车站的时钟旁。'],
  ['glance', 'v.', '瞥一眼', 'He glanced at the timetable.', '他瞥了一眼时刻表。'],
  ['distance', 'n.', '距离', 'The distance to town is five kilometres.', '到镇上有五公里。'],
  ['mend', 'v.', '修补', 'She learned how to mend an old coat.', '她学会了怎么修补一件旧外套。'],
  ['lantern', 'n.', '灯笼', 'A red lantern hung above the door.', '门上方挂着一盏红灯笼。'],
  ['patient', 'adj.', '有耐心的', 'Please be patient while we wait.', '等待时请耐心一点。'],
  ['suggest', 'v.', '建议', 'I suggest taking the earlier train.', '我建议坐早一点的那班车。'],
  ['ordinary', 'adj.', '普通的', 'It began as an ordinary evening.', '那天起初只是个普通的傍晚。'],
  ['discover', 'v.', '发现', 'We discovered a note inside the book.', '我们在书里发现了一张字条。'],
  ['shelter', 'n.', '避雨处', 'We found shelter from the rain.', '我们找到了避雨的地方。'],
  ['deliver', 'v.', '送达', 'Can you deliver this letter?', '你能把这封信送到吗？'],
  ['confident', 'adj.', '有信心的', 'I feel confident about the test.', '我对这场考试有信心。'],
  ['collect', 'v.', '收集', 'My brother collects old tickets.', '我弟弟收集旧车票。'],
  ['certain', 'adj.', '确定的', 'I am certain that we have the right address.', '我确定地址没错。'],
  ['address', 'n.', '地址', 'Write the address on the envelope.', '把地址写在信封上。'],
  ['wave', 'v.', '挥手', 'She waved as the train pulled away.', '列车驶离时，她挥了挥手。'],
  ['polish', 'v.', '擦亮', 'He polished the brass handle.', '他把黄铜把手擦亮了。'],
  ['envelope', 'n.', '信封', 'The envelope was made of blue paper.', '这个信封是用蓝色纸做的。'],
  ['steady', 'adj.', '平稳的', 'We heard the steady sound of the wheels.', '我们听见车轮平稳地响着。'],
  ['throughout', 'prep.', '贯穿整个', 'The light remained on throughout the night.', '灯整晚都亮着。'],
  ['beneath', 'prep.', '在下方', 'A key lay beneath the notebook.', '笔记本下面放着一把钥匙。'],
  ['beyond', 'prep.', '在更远处', 'There is a village beyond the hill.', '山丘那边有个村庄。'],
  ['despite', 'prep.', '尽管', 'They went out despite the rain.', '尽管下着雨，他们还是出去了。'],
  ['toward', 'prep.', '朝向', 'We walked toward the light.', '我们朝灯光走去。']
];

const chapters = [
  { title: '没有寄出的车票', need: 3, body: [
    '晚自习散场后，你赶上了一列只有两节车厢的夜班车。第三排靠窗的桌上有张旧票，出发地写着「北坡」，终点那一格却是空的。',
    '检票员看见你手里的票，问你能不能替他送一封信。他指了指车厢尾端那盏橘色的灯，说收信人每天都坐在那里。你抬头看去，灯还亮着，椅子是空的。'
  ] },
  { title: '灯下的第二只杯子', need: 6, body: [
    '橘灯下放着两只纸杯，其中一只还热。杯底压着一张便签，有人写下了迟到的原因，又把最后两行划去。你从窗户的反光里看见检票员正拿着钥匙等你。',
    '「北坡的车站只剩一个月就要停用了。」他说。钥匙的铜牌上也刻着北坡二字，后面那串号码，恰好跟你捡到的车票一样。'
  ] },
  { title: '写错的地址', need: 9, body: [
    '信封上的地址写着北坡十二号。列车到了北坡，你沿着路灯数了一遍，从十一号走过去，只有一段长满青苔的矮墙。',
    '墙脚下的纸箱里倒有一摞门牌。其中一块十二号翻在最上面，背面贴着去年的时刻表。末班车后多写了一行，字迹和桌上那张便签一模一样。'
  ] },
  { title: '雨棚下的回音', need: 12, body: [
    '雨落在铁皮顶上。你照着那行另写的时间等了十分钟，听见有人从站房里敲了三下窗。里面的人没有开门，只从窗缝推出一本作业本。',
    '第一页是一份旧值班表。每个名字后面都写了一个词：到达、等待、归还。轮到最后一天，词的地方留空了。'
  ] },
  { title: '失物登记簿', need: 15, body: [
    '作业本最后夹着一张失物登记单。丢失物品是一只纸杯，拾到物品却写着「一段还没讲完的故事」。你把登记单翻过来，发现站房里的人画了一张车厢座位图。',
    '靠窗的两个座位上各画了一只杯子。你在位置旁边写下「明晚见」，把登记单留在了窗台。'
  ] },
  { title: '停站之前', need: 18, body: [
    '第二天你来得比约好的时间早。北坡站的灯刚亮，昨晚没见到的人已经坐在长椅上，手里拿着你留在窗台的字条。',
    '那封信是他多年前写给自己的。每次准备寄出，他都临时把地址写错。这一回，他请你把信放回桌上，等列车到了终点再拆。'
  ] },
  { title: '把终点写上去', need: 21, body: [
    '末班车缓缓进站。你在信里读到了一个愿望：以后无论到了哪里，都要记得给夜里还在读书的人留一盏灯。',
    '车厢停稳后，你把那张旧车票铺在窗边，在空着的终点一栏写上「自习室」。检票员把灯关了一盏，留着第三排的那一盏。'
  ] }
];
