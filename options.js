const FIELD_SECTIONS = [
  {
    target: '#infoBasic',
    fields: [
      ['name', '姓名', 'input'], ['gender', '性别', 'select', ['男', '女']], ['birthDate', '出生日期', 'input'],
      ['politicalStatus', '政治面貌', 'select', ['中共党员', '中共预备党员', '共青团员', '群众', '民主党派', '无党派人士', '其他']], ['ethnicity', '民族', 'input'], ['birthPlace', '籍贯 / 生源地', 'input'],
      ['hukou', '户口所在地', 'input'], ['residence', '现居住地', 'input'], ['maritalStatus', '婚姻状况', 'select', ['未婚', '已婚', '离异', '其他']],
      ['phone', '手机号', 'input'], ['email', '邮箱', 'input'], ['wechat', '微信号', 'input'],
      ['qq', 'QQ 号', 'input'], ['website', '个人主页 / 作品集', 'input'], ['height', '身高', 'input'],
      ['weight', '体重', 'input'], ['idType', '证件类型', 'select', ['居民身份证', '护照', '港澳居民来往内地通行证', '台湾居民来往大陆通行证', '其他']], ['idNumber', '证件号码', 'input'],
      ['emergencyContact', '紧急联系人', 'input'], ['emergencyRelation', '与紧急联系人关系', 'input'], ['emergencyPhone', '紧急联系人电话', 'input']
    ]
  },
  {
    target: '#infoEducation',
    fields: [
      ['school', '毕业院校', 'input'], ['schoolType', '院校类型', 'datalist', ['985', '211', '双一流', '985/211', '211/双一流', '普通本科', '专科', '海外院校', '其他']], ['major', '专业', 'input'],
      ['majorCategory', '专业类别', 'datalist', ['工学', '理学', '管理学', '经济学', '文学', '法学', '教育学', '医学', '农学', '艺术学', '哲学', '历史学', '其他']], ['education', '学历', 'select', ['大专', '本科', '硕士', '博士', '高中及以下', '其他']], ['degree', '学位', 'select', ['学士', '硕士', '博士', '无', '其他']],
      ['enrollmentDate', '入学时间', 'input'], ['graduationDate', '毕业时间', 'input'], ['gpa', '绩点 / GPA', 'input'],
      ['rank', '专业排名', 'input'], ['studyMode', '学习形式', 'select', ['全日制', '非全日制', '其他']], ['englishLevel', '英语等级', 'select', ['英语四级（CET-4）', '英语六级（CET-6）', '专业四级（TEM-4）', '专业八级（TEM-8）', '雅思（IELTS）', '托福（TOEFL）', '无', '其他']],
      ['englishScore', '英语成绩', 'input'], ['computerLevel', '计算机等级', 'select', ['计算机一级', '计算机二级', '计算机三级', '计算机四级', '无', '其他']], ['otherLanguage', '其他外语', 'input'],
      ['courses', '主修课程', 'textarea full']
    ]
  },
  {
    target: '#infoIntention',
    fields: [
      ['expectedPosition', '意向岗位', 'input'], ['jobType', '求职类型', 'select', ['全职', '实习', '兼职', '其他']], ['expectedCity', '意向城市', 'input'],
      ['expectedSalary', '期望薪资', 'input'], ['availableDate', '到岗时间', 'datalist', ['随时到岗', '一周内', '一个月内', '三个月内', '毕业后到岗', '其他']], ['internshipDuration', '可实习时长', 'datalist', ['1个月以内', '1-3个月', '3-6个月', '6个月以上']],
      ['internDays', '每周出勤天数', 'datalist', ['每周3天', '每周4天', '每周5天', '每周5天以上']], ['acceptAdjustment', '是否服从调剂', 'select', ['是', '否']], ['acceptTravel', '是否接受出差', 'select', ['是', '否']],
      ['acceptOvertime', '是否接受加班', 'select', ['是', '否']], ['source', '招聘信息来源', 'datalist', ['公司官网', '校园宣讲会', '招聘网站', '内推', '社交媒体', '其他']], ['referralCode', '内推码', 'input'],
      ['relativesInCompany', '是否有亲属在本公司', 'select', ['否', '是']]
    ]
  },
  {
    target: '#infoOther',
    fields: [
      ['selfEvaluation', '自我评价', 'textarea full'], ['hobbies', '兴趣爱好', 'textarea full'], ['careerPlan', '职业规划', 'textarea full']
    ]
  }
];
const FIELDS = FIELD_SECTIONS.flatMap((section) => section.fields);

const ENTRY_SECTIONS = [
  { key: 'education', title: '教育经历', fields: [['school', '学校'], ['major', '专业'], ['degree', '学历', 'select', ['大专', '本科', '硕士', '博士', '其他']], ['start', '开始时间'], ['end', '结束时间'], ['gpa', '绩点']] },
  { key: 'internship', title: '实习 / 工作经历', fields: [['company', '公司 / 单位'], ['role', '职位'], ['start', '开始时间'], ['end', '结束时间'], ['description', '工作内容', 'textarea']] },
  { key: 'project', title: '项目经历', fields: [['name', '项目名称'], ['role', '角色'], ['start', '开始时间'], ['end', '结束时间'], ['description', '项目描述', 'textarea']] },
  { key: 'award', title: '获奖经历', fields: [['name', '奖项名称'], ['level', '级别', 'select', ['国家级', '省级', '市级', '校级', '院级', '其他']], ['date', '获奖时间'], ['issuer', '颁发单位']] },
  { key: 'campus', title: '校内经历', fields: [['organization', '组织 / 社团'], ['role', '职务'], ['start', '开始时间'], ['end', '结束时间'], ['description', '经历描述', 'textarea']] },
  { key: 'certificate', title: '证书', fields: [['name', '证书名称'], ['date', '获得时间'], ['issuer', '颁发机构']] }
];

const SECTION_LABELS = { education: '教育', internship: '实习/工作', project: '项目', award: '获奖', campus: '校内', certificate: '证书' };

const $ = (selector) => document.querySelector(selector);

function escapeHtml(value) {
  return String(value || '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function optionValues(options, current) {
  const list = [...(options || [])];
  const value = String(current || '').trim();
  if (value && !list.includes(value)) list.unshift(value);
  return list;
}

function selectMarkup({ attr = '', id = '', label = '', options = [], current = '' }) {
  const value = String(current || '').trim();
  const list = optionValues(options, value);
  const idAttr = id ? ` id="${id}"` : '';
  const extra = attr ? ` ${attr}` : '';
  const placeholder = label ? `请选择${escapeHtml(label)}` : '请选择';
  const items = list.map((option) => `<option value="${escapeHtml(option)}"${option === value ? ' selected' : ''}>${escapeHtml(option)}</option>`).join('');
  return `<select${idAttr}${extra}><option value="">${placeholder}</option>${items}</select>`;
}

function datalistMarkup({ id = '', attr = '', listId = '', label = '', options = [], current = '' }) {
  const idAttr = id ? ` id="${id}"` : '';
  const extra = attr ? ` ${attr}` : '';
  const items = (options || []).map((option) => `<option value="${escapeHtml(option)}"></option>`).join('');
  return `<input${idAttr}${extra} type="text" list="${listId}" value="${escapeHtml(current)}" placeholder="填写或选择${escapeHtml(label)}"><datalist id="${listId}">${items}</datalist>`;
}

function setStatus(text, isError = false) {
  const el = $('#status');
  el.textContent = text;
  el.classList.toggle('hidden', !text);
  el.classList.toggle('error', isError);
}

function render(profile) {
  const make = ([key, label, type, options]) => {
    let control;
    if (type.startsWith('textarea')) {
      control = `<textarea id="${key}" placeholder="填写${escapeHtml(label)}"></textarea>`;
    } else if (type.startsWith('select')) {
      control = selectMarkup({ id: key, label, options, current: profile[key] || '' });
    } else if (type.startsWith('datalist')) {
      control = datalistMarkup({ id: key, listId: `${key}Options`, label, options, current: profile[key] || '' });
    } else {
      control = `<input id="${key}" type="text" placeholder="填写${escapeHtml(label)}">`;
    }
    return `<div class="field ${type.includes('full') ? 'full' : ''}"><label for="${key}">${escapeHtml(label)}</label>${control}</div>`;
  };
  FIELD_SECTIONS.forEach((section) => {
    const target = $(section.target);
    if (target) target.innerHTML = section.fields.map(make).join('');
  });
  FIELDS.forEach(([key]) => { const el = document.getElementById(key); if (el) el.value = profile[key] || ''; });
  renderEntries(profile);
}

function entryCard(sectionKey, index, item) {
  const def = ENTRY_SECTIONS.find((entry) => entry.key === sectionKey);
  const fields = def.fields.map(([key, label, type, options]) => {
    const current = item[key] || '';
    const attr = `data-entry-key="${key}"`;
    let control;
    if (type === 'textarea') {
      control = `<textarea ${attr} rows="2">${escapeHtml(current)}</textarea>`;
    } else if (type === 'select') {
      control = selectMarkup({ attr, label, options, current });
    } else if (type === 'datalist') {
      control = datalistMarkup({ attr, listId: `entry-${sectionKey}-${index}-${key}`, label, options, current });
    } else {
      control = `<input ${attr} type="text" value="${escapeHtml(current)}">`;
    }
    return `<div class="field ${type === 'textarea' ? 'full' : ''}"><label>${escapeHtml(label)}</label>${control}</div>`;
  }).join('');
  return `<div class="entry-card" data-entry-section="${sectionKey}">
    <div class="entry-head"><b>${def.title} #${index + 1}</b><button type="button" class="entry-remove" data-remove-section="${sectionKey}" data-remove-index="${index}">删除</button></div>
    <div class="entry-grid">${fields}</div>
  </div>`;
}

function renderEntries(profile) {
  $('#entries').innerHTML = ENTRY_SECTIONS.map((def) => {
    const list = profile.entries?.[def.key] || [];
    const cards = list.length
      ? list.map((item, index) => entryCard(def.key, index, item || {})).join('')
      : `<p class="empty-tip">还没有${def.title}，点击“添加”补充，AI 或网页表单会逐条使用。</p>`;
    return `<div class="entry-section">
      <div class="entry-section-head"><h3>${def.title}</h3><button type="button" class="secondary entry-add" data-add-section="${def.key}">+ 添加</button></div>
      <div class="entry-list">${cards}</div>
    </div>`;
  }).join('');
}

function collectEntries() {
  const entries = emptyEntries();
  document.querySelectorAll('[data-entry-section]').forEach((card) => {
    const section = card.dataset.entrySection;
    const item = {};
    card.querySelectorAll('[data-entry-key]').forEach((input) => {
      const value = input.value.trim();
      if (value) item[input.dataset.entryKey] = value;
    });
    if (!entries[section]) entries[section] = [];
    entries[section].push(item);
  });
  return entries;
}

function cleanEntries(entries) {
  const out = emptyEntries();
  ENTRY_SECTION_KEYS.forEach((section) => {
    const list = Array.isArray(entries?.[section]) ? entries[section] : [];
    out[section] = list
      .map((item) => {
        const row = {};
        Object.entries(item || {}).forEach(([key, value]) => {
          if (typeof value === 'string' && value.trim()) row[key] = value.trim();
        });
        return row;
      })
      .filter((item) => Object.keys(item).length);
  });
  return out;
}

$('#entries').addEventListener('click', (event) => {
  const addButton = event.target.closest('[data-add-section]');
  const removeButton = event.target.closest('[data-remove-section]');
  if (!addButton && !removeButton) return;
  const entries = collectEntries();
  if (addButton) {
    const section = addButton.dataset.addSection;
    if (!entries[section]) entries[section] = [];
    entries[section].push({});
    renderEntries({ entries });
    return;
  }
  if (removeButton) {
    const section = removeButton.dataset.removeSection;
    const index = Number(removeButton.dataset.removeIndex);
    if (entries[section]) entries[section].splice(index, 1);
    renderEntries({ entries });
  }
});

async function saveProfileForm() {
  const profile = await getProfile();
  FIELDS.forEach(([key]) => { const el = document.getElementById(key); if (el) profile[key] = el.value.trim(); });
  profile.entries = cleanEntries(collectEntries());
  await saveProfile(profile);
  const button = $('#save');
  button.textContent = '已保存 ✓';
  setTimeout(() => { button.textContent = '保存资料'; }, 1600);
}

async function saveSettingsForm() {
  await saveSettings({
    aiEnabled: $('#aiEnabled').checked,
    aiKey: $('#aiKey').value.trim(),
    aiModel: $('#aiModel').value.trim() || 'deepseek-chat',
    aiSessionOnly: $('#aiSessionOnly').checked,
    aiPreview: $('#aiPreview').checked
  });
}

function splitLines(text) {
  return String(text || '').replace(/\r/g, '\n').split('\n').map((line) => line.trim()).filter(Boolean);
}

function entriesFromFlat(profile) {
  const entries = emptyEntries();
  const flat = profile || {};
  if (flat.school || flat.major || flat.education) {
    entries.education.push({
      school: flat.school || '',
      major: flat.major || '',
      degree: flat.education || ''
    });
  }
  if (flat.projects) {
    entries.project = splitLines(flat.projects).map((line) => {
      const match = line.match(/^([^：:]{1,30})[：:]\s*(.+)$/);
      return match ? { name: match[1], description: match[2] } : { name: '', description: line };
    });
  }
  if (flat.awards) entries.award = splitLines(flat.awards).map((line) => ({ name: line }));
  if (flat.campus) entries.campus = splitLines(flat.campus).map((line) => ({ description: line }));
  if (flat.certificates) entries.certificate = splitLines(flat.certificates).map((line) => ({ name: line }));
  return cleanEntries(entries);
}

function localParse(text) {
  const profile = {};
  const lines = text.replace(/\r/g, '\n').split('\n').map((line) => line.trim()).filter(Boolean);
  const whole = lines.join('\n');
  const fieldPatterns = {
    name: /(?:姓名|真实姓名|名字)[ \t]*[:：]?[ \t]*([^\s，,；;]{1,24})/,
    gender: /(?:性别)[ \t]*[:：]?[ \t]*(男|女)/,
    birthDate: /(?:出生日期|出生年月|生日)[ \t]*[:：]?[ \t]*(\d{4}[年./-]\s*\d{1,2}(?:[月./-]\s*\d{1,2}日?)?)/,
    politicalStatus: /(?:政治面貌|政治身份)[ \t]*[:：]?[ \t]*([^\n]+)/,
    ethnicity: /(?:民族)[ \t]*[:：]?[ \t]*([^\s，,；;]{1,12})/,
    birthPlace: /(?:生源地|籍贯)[ \t]*[:：]?[ \t]*([^\n]+)/,
    hukou: /(?:户口所在地|户籍所在地|户口所在城市|户籍地址)[ \t]*[:：]?[ \t]*([^\n]+)/,
    residence: /(?:现居住地|现居地址|现居城市|居住地|居住地址|通讯地址|联系地址|所在城市)[ \t]*[:：]?[ \t]*([^\n]+)/,
    maritalStatus: /(?:婚姻状况|婚姻状态)[ \t]*[:：]?[ \t]*([^\n]+)/,
    height: /(?:身高)[ \t]*[:：]?[ \t]*([0-9]{2,3}(?:\.\d+)?\s*(?:cm|厘米|m|米)?)/i,
    weight: /(?:体重)[ \t]*[:：]?[ \t]*([0-9]{2,3}(?:\.\d+)?\s*(?:kg|公斤|千克|斤)?)/i,
    idType: /(?:证件类型|身份证类型|证件种类)[ \t]*[:：]?[ \t]*([^\n]+)/,
    idNumber: /(?:身份证号码|身份证号|证件号码|证件号)[ \t]*[:：]?[ \t]*([0-9Xx]{15,18})/,
    emergencyContact: /(?:紧急联系人姓名|紧急联系人)[ \t]*[:：]?[ \t]*([^\n]+)/,
    emergencyRelation: /(?:与紧急联系人关系|紧急联系人关系|联系人关系)[ \t]*[:：]?[ \t]*([^\n]+)/,
    emergencyPhone: /(?:紧急联系人电话|紧急联系电话|紧急电话)[ \t]*[:：]?[ \t]*(1[3-9]\d{9})/,
    phone: /(?:手机号码|联系电话|手机号|联系方式|手机|电话)[ \t]*[:：]?[ \t]*(1[3-9]\d{9})/,
    email: /(?:电子邮箱|邮箱|email|e-mail)[ \t]*[:：]?[ \t]*([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/i,
    wechat: /(?:微信号|微信)[ \t]*[:：]?[ \t]*([A-Za-z0-9_-]{3,30})/i,
    qq: /(?:QQ号|QQ)[ \t]*[:：]?[ \t]*([0-9]{5,12})/i,
    website: /(?:个人主页|个人网站|作品集|博客|GitHub|LinkedIn)[ \t]*[:：]?[ \t]*([^\s，,；;]+)/i,
    school: /(?:毕业院校|毕业学校|学校名称|院校(?!类型|层次|名称)|学校(?!类型|层次))[ \t]*[:：]?[ \t]*([^\n]+)/,
    schoolType: /(?:院校类型|学校类型|院校层次|学校层次|办学类型)[ \t]*[:：]?[ \t]*([^\n]+)/,
    major: /(?:专业名称|所学专业|主修专业|专业(?!类别|大类|排名|课程|技能))[ \t]*[:：]?[ \t]*([^\n]+)/,
    majorCategory: /(?:专业类别|专业大类|学科类别|学科门类)[ \t]*[:：]?[ \t]*([^\n]+)/,
    education: /(?:最高学历|学历)[ \t]*[:：]?[ \t]*([^\n]+)/,
    degree: /(?:最高学位|学位)[ \t]*[:：]?[ \t]*([^\n]+)/,
    enrollmentDate: /(?:入学时间|入学日期)[ \t]*[:：]?[ \t]*([^\n]+)/,
    graduationDate: /(?:预计毕业时间|毕业时间|毕业日期)[ \t]*[:：]?[ \t]*([0-9年月./\-]+)/,
    gpa: /(?:平均学分绩点|绩点|GPA)[ \t]*[:：]?[ \t]*([0-9.]+(?:\s*\/\s*[0-9.]+)?)/i,
    rank: /(?:专业排名|年级排名|班级排名|排名)[ \t]*[:：]?[ \t]*([^\n]+)/,
    studyMode: /(?:培养方式|学习形式|是否全日制)[ \t]*[:：]?[ \t]*([^\n]+)/,
    courses: /(?:主修课程|核心课程|专业课程)[ \t]*[:：]?[ \t]*([^\n]+)/,
    englishLevel: /(?:英语等级|英语水平|外语水平|英语能力)[ \t]*[:：]?[ \t]*([^\n]+)/,
    englishScore: /(?:英语成绩|英语分数|四级成绩|六级成绩|四级分数|六级分数)[ \t]*[:：]?[ \t]*([^\n]+)|(?:CET-?[46]|雅思|托福)[ \t]*[:：]?[ \t]*(\d+(?:\.\d+)?)/i,
    computerLevel: /(?:计算机等级|计算机水平)[ \t]*[:：]?[ \t]*([^\n]+)/,
    otherLanguage: /(?:其他外语|第二外语|其他语言)[ \t]*[:：]?[ \t]*([^\n]+)/,
    expectedPosition: /(?:期望职位|期望岗位|意向岗位|求职意向|应聘岗位|申请岗位|目标岗位|意向职位)[ \t]*[:：]?[ \t]*([^\n]+)/,
    jobType: /(?:工作性质|求职类型|工作类型)[ \t]*[:：]?[ \t]*([^\n]+)/,
    expectedCity: /(?:期望城市|意向城市|期望工作地点|意向工作地点|期望工作地|工作地点|期望地点)[ \t]*[:：]?[ \t]*([^\n]+)/,
    expectedSalary: /(?:期望薪资|期望薪酬|薪资要求|期望月薪|薪酬期望)[ \t]*[:：]?[ \t]*([^\n]+)/,
    availableDate: /(?:到岗时间|可到岗时间|最快到岗|入职时间)[ \t]*[:：]?[ \t]*([^\n]+)/,
    internshipDuration: /(?:可实习时长|实习时长|实习时间)[ \t]*[:：]?[ \t]*([^\n]+)/,
    internDays: /(?:每周到岗天数|每周实习天数|出勤天数|可实习天数)[ \t]*[:：]?[ \t]*([^\n]+)/,
    acceptAdjustment: /(?:是否服从调剂|是否接受调剂|服从调剂|接受调剂)[ \t]*[:：]?[ \t]*([^\n]+)/,
    acceptTravel: /(?:是否接受出差|接受出差)[ \t]*[:：]?[ \t]*([^\n]+)/,
    acceptOvertime: /(?:是否接受加班|接受加班)[ \t]*[:：]?[ \t]*([^\n]+)/,
    source: /(?:招聘信息来源|信息来源|获知渠道|了解渠道|招聘渠道|信息渠道)[ \t]*[:：]?[ \t]*([^\n]+)/,
    referralCode: /(?:内推码|推荐码|内推人)[ \t]*[:：]?[ \t]*([^\n]+)/,
    relativesInCompany: /(?:是否有亲属在本公司|是否有亲友在本公司|亲属在公司|亲友在公司|亲属回避|回避关系)[ \t]*[:：]?[ \t]*([^\n]+)/
  };
  Object.entries(fieldPatterns).forEach(([key, regex]) => {
    const hit = whole.match(regex);
    if (hit) profile[key] = (hit[1] || hit[2] || '').trim().replace(/[，,;；]$/, '');
    if (hit && !profile[key]) delete profile[key];
  });

  const SECTION_HEADERS = {
    projects: /^(项目经历|项目经验|项目与作品|项目作品|项目实践)(?:[:：]?\s*)?$/i,
    awards: /^(荣誉奖项|荣誉与奖项|获奖经历|获奖情况|奖项荣誉|所获荣誉|所获奖项|荣誉奖励)(?:[:：]?\s*)?$/i,
    campus: /^(校内经历|校园经历|在校经历|学生工作|社团经历|校园实践|校内实践)(?:[:：]?\s*)?$/i,
    certificates: /^(证书|资格证书|证书资质|职业技能证书|获得证书|主要证书)(?:[:：]?\s*)?$/i,
    skills: /^(专业技能|技能特长|技能|技术栈|个人技能|专业能力)(?:[:：]?\s*)?$/i,
    selfEvaluation: /^(自我评价|自我介绍|个人评价|个人总结)(?:[:：]?\s*)?$/i,
    hobbies: /^(兴趣爱好|爱好|兴趣特长)(?:[:：]?\s*)?$/i,
    careerPlan: /^(职业规划|职业目标|未来规划)(?:[:：]?\s*)?$/i
  };
  const headerOrder = Object.keys(SECTION_HEADERS).map((key) => ({ key, regex: SECTION_HEADERS[key] }));
  const matchedHeaders = headerOrder
    .map(({ key, regex }) => {
      const index = lines.findIndex((line) => regex.test(line.replace(/[:：].*$/, '').trim()));
      return index >= 0 ? { key, index, line: lines[index] } : null;
    })
    .filter(Boolean);
  matchedHeaders.forEach(({ key, index, line }) => {
    const nextIndexes = matchedHeaders.filter((next) => next.index > index).map((next) => next.index);
    const endIndex = nextIndexes.length ? Math.min(...nextIndexes) : lines.length;
    const heading = line.replace(/[:：].*$/, '').trim();
    const inline = line.slice(line.indexOf(heading) + heading.length).replace(/^\s*[:：]\s*/, '').trim();
    const section = [...(inline ? [inline] : []), ...lines.slice(index + 1, endIndex)]
      .filter((item) => !/^(教育经历|教育背景|实习经历|工作经历)/i.test(item));
    if (section.length) profile[key] = section.join('\n');
  });

  if (!profile.name) {
    const topName = lines.slice(0, 8).find((line) => {
      if (!/^[\u4e00-\u9fa5·]{2,6}$/.test(line)) return false;
      return !/^(个人简历|中文简历|简历|求职简历|我的简历|基本信息|教育背景|联系方式|求职意向|自我评价|项目经历|实习经历|工作经历|校园经历|技能|证书|获奖)/.test(line);
    });
    if (topName) profile.name = topName;
  }
  if (!profile.phone) {
    const hit = whole.match(/(^|[^\d])(1[3-9]\d{9})(?!\d)/);
    if (hit) profile.phone = hit[2];
  }
  if (!profile.email) {
    const hit = whole.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/);
    if (hit) profile.email = hit[0];
  }
  return profile;
}

function mergeProfiles(localProfile, aiProfile = {}) {
  const merged = { ...localProfile };
  FIELDS.forEach(([key]) => {
    const aiValue = aiProfile && typeof aiProfile[key] === 'string' ? aiProfile[key].trim() : '';
    if (aiValue) merged[key] = aiValue;
  });
  const localEntries = entriesFromFlat(merged);
  const aiEntries = cleanEntries(aiProfile && aiProfile.entries ? aiProfile.entries : {});
  merged.entries = emptyEntries();
  ENTRY_SECTION_KEYS.forEach((section) => {
    const aiList = aiEntries[section] || [];
    merged.entries[section] = aiList.length ? aiList : (localEntries[section] || []);
  });
  // 速填文本缺失时，从结构化条目汇总，保证弹窗常用字段也能复制。
  const firstEdu = merged.entries.education[0];
  if (firstEdu) {
    if (!merged.school && firstEdu.school) merged.school = firstEdu.school;
    if (!merged.major && firstEdu.major) merged.major = firstEdu.major;
    if (!merged.education && firstEdu.degree) merged.education = firstEdu.degree;
  }
  if (!merged.projects && merged.entries.project.length) {
    merged.projects = merged.entries.project.map((item) => [item.name, item.role, item.description].filter(Boolean).join('：')).join('\n');
  }
  if (!merged.awards && merged.entries.award.length) {
    merged.awards = merged.entries.award.map((item) => item.name).filter(Boolean).join('\n');
  }
  if (!merged.campus && merged.entries.campus.length) {
    merged.campus = merged.entries.campus.map((item) => [item.organization, item.role, item.description].filter(Boolean).join('：')).join('\n');
  }
  if (!merged.certificates && merged.entries.certificate.length) {
    merged.certificates = merged.entries.certificate.map((item) => item.name).filter(Boolean).join('\n');
  }
  return merged;
}

function decodeText(bytes) {
  let text = '';
  try { text = new TextDecoder('utf-8', { fatal: false }).decode(bytes).replace(/^\uFEFF/, ''); }
  catch { text = new TextDecoder().decode(bytes); }
  if (text.includes('\uFFFD')) {
    try {
      const gbk = new TextDecoder('gbk').decode(bytes).replace(/^\uFEFF/, '');
      if (gbk && !gbk.includes('\uFFFD')) return gbk;
    } catch {}
  }
  return text;
}

function detectFileKind(bytes) {
  if (bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b) return 'zip';
  if (bytes.length >= 4 && bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 && bytes[3] === 0xe0) return 'ole';
  if (bytes.length >= 4 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46) return 'pdf';
  const head = decodeText(bytes.slice(0, 2048)).trimStart();
  const lower = head.toLowerCase();
  if (lower.startsWith('{\\rtf')) return 'rtf';
  if (lower.startsWith('<!doctype html') || lower.startsWith('<html') || lower.startsWith('<?xml') || lower.includes('<w:worddocument')) return 'markup';
  if (bytes.includes(0)) return 'binary';
  return 'text';
}

function extractMarkupText(text) {
  const parser = new DOMParser();
  if (/^\s*<\?xml/i.test(text) || /<w:wordDocument/i.test(text)) {
    const xml = parser.parseFromString(text, 'application/xml');
    if (!xml.querySelector('parsererror')) {
      const paragraphs = [...xml.getElementsByTagName('*')].filter((el) => /(^|:)p$/i.test(el.tagName));
      if (paragraphs.length) return paragraphs.map((p) => p.textContent.trim()).filter(Boolean).join('\n');
      return (xml.documentElement?.textContent || '').trim();
    }
  }
  const cleaned = text
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<(?:br|\/p|\/div|\/tr|\/li|\/h[1-6])[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' ');
  const area = document.createElement('textarea');
  area.innerHTML = cleaned;
  return area.value.replace(/\r/g, '').split('\n').map((line) => line.replace(/[ \t]+/g, ' ').trim()).filter(Boolean).join('\n');
}

async function extractDocx(arrayBuffer, bytes) {
  if (!globalThis.mammoth) throw new Error('Word 解析库未加载，请刷新页面后重试');
  if (globalThis.JSZip) {
    let zip;
    try {
      zip = await globalThis.JSZip.loadAsync(bytes);
    } catch {
      throw new Error('这个文件不是有效的 .docx（可能是旧版 .doc、RTF 或文件未下载完整）。请用 Word/WPS 打开后“另存为” .docx 再导入。');
    }
    if (!zip.file('word/document.xml')) {
      throw new Error('这个 .docx 里找不到 Word 正文（word/document.xml），请确认文件完整且未加密。');
    }
  }
  try {
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value || '';
  } catch (error) {
    throw new Error(`读取 Word 正文失败：${error.message || error}`);
  }
}

function xmlLocalName(el) {
  return el.localName || String(el.tagName || el.nodeName || '').replace(/^.*:/, '');
}

function parseXml(text) {
  const doc = new DOMParser().parseFromString(text, 'application/xml');
  if (doc.querySelector('parsererror')) throw new Error('文件内部的 XML 解析失败');
  return doc;
}

function excelColumnIndex(ref) {
  const letters = (String(ref || '').match(/^[A-Z]+/i) || [''])[0].toUpperCase();
  let index = 0;
  for (const ch of letters) index = index * 26 + (ch.charCodeAt(0) - 64);
  return index > 0 ? index - 1 : -1;
}

async function extractXlsx(bytes) {
  if (!globalThis.JSZip) throw new Error('表格解析库未加载，请刷新页面后重试');
  let zip;
  try {
    zip = await globalThis.JSZip.loadAsync(bytes);
  } catch {
    throw new Error('这个文件不是有效的 Excel（.xlsx/.xlsm），请用 Excel/WPS 另存为 .xlsx 后再上传。');
  }
  const sharedFile = zip.file('xl/sharedStrings.xml');
  let shared = [];
  if (sharedFile) {
    const doc = parseXml(await sharedFile.async('string'));
    shared = [...doc.getElementsByTagName('*')]
      .filter((el) => xmlLocalName(el) === 'si')
      .map((si) => [...si.getElementsByTagName('*')]
        .filter((el) => xmlLocalName(el) === 't')
        .map((el) => el.textContent || '')
        .join(''));
  }

  const sheetNames = [];
  const workbookFile = zip.file('xl/workbook.xml');
  if (workbookFile) {
    try {
      const doc = parseXml(await workbookFile.async('string'));
      [...doc.getElementsByTagName('*')]
        .filter((el) => xmlLocalName(el) === 'sheet')
        .forEach((el) => sheetNames.push(el.getAttribute('name') || ''));
    } catch {}
  }

  const sheetFiles = Object.keys(zip.files)
    .filter((path) => /^xl\/worksheets\/[^/]+\.xml$/i.test(path) && !zip.files[path].dir)
    .sort((a, b) => {
      const na = Number((a.match(/sheet(\d+)\.xml$/i) || [])[1] || 0);
      const nb = Number((b.match(/sheet(\d+)\.xml$/i) || [])[1] || 0);
      return na - nb;
    });
  if (!sheetFiles.length) throw new Error('这个 Excel 文件里没有找到工作表内容');

  const blocks = [];
  for (let sheetIndex = 0; sheetIndex < sheetFiles.length; sheetIndex += 1) {
    const path = sheetFiles[sheetIndex];
    const doc = parseXml(await zip.file(path).async('string'));
    const rows = [...doc.getElementsByTagName('*')].filter((el) => xmlLocalName(el) === 'row');
    const lines = [];
    rows.forEach((row) => {
      const cells = {};
      let nextCol = 0;
      Array.from(row.children || []).filter((el) => xmlLocalName(el) === 'c').forEach((cell) => {
        const ref = cell.getAttribute('r') || '';
        const refCol = excelColumnIndex(ref);
        const col = refCol >= 0 ? refCol : nextCol;
        nextCol = col + 1;
        const type = cell.getAttribute('t') || '';
        const vEl = Array.from(cell.children || []).find((el) => xmlLocalName(el) === 'v');
        const raw = vEl ? vEl.textContent || '' : '';
        let value = '';
        if (type === 's') value = raw === '' ? '' : (shared[Number(raw)] ?? '');
        else if (type === 'inlineStr') value = [...cell.getElementsByTagName('*')].filter((el) => xmlLocalName(el) === 't').map((el) => el.textContent || '').join('');
        else if (type === 'b') value = raw === '1' ? 'TRUE' : 'FALSE';
        else value = raw || cell.textContent || '';
        cells[col] = String(value).replace(/\s+/g, ' ').trim();
      });
      const maxCol = Math.max(-1, ...Object.keys(cells).map(Number));
      const values = [];
      for (let col = 0; col <= maxCol; col += 1) values.push(cells[col] || '');
      const line = values.join('\t').replace(/\t+$/, '');
      if (line.trim()) lines.push(line);
    });
    if (lines.length) {
      const fallbackName = path.replace(/^.*\//, '').replace(/\.xml$/i, '');
      blocks.push(`【${sheetNames[sheetIndex] || fallbackName}】\n${lines.join('\n')}`);
    }
  }
  if (!blocks.length) throw new Error('这个 Excel 文件里没有读取到单元格内容');
  return blocks.join('\n\n').slice(0, 200000);
}

async function extractFileText(file) {
  const name = String(file.name || '').toLowerCase();
  const arrayBuffer = await file.arrayBuffer();
  const bytes = new Uint8Array(arrayBuffer);
  if (!bytes.length) throw new Error('文件是空的（0 字节），请重新选择文件');
  const kind = detectFileKind(bytes);

  if (kind === 'pdf') throw new Error('暂不支持直接读取 PDF 文字，请用 Word/WPS/Excel 另存为 .docx / .xlsx / .csv / .txt 后再上传');
  if (kind === 'ole') {
    if (name.endsWith('.xls')) throw new Error('暂不支持旧版二进制 .xls，请用 Excel/WPS 另存为 .xlsx 后再上传');
    if (name.endsWith('.xlsx') || name.endsWith('.xlsm')) throw new Error('这个表格文件实际是旧版二进制 Excel 或已加密，请另存为未加密的 .xlsx 后再上传');
    throw new Error('暂不支持旧版二进制 .doc/.xls，请用 Word/WPS/Excel 另存为 .docx / .xlsx，或导出为 .txt 后再上传');
  }
  if (kind === 'zip') {
    let zip = null;
    if (globalThis.JSZip) {
      try { zip = await globalThis.JSZip.loadAsync(bytes); } catch { zip = null; }
    }
    if (zip) {
      const hasXlsx = !!zip.file('xl/workbook.xml') || Object.keys(zip.files).some((path) => /^xl\/worksheets\/[^/]+\.xml$/i.test(path));
      if (hasXlsx) return await extractXlsx(bytes);
      if (zip.file('word/document.xml')) return await extractDocx(arrayBuffer, bytes);
    }
    if (name.endsWith('.xlsx') || name.endsWith('.xlsm')) return await extractXlsx(bytes);
    if (name.endsWith('.docx')) return await extractDocx(arrayBuffer, bytes);
    try {
      return await extractDocx(arrayBuffer, bytes);
    } catch {
      throw new Error('无法识别这个压缩格式文件，请转换为 .docx / .xlsx / .csv / .txt 后再上传');
    }
  }
  if (kind === 'markup') {
    const text = extractMarkupText(decodeText(bytes));
    if (text.trim()) return text;
  }
  if (kind === 'text') return decodeText(bytes);
  if (kind === 'rtf') throw new Error('暂不支持 RTF，请用 Word/WPS 另存为 .docx 或 .txt 后再上传');
  const guessed = decodeText(bytes);
  const meaningful = guessed.replace(/[\u0000-\u0008\u000e-\u001f]/g, '').replace(/\s/g, '');
  if (meaningful.length >= 8 && !guessed.includes('\uFFFD')) return guessed;
  throw new Error('无法从该文件提取文本内容，请转换为 .docx / .xlsx / .csv / .txt 后再上传');
}

const APPEND_TEXT_KEYS = new Set(['projects', 'awards', 'campus', 'certificates', 'skills', 'courses', 'hobbies']);

function entrySignature(item) {
  const row = {};
  Object.keys(item || {}).sort().forEach((key) => {
    const value = String(item[key] || '').trim();
    if (value) row[key] = value;
  });
  return JSON.stringify(row);
}

function countNonEmptyStrings(profile) {
  return Object.entries(profile || {}).filter(([key, value]) => key !== 'entries' && key !== 'updatedAt' && typeof value === 'string' && value.trim()).length;
}

function applyParsedProfile(profile, incoming, append) {
  if (!append) {
    Object.assign(profile, incoming);
    return {
      fields: countNonEmptyStrings(incoming),
      entries: ENTRY_SECTION_KEYS.reduce((sum, key) => sum + (incoming.entries?.[key]?.length || 0), 0)
    };
  }
  let fields = 0;
  let entries = 0;
  Object.entries(incoming || {}).forEach(([key, value]) => {
    if (key === 'entries' || key === 'updatedAt' || typeof value !== 'string') return;
    const next = value.trim();
    if (!next) return;
    const current = String(profile[key] || '').trim();
    if (APPEND_TEXT_KEYS.has(key) && current) {
      const existingLines = current.split('\n').map((line) => line.trim()).filter(Boolean);
      const seen = new Set(existingLines);
      const newLines = next.split('\n').map((line) => line.trim()).filter((line) => line && !seen.has(line));
      if (newLines.length) {
        profile[key] = [...existingLines, ...newLines].join('\n');
        fields += 1;
      }
      return;
    }
    if (!current) {
      profile[key] = next;
      fields += 1;
    }
  });
  profile.entries = profile.entries || emptyEntries();
  ENTRY_SECTION_KEYS.forEach((section) => {
    const list = incoming.entries?.[section] || [];
    const current = Array.isArray(profile.entries[section]) ? profile.entries[section] : [];
    const seen = new Set(current.map(entrySignature));
    list.forEach((item) => {
      const cleaned = {};
      Object.entries(item || {}).forEach(([key, value]) => {
        if (typeof value === 'string' && value.trim()) cleaned[key] = value.trim();
      });
      if (!Object.keys(cleaned).length) return;
      const sig = entrySignature(cleaned);
      if (seen.has(sig)) return;
      current.push(cleaned);
      seen.add(sig);
      entries += 1;
    });
    profile.entries[section] = current;
  });
  return { fields, entries };
}

function formatImportSummary(diff) {
  const parts = [];
  if (diff.fields) parts.push(`字段 ${diff.fields} 项`);
  if (diff.entries) parts.push(`经历 ${diff.entries} 条`);
  return parts.join('、') || '新增 0 项';
}

async function handleImport(fileList, options = {}) {
  const files = [...(fileList || [])].filter(Boolean);
  if (!files.length) return;
  const append = !!options.append;
  setStatus(`正在读取${append ? '补充资料' : '简历'}（${files.length} 个文件）…`);
  const settings = await getSettings();
  const profile = await getProfile();
  FIELDS.forEach(([key]) => { const el = document.getElementById(key); if (el) profile[key] = el.value.trim(); });
  profile.entries = cleanEntries(collectEntries());
  const details = [];
  let totalFields = 0;
  let totalEntries = 0;
  let hadError = false;
  let aiUsedAny = false;

  for (let index = 0; index < files.length; index += 1) {
    const file = files[index];
    const progress = files.length > 1 ? `（${index + 1}/${files.length}）` : '';
    setStatus(`正在读取「${file.name}」${progress}…`);
    try {
      const text = await extractFileText(file);
      if (!text.trim()) throw new Error('未能从文件中提取到文本');
      const localProfile = localParse(text);
      let finalProfile = mergeProfiles(localProfile, {});
      let aiError = '';
      let aiUsed = false;
      if (settings.aiEnabled && settings.aiKey) {
        setStatus(`正在用 AI 解析「${file.name}」${progress}…`);
        try {
          const response = await chrome.runtime.sendMessage({ type: 'AI_RESUME_PARSE', resumeText: text.slice(0, 24000) });
          if (!response?.ok) throw new Error(response?.error || 'AI 解析失败');
          finalProfile = mergeProfiles(localProfile, response.data?.profile || {});
          aiUsed = true;
        } catch (error) {
          aiError = error.message;
        }
      } else if (settings.aiEnabled && !settings.aiKey) {
        aiError = '已勾选启用 AI，但还没有填写 API Key';
      }
      const diff = applyParsedProfile(profile, finalProfile, append);
      totalFields += diff.fields;
      totalEntries += diff.entries;
      aiUsedAny = aiUsedAny || aiUsed;
      if (aiError) hadError = true;
      const tags = [diff.fields || diff.entries ? formatImportSummary(diff) : '未识别到新内容'];
      if (aiUsed) tags.push('AI');
      if (aiError) tags.push(`AI 未生效：${aiError}`);
      details.push(`「${file.name}」${tags.join('，')}`);
    } catch (error) {
      hadError = true;
      details.push(`「${file.name}」失败：${error.message}`);
    }
  }

  await saveProfile(profile);
  render(await getProfile());
  const title = append ? '补充资料已合并' : '简历已解析并回填';
  const tip = totalFields || totalEntries ? '内容已填入下方表单，请核对后点击“保存资料”。' : '没有识别到可回填的新内容，可尝试开启 AI 或手动补充。';
  const mode = aiUsedAny ? '已使用 AI 解析。' : '';
  setStatus(`${title}：${details.join('；')}。${mode}${tip}`, hadError);
}

function updateImportHint() {
  const enabled = $('#aiEnabled').checked;
  const hasKey = !!$('#aiKey').value.trim();
  const hint = $('#aiImportHint');
  if (!hint) return;
  hint.textContent = enabled && hasKey ? '上传时用 AI 自动解析回填' : enabled ? '已启用 AI，待填写 Key' : '上传时本地解析';
  hint.classList.toggle('on', enabled && hasKey);
}

async function loadAll() {
  const [profile, settings] = await Promise.all([getProfile(), getSettings()]);
  render(profile);
  $('#aiEnabled').checked = !!settings.aiEnabled;
  $('#aiKey').value = settings.aiKey || '';
  $('#aiModel').value = settings.aiModel || 'deepseek-chat';
  $('#aiSessionOnly').checked = !!settings.aiSessionOnly;
  $('#aiPreview').checked = settings.aiPreview !== false;
  updateImportHint();
}

$('#save').addEventListener('click', async () => {
  await saveProfileForm();
  await saveSettingsForm();
  updateImportHint();
  setStatus('资料和 AI 设置已保存');
});

$('#resumeFile').addEventListener('change', (event) => {
  const files = [...event.target.files];
  if (!files.length) return;
  handleImport(files, { append: false });
  event.target.value = '';
});

$('#extraFiles')?.addEventListener('change', (event) => {
  const files = [...event.target.files];
  if (!files.length) return;
  handleImport(files, { append: true });
  event.target.value = '';
});

$('#aiEnabled').addEventListener('change', updateImportHint);
$('#aiKey').addEventListener('input', updateImportHint);

$('#testAi').addEventListener('click', async () => {
  await saveSettingsForm();
  const settings = await getSettings();
  if (!settings.aiEnabled) { setStatus('请先勾选“启用 AI 解析与字段匹配”', true); return; }
  if (!settings.aiKey) { setStatus('请先填写 API Key', true); return; }
  setStatus('正在测试 AI 连接…');
  try {
    const response = await chrome.runtime.sendMessage({ type: 'AI_TEST' });
    if (response?.ok) setStatus(`AI 连接正常：模型 ${response.model}，耗时 ${response.ms} ms`);
    else setStatus(`AI 连接失败：${response?.error || '未知错误'}`, true);
  } catch (error) {
    setStatus(`AI 连接失败：${error.message}`, true);
  }
});

loadAll();
