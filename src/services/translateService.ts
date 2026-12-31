
const cache = new Map<string, string>();

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
] as const;

export type LangCode = (typeof SUPPORTED_LANGUAGES)[number]['code'];

export async function translateText(text: string, targetLang: LangCode): Promise<string> {
  if (!text || targetLang === 'en') return text;

  const key = `${targetLang}:${text}`;
  if (cache.has(key)) return cache.get(key)!;

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    const data = await res.json();
    const translated = data?.[0]?.map((item: any) => item[0]).join('') || text;
    cache.set(key, translated);
    return translated;
  } catch {
    return text; // Internet lekapothe original English text chupistundi
  }
}
