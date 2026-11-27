const categories = [
  { id: 'seasoned', name: '调味制品', icon: '▦', axes: '主材 × 商品类型', hasFlavors: true, rows: ['豆干', '贡菜', '笋', '圆白菜', '臭豆腐', '金针菇', '萝卜干', '木耳', '海带', '魔芋', '辣椒', '芥菜'], columns: ['即食零食', '下饭小菜', '餐饮配菜', '拌饭酱料', '火锅配料', '组合装'] },
  { id: 'dried', name: '干货食材', icon: '◇', axes: '原料 × 加工形态', rows: ['莲子', '香菇', '木耳'], columns: ['原粒／整朵', '切片／分装', '冲泡组合'] },
  { id: 'snacks', name: '坚果炒货', icon: '⠿', axes: '原料 × 风味', rows: ['花生', '腰果', '葵花籽'], columns: ['原味', '咸香', '甜味'] },
  { id: 'beverages', name: '饮品冲调', icon: '◫', axes: '产品类型 × 包装规格', rows: ['茶饮', '谷物冲饮', '果汁'], columns: ['便携单份', '家庭装', '组合装'] },
  { id: 'staples', name: '粮油主食', icon: '▤', axes: '原料 × 商品类型', rows: ['大米', '小麦', '菜籽'], columns: ['基础粮食', '面点主食', '食用油'] },
  { id: 'bakery', name: '糕点烘焙', icon: '◇', axes: '品种 × 规格', rows: ['酥点', '饼干', '面包'], columns: ['单份装', '分享装', '礼盒'] },
  { id: 'instant', name: '方便速食', icon: '▦', axes: '商品类型 × 风味', rows: ['方便面', '米粉', '即食饭'], columns: ['清鲜', '香辣', '酸辣'] },
  { id: 'frozen', name: '冷冻食品', icon: '✳', axes: '商品类型 × 包装规格', rows: ['水饺', '包点', '点心'], columns: ['单人份', '家庭装', '组合装'] },
];

// Demonstration assortment. Counts are store-only, online-only and stocked in both channels.
const assortment = {
  seasoned: { color: '#61a079', counts: [40, 18, 28] },
  dried: { color: '#8bb7c2', counts: [28, 10, 12] },
  snacks: { color: '#d7a64f', counts: [21, 20, 14] },
  beverages: { color: '#5aaca7', counts: [18, 24, 14] },
  staples: { color: '#a6b66a', counts: [27, 8, 13] },
  bakery: { color: '#d19a79', counts: [16, 16, 6] },
  instant: { color: '#cb8f6c', counts: [17, 26, 11] },
  frozen: { color: '#719bc9', counts: [28, 3, 10] },
};

const additionalMapCategories = [
  { id: 'puffed', name: '膨化零食', color: '#d5a75c', counts: [26, 16, 12], row: '薯片', product: '原味薯片' },
  { id: 'sweets', name: '糖果巧克力', color: '#c996ac', counts: [23, 19, 14], row: '巧克力', product: '黑巧克力块' },
  { id: 'fruit', name: '果干蜜饯', color: '#bb9b67', counts: [20, 18, 11], row: '果干', product: '芒果干' },
  { id: 'jerky', name: '肉脯肉干', color: '#bb8977', counts: [18, 16, 10], row: '肉干', product: '五香牛肉干' },
  { id: 'seafood', name: '水产零食', color: '#78a8ad', counts: [16, 14, 9], row: '鱼干', product: '香辣小鱼干' },
  { id: 'canned', name: '罐头食品', color: '#a5a96b', counts: [24, 9, 9], row: '蔬菜罐头', product: '甜玉米罐头' },
  { id: 'cereal', name: '早餐谷物', color: '#c4b978', counts: [17, 16, 10], row: '燕麦', product: '即食燕麦片' },
  { id: 'dairy', name: '乳品甜品', color: '#b6a8bf', counts: [18, 12, 10], row: '乳制甜品', product: '原味牛奶布丁' },
];
for (const category of additionalMapCategories) {
  categories.push({ ...category, icon: '◇', axes: '商品类型 × 包装规格', rows: [category.row], columns: ['单份装', '分享装'] });
  assortment[category.id] = category;
}

const demoFlavors = {
  '香辣豆干': '香辣', '五香豆干': '五香', '脆口贡菜': '清鲜', '麻辣贡菜': '麻辣', '香辣笋尖': '香辣',
  '餐饮用笋片': '原味', '圆白菜酸菜': '酸香', '烟熏豆干': '烟熏', '卤香豆干火锅包': '卤香',
  '爽脆贡菜配菜': '清鲜', '火锅贡菜段': '原味', '油焖笋': '酱香', '酸辣笋火锅包': '酸辣',
  '脆腌圆白菜': '酸香', '香辣臭豆腐': '香辣', '香辣金针菇': '香辣', '口水金针菇': '麻辣',
  '酸汤金针菇火锅包': '酸香', '香辣萝卜干': '香辣', '萝卜干拌饭酱': '酱香', '酸辣木耳配菜': '酸辣',
  '火锅木耳包': '原味', '椒麻海带结': '椒麻', '凉拌海带丝': '酸香', '麻辣魔芋爽': '麻辣',
  '剁椒拌饭酱': '香辣', '糍粑辣椒火锅包': '香辣', '酸脆芥菜': '酸香',
};
const demoIngredients = {
  '蒜香辣椒酱': { other: [], secondary: ['蒜'] },
  '酸辣辣椒酱': { other: [], secondary: ['蒜', '醋'] },
  '海带脆笋': { other: ['竹笋'], secondary: [] },
};

// Every entry is synthetic, including the example inspired by the meeting.
const directions = [
  ['seasoned', 0, 0, '香辣豆干', [['market', '11-14', '亚裔超市', '竞品货架记录', '同类商品以香辣小袋装为主。'], ['sample', '11-17', '亚裔超市', '川味豆制品厂 A', '香辣样品通过首轮试吃。'], ['sold', '11-23', '亚裔超市', 'SKU DEMO-DG01', '演示试销 14 天，售出 124 袋。']]],
  ['seasoned', 0, 1, '五香豆干', [['market', '10-08', '线上零售', '线上竞品记录', '观察到五香和卤香两种口味。']]],
  ['seasoned', 1, 0, '脆口贡菜', [['market', '11-09', '线上零售', '电商竞品记录', '有独立小袋装，主打脆口。'], ['sample', '11-12', '线上零售', '川味素菜厂 B', '脆度和咸度符合样品要求。']]],
  ['seasoned', 1, 1, '麻辣贡菜', [['market', '11-03', '亚裔超市', '竞品货架记录', '找到麻辣拌菜类近似商品。']]],
  ['seasoned', 2, 0, '香辣笋尖', [['market', '10-10', '亚裔超市', '竞品货架记录', '观察到小袋即食类商品。'], ['sample', '11-06', '亚裔超市', '西南笋制品厂 C', '笋尖样品通过试吃。'], ['sold', '11-20', '亚裔超市', 'SKU DEMO-SJ01', '演示试销 14 天，售出 86 袋。']]],
  ['seasoned', 2, 2, '餐饮用笋片', []],
  ['seasoned', 3, 2, '圆白菜酸菜', [['market', '11-15', '亚裔超市', '竞品调研示例', '观察到圆白菜酸菜作为西餐配菜。'], ['review', '11-19', '亚裔超市', '工厂沟通记录', '已有一家联系记录，圆白菜来料标准仍待确认。']]],
  ['seasoned', 0, 0, '烟熏豆干', [['market', '11-10', '线上零售', '电商竞品记录', '已有烟熏口味独立包装。']]],
  ['seasoned', 0, 4, '卤香豆干火锅包', []],
  ['seasoned', 1, 2, '爽脆贡菜配菜', [['review', '11-20', '亚裔超市', '工厂沟通记录', '询问餐饮大包装和可供规格。']]],
  ['seasoned', 1, 4, '火锅贡菜段', []],
  ['seasoned', 2, 1, '油焖笋', [['market', '11-10', '亚裔超市', '竞品货架记录', '有油焖口味瓶装小菜。']]],
  ['seasoned', 2, 4, '酸辣笋火锅包', []],
  ['seasoned', 3, 1, '脆腌圆白菜', [['market', '11-18', '亚裔超市', '竞品货架记录', '发现冷藏袋装圆白菜小菜。']]],
  ['seasoned', 4, 0, '香辣臭豆腐', [['market', '11-08', '线上零售', '线上竞品记录', '发现独立小袋装。'], ['sample', '11-21', '线上零售', '豆制品厂 H', '气味和软硬度符合首轮要求。']]],
  ['seasoned', 4, 5, '臭豆腐风味试吃装', []],
  ['seasoned', 5, 0, '香辣金针菇', [['market', '11-06', '亚裔超市', '竞品货架记录', '发现香辣油浸小袋装。'], ['sample', '11-15', '亚裔超市', '菌菇厂 J', '样品通过口感复核。']]],
  ['seasoned', 5, 1, '口水金针菇', []],
  ['seasoned', 5, 4, '酸汤金针菇火锅包', []],
  ['seasoned', 6, 1, '香辣萝卜干', [['market', '11-03', '亚裔超市', '竞品货架记录', '发现不同辣度的小瓶装。']]],
  ['seasoned', 6, 3, '萝卜干拌饭酱', [['review', '11-21', '线上零售', '工厂沟通记录', '待确认颗粒大小和拌饭咸度。']]],
  ['seasoned', 7, 2, '酸辣木耳配菜', [['market', '11-01', '亚裔超市', '竞品货架记录', '发现凉菜用途的酸辣木耳。']]],
  ['seasoned', 7, 4, '火锅木耳包', []],
  ['seasoned', 8, 0, '椒麻海带结', [['market', '11-12', '线上零售', '线上竞品记录', '发现即食海带零食。']]],
  ['seasoned', 8, 2, '凉拌海带丝', []],
  ['seasoned', 9, 0, '麻辣魔芋爽', [['market', '11-02', '亚裔超市', '竞品货架记录', '发现麻辣和酸辣两类口味。'], ['sample', '11-09', '亚裔超市', '魔芋制品厂 K', '麻辣薄片样通过首轮试吃。'], ['sold', '11-20', '亚裔超市', 'SKU DEMO-MY01', '演示试销 14 天，售出 102 袋。']]],
  ['seasoned', 9, 5, '魔芋多风味组合装', []],
  ['seasoned', 10, 3, '剁椒拌饭酱', [['market', '11-13', '线上零售', '线上竞品记录', '发现蒜蓉剁椒与纯剁椒两类。']]],
  ['seasoned', 10, 4, '糍粑辣椒火锅包', []],
  ['seasoned', 11, 1, '酸脆芥菜', [['market', '11-19', '亚裔超市', '竞品货架记录', '发现散装和瓶装小菜。']]],
  ['seasoned', 11, 5, '佐餐小菜组合装', []],
  ['dried', 0, 0, '原粒湘莲', [['market', '11-08', '亚裔超市', '竞品货架记录', '货架上有 200g 原粒装。'], ['sample', '11-10', '亚裔超市', '湖南产地厂 D', '试煮复核通过。'], ['sold', '11-24', '亚裔超市', 'SKU DEMO-LZ01', '演示试销 14 天，售出 63 袋。']]],
  ['dried', 0, 2, '莲子百合组合', [['market', '11-13', '线上零售', '线上竞品记录', '同类组合以煲汤和甜汤为主。'], ['sample', '11-18', '线上零售', '干货组合厂 E', '分装样品通过配比和试煮复核。']]],
  ['dried', 1, 0, '整朵香菇', [['market', '09-16', '亚裔超市', '竞品货架记录', '覆盖散装和小袋装。'], ['sold', '10-12', '亚裔超市', 'SKU DEMO-XG01', '演示试销 14 天，售出 51 袋。']]],
  ['dried', 2, 1, '小规格木耳', [['noMatch', '11-21', '线上零售', '线上竞品记录', '在演示调研范围内未找到同规格商品。']]],
  ['snacks', 0, 1, '海盐花生', [['market', '11-04', '亚裔超市', '竞品货架记录', '海盐味以分享装为主。'], ['sample', '11-12', '亚裔超市', '坚果厂 F', '分享装样品通过复核。'], ['sold', '11-22', '亚裔超市', 'SKU DEMO-HS01', '演示试销 14 天，售出 95 袋。']]],
  ['snacks', 1, 0, '原味腰果', [['market', '10-16', '线上零售', '线上竞品记录', '观察到原味小袋装。']]],
  ['snacks', 2, 2, '焦糖瓜子', []],
  ['beverages', 0, 0, '无糖茶单瓶装', [['market', '11-04', '亚裔超市', '竞品货架记录', '货架有多个无糖茶单瓶商品。'], ['sample', '11-16', '亚裔超市', '饮料厂 G', '单瓶装样品通过首轮盲测。']]],
  ['beverages', 1, 2, '燕麦冲饮组合装', [['market', '11-11', '线上零售', '线上竞品记录', '有多口味独立条装组合。']]],
  ['beverages', 2, 1, '果汁家庭装', []],
  ['seasoned', 10, '辣椒酱', '蒜香辣椒酱', [['market', '11-08', '亚裔超市', '竞品货架记录', '观察到瓶装蒜香辣椒酱。'], ['sample', '11-12', '亚裔超市', '调味厂 L', '蒜香与辣度通过样品复核。'], ['sold', '11-23', '亚裔超市', 'SKU DEMO-LJ01', '演示试销 14 天，售出 78 瓶。']], '蒜香'],
  ['seasoned', 10, '辣椒酱', '香辣辣椒酱', [['sample', '11-18', '线上零售', '调味厂 M', '确认香辣样品可按零售小瓶灌装。']], '香辣'],
  ['seasoned', 10, '辣椒酱', '酸辣辣椒酱', [['market', '11-20', '线上零售', '线上竞品记录', '发现强调酸辣风味的瓶装竞品，尚无打样记录。']], '酸辣'],
  ['seasoned', 10, '辣椒油', '香辣红油', [['market', '11-13', '亚裔超市', '竞品货架记录', '观察到带辣椒碎的香辣红油。']], '香辣'],
  ['seasoned', 10, '辣椒油', '麻辣调味油', [['sample', '11-17', '亚裔超市', '调味厂 M', '花椒香气与油色通过样品复核。']], '麻辣'],
  ['seasoned', 10, '火锅底料', '麻辣火锅底料', [['market', '11-04', '亚裔超市', '竞品货架记录', '发现多个麻辣型火锅底料。']], '麻辣'],
  ['staples', 0, 0, '东北粳米', [['market', '11-07', '亚裔超市', '演示货架记录', '观察到 5kg 和 10kg 两种规格。']]],
  ['staples', 1, 1, '鲜切挂面', []],
  ['staples', 2, 2, '浓香菜籽油', [['sample', '11-14', '亚裔超市', '演示样品记录', '完成风味与规格复核。']]],
  ['bakery', 0, 2, '绿豆酥礼盒', [['market', '11-15', '线上零售', '演示竞品记录', '观察到节庆礼盒组合。']]],
  ['bakery', 1, 1, '海盐苏打饼干', []],
  ['bakery', 2, 0, '红豆小面包', [['sample', '11-16', '亚裔超市', '演示样品记录', '独立包装样品通过。']]],
  ['instant', 0, 1, '香辣拌面', [['market', '11-09', '线上零售', '演示竞品记录', '发现香辣拌面组合装。']]],
  ['instant', 1, 2, '酸汤米粉', [['sample', '11-20', '线上零售', '演示样品记录', '样品酸度和米粉口感通过复核。']]],
  ['instant', 2, 0, '菌菇即食饭', []],
  ['frozen', 0, 1, '白菜水饺家庭装', [['market', '11-06', '亚裔超市', '演示货架记录', '家庭装有多个规格。']]],
  ['frozen', 1, 0, '红豆包单人份', []],
  ['frozen', 2, 2, '冷冻点心组合', [['review', '11-18', '亚裔超市', '演示工厂记录', '待对接冷冻运输及组合分装。']]],
  ['staples', 1, 1, '竹升面', []],
  ['staples', 1, 1, '云吞面', []],
  ...additionalMapCategories.map(category => [category.id, 0, 0, category.product, []]),
  ['seasoned', 8, 2, '海带脆笋', [], '原味'],
].map(([category, row, column, name, records, flavor], id) => {
  const group = categories.find(item => item.id === category);
  return { id: String(id), category, row: group.rows[row], column: group.columns[column] ?? column, name, records, flavor: flavor ?? demoFlavors[name], ingredients: demoIngredients[name] };
});

const referenceDate = Date.parse('2026-11-26T00:00:00Z');
const channel = document.querySelector('#channel');
const period = document.querySelector('#period');
const workspace = document.querySelector('#workspace');
const nav = document.querySelector('#navigation');
const evidence = document.querySelector('#evidence');
const evidenceContent = document.querySelector('#evidence-content');
const editor = document.querySelector('#editor');
const editorContent = document.querySelector('#editor-content');
const storageKey = 'product-map-local-v1';
const notice = document.querySelector('#notice');
let activeCategory = '';
let calendarOpen = false;
let activeStage = '';
let activeView = 0;
let activeFilter = '';
let containsIngredient = '';
let activeSupply = '';
const selectedIngredients = new Set();
let ingredientQuery = '';
let ingredientMenuOpen = false;
let noticeTimer;
let saved = { directions: [], suppliers: [], links: [], followups: [], ingredients: {} };
try {
  saved = readSaved();
} catch {
  showNotice('本地档案读取失败，当前展示演示数据。');
}

const stages = [
  { id: 'market', title: '发现竞品', detail: '有同类商品记录', tone: 'blue' },
  { id: 'sample', title: '样品通过', detail: '已有合格样品记录', tone: 'amber' },
  { id: 'sold', title: '完成试销', detail: '有试销结果记录', tone: 'green' },
];

const flavorViews = [
  { row: 'row', column: 'column', filter: 'flavor' },
  { row: 'column', column: 'flavor', filter: 'row' },
  { row: 'row', column: 'flavor', filter: 'column' },
];
const unclassifiedFlavor = '未标注';

function readSaved() {
  const raw = window.localStorage.getItem(storageKey);
  return { directions: [], suppliers: [], links: [], followups: [], ingredients: {}, ...(raw ? JSON.parse(raw) : {}) };
}

function saveChanges(change) {
  const latest = readSaved();
  change(latest);
  window.localStorage.setItem(storageKey, JSON.stringify(latest));
  saved = latest;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function showNotice(message) {
  notice.textContent = message;
  notice.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.hidden = true; }, 3200);
}

function categoryAxes(category, items) {
  const entries = items.filter(item => item.category === category.id);
  const rows = category.hasFlavors ? ['辣椒', ...category.rows] : category.rows;
  const columns = category.hasFlavors ? ['辣椒酱', '辣椒油', '火锅底料', ...category.columns] : category.columns;
  return {
    row: [...new Set([...rows, ...entries.map(item => item.row)])],
    column: [...new Set([...columns, ...entries.map(item => item.column)])],
    flavor: [...new Set(entries.map(item => dimensionValue(item, 'flavor')))],
  };
}

function dimensionValue(item, dimension) {
  return dimension === 'flavor' ? item.flavor || unclassifiedFlavor : item[dimension];
}

function dimensionLabels(category) {
  const [row, column] = category.axes.split(' × ');
  return { row, column, flavor: '风味' };
}

function directionIngredients(item) {
  return saved.ingredients[item.id] ?? item.ingredients ?? { other: [], secondary: [] };
}

function containsIngredients(item) {
  const { other, secondary } = directionIngredients(item);
  return [item.row, ...other, ...secondary];
}

function matchesDimensions(item, view) {
  return (!selectedIngredients.size || selectedIngredients.has(item.row)) &&
    (!activeFilter || dimensionValue(item, view.filter) === activeFilter) &&
    (!containsIngredient || containsIngredients(item).includes(containsIngredient)) &&
    (!activeSupply || directionSupply(item.id).id === activeSupply);
}

function scopedDirections() {
  const cutoff = referenceDate - (Number(period.value) - 1) * 86400000;
  return [...directions, ...saved.directions].map(item => ({ ...item, records: item.records.filter(([, date, recordChannel]) => {
    const time = Date.parse(`2026-${date}T00:00:00Z`);
    return time >= cutoff && time <= referenceDate && (channel.value === 'all' || channel.value === recordChannel);
  }) }));
}

function hasStage(item, stage) {
  return item.records.some(([type]) => type === stage);
}

function nextAction(item) {
  if (hasStage(item, 'sold')) return { title: '复盘试销', detail: '对照同渠道、同周期的同类 SKU，再决定是否扩品。', tone: 'green' };
  if (hasStage(item, 'sample')) return { title: '安排试销', detail: '已有合格样品，进入目标渠道验证销量与反馈。', tone: 'amber' };
  const supply = directionSupply(item.id);
  if (supply.id === 'verified') return { title: '跟进样品', detail: '已有供方核实可做，确认打样条件和样品计划。', tone: 'amber' };
  if (supply.id === 'pending') return { title: '核实供应', detail: '已有供应商关联，可确认工艺、来料与打样条件。', tone: 'blue' };
  if (supply.id === 'unavailable') return { title: '继续寻源', detail: '已有供方均核实不可做，可联系新的供方。', tone: 'blue' };
  if (hasStage(item, 'market')) return { title: '核实供应', detail: '已有竞品记录，核实适配工厂与样品。', tone: 'blue' };
  if (hasStage(item, 'noMatch')) return { title: '验证需求', detail: '当前调研样本未发现同类商品，可补充需求证据。', tone: 'blue' };
  if (item.records.length) return { title: '跟进样品', detail: '已有供应商沟通记录，继续确认打样条件。', tone: 'amber' };
  return { title: '补充调研', detail: '当前筛选范围无记录，先补充市场和供应信息。', tone: 'blue' };
}

function metric(title, count, detail) {
  return `<article class="metric"><span>${title}</span><div><strong>${count}</strong><small>个方向</small></div><p>${detail}</p></article>`;
}

function intro(category) {
  const label = saved.directions.length || saved.suppliers.length ? '演示数据 · 含本地录入' : '演示数据';
  const description = category?.hasFlavors ? '按主材、商品类型和风味分析商品方向' : category ? `按${category.axes}查看商品方向及证据` : '按大品类比较市场覆盖、供应验证与试销进展';
  return `<section class="intro"><span class="badge">${label}</span><h1>${category ? category.name + '商品地图' : '公司商品总览'}</h1><p>${description}</p></section>`;
}

function metrics(items) {
  return `<section class="metrics" aria-label="覆盖指标">${metric('规划方向', items.length, '包含尚未调研的方向')}${stages.map(stage => metric(stage.title, items.filter(item => hasStage(item, stage.id)).length, stage.detail)).join('')}</section>`;
}

function overview(items) {
  const rows = categories.map(category => {
    const subset = items.filter(item => item.category === category.id);
    return `<tr><th scope="row"><button data-category="${category.id}">${category.name}</button></th>
      <td><button data-category="${category.id}" aria-label="${category.name}全部 ${subset.length} 个方向"><strong>${subset.length}</strong></button></td>
      ${stages.map(stage => {
        const count = subset.filter(item => hasStage(item, stage.id)).length;
        return `<td data-stage="${stage.id}"><button class="${count ? '' : 'is-empty'}" data-category="${category.id}" data-stage="${stage.id}" aria-label="${category.name}${stage.title} ${count} 个方向"><strong>${count}</strong><div class="bar" style="width:${count / subset.length * 100}%"></div></button></td>`;
      }).join('')}</tr>`;
  }).join('');
  return `<section class="panel"><div class="panel-header"><h2>品类覆盖矩阵</h2><p>点击品类查看完整地图，或点数字查看对应阶段的商品方向。</p></div><div class="table-scroll"><table aria-label="品类覆盖矩阵"><thead><tr><th scope="col">大品类</th><th scope="col">规划方向</th>${stages.map(stage => `<th scope="col">${stage.title}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div><p class="legend">阶段按当前筛选内的证据记录去重。同一方向可出现在多个阶段。</p></section>`;
}

function overviewRegions() {
  const groups = categories.map(({ id, name }) => ({ id, name, ...assortment[id] })).map(({ id, name, color, counts: [inStore, online, shared] }) => {
    const sku = shared + (channel.value === '线上零售' ? online : channel.value === '亚裔超市' ? inStore : inStore + online);
    return { id, name, color, sku };
  });
  return layoutTerritories(groups.filter(group => group.sku > 0));
}

function categoryMap(regions) {
  const total = regions.reduce((sum, group) => sum + group.sku, 0);
  const areas = regions.map(({ id, name, color, sku, points, label }) => {
    const polygon = points.map(([x, y]) => `${x.toFixed(3)}% ${y.toFixed(3)}%`).join(',');
    const style = `--region-color:${color};clip-path:polygon(${polygon})`;
    const title = `${name}，${sku} 个 SKU`;
    return `<button type="button" class="map-territory" style="${style}" data-category="${id}" aria-label="${title}"></button><span class="map-label" aria-hidden="true" style="--region-color:${color};left:${label[0]}%;top:${label[1]}%"><strong>${name}</strong><small>${sku} SKU</small></span>`;
  }).join('');
  return `<section class="panel map-panel"><div class="panel-header map-header"><div><h2>公司商品地图</h2><p>按当前渠道的演示 SKU 数量分配地块面积。</p></div><span class="map-total">${regions.length} 个大品类 · <strong>${total}</strong> SKU</span></div><div class="map-scroll"><div class="world-map" role="group" aria-label="按 SKU 数量划分的品类地图">${areas}<canvas class="map-ink" width="1500" height="760" aria-hidden="true"></canvas><span class="map-compass" aria-hidden="true"></span></div></div></section>`;
}

function matrixControls(view, axes, labels, items) {
  const views = flavorViews.map((option, index) => `<button type="button" class="view-option" data-view="${index}" aria-pressed="${index === activeView}">${labels[option.row]} × ${labels[option.column]}</button>`).join('');
  const options = axes[view.filter].map(value => `<option value="${escapeHtml(value)}"${value === activeFilter ? ' selected' : ''}>${escapeHtml(value)}</option>`).join('');
  const extraFilter = view.filter === 'row' ? '' : `<div class="dimension-filter"><label for="dimension-filter">${labels[view.filter]}</label><select id="dimension-filter"><option value="">全部${labels[view.filter]}</option>${options}</select></div>`;
  const ingredients = [...new Set([...items.flatMap(containsIngredients), containsIngredient])].filter(Boolean).sort((a, b) => a.localeCompare(b, 'zh-CN'));
  const ingredientOptions = ingredients.map(value => `<option value="${escapeHtml(value)}"${value === containsIngredient ? ' selected' : ''}>${escapeHtml(value)}</option>`).join('');
  const supplyOptions = supplyFilters.map(({ id, label }) => `<option value="${id}"${id === activeSupply ? ' selected' : ''}>${label}</option>`).join('');
  return `<div class="matrix-controls"><div class="view-options" role="group" aria-label="分析视角">${views}</div><div class="matrix-filters">
    ${extraFilter}<div class="dimension-filter"><label for="contains-ingredient">含原料</label><select id="contains-ingredient"><option value="">任意原料</option>${ingredientOptions}</select></div>
    <div class="dimension-filter"><label for="supply-filter">供方状态</label><select id="supply-filter"><option value="">全部状态</option>${supplyOptions}</select></div>
  </div></div>${ingredientPicker(axes.row)}`;
}

function ingredientResults(values) {
  const query = ingredientQuery.trim().toLowerCase();
  const matching = values.filter(value => value.toLowerCase().includes(query));
  return matching.map(value => `<button type="button" class="ingredient-option" data-ingredient-option="${escapeHtml(value)}" aria-pressed="${selectedIngredients.has(value)}"><span aria-hidden="true"></span>${escapeHtml(value)}</button>`).join('') || '<p class="empty">没有找到匹配的主材。</p>';
}

function ingredientPicker(values) {
  const chips = [...selectedIngredients].map(value => `<button type="button" class="ingredient-chip" data-remove-ingredient="${escapeHtml(value)}" aria-label="移除${escapeHtml(value)}">${escapeHtml(value)} <span aria-hidden="true">×</span></button>`).join('');
  return `<div class="ingredient-bar"><div class="ingredient-picker"><label for="ingredient-search">地图主材</label><div class="ingredient-field"><input id="ingredient-search" type="search" placeholder="搜索地图主材，可多选" value="${escapeHtml(ingredientQuery)}" autocomplete="off" aria-controls="ingredient-menu"><button type="button" class="ingredient-toggle" data-ingredient-toggle aria-label="选择主材" aria-controls="ingredient-menu" aria-expanded="${ingredientMenuOpen}"><span aria-hidden="true"></span></button></div><div id="ingredient-menu" class="ingredient-menu"${ingredientMenuOpen ? '' : ' hidden'}><div id="ingredient-results" class="ingredient-results" role="group" aria-label="匹配主材">${ingredientResults(values)}</div><div class="ingredient-footer"><button type="button" class="action" data-ingredient-done>完成</button></div></div></div><div class="ingredient-selected" aria-label="已选主材">${chips ? `${chips}<button type="button" class="ingredient-clear" data-clear-ingredients>清空主材</button>` : '<span>全部主材</span>'}</div></div>`;
}

function directionTags(item) {
  const { other, secondary } = directionIngredients(item);
  const supply = directionSupply(item.id);
  const supplyLabel = supply.verifiedCount ? `核实供方 ${supply.verifiedCount} 家` : supply.label;
  const tags = [];
  if (other.length) tags.push(`<span class="tag tone-neutral">其他主材 · ${escapeHtml(other.join('、'))}</span>`);
  if (secondary.length) tags.push(`<span class="tag tone-neutral">副材 · ${escapeHtml(secondary.join('、'))}</span>`);
  if (supply.total) tags.push(`<span class="tag tone-${supply.tone}">${supplyLabel}</span>`);
  return tags.length ? `<span class="direction-tags">${tags.join('')}</span>` : '';
}

function matrix(category, items, view, filtered) {
  const stage = stages.find(option => option.id === activeStage);
  const labels = dimensionLabels(category);
  const axes = categoryAxes(category, items);
  const title = `${labels[view.row]} × ${labels[view.column]}`;
  const filtersActive = category.hasFlavors && (containsIngredient || activeSupply);
  const visibleItems = stage ? filtered.filter(item => hasStage(item, stage.id)) : filtered;
  const filteredIds = new Set(filtered.map(item => item.id));
  const rowValues = filtersActive ? axes[view.row].filter(value => visibleItems.some(item => dimensionValue(item, view.row) === value))
    : category.hasFlavors && selectedIngredients.size
    ? axes[view.row].filter(value => view.row === 'row' ? selectedIngredients.has(value) : filtered.some(item => dimensionValue(item, view.row) === value))
    : axes[view.row];
  const rows = rowValues.map(row => `<tr><th scope="row">${escapeHtml(row)}</th>${axes[view.column].map(column => {
    const matching = items.filter(item => dimensionValue(item, view.row) === row && dimensionValue(item, view.column) === column);
    if (!matching.length) return '<td class="blank"><span>未规划</span></td>';
    const withinFilter = matching.filter(item => filteredIds.has(item.id));
    if (!withinFilter.length) return '<td class="blank"><span>无匹配方向</span></td>';
    const visible = stage ? withinFilter.filter(item => hasStage(item, stage.id)) : withinFilter;
    if (!visible.length) return '<td class="blank"><span>不在当前阶段</span></td>';
    const buttons = visible.map(item => {
      const action = nextAction(item);
      const status = stages.toReversed().find(option => hasStage(item, option.id));
      const label = status?.title ?? (hasStage(item, 'noMatch') ? '调研未发现' : item.records.length || action.title === '核实供应' ? '供应待确认' : '暂无记录');
      const tone = status ? ` class="tone-${status.tone}"` : '';
      if (category.hasFlavors) {
        const detail = escapeHtml(dimensionValue(item, view.filter));
        return `<button${tone} data-direction="${item.id}"><span class="direction-meta"><b>${detail}</b><small>${label}</small></span><strong>${escapeHtml(item.name)}</strong>${directionTags(item)}</button>`;
      }
      return `<button${tone} data-direction="${item.id}" aria-label="${escapeHtml(item.name)}，${label}"><strong>${escapeHtml(item.name)}</strong><span>${label} · ${action.title}</span></button>`;
    }).join('');
    return `<td>${buttons}</td>`;
  }).join('')}</tr>`).join('');
  const width = Math.max(535, 106 + axes[view.column].length * 132);
  const stageFilter = stage ? `<div class="selection"><span class="tag tone-${stage.tone}">${stage.title} · ${visibleItems.length} 个方向</span><button class="quiet" data-clear-stage>清除阶段筛选</button></div>` : '';
  const table = `<div class="table-scroll"><table class="matrix${category.hasFlavors ? ' flavor-matrix' : ''}" style="min-width:${width}px" aria-label="${title}"><thead><tr><th scope="col">${labels[view.row]}<span class="axis-across">${labels[view.column]}</span></th>${axes[view.column].map(column => `<th scope="col">${escapeHtml(column)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
  const result = filtersActive ? `<p class="matrix-result" role="status">${visibleItems.length ? `找到 ${visibleItems.length} 个符合条件的商品方向` : '当前筛选没有匹配的商品方向。'}</p>` : '';
  return `<section class="panel"><div class="panel-header"><h2>${category.hasFlavors ? '商品方向矩阵' : title}</h2><p>点击商品块查看商品详情、关联供应商和采购节点。</p>${stageFilter}</div>${category.hasFlavors ? matrixControls(view, axes, labels, items) : ''}${result}${filtersActive && !visibleItems.length ? '' : table}<p class="legend">「未规划」表示尚无对应商品方向。「暂无记录」表示当前渠道和周期内没有证据。</p></section>`;
}

function clues(items) {
  const options = ['核实供应', '跟进样品', '继续寻源', '安排试销', '复盘试销', '验证需求'];
  const ranked = options.map(action => {
    const matches = items.filter(item => nextAction(item).title === action);
    return matches.find(item => hasStage(item, 'review')) ?? matches[0];
  }).filter(Boolean);
  const cards = ranked.map(item => {
    const category = categories.find(group => group.id === item.category);
    const action = nextAction(item);
    return `<button class="clue" data-direction="${item.id}"><span class="tag tone-${action.tone}">${action.title}</span><strong>${escapeHtml(item.name)}</strong><small>${category.name} · ${action.detail}</small></button>`;
  }).join('');
  return `<aside class="panel"><div class="panel-header"><h2>分析线索</h2><p>根据当前证据找到下一步可验证的方向。</p></div><div class="clues">${cards || '<p class="empty">当前范围暂无线索，可放宽渠道或周期查看。</p>'}</div></aside>`;
}

function render() {
  const category = categories.find(group => group.id === activeCategory);
  document.querySelector('#crumb').textContent = calendarOpen ? '采购日历' : category?.name ?? '公司总览';
  document.querySelectorAll('[data-map-filter]').forEach(filter => { filter.hidden = calendarOpen; });
  for (const button of nav.querySelectorAll('button')) {
    if (calendarOpen ? button.hasAttribute('data-open-calendar') : button.dataset.category === activeCategory) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  }
  if (calendarOpen) {
    renderCalendar();
    return;
  }
  const items = scopedDirections().filter(item => !category || item.category === category.id);
  const view = flavorViews[category?.hasFlavors ? activeView : 0];
  const filtered = category?.hasFlavors ? items.filter(item => matchesDimensions(item, view)) : items;
  const clueItems = activeStage ? filtered.filter(item => hasStage(item, activeStage)) : filtered;
  const regions = category ? [] : overviewRegions();
  const mainPanel = category ? matrix(category, items, view, filtered) : overview(items);
  workspace.innerHTML = `${intro(category)}${metrics(filtered)}${category ? '' : categoryMap(regions)}<div class="columns${category?.hasFlavors ? ' dimension-layout' : ''}">${mainPanel}${clues(clueItems)}</div>`;
  if (!category) drawTerritoryBorders(workspace.querySelector('.map-ink'), regions);
}

function openDetails(title, breadcrumb, content, extra = '') {
  evidenceContent.innerHTML = `<div class="drawer-head"><div><p>${breadcrumb}</p><h2 id="evidence-title" tabindex="-1">${escapeHtml(title)}</h2>${extra}</div><form method="dialog"><button class="close" autofocus>关闭</button></form></div>${content}`;
  if (!evidence.open) evidence.showModal();
  else evidenceContent.querySelector('#evidence-title').focus();
  evidence.scrollTop = 0;
}

function showEvidence(id, selected = 'product') {
  const item = (calendarOpen ? [...directions, ...saved.directions] : scopedDirections()).find(direction => direction.id === id);
  if (!item) return;
  const category = categories.find(group => group.id === item.category);
  const action = nextAction(item);
  const groups = [
    { title: '市场证据', types: ['market', 'noMatch'], empty: '当前范围没有竞品调研记录。' },
    { title: '供应与样品', types: ['sample', 'review'], empty: '当前范围没有供应商或样品记录。' },
    { title: 'SKU 与试销', types: ['sold'], empty: '当前范围没有试销记录。' },
  ];
  const linked = linkedSuppliers(id);
  const nodes = followupRecords().filter(record => record.direction === id).sort((a, b) => b.date.localeCompare(a.date));
  const trail = [category.name, item.row, item.column];
  if (category.hasFlavors) trail.push(dimensionValue(item, 'flavor'));
  const tabs = [['product', '商品详情'], ['suppliers', `供应商 ${linked.length}`], ['followups', `跟进进度 ${nodes.length}`]].map(([tab, title]) =>
    `<button type="button" class="view-option" data-detail-tab="${tab}" data-detail-id="${id}" aria-pressed="${selected === tab}">${title}</button>`).join('');
  let content;
  if (selected === 'suppliers') {
    content = `<section class="panel"><div class="section-tools"><h3>关联供应商</h3><button type="button" class="quiet" data-link="${id}">关联供应商</button></div><div class="supplier-list">${linked.map(link => supplierCard(link.supplier, supplierSource(link.supplier, link), link)).join('') || '<p>暂无已关联的供应商档案。</p>'}</div></section>`;
  } else if (selected === 'followups') {
    content = `<section class="panel"><div class="section-tools"><h3>采购节点</h3><button type="button" class="quiet" data-new-followup="${id}">新增跟进节点</button></div><div class="supplier-list">${nodes.map(record => followupCard(record)).join('') || '<p>暂无商品级跟进节点。</p>'}</div></section>`;
  } else {
    const scope = calendarOpen ? '' : `<p class="record"><small>${channel.selectedOptions[0].textContent} · ${period.selectedOptions[0].textContent}</small></p>`;
    const { other, secondary } = directionIngredients(item);
    const ingredientRows = [['地图主材', [item.row]], ['其他主材', other], ['副材', secondary]].map(([label, values]) => `<div><dt>${label}</dt><dd>${values.length ? escapeHtml(values.join('、')) : '未记录'}</dd></div>`).join('');
    const ingredients = category.hasFlavors ? `<section class="panel"><div class="section-tools"><h3>商品原料</h3><button type="button" class="quiet" data-edit-ingredients="${id}">编辑原料</button></div><dl class="supplier-fields">${ingredientRows}</dl></section>` : '';
    content = `${ingredients}<section class="panel"><h3>下一步</h3><p>${action.detail}</p>${scope}</section>
    ${groups.map(group => `<section class="panel"><h3>${group.title}</h3>${item.records.filter(([type]) => group.types.includes(type)).map(([, date, recordChannel, source, detail]) => `<div class="record"><p><strong>${escapeHtml(source)}</strong></p><p>${escapeHtml(detail)}</p><small>2026-${escapeHtml(date)} · ${escapeHtml(recordChannel)}</small></div>`).join('') || `<p>${group.empty}</p>`}</section>`).join('')}`;
  }
  openDetails(item.name, trail.map(escapeHtml).join(' / '), `<div class="detail-tabs" role="group" aria-label="商品详情视图">${tabs}</div><div class="drawer-body">${content}</div>`, `<span class="tag tone-${action.tone}">${action.title}</span>`);
}

nav.innerHTML = `<p class="nav-label">总览</p><button data-category=""><span class="nav-icon" aria-hidden="true">▤</span>公司总览</button><button type="button" data-open-calendar><span class="nav-icon" aria-hidden="true">▦</span>采购日历</button><p class="nav-label">大品类</p>${categories.map(category => `<button data-category="${category.id}"><span class="nav-icon" aria-hidden="true">${category.icon}</span>${category.name}</button>`).join('')}`;

function handleClick(event) {
  if (event.target.id === 'ingredient-search') setIngredientMenu(true);
  const button = event.target.closest('button');
  if (!button) return;
  if (button.hasAttribute('data-open-calendar')) {
    calendarOpen = true;
    render();
    return;
  }
  if (button.hasAttribute('data-ingredient-toggle')) {
    setIngredientMenu(!ingredientMenuOpen);
    if (ingredientMenuOpen) workspace.querySelector('#ingredient-search').focus();
  }
  if (button.hasAttribute('data-ingredient-done')) {
    workspace.querySelector('#ingredient-search').focus();
    setIngredientMenu(false);
  }
  if (button.dataset.ingredientOption !== undefined) toggleIngredient(button.dataset.ingredientOption);
  if (button.dataset.removeIngredient !== undefined || button.hasAttribute('data-clear-ingredients')) {
    if (button.dataset.removeIngredient !== undefined) selectedIngredients.delete(button.dataset.removeIngredient);
    else selectedIngredients.clear();
    render();
    workspace.querySelector('#ingredient-search').focus();
  }
  if (button.dataset.direction !== undefined) showEvidence(button.dataset.direction);
  if (button.dataset.view !== undefined) {
    const view = Number(button.dataset.view);
    if (view === activeView) return;
    activeView = view;
    activeFilter = '';
    render();
    workspace.querySelector(`[data-view="${view}"]`).focus();
  }
  if (button.hasAttribute('data-clear-stage')) {
    activeStage = '';
    render();
    focusMatrixHeading();
  }
  if (button.dataset.category !== undefined) {
    calendarOpen = false;
    if (activeCategory !== button.dataset.category) {
      selectedIngredients.clear();
      containsIngredient = '';
      activeSupply = '';
    }
    activeCategory = button.dataset.category;
    activeStage = button.dataset.stage ?? '';
    activeView = 0;
    activeFilter = '';
    ingredientQuery = '';
    ingredientMenuOpen = false;
    render();
    if (event.currentTarget === workspace) {
      const heading = workspace.querySelector('h1');
      heading.tabIndex = -1;
      heading.focus();
    }
  }
}

function refreshIngredientResults() {
  const category = categories.find(group => group.id === activeCategory);
  const values = categoryAxes(category, [...directions, ...saved.directions]).row;
  workspace.querySelector('#ingredient-results').innerHTML = ingredientResults(values);
}

function setIngredientMenu(open) {
  ingredientMenuOpen = open;
  const menu = workspace.querySelector('#ingredient-menu');
  if (!menu) return;
  menu.hidden = !open;
  workspace.querySelector('[data-ingredient-toggle]').setAttribute('aria-expanded', String(open));
  if (!open && ingredientQuery) {
    ingredientQuery = '';
    workspace.querySelector('#ingredient-search').value = '';
    refreshIngredientResults();
  }
}

function toggleIngredient(value, keepInputFocus = false) {
  if (selectedIngredients.has(value)) selectedIngredients.delete(value);
  else selectedIngredients.add(value);
  render();
  const input = workspace.querySelector('#ingredient-search');
  if (keepInputFocus) {
    input.focus();
    input.select();
    return;
  }
  const option = [...workspace.querySelectorAll('[data-ingredient-option]')].find(button => button.dataset.ingredientOption === value);
  (option ?? input).focus();
}

function focusMatrixHeading() {
  const heading = workspace.querySelector('h2');
  heading.tabIndex = -1;
  heading.focus();
}

function openEditor(title, content) {
  editorContent.innerHTML = `<div class="drawer-head"><h2 id="editor-title">${title}</h2><form method="dialog"><button class="close">关闭</button></form></div><div class="editor-body">${content}</div>`;
  if (!editor.open) editor.showModal();
  editorContent.querySelector('[autofocus]')?.focus();
}

function editForm(mode, fields, action) {
  return `<form id="entry-form" data-mode="${mode}"><div class="form-grid">${fields}</div><p class="form-error" role="alert" hidden></p><div class="form-actions"><button type="submit" class="action primary">${action}</button></div></form>`;
}

function axisField(field, title, values) {
  return `<label class="form-field${field === 'flavor' ? ' form-wide' : ''}">${title}<input name="${field}" list="options-${field}" required maxlength="28" placeholder="选择已有值或输入新值"><datalist id="options-${field}">${values.map(value => `<option value="${escapeHtml(value)}"></option>`).join('')}</datalist></label>`;
}

function ingredientFields({ other = [], secondary = [] } = {}) {
  return `<label class="form-field">其他主材<input name="otherIngredients" maxlength="120" value="${escapeHtml(other.join('、'))}" placeholder="如竹笋，可用顿号分隔"></label>
    <label class="form-field">副材<input name="secondaryIngredients" maxlength="120" value="${escapeHtml(secondary.join('、'))}" placeholder="如蒜、醋"></label>`;
}

function readIngredients(entry, primary) {
  const split = value => [...new Set((value || '').split(/[、，,；;]/).map(name => name.trim()).filter(Boolean))];
  const other = split(entry.otherIngredients);
  const secondary = split(entry.secondaryIngredients);
  if (other.includes(primary) || secondary.includes(primary) || secondary.some(name => other.includes(name))) {
    throw new Error('同一种原料只填写在地图主材、其他主材或副材中的一处。');
  }
  return { other, secondary };
}

function openIngredientsForm(id) {
  const item = [...directions, ...saved.directions].find(direction => direction.id === id);
  if (!item) return;
  const fields = `<input type="hidden" name="direction" value="${id}">${ingredientFields(directionIngredients(item))}`;
  const context = `<p class="editor-note">${escapeHtml(item.name)} · 地图主材为${escapeHtml(item.row)}</p>`;
  openEditor('编辑商品原料', context + editForm('ingredients', fields, '保存原料'));
  editorContent.querySelector('[name="otherIngredients"]').focus();
}

function updateDirectionFields(form) {
  const category = categories.find(group => group.id === form.elements.category.value);
  const axes = categoryAxes(category, [...directions, ...saved.directions]);
  const labels = dimensionLabels(category);
  const fields = ['row', 'column'];
  if (category.hasFlavors) fields.push('flavor');
  const dimensions = fields.map(field => axisField(field, field === 'row' && category.hasFlavors ? '地图主材' : labels[field], axes[field].filter(value => field !== 'flavor' || value !== unclassifiedFlavor))).join('');
  form.querySelector('.axis-fields').innerHTML = dimensions + (category.hasFlavors ? ingredientFields() : '');
}

function openDirectionForm() {
  const selected = activeCategory || categories[0].id;
  const options = categories.map(category => `<option value="${category.id}"${category.id === selected ? ' selected' : ''}>${category.name}</option>`).join('');
  const fields = `<label class="form-field form-wide">大品类<select name="category" autofocus>${options}</select></label><div class="form-grid form-wide axis-fields"></div><label class="form-field form-wide">商品方向名称<input name="name" maxlength="50" placeholder="例如蒜香辣椒酱"><small>可留空，系统根据所填维度生成名称。</small></label>`;
  openEditor('新增商品方向', `<p class="editor-note">填写品类维度后，商品方向会出现在对应矩阵里。</p>${editForm('direction', fields, '保存商品方向')}`);
  const form = editorContent.querySelector('#entry-form');
  updateDirectionFields(form);
  form.elements.category.addEventListener('change', () => updateDirectionFields(form));
}

function supplierSource(supplier, link) {
  if (supplier.demo) return '演示供方';
  if (link?.reference) return link.ability ? '采购表提及 · 本地跟进' : '采购表提及 · 规格待核对';
  return supplier.snapshot && !link ? '采购进度表截图' : link ? '本地关联' : '本地档案';
}

function supplierCard(supplier, meta, link) {
  const details = [supplier.brand, supplier.productType, supplier.owner, supplier.region].filter(Boolean).map(escapeHtml).join(' · ');
  const statuses = supplierProgressFields.map(([field]) => supplier[field]).filter(Boolean);
  const ability = link && supplyAbility(link);
  const check = ability ? `<div class="record"><div class="section-tools"><span class="tag tone-${ability.tone}">${ability.label}</span>${supplier.demo ? '' : `<button type="button" class="quiet" data-supply-check="${supplier.id}" data-supply-direction="${link.direction}" aria-label="更新${escapeHtml(supplier.name)}的供货核实">更新核实</button>`}</div>${link.abilityNote ? `<p>${escapeHtml(link.abilityNote)}</p>` : ''}</div>` : '';
  return `<article class="supplier-card"><button type="button" class="text-button" data-supplier="${supplier.id}" data-supplier-from="${link?.direction || ''}">${escapeHtml(supplier.name)} <span aria-hidden="true">↗</span></button>${details ? `<p>${details}</p>` : ''}${statuses.length ? `<div class="status-tags">${statuses.map(status => `<span class="tag tone-blue">${escapeHtml(status)}</span>`).join('')}</div>` : ''}<small>${escapeHtml(meta)}</small>${check}</article>`;
}

function openSupplierDirectory() {
  const links = supplierLinks();
  const cards = supplierDirectory().map(supplier => {
    const linked = links.filter(link => link.supplier === supplier.id);
    return supplierCard(supplier, `${supplierSource(supplier)} · 关联 ${linked.length} 个商品方向`);
  }).join('');
  openDetails('供应商档案', '采购', `<div class="drawer-body"><div class="section-tools"><p class="editor-note">包含采购进度表截图、演示供方和本地档案。</p><button type="button" class="action primary" data-new-supplier="">新增供应商</button></div><div class="supplier-list">${cards}</div></div>`);
}

function showSupplier(id, from) {
  const supplier = supplierDirectory().find(item => item.id === id);
  if (!supplier) return;
  const fields = [['owner', '内部负责人'], ['brand', '品牌'], ['productType', '产品类型'], ...supplierProgressFields, ['region', '所在地'], ['capability', '擅长品类或工艺']];
  const details = fields.filter(([field]) => supplier.snapshot ? !['region', 'capability'].includes(field) : supplier[field]).map(([field, label]) => `<div><dt>${label}</dt><dd>${escapeHtml(supplier[field] || '未填写')}</dd></div>`).join('');
  const allProducts = [...directions, ...saved.directions];
  const products = supplierLinks().filter(link => link.supplier === id).map(link => {
    const item = allProducts.find(product => product.id === link.direction);
    return item ? `<div class="record"><button type="button" class="text-button" data-detail-tab="product" data-detail-id="${item.id}">${escapeHtml(item.name)} <span aria-hidden="true">↗</span></button><small>${supplierSource(supplier, link)} · ${supplyAbility(link).label}</small></div>` : '';
  }).join('');
  const back = from ? `<button type="button" class="quiet" data-detail-tab="suppliers" data-detail-id="${from}">返回商品供应商</button>` : '<button type="button" class="quiet" data-supplier-directory>返回供应商档案</button>';
  openDetails(supplier.name, `供应商档案 / ${supplierSource(supplier)}`, `<div class="drawer-body"><div>${back}</div>
    <section class="panel"><h3>供应商资料</h3>${details ? `<dl class="supplier-fields">${details}</dl>` : '<p>暂无补充资料。</p>'}
    ${supplier.prerequisite ? `<div class="record"><h4>前提</h4><p>${escapeHtml(supplier.prerequisite)}</p></div>` : ''}
    ${supplier.note ? `<div class="record"><h4>备注</h4><p>${escapeHtml(supplier.note)}</p></div>` : ''}</section>
    <section class="panel"><h3>相关商品</h3>${products || '<p>暂无可核对的商品关联。</p>'}</section></div>`);
}

function openSupplierForm(directionId = '') {
  const direction = [...directions, ...saved.directions].find(item => item.id === directionId);
  const statuses = supplierProgressFields.map(([field, label, values]) => `<label class="form-field">${label}<select name="${field}"><option value="">未填写</option>${values.map(value => `<option>${value}</option>`).join('')}</select></label>`).join('');
  const fields = `<input type="hidden" name="direction" value="${direction?.id ?? ''}"><label class="form-field form-wide">供应商名称<input name="name" required maxlength="64" autofocus></label><label class="form-field">品牌<input name="brand" maxlength="64"></label><label class="form-field">内部负责人<input name="owner" maxlength="32"></label><label class="form-field">产品类型<input name="productType" maxlength="64"></label><label class="form-field">产地或所在地<input name="region" maxlength="64"></label>${statuses}<label class="form-field form-wide">擅长品类或工艺<input name="capability" maxlength="120"></label><label class="form-field form-wide">前提<textarea name="prerequisite" rows="2" maxlength="300"></textarea></label><label class="form-field form-wide">备注<textarea name="note" rows="2" maxlength="300"></textarea></label>`;
  const note = direction ? `<p class="editor-note">保存后会关联到「${escapeHtml(direction.name)}」。</p>` : '';
  openEditor('新增供应商', `${note}${editForm('supplier', fields, direction ? '保存并关联' : '保存供应商')}`);
}

function openLinkForm(directionId) {
  const linked = new Set(linkedSuppliers(directionId).map(link => link.supplier.id));
  const choices = supplierDirectory().filter(supplier => !supplier.demo && !linked.has(supplier.id));
  const options = choices.map(supplier => `<option value="${supplier.id}">${escapeHtml(supplier.name)}</option>`).join('');
  const fields = `<input type="hidden" name="direction" value="${directionId}"><label class="form-field form-wide">已有供应商<select name="supplier" required autofocus><option value="">请选择</option>${options}</select></label>`;
  openEditor('关联供应商', `${options ? editForm('link', fields, '保存关联') : '<p class="editor-note">当前没有可关联的档案。</p>'}<div class="form-actions"><button type="button" class="action" data-new-supplier="${directionId}">新增供应商并关联</button></div>`);
}

function openSupplyCheck(directionId, supplierId) {
  const item = [...directions, ...saved.directions].find(direction => direction.id === directionId);
  const link = linkedSuppliers(directionId).find(record => record.supplier.id === supplierId);
  if (!item || !link || link.supplier.demo) return;
  const options = Object.entries(supplyAbilities).map(([id, status]) => `<option value="${id}"${status === supplyAbility(link) ? ' selected' : ''}>${status.label}</option>`).join('');
  const fields = `<input type="hidden" name="direction" value="${directionId}"><input type="hidden" name="supplier" value="${supplierId}">
    <label class="form-field form-wide">能力核实<select name="ability" autofocus>${options}</select></label>
    <label class="form-field form-wide">能力与证据说明<textarea name="abilityNote" rows="3" maxlength="300" placeholder="例如可提供的配方、规格、工艺或确认记录">${escapeHtml(link.abilityNote || '')}</textarea></label>`;
  openEditor('更新供货核实', `<p class="editor-note">${escapeHtml(item.name)} · ${escapeHtml(link.supplier.name)}</p>` + editForm('supply-check', fields, '保存核实'));
}

function handleEntry(event) {
  const form = event.target;
  if (form.id !== 'entry-form') return;
  event.preventDefault();
  const entry = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
  const mode = form.dataset.mode;
  const error = form.querySelector('.form-error');
  let feedback = '';
  try {
    saveChanges(data => {
      if (mode === 'direction') {
        if (!entry.row || !entry.column) throw new Error('请填写两个品类属性。');
        const category = categories.find(group => group.id === entry.category);
        if (category.hasFlavors && (!entry.flavor || entry.flavor === unclassifiedFlavor)) throw new Error('请填写具体风味，例如原味、蒜香或香辣。');
        const name = entry.name || [entry.row, entry.column, entry.flavor].filter(Boolean).join(' · ');
        const exists = [...directions, ...data.directions].some(item => item.category === entry.category && item.row === entry.row && item.column === entry.column && item.flavor === entry.flavor && item.name.toLowerCase() === name.toLowerCase());
        if (exists) throw new Error('这个组合下已有同名商品方向。');
        const { category: categoryId, row, column, flavor } = entry;
        const id = crypto.randomUUID();
        if (category.hasFlavors) data.ingredients[id] = readIngredients(entry, row);
        data.directions.push({ category: categoryId, row, column, flavor, id, name, records: [] });
        feedback = '商品方向已保存';
      } else if (mode === 'ingredients') {
        const item = [...directions, ...data.directions].find(direction => direction.id === entry.direction);
        if (!item) throw new Error('找不到这个商品方向。');
        data.ingredients[item.id] = readIngredients(entry, item.row);
        feedback = '商品原料已保存';
      } else if (mode === 'supply-check') {
        const sameLink = link => link.direction === entry.direction && link.supplier === entry.supplier;
        if (!supplierLinks(data).some(sameLink)) throw new Error('找不到该商品和供应商的关联。');
        const link = data.links.find(sameLink);
        if (link) Object.assign(link, entry);
        else data.links.push(entry);
        feedback = '供货核实已保存';
      } else if (mode === 'supplier') {
        if (!entry.name) throw new Error('请输入供应商名称。');
        if ([...supplierSnapshot, ...data.suppliers].some(supplier => supplier.name.toLowerCase() === entry.name.toLowerCase())) throw new Error('已有同名供应商，请从档案中关联。');
        const { direction, ...details } = entry;
        const id = crypto.randomUUID();
        data.suppliers.push({ id, ...details });
        if (direction) data.links.push({ direction, supplier: id });
        feedback = '供应商档案已保存';
      } else if (mode === 'followup') {
        const { recordId, ...details } = entry;
        const index = data.followups.findIndex(record => record.id === recordId);
        if (recordId && index < 0) throw new Error('找不到这条跟进节点。');
        const record = { ...details, id: recordId || crypto.randomUUID() };
        if (index < 0) data.followups.push(record);
        else data.followups[index] = record;
        feedback = '跟进节点已保存';
      } else {
        if (supplierLinks(data).some(link => link.direction === entry.direction && link.supplier === entry.supplier)) throw new Error('该供应商已关联到此商品方向。');
        data.links.push({ direction: entry.direction, supplier: entry.supplier });
        feedback = '供应商关联已保存';
      }
    });
  } catch (failure) {
    error.textContent = failure.name === 'Error' ? failure.message : '保存失败，请检查当前浏览器是否允许本地存储。';
    error.hidden = false;
    return;
  }

  if (mode === 'direction') {
    activeCategory = entry.category;
    calendarOpen = false;
    activeStage = '';
    activeView = 0;
    activeFilter = '';
    containsIngredient = '';
    activeSupply = '';
    if (!selectedIngredients.has(entry.row)) selectedIngredients.clear();
    ingredientQuery = '';
    ingredientMenuOpen = false;
  }
  render();
  editor.close();
  if (mode === 'supplier' && !entry.direction) {
    openSupplierDirectory();
    return;
  }
  if (mode === 'ingredients') showEvidence(entry.direction);
  else if (mode === 'followup' && evidence.open) showEvidence(entry.direction, 'followups');
  else if (entry.direction && mode !== 'followup') showEvidence(entry.direction, 'suppliers');
  showNotice(feedback);
}

document.querySelector('#add-direction').addEventListener('click', openDirectionForm);
document.querySelector('#manage-suppliers').addEventListener('click', openSupplierDirectory);
editor.addEventListener('submit', handleEntry);
editor.addEventListener('click', event => {
  const button = event.target.closest('[data-new-supplier]');
  if (button) openSupplierForm(button.dataset.newSupplier);
});
evidence.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (data.link !== undefined) openLinkForm(data.link);
  if (data.editIngredients !== undefined) openIngredientsForm(data.editIngredients);
  if (data.supplyCheck !== undefined) openSupplyCheck(data.supplyDirection, data.supplyCheck);
  if (data.newSupplier !== undefined) openSupplierForm(data.newSupplier);
  if (data.supplier !== undefined) showSupplier(data.supplier, data.supplierFrom);
  if (data.supplierDirectory !== undefined) openSupplierDirectory();
  if (data.newFollowup !== undefined) openFollowupForm(data.newFollowup);
  if (data.editFollowup !== undefined) openFollowupForm('', data.editFollowup);
  if (data.detailTab !== undefined) {
    showEvidence(data.detailId, data.detailTab);
    evidenceContent.querySelector(`[data-detail-tab="${data.detailTab}"]`)?.focus();
  }
});
window.addEventListener('storage', event => {
  if (event.key !== storageKey) return;
  try {
    saved = readSaved();
    render();
  } catch {
    showNotice('本地档案更新读取失败。');
  }
});

workspace.addEventListener('click', handleClick);
workspace.addEventListener('click', event => {
  if (!calendarOpen) return;
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (data.calendarRecord !== undefined) {
    const record = followupRecords().find(item => item.id === data.calendarRecord);
    if (record) {
      showEvidence(record.direction, 'followups');
      evidenceContent.querySelector(`[data-followup-id="${record.id}"]`)?.focus();
    }
    return;
  }
  if (data.newFollowup !== undefined) {
    openFollowupForm();
    return;
  }
  let focus;
  if (data.calendarStatus !== undefined) {
    calendarDate.status = data.calendarStatus;
    focus = `[data-calendar-status="${data.calendarStatus}"]`;
  } else if (data.calendarDay !== undefined) {
    calendarDate.day = calendarDate.day === data.calendarDay ? '' : data.calendarDay;
    focus = data.calendarDay ? `.calendar-day-button[data-calendar-day="${data.calendarDay}"]` : '.calendar-status[aria-pressed="true"]';
  } else if (data.calendarView !== undefined) {
    calendarDate.anchor = calendarDate.day || calendarDate.anchor;
    calendarDate.view = data.calendarView;
    calendarDate.day = '';
    focus = `[data-calendar-view="${data.calendarView}"]`;
  } else if (data.calendarShift !== undefined) {
    changeCalendarPeriod(Number(data.calendarShift));
    focus = `[data-calendar-shift="${data.calendarShift}"]`;
  } else if (data.calendarToday !== undefined) {
    calendarDate.anchor = calendarToday;
    calendarDate.day = '';
    focus = '[data-calendar-today]';
  }
  if (focus) {
    const scrollLeft = workspace.querySelector('.calendar-scroll').scrollLeft;
    render();
    workspace.querySelector('.calendar-scroll').scrollLeft = scrollLeft;
    workspace.querySelector(focus)?.focus();
  }
});
workspace.addEventListener('focusin', event => {
  if (event.target.id === 'ingredient-search') setIngredientMenu(true);
});
workspace.addEventListener('input', event => {
  if (event.target.id !== 'ingredient-search') return;
  ingredientQuery = event.target.value;
  refreshIngredientResults();
  setIngredientMenu(true);
});
workspace.addEventListener('keydown', event => {
  if (!event.target.closest('.ingredient-picker')) return;
  const input = workspace.querySelector('#ingredient-search');
  if (event.key === 'Escape' && ingredientMenuOpen) {
    event.preventDefault();
    input.focus();
    setIngredientMenu(false);
  }
  if (event.target === input && (event.key === 'ArrowDown' || (event.key === 'Enter' && ingredientQuery.trim()))) {
    event.preventDefault();
    setIngredientMenu(true);
    const first = workspace.querySelector('[data-ingredient-option]');
    if (!first) return;
    if (event.key === 'Enter') toggleIngredient(first.dataset.ingredientOption, true);
    else first.focus();
  }
});
document.addEventListener('click', event => {
  if (ingredientMenuOpen && !event.target.closest('.ingredient-bar')) setIngredientMenu(false);
});
workspace.addEventListener('change', event => {
  if (event.target.id === 'calendar-category') {
    calendarDate.category = event.target.value;
    render();
    workspace.querySelector('#calendar-category').focus();
    return;
  }
  const { id, value } = event.target;
  if (id === 'dimension-filter') activeFilter = value;
  else if (id === 'contains-ingredient') containsIngredient = value;
  else if (id === 'supply-filter') activeSupply = value;
  else return;
  render();
  workspace.querySelector('#' + id).focus();
});
nav.addEventListener('click', handleClick);
channel.addEventListener('change', render);
period.addEventListener('change', render);
render();
