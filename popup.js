const labels = {
  name: '姓名', gender: '性别', birthDate: '出生日期', politicalStatus: '政治面貌', ethnicity: '民族',
  birthPlace: '籍贯 / 生源地', hukou: '户口所在地', residence: '现居住地', phone: '手机号', email: '邮箱',
  school: '毕业院校', schoolType: '院校类型', major: '专业', education: '学历', degree: '学位',
  graduationDate: '毕业时间', gpa: '绩点', englishLevel: '英语等级', englishScore: '英语成绩',
  expectedPosition: '意向岗位', expectedCity: '意向城市', expectedSalary: '期望薪资', availableDate: '到岗时间',
  selfEvaluation: '自我评价', projects: '项目经历', awards: '荣誉奖项', campus: '校内经历', certificates: '证书', skills: '技能特长'
};
const QUICK_KEYS = ['name', 'gender', 'birthDate', 'politicalStatus', 'phone', 'email', 'school', 'major', 'education', 'graduationDate', 'expectedPosition', 'expectedCity', 'englishLevel', 'selfEvaluation', 'skills', 'projects', 'awards', 'certificates'];
const $ = (selector) => document.querySelector(selector);
let toastTimer;
let lastTabId = null;

function toast(text) {
  const el = $('#toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function escapeHtml(value) {
  return String(value || '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function countEntries(profile) {
  return Object.values(profile?.entries || {}).reduce((sum, list) => sum + (Array.isArray(list) ? list.length : 0), 0);
}

async function render() {
  const profile = await getProfile();
  const settings = await getSettings();
  const keys = QUICK_KEYS;
  const done = keys.filter((key) => profile[key]?.trim()).length;
  const entryCount = countEntries(profile);
  $('#fieldCount').textContent = `${done} / ${keys.length} 已完成${entryCount ? ` · ${entryCount} 条经历` : ''}`;
  $('#profileName').textContent = profile.name || '还没有资料';
  $('#profileMeta').textContent = profile.updatedAt ? `上次更新 ${new Date(profile.updatedAt).toLocaleDateString('zh-CN')}` : '先完善你的基础信息';
  $('#aiBadge').textContent = settings.aiEnabled && settings.aiKey ? '（AI 匹配已开启）' : '';
  $('#quickFields').innerHTML = keys.map((key) => {
    const filled = profile[key]?.trim();
    return `<div class="field-chip ${filled ? '' : 'empty'}"><span>${labels[key]}</span>${filled ? `<button class="copy" data-key="${key}">复制</button>` : '<small>未填写</small>'}</div>`;
  }).join('');
  document.querySelectorAll('.copy').forEach((button) => {
    button.addEventListener('click', async () => {
      await navigator.clipboard.writeText(profile[button.dataset.key]);
      toast(`已复制「${labels[button.dataset.key]}」`);
    });
  });
}

$('#openOptions').addEventListener('click', () => chrome.runtime.openOptionsPage());
$('#editProfile').addEventListener('click', () => chrome.runtime.openOptionsPage());

async function runFill(tabId, profile, settings, options) {
  // API Key 只留在扩展后台，不传进页面脚本。
  const safeSettings = {
    aiEnabled: !!settings.aiEnabled,
    aiKey: settings.aiKey ? 'configured' : '',
    aiModel: settings.aiModel || 'deepseek-chat'
  };
  await chrome.scripting.executeScript({ target: { tabId }, files: ['fill.js'] });
  const [frame] = await chrome.scripting.executeScript({
    target: { tabId },
    func: async (profileArg, settingsArg, optionsArg) => {
      try {
        return globalThis.JobFill?.fillPage(profileArg, settingsArg, optionsArg) || { filled: 0, results: [], skipped: [] };
      } catch (error) {
        return { filled: 0, results: [], skipped: [], fatal: String(error?.message || error) };
      }
    },
    args: [profile, safeSettings, options]
  });
  return frame?.result || { filled: 0, results: [], skipped: [] };
}

function renderReport(report, settings) {
  const panel = $('#resultPanel');
  panel.classList.remove('hidden');
  const isPreview = !!report.dryRun;
  $('#resultTitle').textContent = isPreview
    ? `预览：将填入 ${report.filled} 项`
    : (report.filled ? `已填入 ${report.filled} 项` : '没有可安全填入的字段');
  const meta = [`共扫描 ${report.total || 0} 项`];
  if (report.aiUsed) meta.push('含 AI 匹配');
  if (report.aiPending) meta.push(`${report.aiPending} 项待 AI 匹配`);
  if (report.skippedCount) meta.push(`${report.skippedCount} 项留空`);
  $('#resultMeta').textContent = meta.join(' · ');

  $('#resultList').innerHTML = (report.results || []).map((item) => {
    const source = item.source === 'ai' ? 'AI' : '本地';
    return `<li><span class="r-label">${escapeHtml(item.label)}</span><span class="r-value" title="${escapeHtml(item.value)}">${escapeHtml(item.value)}</span><em>${source}</em></li>`;
  }).join('') || '<li class="muted">没有本地可安全写入的字段</li>';

  const skipped = report.skipped || [];
  $('#skippedBox').classList.toggle('hidden', !skipped.length);
  if (skipped.length) {
    $('#skippedTitle').textContent = `留空 / 待补 ${report.skippedCount || skipped.length} 项（点开查看）`;
    $('#skippedList').innerHTML = skipped.map((item) => `<li><span class="r-label">${escapeHtml(item.label)}</span><em>${escapeHtml(item.reason || '')}</em></li>`).join('');
  }

  $('#confirmFill').classList.toggle('hidden', !isPreview);
  $('#undoFill').classList.toggle('hidden', isPreview || !report.filled);
  if (report.aiError) toast(`AI 未生效：${report.aiError}`);
  else if (report.fatal) toast(`填充出错：${report.fatal}`);
  return report;
}

$('#fillPage').addEventListener('click', async () => {
  const [profile, settings] = await Promise.all([getProfile(), getSettings()]);
  if (!Object.values(profile).some((value) => typeof value === 'string' && value.trim()) && !countEntries(profile)) {
    toast('请先在资料页填写并保存信息');
    return;
  }
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    lastTabId = tab.id;
    if (settings.aiPreview) {
      const preview = await runFill(tab.id, profile, settings, { dryRun: true, skipAi: true });
      renderReport(preview, settings);
      const aiNote = settings.aiEnabled && settings.aiKey ? ` · 确认后 AI 将匹配剩余字段` : '';
      toast(`预览完成：可填 ${preview.filled} 项${aiNote}`);
      return;
    }
    const report = await runFill(tab.id, profile, settings, { dryRun: false });
    renderReport(report, settings);
    toast(report.filled ? `已填充 ${report.filled} 个字段${report.aiUsed ? '（含 AI 识别）' : ''}` : '未找到可安全填写的字段');
  } catch (error) {
    toast('当前页面不支持填充');
  }
});

$('#confirmFill').addEventListener('click', async () => {
  const [profile, settings] = await Promise.all([getProfile(), getSettings()]);
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    lastTabId = tab.id;
    const report = await runFill(tab.id, profile, settings, { dryRun: false });
    renderReport(report, settings);
    toast(report.filled ? `已填充 ${report.filled} 个字段${report.aiUsed ? '（含 AI 识别）' : ''}` : '未找到可安全填写的字段');
  } catch (error) {
    toast('当前页面不支持填充');
  }
});

$('#undoFill').addEventListener('click', async () => {
  try {
    const tabId = lastTabId ?? (await chrome.tabs.query({ active: true, currentWindow: true }))[0]?.id;
    if (tabId == null) return;
    const [frame] = await chrome.scripting.executeScript({
      target: { tabId },
      func: () => globalThis.JobFill?.undo?.() ?? 0
    });
    const count = frame?.result || 0;
    toast(count ? `已撤销 ${count} 个字段` : '没有可撤销的记录');
    if (count) {
      $('#undoFill').classList.add('hidden');
      $('#resultPanel').classList.add('hidden');
    }
  } catch (error) {
    toast('撤销失败');
  }
});

render();
