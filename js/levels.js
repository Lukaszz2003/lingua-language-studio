export const LEVELS = {
  A1: { label: "Beginner", focus: "Survival basics", types: ["multiple", "fill", "match", "multiple"] },
  A2: { label: "Elementary", focus: "Everyday routines", types: ["fill", "builder", "truefalse", "multiple"] },
  B1: { label: "Intermediate", focus: "Connected speech", types: ["multiple", "fill", "translation", "truefalse"] },
  B2: { label: "Upper-intermediate", focus: "Nuance & idioms", types: ["fill", "register", "multiple", "builder"] },
  C1: { label: "Advanced", focus: "Precision & rhetoric", types: ["multiple", "fill", "register", "translation"] },
  C2: { label: "Mastery", focus: "Near-native command", types: ["multiple", "fill", "translation", "register"] }
};
export const LEVEL_ORDER = Object.keys(LEVELS);
export const LEVEL_DESCRIPTIONS = {
  A1:"Greetings, core vocabulary and essential grammar.",
  A2:"Present-tense routines, prepositions and sentence building.",
  B1:"Context, grammar accuracy and short translations.",
  B2:"Idioms, collocations and register awareness.",
  C1:"Semantic precision, connectors and advanced structures.",
  C2:"Rhetorical nuance, subtle distinctions and mastery."
};
