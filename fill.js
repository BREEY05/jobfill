(function () {
  'use strict';

  // 本地关键词规则：只做「很有把握」的兜底，识别不了就留给 AI 或用户。
  // 命中取最长关键词，同长优先靠前的规则；block 命中的直接放弃。
  const RULES = [
    { key: 'name', words: ['真实姓名', '姓名', '名字', 'full name', 'fullname', 'realname', 'name'], block: ['用户名', '昵称', 'nickname', 'username', '公司', '企业', '学校', '院校', '紧急', '证明', '联系人', '导师', '项目', '期望'] },
    { key: 'gender', words: ['性别'] },
    { key: 'birthDate', words: ['出生日期', '出生年月日', '出生年月', '出生年份', '生日', 'birthday', 'birth date'] },
    { key: 'politicalStatus', words: ['政治面貌', '政治身份', '政治情况'] },
    { key: 'ethnicity', words: ['民族'] },
    { key: 'birthPlace', words: ['生源地', '籍贯所在地', '籍贯', 'native place', 'place of origin'] },
    { key: 'hukou', words: ['户口所在地', '户籍所在地', '户口所在城市', '户籍地址', '户口所在', '户籍', '户口'] },
    { key: 'residence', words: ['现居住地', '现居住址', '现居地址', '现居城市', '居住地址', '居住城市', '常驻城市', '所在城市', '通讯地址', '联系地址', '当前住址', '地址', 'address'], block: ['期望', '意向', '紧急', '户籍', '户口', '家庭', '公司', '单位', '收件'] },
    { key: 'maritalStatus', words: ['婚姻状况', '婚姻状态', '婚否'] },
    { key: 'height', words: ['身高'] },
    { key: 'weight', words: ['体重'] },
    { key: 'idType', words: ['证件类型', '身份证类型', '证件种类'] },
    { key: 'idNumber', words: ['身份证号码', '身份证号', '证件号码', '证件号', '身份证'] },
    { key: 'emergencyContact', words: ['紧急联系人姓名', '紧急联系人', '紧急联络人'], block: ['电话', '手机', '关系'] },
    { key: 'emergencyRelation', words: ['与紧急联系人关系', '紧急联系人关系', '联系人关系'] },
    { key: 'emergencyPhone', words: ['紧急联系人电话', '紧急联系电话', '紧急电话', '紧急联系人手机'] },
    { key: 'phone', words: ['手机号码', '手机号', '联系电话', '联系方式', '手机', '电话', 'mobile', 'phone', 'tel'], block: ['紧急', '证明', '公司', '单位', '固话', '座机', '父', '母', '联系人'] },
    { key: 'email', words: ['电子邮箱', '电子邮件', '邮箱地址', '邮箱', 'email', 'e-mail', 'mail'] },
    { key: 'wechat', words: ['微信号', '微信'] },
    { key: 'qq', words: ['qq号', 'qq'] },
    { key: 'website', words: ['个人主页', '个人网站', '作品集', '个人博客', '博客', 'github', 'linkedin'] },
    { key: 'school', words: ['毕业院校', '毕业学校', '就读学校', '最高院校', '院校名称', '学校名称', '毕业学校名称', '院校', '学校', 'university', 'school'], block: ['绩点', '排名', '课程', '要求', '期望', '助理'] },
    { key: 'schoolType', words: ['院校类型', '学校类型', '院校层次', '学校层次', '办学类型'] },
    { key: 'major', words: ['所学专业', '主修专业', '专业名称', '详细专业', '专业', 'major'], block: ['课程', '要求', '限制', '期望', '类别'] },
    { key: 'majorCategory', words: ['专业类别', '专业大类', '学科类别', '学科门类'] },
    { key: 'education', words: ['最高学历', '学历', 'education'], block: ['要求', '期望', '招聘', '不限', '提升'] },
    { key: 'degree', words: ['最高学位', '学位', 'degree'], block: ['要求', '期望', '招聘', '不限'] },
    { key: 'enrollmentDate', words: ['入学时间', '入学日期'] },
    { key: 'graduationDate', words: ['预计毕业时间', '毕业时间', '毕业日期'] },
    { key: 'gpa', words: ['平均学分绩点', '绩点', 'gpa'] },
    { key: 'rank', words: ['专业排名', '年级排名', '班级排名', '综合排名', '排名', '名次'], block: ['院校', '学校', '大学', '软科', 'qs', '全国'] },
    { key: 'studyMode', words: ['培养方式', '学习形式', '是否全日制', '全日制'] },
    { key: 'courses', words: ['主修课程', '核心课程', '专业课程'] },
    { key: 'englishLevel', words: ['英语等级', '英语水平', '外语水平', '英语能力'] },
    { key: 'englishScore', words: ['英语成绩', '英语分数', '四级成绩', '六级成绩', '四级分数', '六级分数', 'cet4', 'cet6', 'cet-4', 'cet-6', '雅思', '托福', 'ielts', 'toefl'] },
    { key: 'computerLevel', words: ['计算机等级', '计算机水平'] },
    { key: 'otherLanguage', words: ['其他外语', '第二外语', '其他语言'] },
    { key: 'expectedPosition', words: ['期望职位', '期望岗位', '意向岗位', '求职意向', '应聘岗位', '申请岗位', '目标岗位', '意向职位'] },
    { key: 'jobType', words: ['工作性质', '求职类型', '工作类型', '职位类型'] },
    { key: 'expectedCity', words: ['期望工作地点', '意向工作地点', '期望工作城市', '期望城市', '意向城市', '期望地点', '工作地点'] },
    { key: 'expectedSalary', words: ['期望薪资', '期望薪酬', '薪资要求', '期望月薪', '薪酬期望'] },
    { key: 'availableDate', words: ['到岗时间', '可到岗时间', '最快到岗', '入职时间'] },
    { key: 'internshipDuration', words: ['可实习时长', '实习时长', '可实习时间'] },
    { key: 'internDays', words: ['每周到岗天数', '每周实习天数', '出勤天数', '可实习天数'] },
    { key: 'acceptAdjustment', words: ['是否服从调剂', '是否接受调剂', '岗位调剂', '服从调剂', '接受调剂'] },
    { key: 'acceptTravel', words: ['是否接受出差', '接受出差'] },
    { key: 'acceptOvertime', words: ['是否接受加班', '接受加班'] },
    { key: 'source', words: ['招聘信息来源', '信息来源', '获知渠道', '了解渠道', '招聘渠道', '信息渠道'] },
    { key: 'referralCode', words: ['内推码', '推荐码', '内推人'] },
    { key: 'relativesInCompany', words: ['是否有亲属在本公司', '是否有亲友在本公司', '亲属在公司', '亲友在公司', '亲属回避', '回避关系'] },
    { key: 'selfEvaluation', words: ['自我评价', '自我介绍', '个人评价', '个人总结', '个人简介', '个人优势'] },
    { key: 'hobbies', words: ['兴趣爱好', '兴趣特长', '个人爱好', '爱好'] },
    { key: 'careerPlan', words: ['职业规划', '职业目标', '未来规划', '发展规划'] },
    { key: 'projects', words: ['项目经历', '项目经验', '项目实践', '主要项目', '项目简介', 'project experience', 'project'], block: ['名称', '描述', '时间', '角色', '职责', '期望', '目标'] },
    { key: 'awards', words: ['荣誉奖项', '获奖经历', '获奖情况', '奖项荣誉', '所获荣誉', '所获奖项', '荣誉奖励', '奖励荣誉', '荣誉', '获奖', '奖项', 'award'], block: ['名称', '时间', '级别', '授予单位'] },
    { key: 'campus', words: ['校内经历', '校园经历', '在校经历', '学生工作', '社团经历', '校园实践', '校内实践'] },
    { key: 'certificates', words: ['证书', '资格证书', '资质证书', '职业证书', '职业技能证书', 'certificate'], block: ['获奖', '荣誉', '奖项', '名称', '时间', '证件'] },
    { key: 'skills', words: ['专业技能', '技能特长', '技能标签', '技能', '技术栈', '个人技能', 'skills', 'skill'], block: ['证书', '要求', '期望', '招聘', '任职'] }
  ];

  const ENTRY_SECTION_KEYS = ['education', 'internship', 'project', 'award', 'campus', 'certificate'];

  const ENTRY_RULES = {
    education: [
      ['school', ['学校名称', '毕业院校', '院校名称', '就读学校', '学校', '院校', 'university', 'school']],
      ['major', ['专业名称', '所学专业', '主修专业', '专业', 'major']],
      ['degree', ['学历', '学位', 'degree']],
      ['gpa', ['绩点', 'gpa', '成绩']],
      ['start', ['开始时间', '起始时间', '入学时间', '开始', '起始', 'start']],
      ['end', ['结束时间', '毕业时间', '结束', '毕业', 'end']],
      ['period', ['起止时间', '在校时间', '就读时间', '时间', '日期', 'period', 'date']],
      ['description', ['描述', '说明', '详情', 'description']]
    ],
    internship: [
      ['company', ['公司名称', '实习公司', '工作单位', '公司', '单位', '企业', 'company', 'employer']],
      ['role', ['实习岗位', '职位', '岗位', '职务', '角色', 'role', 'position']],
      ['start', ['开始时间', '起始时间', '入职时间', '开始', '起始', 'start']],
      ['end', ['结束时间', '离职时间', '结束', 'end']],
      ['period', ['起止时间', '在职时间', '实习时间', '工作时间', '时间', '日期', 'period', 'date']],
      ['description', ['工作内容', '实习内容', '工作描述', '描述', '职责', '内容', 'description']]
    ],
    project: [
      ['name', ['项目名称', '项目名', '名称', 'name']],
      ['role', ['担任角色', '项目角色', '角色', '担任', 'role']],
      ['start', ['开始时间', '起始时间', '开始', '起始', 'start']],
      ['end', ['结束时间', '结束', 'end']],
      ['period', ['起止时间', '项目时间', '时间', '日期', 'period', 'date']],
      ['description', ['项目描述', '项目内容', '项目职责', '项目简介', '描述', '职责', '内容', '简介', 'description']]
    ],
    award: [
      ['name', ['奖项名称', '获奖名称', '奖项', '名称', '获奖', 'award', 'name']],
      ['level', ['获奖级别', '奖项级别', '级别', '等级', 'level']],
      ['date', ['获奖时间', '获奖日期', '时间', '日期', 'date', 'year']],
      ['issuer', ['颁发单位', '授予单位', '颁发机构', '颁发', '授予', 'issuer']]
    ],
    campus: [
      ['organization', ['组织名称', '社团名称', '组织', '社团', '部门', '名称', 'organization']],
      ['role', ['担任职务', '职位', '职务', '角色', 'role', 'position']],
      ['start', ['开始时间', '起始时间', '开始', '起始', 'start']],
      ['end', ['结束时间', '结束', 'end']],
      ['period', ['起止时间', '任职时间', '时间', '日期', 'period', 'date']],
      ['description', ['经历描述', '描述', '内容', '职责', '工作内容', 'description']]
    ],
    certificate: [
      ['name', ['证书名称', '证书', '名称', 'name']],
      ['date', ['获得时间', '取得时间', '获证时间', '时间', '日期', 'date']],
      ['issuer', ['颁发机构', '颁发单位', '发证机构', '发证单位', '机构', 'issuer']]
    ]
  };

  const SECTION_PATTERNS = [
    ['education', /教育经历|教育背景|学历信息|教育信息|学习经历|education/i],
    ['internship', /实习经历|实习经验|工作经历|工作经验|实习与工作|工作及实习|internship|work\s*experience|employment/i],
    ['project', /项目经历|项目经验|项目实践|科研经历|项目作品|project/i],
    ['award', /获奖情况|获奖经历|荣誉奖项|奖项荣誉|所获荣誉|所获奖项|荣誉奖励|奖励荣誉|获奖信息|award|honor/i],
    ['campus', /校内经历|校园经历|在校经历|学生工作|社团经历|校园实践|校内实践|campus/i],
    ['certificate', /证书|资格证书|技能证书|certificate/i],
    ['skill', /技能特长|专业技能|技能|个人能力|skill/i],
    ['basic', /基本信息|个人信息|基础信息|联系方式|个人资料|basic\s*info/i]
  ];

  const FLAT_SECTION_KEY = {
    project: 'projects',
    award: 'awards',
    campus: 'campus',
    certificate: 'certificates',
    skill: 'skills'
  };

  const FIELD_SELECTOR = 'input, textarea, select, [contenteditable="true"], [contenteditable=""]';
  const SKIP_INPUT_TYPES = new Set(['hidden', 'button', 'submit', 'file', 'image', 'reset', 'password', 'range', 'color']);
  const state = globalThis.__jfillState || (globalThis.__jfillState = { undo: [] });

  function cleanText(value) {
    return String(value || '').replace(/\s+/g, ' ').trim();
  }

  function trimValue(value) {
    return String(value || '').replace(/\r\n/g, '\n').trim();
  }

  function isRendered(el) {
    if (!el || !el.isConnected) return false;
    try {
      const win = el.ownerDocument?.defaultView || window;
      const style = win.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    } catch { return false; }
  }

  // 单选/复选的原生 input 常被 AntD/Moka 设为 opacity:0 并藏起，需要看它绑定的可见标签。
  function isUsable(el) {
    if (el.disabled) return false;
    const combobox = isComboboxInput(el);
    if (el.readOnly && !combobox) return false;
    const tag = el.tagName.toLowerCase();
    const inputType = (el.getAttribute('type') || '').toLowerCase();
    if (tag === 'input' && SKIP_INPUT_TYPES.has(inputType)) return false;
    if (tag === 'input' && (inputType === 'checkbox' || inputType === 'radio')) {
      if (isRendered(el)) return true;
      const doc = el.ownerDocument || document;
      const wrapper = el.closest('label')
        || (el.id ? doc.querySelector(`label[for="${CSS.escape(el.id)}"]`) : null)
        || el.parentElement;
      return wrapper ? isRendered(wrapper) : false;
    }
    if (isRendered(el)) return true;
    // 自定义样式会把原生 select 藏起来，若外层容器可见且有标签文本，仍可使用。
    if (tag === 'select') {
      const wrapper = el.parentElement;
      return !!(wrapper && isRendered(wrapper) && cleanText(wrapper.textContent));
    }
    return false;
  }

  function pushPart(parts, seen, value) {
    const text = cleanText(value);
    if (text && text.length <= 100 && !seen.has(text)) { seen.add(text); parts.push(text); }
  }

  function fieldLabelBlob(el, root, includeTokens = true) {
    const parts = [];
    const seen = new Set();
    const doc = (root && typeof root.getElementById === 'function') ? root : (el.ownerDocument || document);
    const push = (value) => pushPart(parts, seen, value);

    push(el.getAttribute('aria-label'));
    const labelledBy = el.getAttribute('aria-labelledby');
    if (labelledBy) labelledBy.split(/\s+/).forEach((id) => push(doc.getElementById(id)?.textContent));
    if (el.id) { try { push(doc.querySelector(`label[for="${CSS.escape(el.id)}"]`)?.textContent); } catch {} }
    push(el.closest('label')?.textContent);
    push(el.getAttribute('placeholder'));
    push(el.getAttribute('data-placeholder'));

    const pushPrevText = (node) => {
      if (!node || node.matches?.(FIELD_SELECTOR) || node.querySelector('input, textarea, select, [contenteditable]')) return;
      const compact = String(node.textContent || '').replace(/\s+/g, '');
      if (compact.length >= 2 && compact.length <= 40 && /[\u4e00-\u9fa5a-zA-Z]/.test(compact)) push(node.textContent);
    };
    pushPrevText(el.previousElementSibling);

    let host = el.parentElement;
    for (let depth = 0; host && depth < 4; depth += 1, host = host.parentElement) {
      const before = parts.length;
      let labelEl = null;
      try { labelEl = host.querySelector(':scope > label'); } catch {}
      const hostClass = String(host.getAttribute('class') || '');
      if (!labelEl && /(form|field|item|group|control|row|cell)/i.test(hostClass)) {
        try { labelEl = host.querySelector(':scope > [class*="label" i], :scope > div > label'); } catch {}
      }
      if (!labelEl) {
        labelEl = [...host.children].find((child) => {
          if (child.contains(el) || child.matches?.(FIELD_SELECTOR) || child.querySelector('input, textarea, select, [contenteditable]')) return false;
          const compact = String(child.textContent || '').replace(/\s+/g, '');
          return compact.length >= 2 && compact.length <= 24 && /[\u4e00-\u9fa5a-zA-Z]/.test(compact);
        });
      }
      let matchedLabel = false;
      if (labelEl && !labelEl.contains(el)) { push(labelEl.textContent); matchedLabel = true; }
      if (!matchedLabel) pushPrevText(host.previousElementSibling);
      if (parts.length > before) break;
    }

    if (includeTokens) {
      push(el.getAttribute('name'));
      push(el.id);
    }
    return parts.join(' ');
  }

  function choiceOwnText(el) {
    const parts = [];
    const seen = new Set();
    const doc = el.ownerDocument || document;
    const push = (value) => pushPart(parts, seen, value);
    push(el.getAttribute('aria-label'));
    if (el.id) { try { push(doc.querySelector(`label[for="${CSS.escape(el.id)}"]`)?.textContent); } catch {} }
    if (el.labels) [...el.labels].forEach((label) => push(label.textContent));
    push(el.closest('label')?.textContent);
    const sibling = el.previousElementSibling;
    if (sibling && !sibling.matches?.(FIELD_SELECTOR) && !sibling.querySelector('input, textarea, select, [contenteditable]')) push(sibling.textContent);
    const next = el.nextElementSibling;
    if (next && !next.matches?.(FIELD_SELECTOR) && !next.querySelector('input, textarea, select, [contenteditable]')) push(next.textContent);
    return parts.join(' ');
  }

  // 单选/复选按钮自身的文字只是选项，需要再找它所属题目/分组的标签。
  function choiceGroupLabel(el) {
    const docEl = (el.ownerDocument || document).documentElement;
    let p = el.parentElement;
    let depth = 0;
    while (p && p !== docEl && depth < 7) {
      const candidates = [...p.children].filter((child) => {
        if (child.contains(el)) return false;
        if (!child.matches?.('label') && !/label|title/i.test(String(child.getAttribute('class') || ''))) return false;
        const text = cleanText(child.textContent);
        return text.length >= 2 && text.length <= 40;
      });
      if (candidates.length) return candidates.map((c) => cleanText(c.textContent)).join(' ');
      p = p.parentElement;
      depth += 1;
    }
    return '';
  }

  function sectionFromText(text) {
    const value = cleanText(text).replace(/[：:]+$/, '');
    if (!value || value.length > 40) return '';
    for (const [key, regex] of SECTION_PATTERNS) if (regex.test(value)) return key;
    return '';
  }

  function sectionFromToken(token) {
    const value = String(token || '').toLowerCase();
    if (!value) return '';
    if (/resumeeditform-education|section-education|block-education/.test(value)) return 'education';
    if (/resumeeditform-(intern|work)|section-(intern|work)/.test(value)) return 'internship';
    if (/resumeeditform-project|section-project/.test(value)) return 'project';
    if (/resumeeditform-award|section-award/.test(value)) return 'award';
    if (/resumeeditform-campus|section-campus/.test(value)) return 'campus';
    if (/resumeeditform-cert|section-cert/.test(value)) return 'certificate';
    if (/resumeeditform-skill|section-skill/.test(value)) return 'skill';
    return '';
  }

  function classSignature(el) {
    return `${el.tagName}|${String(el.getAttribute('class') || '')}`;
  }

  function findEntryInfo(el) {
    const docEl = (el.ownerDocument || document).documentElement;
    let p = el.parentElement;
    let depth = 0;
    while (p && p !== docEl && depth < 10) {
      const cls = String(p.getAttribute('class') || '');
      const explicit = /(?:^|[\s_-])(entry|record)(?:$|[\s_-])/i.test(cls) || /resumeEditForm-item/.test(cls);
      const parent = p.parentElement;
      let siblings = [];
      if (parent) {
        const sig = classSignature(p);
        siblings = [...parent.children].filter((s) => classSignature(s) === sig && s.querySelector(FIELD_SELECTOR));
      }
      if (explicit) return { entryEl: p, entryIndex: Math.max(0, siblings.indexOf(p)) };
      if (siblings.length > 1 && p.querySelectorAll(FIELD_SELECTOR).length >= 2) {
        return { entryEl: p, entryIndex: Math.max(0, siblings.indexOf(p)) };
      }
      p = p.parentElement;
      depth += 1;
    }
    return { entryEl: null, entryIndex: -1 };
  }

  function findSection(el, entryEl) {
    const docEl = (el.ownerDocument || document).documentElement;
    const start = entryEl || el;
    // 1) 容器 class/id 中带有的英文分区标记
    let p = start;
    let depth = 0;
    while (p && p !== docEl && depth < 10) {
      const token = `${p.id || ''} ${p.getAttribute('class') || ''}`;
      const hit = sectionFromToken(token);
      if (hit) return hit;
      p = p.parentElement;
      depth += 1;
    }
    // 2) 前置标题文字 / 容器内首个标题
    p = start;
    depth = 0;
    while (p && p !== docEl && depth < 8) {
      let sib = p.previousElementSibling;
      let hops = 0;
      while (sib && hops < 4) {
        if (!sib.querySelector(FIELD_SELECTOR)) {
          const hit = sectionFromText(sib.textContent);
          if (hit) return hit;
        }
        sib = sib.previousElementSibling;
        hops += 1;
      }
      const first = p.parentElement?.firstElementChild;
      if (first && first !== p && !first.contains(el) && !first.querySelector(FIELD_SELECTOR) && !first.matches?.(FIELD_SELECTOR)) {
        const hit = sectionFromText(first.textContent);
        if (hit) return hit;
      }
      p = p.parentElement;
      depth += 1;
    }
    return 'basic';
  }

  function isEmptyField(el) {
    try {
      if (isComboboxInput(el)) return !customSelectDisplayText(el) && !String(el.value || '').trim();
      if (el.tagName === 'SELECT') return el.selectedIndex <= 0 || !String(el.value || '').trim();
      if (el.type === 'checkbox' || el.type === 'radio') return !el.checked;
      if (el.isContentEditable) return !(el.textContent || '').trim();
      return !String(el.value || '').trim();
    } catch { return true; }
  }

  function radioGroupSatisfied(el) {
    if (el.type !== 'radio' || !el.name) return false;
    try {
      const doc = el.ownerDocument || document;
      return !!doc.querySelector(`input[type="radio"][name="${CSS.escape(el.name)}"]:checked`);
    } catch { return false; }
  }

  function collectFields(root) {
    const fields = [];
    const queue = [root];
    const seenRoots = new Set();
    while (queue.length) {
      const current = queue.shift();
      if (!current || seenRoots.has(current)) continue;
      seenRoots.add(current);
      current.querySelectorAll(FIELD_SELECTOR).forEach((el) => {
        if (!el || el.nodeType !== 1) return;
        if (el.closest('[data-jfill-ignore]')) return;
        if (!isUsable(el)) return;
        if (!isEmptyField(el)) return;
        const coreRaw = fieldLabelBlob(el, current, false);
        const blob = fieldLabelBlob(el, current, true);
        if (!blob) return;
        let kind = 'text';
        if (el.tagName === 'SELECT') kind = 'select';
        else if (isComboboxInput(el)) kind = 'custom-select';
        else if (el.tagName === 'TEXTAREA') kind = 'textarea';
        else if (el.isContentEditable) kind = 'richtext';
        else if (el.type === 'checkbox' || el.type === 'radio') kind = 'choice';
        const fullCore = kind === 'choice' ? cleanText(`${coreRaw} ${choiceGroupLabel(el)}`) : coreRaw;
        const fullBlob = kind === 'choice' ? cleanText(`${blob} ${choiceGroupLabel(el)}`) : blob;
        const { entryEl, entryIndex } = findEntryInfo(el);
        const section = findSection(el, entryEl);
        fields.push({
          el, kind, blob: fullBlob, coreLabel: fullCore, section, entryIndex,
          options: el.tagName === 'SELECT'
            ? [...el.options].map((o) => cleanText(o.textContent) || cleanText(o.value)).filter(Boolean).slice(0, 12)
            : []
        });
      });
      current.querySelectorAll('*').forEach((node) => { if (node.shadowRoot) queue.push(node.shadowRoot); });
      current.querySelectorAll('iframe, frame').forEach((frame) => {
        try {
          const doc = frame.contentDocument;
          if (doc && doc.documentElement) queue.push(doc);
        } catch {}
      });
    }
    return fields;
  }

  function matchKey(text) {
    const lower = String(text || '').toLowerCase();
    if (!lower) return null;
    let best = null;
    let bestScore = 0;
    for (const rule of RULES) {
      if (rule.block && rule.block.some((word) => lower.includes(word.toLowerCase()))) continue;
      for (const word of rule.words) {
        if (word.length > bestScore && lower.includes(word.toLowerCase())) {
          bestScore = word.length;
          best = rule.key;
        }
      }
    }
    return best;
  }

  function matchEntryKey(section, text) {
    const rules = ENTRY_RULES[section];
    if (!rules) return null;
    const lower = String(text || '').toLowerCase();
    let best = null;
    let bestScore = 0;
    for (const [key, words] of rules) {
      for (const word of words) {
        if (word.length > bestScore && lower.includes(word.toLowerCase())) {
          bestScore = word.length;
          best = key;
        }
      }
    }
    return best;
  }

  function joinPeriod(entry) {
    const start = cleanText(entry?.start);
    const end = cleanText(entry?.end);
    if (start && end) return `${start} 至 ${end}`;
    return start || end || '';
  }

  function resolvePath(profile, path) {
    const value = String(path || '').trim();
    if (!value) return '';
    const entryMatch = /^entries\.([a-zA-Z]+)\[(\d+)\]\.([a-zA-Z]+)$/.exec(value);
    if (entryMatch) {
      const list = profile?.entries?.[entryMatch[1]] || [];
      const item = list[Number(entryMatch[2])];
      if (!item) return '';
      if (entryMatch[3] === 'period') return joinPeriod(item);
      return trimValue(item[entryMatch[3]]);
    }
    if (value === 'entries' || value.startsWith('entries.') || value === 'updatedAt') return '';
    return trimValue(profile?.[value]);
  }

  function matchLocal(field, profile) {
    const section = field.section;
    if (field.entryIndex >= 0 && ENTRY_SECTION_KEYS.includes(section)) {
      const key = matchEntryKey(section, field.coreLabel || '') || matchEntryKey(section, field.blob);
      if (!key) return null;
      const list = profile?.entries?.[section] || [];
      if (field.entryIndex >= list.length) return null;
      const path = `entries.${section}[${field.entryIndex}].${key}`;
      const value = resolvePath(profile, path);
      return value ? { path, value } : null;
    }
    const flatKey = FLAT_SECTION_KEY[section];
    const key = matchKey(field.coreLabel || '') || matchKey(field.blob) || flatKey || null;
    if (!key) return null;
    const value = trimValue(profile?.[key]);
    return value ? { path: key, value } : null;
  }

  function setNativeValue(el, value) {
    const win = el.ownerDocument?.defaultView || window;
    const proto = el.tagName === 'TEXTAREA' ? win.HTMLTextAreaElement.prototype : win.HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
    if (setter) setter.call(el, value); else el.value = value;
  }

  function dispatchValueEvents(el) {
    const win = el.ownerDocument?.defaultView || window;
    const EventCtor = win.Event || Event;
    try {
      el.dispatchEvent(new EventCtor('input', { bubbles: true, composed: true }));
      el.dispatchEvent(new EventCtor('change', { bubbles: true }));
    } catch {}
  }

  function toDateInputValue(value, type) {
    const v = String(value || '').trim();
    const match = v.match(/^(\d{4})[年./-]\s*(\d{1,2})(?:[月./-]\s*(\d{1,2})日?)?$/);
    if (!match) return '';
    const month = match[2].padStart(2, '0');
    if (type === 'month') return `${match[1]}-${month}`;
    const day = match[3] ? match[3].padStart(2, '0') : '01';
    return `${match[1]}-${month}-${day}`;
  }

  function matchSelectOption(el, value) {
    const target = String(value || '').trim().toLowerCase();
    if (!target) return null;
    const options = [...el.options].filter((o) => !o.disabled && (cleanText(o.textContent) || cleanText(o.value)));
    return options.find((o) => cleanText(o.textContent).toLowerCase() === target || cleanText(o.value).toLowerCase() === target)
      || options.find((o) => {
        const text = cleanText(o.textContent).toLowerCase();
        return text.length >= 2 && (text.includes(target) || target.includes(text));
      }) || null;
  }

  function fillSelect(el, value) {
    const hit = matchSelectOption(el, value);
    if (!hit) return false;
    el.value = hit.value;
    dispatchValueEvents(el);
    return true;
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function customSelectWrapper(el) {
    let p = el.parentElement;
    let depth = 0;
    let found = null;
    while (p && depth < 7) {
      const cls = String(p.getAttribute('class') || '');
      const role = String(p.getAttribute('role') || '').toLowerCase();
      if (/(ant-select|el-select|ivu-select|moka-select|combobox|select-wrapper|select-container|picker|dropdown|cascader)/i.test(`${cls} ${role}`)) {
        const controls = p.querySelectorAll(FIELD_SELECTOR).length;
        if (controls <= 4) found = p;
      }
      p = p.parentElement;
      depth += 1;
    }
    return found || el;
  }

  function isComboboxInput(el) {
    if (!el || el.nodeType !== 1 || el.tagName !== 'INPUT') return false;
    const role = String(el.getAttribute('role') || '').toLowerCase();
    if (role === 'combobox') return true;
    if (String(el.getAttribute('aria-haspopup') || '').toLowerCase() === 'listbox') return true;
    if (String(el.getAttribute('aria-autocomplete') || '').toLowerCase() === 'list') return true;
    const cls = String(el.getAttribute('class') || '');
    if (/(select-selection-search|select-search|select-input)/i.test(cls)) return true;
    const wrapper = customSelectWrapper(el);
    if (wrapper !== el && /(ant-select|el-select|ivu-select|moka-select|combobox|picker|cascader)/i.test(String(wrapper.getAttribute('class') || '') + ' ' + String(wrapper.getAttribute('role') || ''))) return true;
    return false;
  }

  function customSelectDisplayText(el) {
    const wrapper = customSelectWrapper(el);
    if (!wrapper || wrapper === el) return '';
    const placeholder = wrapper.querySelector('[class*="placeholder" i]');
    let text = cleanText(wrapper.textContent);
    if (placeholder) {
      const p = cleanText(placeholder.textContent);
      if (p) text = cleanText(text.replace(p, ''));
    }
    return text;
  }

  function simulateClick(target, win) {
    const Mouse = win.MouseEvent || win.Event;
    const Pointer = win.PointerEvent || Mouse;
    const fire = (Ctor, type) => {
      try { target.dispatchEvent(new Ctor(type, { bubbles: true, cancelable: true, composed: true, view: win })); } catch {}
    };
    fire(Pointer, 'pointerdown');
    fire(Mouse, 'mousedown');
    fire(Pointer, 'pointerup');
    fire(Mouse, 'mouseup');
    fire(Mouse, 'click');
  }

  function simulateKey(target, key, win) {
    const Keyboard = win.KeyboardEvent || win.Event;
    const fire = (type) => {
      try { target.dispatchEvent(new Keyboard(type, { key, code: key, bubbles: true, cancelable: true, composed: true })); } catch {}
    };
    fire('keydown');
    fire('keyup');
  }

  function normalizeMatchText(text) {
    return cleanText(text).toLowerCase().replace(/[\s年月日./\-:]/g, '');
  }

  function getOptionCandidates(doc) {
    const selectors = [
      '[role="option"]',
      '.ant-select-item-option',
      '.el-select-dropdown__item',
      '.ivu-select-item',
      '[class*="select-option" i]',
      '[class*="select-item" i]',
      '[class*="dropdown-item" i]',
      '[class*="picker-cell" i]',
      '.ant-picker-cell',
      '.el-date-table td',
      '.ivu-date-picker-cells-cell',
      '[class*="date-cell" i]',
      '[class*="calendar" i] [role="button"]',
      '[class*="picker" i] [title]',
      '[class*="option" i]'
    ];
    for (const selector of selectors) {
      try {
        const found = [...doc.querySelectorAll(selector)].filter((node) => {
          if (!isRendered(node)) return false;
          const text = cleanText(node.textContent);
          return text && text.length <= 120;
        });
        if (found.length) return found;
      } catch {}
    }
    return [];
  }

  function lookupText(node) {
    const extra = [node.getAttribute?.('title'), node.getAttribute?.('aria-label')].filter(Boolean).join(' ');
    return cleanText(`${node.textContent || ''} ${extra}`);
  }

  function findOptionByValue(candidates, value) {
    const raw = cleanText(value).toLowerCase();
    const norm = normalizeMatchText(value);
    if (!raw) return null;
    const texts = candidates.map((node) => lookupText(node));
    let index = texts.findIndex((text) => {
      const lower = cleanText(text).toLowerCase();
      return lower === raw || (norm && normalizeMatchText(text) === norm);
    });
    if (index >= 0) return candidates[index];
    index = texts.findIndex((text) => {
      const lower = cleanText(text).toLowerCase();
      const nt = normalizeMatchText(text);
      return (lower.length >= 2 && (lower.includes(raw) || raw.includes(lower)))
        || (norm && nt.length >= 2 && (nt.includes(norm) || norm.includes(nt)));
    });
    return index >= 0 ? candidates[index] : null;
  }

  async function writeCustomSelect(el, value) {
    const v = String(value || '').trim();
    if (!v) return false;
    const doc = el.ownerDocument || document;
    const win = doc.defaultView || window;
    const wrapper = customSelectWrapper(el);
    const before = new Set(getOptionCandidates(doc));
    el.focus?.();
    const clickTarget = wrapper.querySelector('.ant-select-selector, .el-input__inner, [role="combobox"], input') || wrapper;
    simulateClick(clickTarget, win);
    await sleep(180);
    let candidates = getOptionCandidates(doc);
    const fresh = candidates.filter((node) => !before.has(node));
    if (fresh.length) candidates = fresh;
    let hit = findOptionByValue(candidates, v);
    if (!hit && !el.readOnly && !el.disabled) {
      el.focus?.();
      setNativeValue(el, v);
      dispatchValueEvents(el);
      await sleep(180);
      candidates = getOptionCandidates(doc);
      const fresh2 = candidates.filter((node) => !before.has(node));
      if (fresh2.length) candidates = fresh2;
      hit = findOptionByValue(candidates, v);
    }
    if (!hit) {
      simulateKey(el, 'Escape', win);
      return false;
    }
    simulateClick(hit, win);
    await sleep(120);
    highlight(wrapper !== el ? wrapper : el);
    return true;
  }

  function fieldShownText(el) {
    if (isComboboxInput(el)) {
      const wrapper = customSelectWrapper(el);
      if (wrapper && wrapper !== el) return customSelectDisplayText(el) || String(el.value || '');
      return String(el.value || '');
    }
    if (el.isContentEditable) return cleanText(el.textContent);
    if (el.tagName === 'SELECT') {
      const option = el.options[el.selectedIndex];
      return option ? cleanText(option.textContent) || cleanText(option.value) : '';
    }
    if (el.type === 'checkbox' || el.type === 'radio') return el.checked ? cleanText(choiceOwnText(el)) : '';
    return String(el.value || '').trim();
  }

  function verifyFieldValue(field, value) {
    const expected = String(value || '').trim();
    if (!expected) return false;
    const el = field.el;
    if (field.kind === 'custom-select') {
      const shown = fieldShownText(el);
      if (!shown) return false;
      const target = normalizeMatchText(expected);
      const actual = normalizeMatchText(shown);
      return actual === target || (target && actual.includes(target)) || (actual && target.includes(actual));
    }
    if (el.type === 'checkbox' || el.type === 'radio') return !!el.checked;
    if (el.tagName === 'SELECT') {
      const hit = matchSelectOption(el, expected);
      return !!(hit && el.value === hit.value && el.selectedIndex >= 0);
    }
    if (el.isContentEditable) return !!(cleanText(el.textContent) || '').length;
    const type = (el.getAttribute('type') || '').toLowerCase();
    const wanted = (type === 'date' || type === 'month') ? toDateInputValue(expected, type) : expected;
    if (!wanted) return false;
    const actual = String(el.value || '').trim();
    if (!actual) return false;
    return actual === wanted || actual.includes(wanted) || wanted.includes(actual);
  }

  function restoreUndoItem(item) {
    const el = item?.el;
    if (!el || !el.isConnected) return;
    try {
      if (el.isContentEditable) el.textContent = item.value;
      else if (el.tagName === 'SELECT') el.value = item.value;
      else setNativeValue(el, item.value);
      el.checked = item.checked;
      el.style.outline = item.outline;
      el.style.outlineOffset = item.outlineOffset;
      dispatchValueEvents(el);
    } catch {}
  }

  async function writeFieldValue(field, value) {
    if (field.kind === 'custom-select') {
      const ok = await writeCustomSelect(field.el, value);
      if (!ok) return false;
      await sleep(80);
      return verifyFieldValue(field, value);
    }
    if (!writeValue(field.el, value)) return false;
    await sleep(40);
    if (verifyFieldValue(field, value)) return true;
    const last = state.undo?.[state.undo.length - 1];
    if (last && last.el === field.el) {
      state.undo.pop();
      restoreUndoItem(last);
    }
    return false;
  }

  function choiceMatchesValue(el, value) {
    const target = String(value || '').trim().toLowerCase();
    if (!target) return false;
    const text = choiceOwnText(el).toLowerCase();
    if (!text) return false;
    if (text.includes(target)) return true;
    return text.split(/\s+/).some((part) => part.length >= 2 && (part.includes(target) || target.includes(part)));
  }

  function remember(el) {
    if (!state.recording) return;
    state.undo.push({
      el,
      value: el.isContentEditable ? el.textContent : el.value,
      checked: el.checked,
      outline: el.style.outline,
      outlineOffset: el.style.outlineOffset
    });
  }

  function writeValue(el, value) {
    const v = String(value || '').trim();
    if (!v) return false;
    if (el.disabled || el.readOnly) return false;
    if (isComboboxInput(el)) return false;
    if (el.tagName === 'SELECT') {
      if (!fillSelect(el, v)) return false;
      remember(el);
      highlight(el);
      return true;
    }
    if (el.type === 'checkbox' || el.type === 'radio') {
      if (!choiceMatchesValue(el, v)) return false;
      remember(el);
      el.checked = true;
      dispatchValueEvents(el);
      highlight(el);
      return true;
    }
    if (el.isContentEditable) {
      remember(el);
      el.focus();
      const doc = el.ownerDocument || document;
      const win = doc.defaultView || window;
      try {
        const range = doc.createRange();
        range.selectNodeContents(el);
        const selection = doc.getSelection ? doc.getSelection() : win.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        if (!doc.execCommand || !doc.execCommand('insertText', false, v)) el.textContent = v;
      } catch { el.textContent = v; }
      dispatchValueEvents(el);
      highlight(el);
      return true;
    }
    const inputType = (el.getAttribute('type') || 'text').toLowerCase();
    if (el.tagName === 'INPUT') {
      if (inputType === 'date' || inputType === 'month') {
        const formatted = toDateInputValue(v, inputType);
        if (!formatted) return false;
        remember(el);
        el.focus();
        setNativeValue(el, formatted);
      } else {
        if (v.includes('\n')) return false;
        remember(el);
        el.focus();
        setNativeValue(el, v);
      }
    } else {
      if (v.includes('\n') && el.rows <= 1) return false;
      remember(el);
      el.focus();
      setNativeValue(el, v);
    }
    dispatchValueEvents(el);
    highlight(el);
    return true;
  }

  function highlight(el) {
    el.style.outline = '2px solid #b8f66b';
    el.style.outlineOffset = '2px';
  }

  function compactProfile(profile) {
    const out = {};
    Object.entries(profile || {}).forEach(([key, value]) => {
      if (key === 'entries' || key === 'updatedAt') return;
      if (typeof value === 'string' && value.trim()) out[key] = value.trim().slice(0, 1000);
    });
    const entries = {};
    ENTRY_SECTION_KEYS.forEach((section) => {
      const list = profile?.entries?.[section] || [];
      if (!list.length) return;
      entries[section] = list.map((item) => {
        const row = {};
        Object.entries(item || {}).forEach(([key, value]) => {
          if (typeof value === 'string' && value.trim()) row[key] = value.trim().slice(0, 800);
        });
        return row;
      });
    });
    if (Object.keys(entries).length) out.entries = entries;
    return out;
  }

  async function fillWithAi(fields, unmatchedIndexes, profile, settings) {
    const result = { filled: 0, aiUsed: false, error: '', results: [] };
    if (!settings.aiEnabled || !settings.aiKey) return result;
    if (!globalThis.chrome?.runtime?.sendMessage) return result;
    const remaining = unmatchedIndexes.map((index) => fields[index]).filter(Boolean);
    if (!remaining.length) return result;
    const compact = compactProfile(profile);
    if (!Object.keys(compact).length) return result;
    const candidates = remaining.map((field, index) => ({
      index,
      label: field.blob.slice(0, 220),
      kind: field.kind,
      section: field.section,
      entry: field.entryIndex >= 0 ? field.entryIndex : null,
      options: field.options
    }));
    try {
      const response = await chrome.runtime.sendMessage({
        type: 'AI_FIELD_MATCH',
        hostname: location.hostname,
        fields: candidates.slice(0, 120),
        profile: compact
      });
      if (!response?.ok) throw new Error(response?.error || 'AI 匹配失败');
      result.aiUsed = true;
      const map = { ...(response.cached || {}), ...(response.map || {}) };
      for (const [indexText, path] of Object.entries(map)) {
        const index = Number(indexText);
        if (!Number.isInteger(index) || index < 0 || index >= remaining.length) continue;
        const field = remaining[index];
        if (!field || !isEmptyField(field.el)) continue;
        const value = resolvePath(profile, path);
        if (!value) continue;
        if (!(await writeFieldValue(field, value))) continue;
        result.filled += 1;
        result.results.push({ label: field.blob.slice(0, 80), value: String(value).slice(0, 120), path, source: 'ai' });
      }
    } catch (error) {
      result.error = String(error?.message || error);
    }
    return result;
  }

  function undo() {
    let count = 0;
    const stack = state.undo || [];
    while (stack.length) {
      const item = stack.pop();
      const el = item.el;
      if (!el || !el.isConnected) continue;
      try {
        if (el.isContentEditable) el.textContent = item.value;
        else if (el.tagName === 'SELECT') el.value = item.value;
        else setNativeValue(el, item.value);
        el.checked = item.checked;
        el.style.outline = item.outline;
        el.style.outlineOffset = item.outlineOffset;
        dispatchValueEvents(el);
        count += 1;
      } catch {}
    }
    state.undo = [];
    return count;
  }

  globalThis.JobFill = {
    async fillPage(profile = {}, settings = {}, options = {}) {
      const dryRun = !!options.dryRun;
      const skipAi = !!options.skipAi;
      if (!dryRun) state.undo = [];
      state.recording = !dryRun;
      const fields = collectFields(document);
      const results = [];
      const usedChoiceGroups = new Set();
      const matchedIndexes = new Set();
      const plannedRadioNames = new Set();

      for (let index = 0; index < fields.length; index += 1) {
        const field = fields[index];
        if (!isEmptyField(field.el)) continue;
        const match = matchLocal(field, profile);
        if (!match) continue;
        const choiceGroup = field.kind === 'choice' && field.el.name ? `${match.path}::${field.el.name}` : null;
        if (choiceGroup && usedChoiceGroups.has(choiceGroup)) continue;
        if (!dryRun && !(await writeFieldValue(field, match.value))) continue;
        if (dryRun) {
          // 预览时只验证控件是否支持写入类型，不实际改值。
          const type = (field.el.getAttribute('type') || '').toLowerCase();
          if (field.el.tagName === 'INPUT' && (type === 'date' || type === 'month') && !toDateInputValue(match.value, type)) continue;
          if (field.el.tagName === 'SELECT' && !matchSelectOption(field.el, match.value)) continue;
          if ((field.el.type === 'checkbox' || field.el.type === 'radio') && !choiceMatchesValue(field.el, match.value)) continue;
        }
        if (choiceGroup) usedChoiceGroups.add(choiceGroup);
        matchedIndexes.add(index);
        if (field.el.type === 'radio' && field.el.name) plannedRadioNames.add(field.el.name);
        results.push({ label: field.blob.slice(0, 80), value: String(match.value).slice(0, 120), path: match.path, source: 'local' });
      }

      const unmatchedIndexes = [];
      fields.forEach((field, index) => {
        if (matchedIndexes.has(index)) return;
        if (!isEmptyField(field.el)) return;
        if (radioGroupSatisfied(field.el)) return;
        if (field.el.type === 'radio' && plannedRadioNames.has(field.el.name)) return;
        unmatchedIndexes.push(index);
      });

      let aiUsed = false;
      let aiError = '';
      let aiPending = 0;
      if (settings.aiEnabled && settings.aiKey && unmatchedIndexes.length) {
        if (dryRun && skipAi) {
          aiPending = unmatchedIndexes.length;
        } else {
          const ai = await fillWithAi(fields, unmatchedIndexes, profile, settings);
          aiUsed = ai.aiUsed;
          aiError = ai.error;
          results.push(...ai.results);
        }
      }

      const skipped = [];
      fields.forEach((field) => {
        if (!isEmptyField(field.el)) return;
        if (radioGroupSatisfied(field.el)) return;
        if (field.el.type === 'radio' && plannedRadioNames.has(field.el.name)) return;
        skipped.push({
          label: field.blob.slice(0, 80),
          section: field.section,
          reason: (settings.aiEnabled && settings.aiKey) ? (dryRun && skipAi ? '待 AI 匹配' : 'AI 也未匹配') : '本地规则未匹配'
        });
      });

      return {
        filled: results.length,
        total: fields.length,
        aiUsed,
        aiError,
        aiPending,
        dryRun,
        results: results.slice(0, 60),
        skipped: skipped.slice(0, 40),
        skippedCount: skipped.length,
        undoCount: state.undo.length
      };
    },
    undo,
    _collect() { return collectFields(document).map((f) => ({ blob: f.blob, kind: f.kind, section: f.section, entryIndex: f.entryIndex, type: f.el.type || '', name: f.el.name || '' })); }
  };
})();
