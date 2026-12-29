const ENTRY_SECTION_KEYS = ['education', 'internship', 'project', 'award', 'campus', 'certificate'];

function emptyEntries() {
  const out = {};
  ENTRY_SECTION_KEYS.forEach((key) => { out[key] = []; });
  return out;
}

const DEFAULT_PROFILE = {
  name: '', gender: '', birthDate: '', politicalStatus: '', ethnicity: '',
  phone: '', email: '', wechat: '', qq: '', website: '',
  birthPlace: '', hukou: '', residence: '', height: '', weight: '', maritalStatus: '',
  idType: '', idNumber: '', emergencyContact: '', emergencyRelation: '', emergencyPhone: '',
  school: '', schoolType: '', major: '', majorCategory: '', education: '', degree: '',
  enrollmentDate: '', graduationDate: '', gpa: '', rank: '', studyMode: '', courses: '',
  englishLevel: '', englishScore: '', computerLevel: '', otherLanguage: '',
  expectedPosition: '', jobType: '', expectedCity: '', expectedSalary: '', availableDate: '',
  internshipDuration: '', internDays: '', acceptAdjustment: '', acceptTravel: '', acceptOvertime: '',
  source: '', referralCode: '', relativesInCompany: '',
  selfEvaluation: '', hobbies: '', careerPlan: '',
  projects: '', awards: '', campus: '', certificates: '', skills: '',
  entries: emptyEntries(),
  updatedAt: ''
};

const DEFAULT_SETTINGS = {
  aiEnabled: false,
  aiKey: '',
  aiModel: 'deepseek-chat',
  aiSessionOnly: false,
  aiPreview: true
};

function normalizeAiModel(model) {
  const value = String(model || '').trim();
  if (!value || /^deepseek-v4-(pro|flash)$/i.test(value)) return 'deepseek-chat';
  return value;
}

function normalizeProfile(profile) {
  const source = profile && typeof profile === 'object' ? profile : {};
  const out = { ...DEFAULT_PROFILE, ...source };
  const entries = source.entries && typeof source.entries === 'object' ? source.entries : {};
  out.entries = emptyEntries();
  ENTRY_SECTION_KEYS.forEach((key) => {
    out.entries[key] = Array.isArray(entries[key])
      ? entries[key].filter((item) => item && typeof item === 'object').map((item) => ({ ...item }))
      : [];
  });
  return out;
}

async function getProfile() {
  const data = await chrome.storage.local.get({ profile: DEFAULT_PROFILE });
  return normalizeProfile(data.profile);
}

async function saveProfile(profile) {
  const normalized = normalizeProfile(profile);
  normalized.updatedAt = new Date().toISOString();
  await chrome.storage.local.set({ profile: normalized });
  return normalized;
}

async function getSettings() {
  const data = await chrome.storage.local.get({ settings: DEFAULT_SETTINGS });
  const settings = { ...DEFAULT_SETTINGS, ...(data.settings || {}) };
  settings.aiModel = normalizeAiModel(settings.aiModel);
  if (settings.aiSessionOnly) {
    const session = await chrome.storage.session.get({ aiKey: '' });
    settings.aiKey = session.aiKey || '';
  }
  return settings;
}

async function saveSettings(settings) {
  const next = { ...DEFAULT_SETTINGS, ...(settings || {}) };
  next.aiModel = normalizeAiModel(next.aiModel);
  const localKey = next.aiSessionOnly ? '' : String(next.aiKey || '').trim();
  const sessionKey = next.aiSessionOnly ? String(next.aiKey || '').trim() : '';
  await chrome.storage.session.set({ aiKey: sessionKey });
  const toStore = { ...next, aiKey: localKey };
  await chrome.storage.local.set({ settings: toStore });
  return { ...next, aiKey: sessionKey || localKey };
}
