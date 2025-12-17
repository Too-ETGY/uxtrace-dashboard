const page_level = [
  'beranda',
  'simulasi',
  'testimoni',
  'berita',
  'profil-kur',
  'faq',
  'login',
  'register',
  'forgot-password',
  'dashboard',
  'submission',
  'profile',
  'reset-password',
  'new-success-page',
  'verify-page',
  'penyaluran-page',
];

const button_level = [
  "login",
  "register",
  "apply_kur",
  "logout",
  "next",
  "save",
  "send_email",
  "update_password",
];

export const COLORS = {
  blue: '#4A90E2',
  red: '#E74C3C',
  orange: '#F39C12',
  lightBlue: '#3498DB',
  green: '#2ECC71',
  purple: '#9B59B6',
  gray: '#95A5A6',
};

const eventConfigs = {
  'kur-page-enter': {
    keyField: 'page_name',
    categories: page_level,
  },
  'kur-page-stay': {
    keyField: 'page_name',
    categories: page_level,
  },
  'kur-page-slide': {
    keyField: 'page_name',
    categories: page_level,
  },
  'kur-button-show': {
    keyField: 'button_name',
    categories: button_level,
  },
  'kur-button-click': {
    keyField: 'button_name',
    categories: button_level,
  },
  'kur-confirm-value': {
    keyField: 'page_name',
    categories: page_level,
  },
  'kur-confirm-result': {
    keyField: 'button_name',
    categories: button_level,
  },
} as const;


export type EventType = keyof typeof eventConfigs;

export default eventConfigs;