const supplierProgressFields = [
  ['progress', '目前供应商进度', ['已建联', '采购中', '未建联', '暂不合作']],
  ['meeting', '面谈', ['已面谈', '未约', '已约']],
  ['samples', '样品情况', ['不寄样', '已寄样', '收费寄样']],
  ['decision', '进度情况', ['不采购', '已定额']],
];

// 采购进度表截图中完整可见的八行。截图没有业务日期。
const supplierSnapshot = [
  ['广东霸王花食品有限公司', '霸王花', '李诗雅', '米面粮油', '米粉为主，目前美国有代理商，需跟代理拿货，可做 OEM，起订量会更高。', '未约', '不寄样', '不采购'],
  ['江门市黎记食品有限公司', '黎记', '李诗雅', '米面粮油', '生晒全蛋面、竹升面、云吞面、虾籽面、车仔捞面。有进出口权，可做零售袋装及餐饮箱装。', '未约', '已寄样', '已定额', '已确定定额，等合同模版'],
  ['广东煌记食品有限公司', '煌记', '李力恒', '休闲零食', '主营饼干、苏打和夹心饼干，之前有出口美国。', '已面谈', '已寄样'],
  ['广东龙香食品有限公司', '龙香食品', '李诗雅', '米面粮油', '专利研发鲜米粉，恒温柜保持 20 度，保质期 6–10 个月，有冷链限制。', '未约', '已寄样', '不采购'],
  ['广东皇麦世家食品有限公司', '皇麦世家', '李力恒', '咖啡及冲调', '主打燕麦片，有 HACCP 证书。', '已面谈', '已寄样'],
  ['揭阳市彭春海酱油食品有限公司', '彭春海', '刘镇潮', '罐头及腌制品', '推进采购中。', '已面谈', '已寄样'],
  ['台山市众合食品有限公司', '众合', '李诗雅', '米面粮油', '给日清加工，拥有研发专利和认证，主推速食米粉。美国已有经销商，可协商代加工新品。', '未约', '不寄样', '不采购'],
  ['江门新会通心粉厂发展有限公司', '葵树牌', '李诗雅', '米面粮油', '有基础认证和非遗沙河粉工艺，主推米制品沙河粉，也有做排粉、珠江面。', '未约', '不寄样', '不采购'],
].map(([name, brand, owner, productType, prerequisite, meeting, samples, decision, note], index) => ({
  id: 'snapshot-' + index, name, brand, owner, productType, prerequisite, progress: '已建联', meeting, samples, decision, note, snapshot: true,
}));

const demoSupplier = { id: 'demo-seasoning-supplier', name: '调味厂 L', demo: true, capability: '辣椒酱加工、小瓶灌装' };
const supplyAbilities = {
  pending: { label: '待核实', tone: 'amber' },
  verified: { label: '已核实可做', tone: 'green' },
  unavailable: { label: '核实后不可做', tone: 'red' },
};
const supplyFilters = [
  { id: 'verified', label: '已有核实供方', tone: 'green' },
  { id: 'pending', label: '有供方待核实', tone: 'amber' },
  { id: 'unavailable', label: '暂未找到适配供方', tone: 'red' },
  { id: 'none', label: '暂无线索', tone: 'neutral' },
];

const followupStatuses = [
  { id: 'pending', label: '待跟进', tone: 'amber' },
  { id: 'active', label: '进行中', tone: 'blue' },
  { id: 'done', label: '已完成', tone: 'green' },
  { id: 'overdue', label: '已逾期', tone: 'red' },
];
const procurementSteps = ['竞品调研', '供应商对接', '报价与起订量', '寄样／验样', '候选与成本评估', '合同／下单跟进', '上市／试销'];
const calendarToday = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const calendarDate = { anchor: calendarToday, view: 'week', status: '', day: '', category: '' };
const demoFollowups = [
  ['酸汤米粉', '寄样／验样', '11-12', 'done', '登记首轮样品复核结果。'],
  ['绿豆酥礼盒', '报价与起订量', '11-18', 'done', '收齐规格和两档起订量。'],
  ['椒麻海带结', '供应商对接', '11-24', 'pending', '确认小袋分装和交期。'],
  ['香辣豆干', '上市／试销', '11-25', 'done', '回收试销销量和渠道反馈。'],
  ['蒜香辣椒酱', '候选与成本评估', '11-26', 'done', '核对到货成本和报价单位。'],
  ['圆白菜酸菜', '供应商对接', '11-27', 'pending', '确认圆白菜来料标准。'],
  ['无糖茶单瓶装', '候选与成本评估', '11-27', 'active', '补齐单瓶报价和装箱数量。'],
  ['冷冻点心组合', '供应商对接', '11-27', 'active', '核对冷冻运输与组合分装条件。'],
  ['海盐苏打饼干', '竞品调研', '11-28', 'pending', '收集两种分享装规格。'],
  ['麻辣调味油', '报价与起订量', '12-03', 'active', '比较两档箱规及最低起订量。'],
  ['菌菇即食饭', '竞品调研', '', 'pending', '确认调研渠道后安排日期。'],
];

function supplierDirectory() {
  return [...supplierSnapshot, demoSupplier, ...saved.suppliers];
}

function supplierLinks(data = saved) {
  const productReferences = directions.filter(item => item.category === 'staples' && ['竹升面', '云吞面'].includes(item.name));
  const demoProduct = directions.find(item => item.name === '蒜香辣椒酱');
  const defaults = [
    ...productReferences.map(item => ({ direction: item.id, supplier: supplierSnapshot[1].id, reference: true })),
    { direction: demoProduct.id, supplier: demoSupplier.id, ability: 'verified', abilityNote: '演示记录：已确认可以制作蒜香辣椒酱并小瓶灌装。' },
    { direction: directions.find(item => item.name === '酸辣辣椒酱').id, supplier: demoSupplier.id, ability: 'pending', abilityNote: '演示记录：待确认能否制作酸辣配方。' },
  ];
  const links = new Map();
  for (const link of [...defaults, ...data.links]) {
    const key = link.direction + ':' + link.supplier;
    links.set(key, { ...links.get(key), ...link });
  }
  return [...links.values()];
}

function linkedSuppliers(directionId) {
  const links = supplierLinks().filter(link => link.direction === directionId);
  return links.map(link => ({ ...link, supplier: supplierDirectory().find(supplier => supplier.id === link.supplier) }))
    .filter(link => link.supplier);
}

function supplyAbility(link) {
  return supplyAbilities[link.ability] ?? supplyAbilities.pending;
}

function directionSupply(directionId) {
  const links = linkedSuppliers(directionId);
  const verifiedCount = links.filter(link => supplyAbility(link) === supplyAbilities.verified).length;
  const hasPending = links.some(link => supplyAbility(link) === supplyAbilities.pending);
  const id = verifiedCount ? 'verified' : hasPending ? 'pending' : links.length ? 'unavailable' : 'none';
  return { ...supplyFilters.find(filter => filter.id === id), verifiedCount, total: links.length };
}

function followupRecords() {
  const examples = demoFollowups.map(([name, step, date, status, note], index) => ({
    id: 'demo-' + index, direction: directions.find(item => item.name === name).id,
    step, date: date ? '2026-' + date : '', status, note, demo: true,
  }));
  return [...examples, ...saved.followups];
}

function followupStatus(record) {
  const overdue = record.status !== 'done' && record.date && record.date < calendarToday;
  return followupStatuses.find(status => status.id === (overdue ? 'overdue' : record.status));
}

function changeDay(value, days) {
  const date = new Date(value + 'T00:00:00Z');
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function changeCalendarPeriod(amount) {
  if (calendarDate.view === 'week') {
    calendarDate.anchor = changeDay(calendarDate.anchor, 7 * amount);
  } else {
    const date = new Date(calendarDate.anchor.slice(0, 7) + '-01T00:00:00Z');
    date.setUTCMonth(date.getUTCMonth() + amount);
    calendarDate.anchor = date.toISOString().slice(0, 10);
  }
  calendarDate.day = '';
}

function calendarScope() {
  const anchor = calendarDate.anchor;
  const monthly = calendarDate.view === 'month';
  const first = monthly ? anchor.slice(0, 7) + '-01' : anchor;
  const mondayOffset = (new Date(first + 'T00:00:00Z').getUTCDay() + 6) % 7;
  const start = changeDay(first, -mondayOffset);
  const monthEnd = new Date(first + 'T00:00:00Z');
  monthEnd.setUTCMonth(monthEnd.getUTCMonth() + 1, 0);
  const end = monthly ? monthEnd.toISOString().slice(0, 10) : changeDay(start, 6);
  const dayCount = monthly ? Math.ceil((Number(end.slice(8)) + mondayOffset) / 7) * 7 : 7;
  const dates = Array.from({ length: dayCount }, (_, index) => changeDay(start, index));
  return { dates, first: monthly ? first : start, end };
}

function followupCard(record, item) {
  const status = followupStatus(record);
  const supplier = supplierDirectory().find(supplier => supplier.id === record.supplier);
  const meta = [record.date || '未排期', record.owner, supplier?.name, record.demo ? '演示节点' : '本地录入'].filter(Boolean).map(escapeHtml).join(' · ');
  return `<article class="followup-card"${item ? '' : ` tabindex="-1" data-followup-id="${record.id}"`}><div class="followup-card-head"><strong>${escapeHtml(record.step)}</strong><span class="tag tone-${status.tone}">${status.label}</span></div>
    ${item ? `<button type="button" class="text-button" data-calendar-record="${record.id}">${escapeHtml(item.name)} <span aria-hidden="true">↗</span></button>` : ''}
    <small>${meta}</small>${record.note ? `<p>${escapeHtml(record.note)}</p>` : ''}
    ${!item && !record.demo ? `<button type="button" class="quiet" data-edit-followup="${record.id}">更新节点</button>` : ''}</article>`;
}

function renderCalendar() {
  const { dates, first, end } = calendarScope();
  const monthly = calendarDate.view === 'month';
  const allProducts = [...directions, ...saved.directions];
  const products = new Map(allProducts.filter(item => !calendarDate.category || item.category === calendarDate.category).map(item => [item.id, item]));
  const records = followupRecords().filter(record => products.has(record.direction));
  const periodRecords = records.filter(record => record.date >= first && record.date <= end).sort((a, b) => a.date.localeCompare(b.date));
  const matchesStatus = record => !calendarDate.status || followupStatus(record).id === calendarDate.status;
  const visible = periodRecords.filter(matchesStatus);
  const selected = calendarDate.day ? visible.filter(record => record.date === calendarDate.day) : visible;
  const undated = records.filter(record => !record.date && matchesStatus(record));
  const dateTitle = monthly ? first.slice(0, 4) + ' 年 ' + Number(first.slice(5, 7)) + ' 月' : first + ' 至 ' + end;
  const statuses = [{ id: '', label: '全部状态', tone: 'neutral' }, ...followupStatuses];
  const filters = statuses.map(status => {
    const count = periodRecords.filter(record => !status.id || followupStatus(record).id === status.id).length;
    return `<button type="button" class="calendar-status" data-calendar-status="${status.id}" aria-pressed="${calendarDate.status === status.id}"><i class="tone-${status.tone}" aria-hidden="true"></i><span>${status.label}</span><strong>${count}</strong></button>`;
  }).join('');
  const cells = dates.map(date => {
    const outside = date < first || date > end;
    const dayRecords = outside ? [] : visible.filter(record => record.date === date);
    const entries = dayRecords.slice(0, monthly ? 2 : dayRecords.length).map(record => {
      const status = followupStatus(record);
      return `<button type="button" class="calendar-event tone-${status.tone}" data-calendar-record="${record.id}" aria-label="${escapeHtml(products.get(record.direction).name)}，${escapeHtml(record.step)}，${status.label}"><strong>${escapeHtml(products.get(record.direction).name)}</strong><small>${escapeHtml(record.step)}</small></button>`;
    }).join('');
    const extra = dayRecords.length > 2 && monthly ? `<button type="button" class="text-button calendar-more" data-calendar-day="${date}">另有 ${dayRecords.length - 2} 条</button>` : '';
    const label = Number(date.slice(8));
    const day = outside ? `<span>${label}</span>` : `<button type="button" class="calendar-day-button" data-calendar-day="${date}" aria-label="${date}，${dayRecords.length} 个节点" aria-pressed="${calendarDate.day === date}"${date === calendarToday ? ' aria-current="date"' : ''}>${label}</button>`;
    return `<div class="calendar-day${outside ? ' outside' : ''}${calendarDate.day === date ? ' selected' : ''}">${day}${entries}${extra}</div>`;
  }).join('');
  const options = categories.map(category => `<option value="${category.id}"${calendarDate.category === category.id ? ' selected' : ''}>${category.name}</option>`).join('');
  workspace.innerHTML = `<header class="calendar-intro"><div><h1>采购日历</h1><p>按节点日期查看商品跟进，包含演示节点与本地录入。</p></div><button type="button" class="action primary" data-new-followup>＋ 新增跟进节点</button></header>
  <div class="calendar-layout"><section class="panel calendar-panel" aria-label="跟进日历"><div class="calendar-toolbar">
    <div class="calendar-navigation"><button type="button" class="action" data-calendar-shift="-1" aria-label="上一${monthly ? '月' : '周'}">‹</button><button type="button" class="action" data-calendar-today>${monthly ? '本月' : '本周'}</button><button type="button" class="action" data-calendar-shift="1" aria-label="下一${monthly ? '月' : '周'}">›</button><h2 aria-live="polite">${dateTitle}</h2></div>
    <div class="calendar-options"><label for="calendar-category">品类</label><select id="calendar-category"><option value="">全部品类</option>${options}</select><div class="calendar-switch" role="group" aria-label="日历视图"><button type="button" class="view-option" data-calendar-view="week" aria-pressed="${!monthly}">周视图</button><button type="button" class="view-option" data-calendar-view="month" aria-pressed="${monthly}">月视图</button></div></div>
  </div><div class="calendar-scroll"><div class="calendar-weekdays">${['一', '二', '三', '四', '五', '六', '日'].map(day => '<span>周' + day + '</span>').join('')}</div><div class="calendar-grid${monthly ? '' : ' weekly'}">${cells}</div></div>
  <p class="legend">未完成且节点日期早于今天的事项显示为已逾期。</p></section>
  <aside class="panel calendar-agenda"><div class="panel-header"><h2>跟进进度</h2><p>按状态筛选当前周或月的节点。</p></div>
    <div class="calendar-statuses" role="group" aria-label="节点状态">${filters}</div>
    <div class="agenda-list"><div class="section-tools"><h3>${calendarDate.day || '期间节点'} <small>${selected.length} 条</small></h3>${calendarDate.day ? '<button type="button" class="quiet" data-calendar-day="">查看整个周期</button>' : ''}</div>
    ${selected.map(record => followupCard(record, products.get(record.direction))).join('') || '<p class="empty">当前范围没有匹配的跟进节点。</p>'}</div>
    ${undated.length ? `<div class="agenda-list"><h3>未排期 <small>${undated.length} 条</small></h3>${undated.map(record => followupCard(record, products.get(record.direction))).join('')}</div>` : ''}
  </aside></div>`;
}

function openFollowupForm(directionId = '', recordId = '') {
  const item = saved.followups.find(record => record.id === recordId);
  const selected = item?.direction || directionId;
  const allProducts = [...directions, ...saved.directions];
  const productChoices = selected ? allProducts.filter(product => product.id === selected) : allProducts;
  const options = [...productChoices].sort((a, b) => a.name.localeCompare(b.name, 'zh-CN')).map(product => {
    const category = categories.find(group => group.id === product.category);
    return `<option value="${product.id}">${escapeHtml(category.name + ' / ' + product.name)}</option>`;
  }).join('');
  const statusOptions = followupStatuses.filter(status => status.id !== 'overdue').map(status => `<option value="${status.id}"${status.id === item?.status ? ' selected' : ''}>${status.label}</option>`).join('');
  const steps = procurementSteps.map(step => `<option${step === item?.step ? ' selected' : ''}>${step}</option>`).join('');
  const date = item?.date ?? (calendarOpen ? calendarDate.day : '');
  const fields = `<input type="hidden" name="recordId" value="${item?.id || ''}">
    <label class="form-field form-wide">商品方向<select name="direction" required${selected ? '' : ' autofocus'}>${selected ? '' : '<option value="">请选择商品方向</option>'}${options}</select></label>
    <label class="form-field">采购节点<select name="step"${selected ? ' autofocus' : ''}>${steps}</select></label>
    <label class="form-field">节点状态<select name="status">${statusOptions}</select></label>
    <label class="form-field">节点日期<input name="date" type="date" value="${escapeHtml(date)}"><small>无日期时显示在未排期。</small></label>
    <label class="form-field">内部负责人<input name="owner" maxlength="32" value="${escapeHtml(item?.owner || '')}"></label>
    <label class="form-field form-wide">关联供应商<select name="supplier"></select></label>
    <label class="form-field form-wide">跟进事项<textarea name="note" rows="3" maxlength="300">${escapeHtml(item?.note || '')}</textarea></label>`;
  openEditor(item ? '更新跟进节点' : '新增跟进节点', editForm('followup', fields, '保存节点'));
  const form = editorContent.querySelector('#entry-form');
  const updateSuppliers = () => {
    const linked = linkedSuppliers(form.elements.direction.value);
    form.elements.supplier.innerHTML = '<option value="">未指定</option>' + linked.map(({ supplier }) => `<option value="${supplier.id}"${supplier.id === item?.supplier ? ' selected' : ''}>${escapeHtml(supplier.name)}</option>`).join('');
  };
  updateSuppliers();
  form.elements.direction.addEventListener('change', updateSuppliers);
}
