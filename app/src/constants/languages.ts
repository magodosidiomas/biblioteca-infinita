export interface LanguageItem {
  id: string;
  name: string;
  flag: string;
  count?: number;
  active: boolean;
}

export interface PresetCatalogItem {
  id: string;
  name: string;
  flag: string;
}

export const PRESET_CATALOG: PresetCatalogItem[] = [
  { id: "korean", name: "Coreano", flag: "🇰🇷" },
  { id: "chinese", name: "Mandarim", flag: "🇨🇳" },
  { id: "dutch", name: "Holandês", flag: "🇳🇱" },
  { id: "swedish", name: "Sueco", flag: "🇸🇪" },
  { id: "norwegian", name: "Norueguês", flag: "🇳🇴" },
  { id: "danish", name: "Dinamarquês", flag: "🇩🇰" },
  { id: "finnish", name: "Finlandês", flag: "🇫🇮" },
  { id: "turkish", name: "Turco", flag: "🇹🇷" },
  { id: "greek", name: "Grego", flag: "🇬🇷" },
  { id: "hebrew", name: "Hebraico", flag: "🇮🇱" },
  { id: "hindi", name: "Hindi", flag: "🇮🇳" },
  { id: "vietnamese", name: "Vietnamita", flag: "🇻🇳" },
  { id: "thai", name: "Tailandês", flag: "🇹🇭" },
  { id: "indonesian", name: "Indonésio", flag: "🇮🇩" },
  { id: "czech", name: "Tcheco", flag: "🇨🇿" },
  { id: "hungarian", name: "Húngaro", flag: "🇭🇺" },
  { id: "romanian", name: "Romeno", flag: "🇷🇴" },
  { id: "catalan", name: "Catalão", flag: "🏴󠁥󠁳󠁣󠁴󠁿" },
  { id: "croatian", name: "Croata", flag: "🇭🇷" },
  { id: "esperanto", name: "Esperanto", flag: "🟢" }
];

export const INITIAL_LANGS: LanguageItem[] = [
  {
    "id": "english",
    "name": "Inglês",
    "flag": "🇺🇸",
    "active": true
  },
  {
    "id": "german",
    "name": "Alemão",
    "flag": "🇩🇪",
    "active": true
  },
  {
    "id": "french",
    "name": "Francês",
    "flag": "🇫🇷",
    "active": true
  },
  {
    "id": "italian",
    "name": "Italiano",
    "flag": "🇮🇹",
    "active": true
  },
  {
    "id": "spanish",
    "name": "Espanhol",
    "flag": "🇪🇸",
    "active": true
  },
  {
    "id": "japanese",
    "name": "Japonês",
    "flag": "🇯🇵",
    "active": false
  },
  {
    "id": "portuguese",
    "name": "Português",
    "flag": "🇧🇷",
    "active": false
  },
  {
    "id": "russian",
    "name": "Russo",
    "flag": "🇷🇺",
    "active": true
  },
  {
    "id": "polish",
    "name": "Polonês",
    "flag": "🇵🇱",
    "active": false
  },
  {
    "id": "ukrainian",
    "name": "Ucraniano",
    "flag": "🇺🇦",
    "active": false
  },
  {
    "id": "arabic",
    "name": "Árabe",
    "flag": "🇸🇦",
    "active": false
  },
  {
    "id": "latin",
    "name": "Latim",
    "flag": "🏛️",
    "active": false
  },
  {
    "id": "korean",
    "name": "Coreano",
    "flag": "🇰🇷",
    "active": false
  },
  {
    "id": "chinese",
    "name": "Mandarim",
    "flag": "🇨🇳",
    "active": false
  },
  {
    "id": "dutch",
    "name": "Holandês",
    "flag": "🇳🇱",
    "active": false
  },
  {
    "id": "swedish",
    "name": "Sueco",
    "flag": "🇸🇪",
    "active": false
  },
  {
    "id": "norwegian",
    "name": "Norueguês",
    "flag": "🇳🇴",
    "active": false
  },
  {
    "id": "danish",
    "name": "Dinamarquês",
    "flag": "🇩🇰",
    "active": false
  },
  {
    "id": "finnish",
    "name": "Finlandês",
    "flag": "🇫🇮",
    "active": false
  },
  {
    "id": "turkish",
    "name": "Turco",
    "flag": "🇹🇷",
    "active": false
  },
  {
    "id": "greek",
    "name": "Grego",
    "flag": "🇬🇷",
    "active": false
  },
  {
    "id": "hebrew",
    "name": "Hebraico",
    "flag": "🇮🇱",
    "active": false
  },
  {
    "id": "hindi",
    "name": "Hindi",
    "flag": "🇮🇳",
    "active": false
  },
  {
    "id": "vietnamese",
    "name": "Vietnamita",
    "flag": "🇻🇳",
    "active": false
  },
  {
    "id": "thai",
    "name": "Tailandês",
    "flag": "🇹🇭",
    "active": false
  },
  {
    "id": "indonesian",
    "name": "Indonésio",
    "flag": "🇮🇩",
    "active": false
  },
  {
    "id": "czech",
    "name": "Tcheco",
    "flag": "🇨🇿",
    "active": false
  },
  {
    "id": "hungarian",
    "name": "Húngaro",
    "flag": "🇭🇺",
    "active": false
  },
  {
    "id": "romanian",
    "name": "Romeno",
    "flag": "🇷🇴",
    "active": false
  }
];

export function mergeWithInitialLangs(saved: LanguageItem[] | null | undefined): LanguageItem[] {
  if (!Array.isArray(saved) || saved.length === 0) return INITIAL_LANGS;
  const savedMap = new Map(saved.map((l) => [l.id, l]));
  const result = [...saved];
  for (const init of INITIAL_LANGS) {
    if (!savedMap.has(init.id)) {
      result.push(init);
    }
  }
  return result;
}

export const LANG_STORAGE_KEY = 'immersion_admin_languages_v1';
export const SELECTED_LANG_KEY = 'immersion_selected_language_v1';

export const LANGUAGE_CODES: Record<string, string> = {
  english: 'EN',
  italian: 'IT',
  french: 'FR',
  spanish: 'ES',
  german: 'DE',
  japanese: 'JA',
  portuguese: 'PT',
  russian: 'RU',
  polish: 'PL',
  ukrainian: 'UK',
  arabic: 'AR',
  latin: 'LA',
  korean: 'KO',
  chinese: 'ZH',
  dutch: 'NL',
  swedish: 'SV',
  norwegian: 'NO',
  danish: 'DA',
  finnish: 'FI',
  turkish: 'TR',
  greek: 'EL',
  hebrew: 'HE',
  hindi: 'HI',
  vietnamese: 'VI',
  thai: 'TH',
  indonesian: 'ID',
  czech: 'CS',
  hungarian: 'HU',
  romanian: 'RO',
  catalan: 'CA',
  croatian: 'HR',
  esperanto: 'EO',
};

export function getLanguageCode(id: string): string {
  if (!id) return '';
  return LANGUAGE_CODES[id.toLowerCase()] || id.slice(0, 2).toUpperCase();
}

export const LANG_LABELS: Record<string, string> = {
  english: 'Inglês',
  german: 'Alemão',
  french: 'Francês',
  spanish: 'Espanhol',
  italian: 'Italiano',
  russian: 'Russo',
  japanese: 'Japonês',
  portuguese: 'Português',
  polish: 'Polonês',
  ukrainian: 'Ucraniano',
  arabic: 'Árabe',
  latin: 'Latim',
  korean: 'Coreano',
  chinese: 'Mandarim',
  dutch: 'Holandês',
  swedish: 'Sueco',
  norwegian: 'Norueguês',
  danish: 'Dinamarquês',
  finnish: 'Finlandês',
  turkish: 'Turco',
  greek: 'Grego',
  hebrew: 'Hebraico',
  hindi: 'Hindi',
  vietnamese: 'Vietnamita',
  thai: 'Tailandês',
  indonesian: 'Indonésio',
  czech: 'Tcheco',
  hungarian: 'Húngaro',
  romanian: 'Romeno',
};

export const LABEL_TO_KEY: Record<string, string> = Object.fromEntries(
  Object.entries(LANG_LABELS).flatMap(([k, v]) => [
    [k, k],
    [v.toLowerCase(), k],
    [v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), k],
  ])
);

export function normalizeLangKey(raw?: string | null, fallback = 'english'): string {
  if (!raw) return fallback;
  const clean = raw.toLowerCase().trim();
  const ascii = clean.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return LABEL_TO_KEY[clean] || LABEL_TO_KEY[ascii] || clean;
}

export function inferPlatformFromUrl(url: string, explicitPlatform?: string | null): string {
  if (explicitPlatform && explicitPlatform.trim()) return explicitPlatform.trim();
  const u = (url || '').toLowerCase();
  if (u.includes('youtube.com') || u.includes('youtu.be')) return 'YouTube';
  if (u.includes('disneyplus.com')) return 'Disney+';
  if (u.includes('primevideo.com') || u.includes('amazon.com')) return 'Prime Video';
  if (u.includes('tv.apple.com')) return 'Apple TV+';
  if (u.includes('max.com') || u.includes('hbomax.com')) return 'Max';
  return 'Netflix';
}

