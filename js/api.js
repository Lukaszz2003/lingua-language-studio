import { FALLBACK, normalizeExercise } from './exercises.js';

const CACHE_PREFIX = 'lingua-api-cache-v2:';
const TTL = 6 * 60 * 60 * 1000;
const TIMEOUT = 7000;
const safeJson = async response => {
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
};

const LIVE_TERMS = {
  en: {
    A1:['apple','family','morning'], A2:['journey','neighbour','carefully'],
    B1:['reliable','achievement','although'], B2:['substantial','nevertheless','outcome'],
    C1:['ambiguous','undermine','compelling'], C2:['equivocal','inexorable','ostensible']
  },
  it: {
    A1:['buongiorno','grazie','acqua'], A2:['biglietto','stazione','colazione'],
    B1:['affidabile','occasionale','raggiungere'], B2:['ciononostante','sostenibile','consapevole'],
    C1:['prescindere','inequivocabile','consolidare'], C2:['ancorché','dirimente','inoppugnabile']
  },
  es: {
    A1:['hola','gracias','casa'], A2:['billete','desayuno','alrededor'],
    B1:['lograr','aunque','aprovechar'], B2:['sin embargo','planteamiento','desempeño'],
    C1:['prescindir','inequívoco','matizar'], C2:['inconmensurable','fehaciente','subyacente']
  }
};

function readCache(key) {
  try {
    const item = JSON.parse(localStorage.getItem(CACHE_PREFIX + key));
    if (item && Date.now() - item.savedAt < TTL && Array.isArray(item.data)) return item.data;
  } catch {}
  return null;
}
function writeCache(key, data) {
  try { localStorage.setItem(CACHE_PREFIX + key, JSON.stringify({savedAt:Date.now(),data})); } catch {}
}
async function fetchJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT);
  try { return await safeJson(await fetch(url, {signal:controller.signal, headers:{Accept:'application/json'}})); }
  finally { clearTimeout(timer); }
}

async function fetchEnglishTask(word, language, level) {
  const data = await fetchJson(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
  const entry = data?.[0];
  const definition = entry?.meanings?.flatMap(m => m.definitions || []).find(d => d.definition)?.definition;
  if (!definition) return null;
  return normalizeExercise({
    id:`api-dict-${language}-${level}-${word}`, language, level, type:'multiple',
    prompt:`Choose the best meaning of “${word}”.`,
    options:[definition, 'A word with the opposite meaning', 'A type of punctuation', 'A form of greeting'],
    answer:definition,
    explanation:`DictionaryAPI definition: ${definition}`,
    source:'live API'
  });
}

async function fetchTranslationTask(word, language, level) {
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(word)}&langpair=${language}%7Cen`;
  const data = await fetchJson(url);
  const translation = data?.responseData?.translatedText?.trim();
  if (!translation || translation.toLowerCase() === word.toLowerCase() || translation.length > 100) return null;
  const label = language === 'it' ? 'Italian' : 'Spanish';
  return normalizeExercise({
    id:`api-translation-${language}-${level}-${encodeURIComponent(word)}`, language, level, type:'multiple',
    prompt:`What is the closest English translation of “${word}” (${label})?`,
    options:[translation, 'A different grammatical tense', 'A negative expression', 'A place name'],
    answer:translation,
    explanation:'Translation supplied by MyMemory. Machine translations can vary with context.',
    source:'live API'
  });
}

async function fetchLive(language, level, forceRefresh) {
  const key = `${language}:${level}`;
  if (!forceRefresh) {
    const cached = readCache(key);
    if (cached?.length) return {items:cached,source:'cache'};
  }
  const terms = LIVE_TERMS[language]?.[level] || [];
  const attempts = terms.map(term => language === 'en'
    ? fetchEnglishTask(term, language, level)
    : fetchTranslationTask(term, language, level));
  const settled = await Promise.allSettled(attempts);
  const items = settled.filter(x => x.status === 'fulfilled' && x.value).map(x => x.value);
  if (items.length) writeCache(key, items);
  return {items,source:items.length ? 'live API' : 'fallback'};
}

export async function getExercises(language, level, forceRefresh=false) {
  const curated = (FALLBACK[language] || []).filter(item => item.level === level);
  let live = {items:[],source:'fallback'};
  try { live = await fetchLive(language, level, forceRefresh); } catch {}
  // Keep the curated curriculum first; one or two live tasks supplement it.
  const uniqueLive = live.items.filter(item => !curated.some(base => base.id === item.id));
  const items = [...curated, ...uniqueLive].slice(0, 6);
  return {items:items.map(item => ({...item})),source:uniqueLive.length ? live.source : 'fallback'};
}
