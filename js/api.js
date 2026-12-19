import { FALLBACK, normalizeExercise } from "./exercises.js";

const CACHE_PREFIX = "lingua-api-cache-v1:";
const TTL = 1000 * 60 * 60 * 8;
const safeJson = async (response) => { if (!response.ok) throw new Error(`HTTP ${response.status}`); return response.json(); };

function readCache(key) {
  try {
    const item = JSON.parse(localStorage.getItem(CACHE_PREFIX + key));
    if (item && Date.now() - item.savedAt < TTL) return item.data;
  } catch {}
  return null;
}
function writeCache(key, data) {
  try { localStorage.setItem(CACHE_PREFIX + key, JSON.stringify({savedAt:Date.now(),data})); } catch {}
}

// APIs are supplementary: public endpoints do not provide a complete CEFR curriculum.
// We only promote live content after validating it; curated fallback content remains available.
async function fetchLive(language, level) {
  const cacheKey = `${language}:${level}`;
  const cached = readCache(cacheKey);
  if (cached?.length) return {items:cached,source:"cache"};

  const jobs = [];
  if (language === "en") {
    jobs.push(fetch("https://api.dictionaryapi.dev/api/v2/entries/en/hello").then(safeJson).then(data => {
      const entry = data?.[0], meaning = entry?.meanings?.[0]?.definitions?.[0]?.definition;
      if (!entry || !meaning) return null;
      return normalizeExercise({id:`live-dict-${Date.now()}`,language,level,type:"multiple",prompt:"What is the meaning of “hello”?",options:["A greeting used when meeting someone","A way to say goodbye","A formal apology","A question about time"],answer:"A greeting used when meeting someone",explanation:meaning,source:"live API"});
    }));
    jobs.push(fetch("https://api.datamuse.com/words?rel_syn=happy&max=8").then(safeJson).then(words => {
      const choices = words.slice(0,4).map(x=>x.word);
      if (choices.length < 3) return null;
      const answer = choices[0];
      return normalizeExercise({id:`live-datamuse-${Date.now()}`,language,level,type:"multiple",prompt:"Choose a synonym for “happy”.",options:[...choices],answer,explanation:"Datamuse supplied related words; check the nuance in context.",source:"live API"});
    }));
  }
  // MyMemory is keyless but has strict rate limits and may return imperfect translations.
  const phrase = language === "it" ? "Good morning" : language === "es" ? "Good morning" : null;
  if (phrase) {
    const target = language === "it" ? "it" : "es";
    jobs.push(fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(phrase)}&langpair=en%7C${target}`).then(safeJson).then(data => {
      const translated = data?.responseData?.translatedText;
      if (!translated || translated.toLowerCase() === phrase.toLowerCase() || translated.length > 50) return null;
      return normalizeExercise({id:`live-translation-${Date.now()}`,language,level,type:"multiple",prompt:`How do you say “Good morning” in ${language === "it" ? "Italian" : "Spanish"}?`,options:[translated,"Goodbye","Thank you","Please"],answer:translated,explanation:"Machine translation result. Confirm regional usage when nuance matters.",source:"live API"});
    }));
  }
  const settled = await Promise.allSettled(jobs);
  const items = settled.filter(x=>x.status==="fulfilled" && x.value).map(x=>x.value);
  if (items.length) { writeCache(cacheKey,items); return {items,source:"live API"}; }
  throw new Error("No validated live exercises available");
}

export async function getExercises(language, level, forceRefresh=false) {
  const fallback = FALLBACK[language].filter(x=>x.level===level);
  if (!forceRefresh) {
    try {
      const live = await fetchLive(language,level);
      if (live.items.length) return {items:[...live.items,...fallback].slice(0,4),source:live.source};
    } catch {}
  } else {
    try {
      localStorage.removeItem(CACHE_PREFIX + `${language}:${level}`);
      const live = await fetchLive(language,level);
      if (live.items.length) return {items:[...live.items,...fallback].slice(0,4),source:live.source};
    } catch {}
  }
  const safeFallback = fallback.length ? fallback : FALLBACK[language].slice(0,4);
  return {items:safeFallback.slice(0,4).map(x=>({...x,source:"fallback"})),source:"fallback"};
}
