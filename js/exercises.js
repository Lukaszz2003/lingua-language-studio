// Curated offline set. Every exercise follows the same normalized schema.
const make = (id, language, level, type, prompt, options, answer, explanation, extra={}) =>
  ({id,language,level,type,prompt,options,answer,explanation,source:"fallback",...extra});

export const FALLBACK = {
  it: [
    make("it-a1-1","it","A1","multiple","Come si dice “hello” in italiano?",["Arrivederci","Ciao","Grazie","Per favore"],"Ciao","“Ciao” is an informal greeting and farewell."),
    make("it-a1-2","it","A1","fill","Completa: ___ libro è interessante.",[],"Il","“Libro” is masculine singular, so it takes “il”.",{inputLabel:"Type the missing article"}),
    make("it-a1-3","it","A1","match","What does “acqua” mean?",["Bread","Water","House","Night"],"Water","“Acqua” means water."),
    make("it-a1-4","it","A1","truefalse","“Buongiorno” is a polite daytime greeting.",["True","False"],"True","It is commonly used from the morning through the afternoon."),
    make("it-a2-1","it","A2","builder","Build the sentence: “I work every day.”",["lavoro","ogni","giorno","io"],"Io lavoro ogni giorno","Italian often omits subject pronouns, but this order is correct.",{words:["lavoro","ogni","giorno","io"]}),
    make("it-b1-1","it","B1","multiple","Choose a synonym for “veloce” in this context: un treno veloce.",["rapido","lento","pesante","lontano"],"rapido","“Rapido” is a close synonym of “veloce”."),
    make("it-b2-1","it","B2","fill","Completa l’espressione: prendere una ___ decisione.",[],"decisione","“Prendere una decisione” is the standard collocation.",{inputLabel:"Complete the phrase"}),
    make("it-c1-1","it","C1","register","Which phrase is more formal in a business email?",["Ciao, come va?","Gentile Signora,","Ehi!","Ci sentiamo!"],"Gentile Signora,","A formal salutation is appropriate in professional correspondence."),
    make("it-c2-1","it","C2","multiple","Choose the connector expressing concession: “___ fosse tardi, continuò a lavorare.”",["Benché","Perché","Dunque","Infatti"],"Benché","“Benché” introduces a concessive subordinate clause and takes the subjunctive.")
  ],
  en: [
    make("en-a1-1","en","A1","multiple","Choose the correct greeting for the morning.",["Good night","Good morning","Good evening","Goodbye"],"Good morning","“Good morning” is used when greeting someone in the morning."),
    make("en-a1-2","en","A1","fill","Complete: She ___ a student.",[],"is","The third-person singular form of “to be” is “is”.",{inputLabel:"Type the missing word"}),
    make("en-a1-3","en","A1","match","What does “quiet” mean?",["Making little noise","Very expensive","Full of people","Extremely fast"],"Making little noise","“Quiet” describes something with little or no noise."),
    make("en-a1-4","en","A1","truefalse","“Please” makes a request more polite.",["True","False"],"True","“Please” is a common politeness marker."),
    make("en-a2-1","en","A2","builder","Build the sentence: “She usually takes the bus.”",["usually","the bus","takes","She"],"She usually takes the bus","Adverbs of frequency usually come before the main verb.",{words:["usually","the bus","takes","She"]}),
    make("en-b1-1","en","B1","multiple","Choose the closest synonym for “reliable”.",["Dependable","Temporary","Unusual","Careless"],"Dependable","“Dependable” means that someone or something can be trusted."),
    make("en-b2-1","en","B2","fill","Complete the collocation: to ___ a conclusion.",[],"draw","The natural collocation is “draw a conclusion”.",{inputLabel:"Complete the collocation"}),
    make("en-c1-1","en","C1","register","Which opening is most appropriate in a formal letter?",["Hey there,","Dear Dr Morgan,","Hiya,","What's up?"],"Dear Dr Morgan,","Use a title and surname in a formal letter when appropriate."),
    make("en-c2-1","en","C2","multiple","Choose the best connector: “The proposal is ambitious; ___, it is achievable.”",["nevertheless","moreover","therefore","similarly"],"nevertheless","“Nevertheless” signals contrast or concession.")
  ],
  es: [
    make("es-a1-1","es","A1","multiple","¿Cómo se dice “thank you” en español?",["Por favor","Gracias","Adiós","Perdón"],"Gracias","“Gracias” means thank you."),
    make("es-a1-2","es","A1","fill","Completa: Yo ___ estudiante.",[],"soy","Use “ser” for identity: yo soy.",{inputLabel:"Escribe la palabra que falta"}),
    make("es-a1-3","es","A1","match","What does “perro” mean?",["Cat","Dog","Bird","Fish"],"Dog","“Perro” means dog."),
    make("es-a1-4","es","A1","truefalse","“Buenas tardes” is used in the afternoon.",["True","False"],"True","It is a standard afternoon greeting."),
    make("es-a2-1","es","A2","builder","Build the sentence: “I live in Madrid.”",["Madrid","en","Vivo","yo"],"Yo vivo en Madrid","The subject pronoun can be omitted, but this order is correct.",{words:["Madrid","en","Vivo","yo"]}),
    make("es-b1-1","es","B1","multiple","Elige un sinónimo de “contento”.",["Feliz","Enfadado","Cansado","Lejano"],"Feliz","“Feliz” is a close synonym of “contento”."),
    make("es-b2-1","es","B2","fill","Completa: echar de ___.",[],"menos","“Echar de menos” means to miss someone or something.",{inputLabel:"Completa la expresión"}),
    make("es-c1-1","es","C1","register","¿Qué saludo es más formal para un correo profesional?",["¡Hola!","Estimado señor García:","¿Qué pasa?","Buenas, tío"],"Estimado señor García:","This is a conventional formal salutation."),
    make("es-c2-1","es","C2","multiple","Elige el conector concesivo: “___ llovía, salimos a caminar.”",["Aunque","Por eso","Además","Entonces"],"Aunque","“Aunque” introduces a concessive clause.")
  ]
};

export function normalizeExercise(raw) {
  const required = ["id","language","level","type","prompt","options","answer","explanation","source"];
  for (const key of required) if (!(key in raw)) throw new Error(`Exercise missing ${key}`);
  return raw;
}
