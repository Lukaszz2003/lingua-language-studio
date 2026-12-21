// Accept both supported call styles:
// make(..., answer, 'Explanation', { options: [...] })
// make(..., answer, { explanation: 'Explanation', options: [...] })
// This prevents options from being lost when a task uses the compact object form.
const make = (language, level, id, type, prompt, answer, explanationOrExtra, extra={}) => {
  const hasExtraObject = explanationOrExtra && typeof explanationOrExtra === 'object' && !Array.isArray(explanationOrExtra);
  const details = hasExtraObject ? explanationOrExtra : extra;
  const explanation = hasExtraObject
    ? (explanationOrExtra.explanation || '')
    : (typeof explanationOrExtra === 'string' ? explanationOrExtra : '');
  return {
    id:`${language}-${level}-${id}`, language, level, type, prompt, answer,
    explanation, ...details
  };
};

// Four deliberately level-specific tasks for every language/CEFR band.
const rows = {
  it: {
    A1: [
      make('it','A1','01','multiple','Scegli il saluto corretto per la sera.','Buonasera','“Buonasera” è il saluto usato la sera.',{options:['Buonasera','Arrivederci','Per favore','A domani']}),
      make('it','A1','02','fill','Completa: Mi ____ Beata.','chiamo','“Mi chiamo” means “My name is”.'),
      make('it','A1','03','multiple','Scegli l’articolo corretto: ____ casa è piccola.','La','“Casa” is feminine singular.',{options:['La','Il','Lo','Gli']}),
      make('it','A1','04','builder','Metti le parole nell’ordine corretto:','Abito a Roma','Italian uses “abitare a” for living in a city.',{words:['Roma','Abito','a']})
    ],
    A2: [
      make('it','A2','01','multiple','Ieri ____ al mercato e ho comprato della frutta.','sono andata','The passato prossimo of “andare” uses essere.',{options:['sono andata','ho andato','andavo','vado']}),
      make('it','A2','02','fill','Scusi, a che ora ____ il prossimo treno?','parte','“Partire” means to depart; “parte” is third-person singular.'),
      make('it','A2','03','multiple','Vorrei ____ tavolo per due, per favore.','un','“Tavolo” is masculine singular.',{options:['un','una','uno','dei']}),
      make('it','A2','04','builder','Metti le parole nell’ordine corretto:','Di solito faccio colazione alle sette','Adverbs of frequency usually precede the verb.',{words:['alle','Di','sette','solito','colazione','faccio']})
    ],
    B1: [
      make('it','B1','01','multiple','Se avessi più tempo, ____ un corso di fotografia.','frequenterei','This is a hypothetical period: imperfect subjunctive + conditional.',{options:['frequenterei','frequento','frequentavo','ho frequentato']}),
      make('it','B1','02','fill','Nonostante ____ stanco, è uscito con gli amici.','fosse','“Nonostante” can introduce the subjunctive.'),
      make('it','B1','03','multiple','Quale parola significa “reliable”?','affidabile','“Affidabile” describes someone or something dependable.',{options:['affidabile','casuale',' rumoroso','scaduto']}),
      make('it','B1','04','builder','Metti le parole nell’ordine corretto:','Avrei voluto saperlo prima','The conditional perfect expresses something one would have liked to happen.',{words:['prima','Avrei','saperlo','voluto']})
    ],
    B2: [
      make('it','B2','01','multiple','Quale connettivo introduce un contrasto formale?','Ciononostante','“Ciononostante” means “nevertheless”.',{options:['Ciononostante','Pertanto','Inoltre','Infatti']}),
      make('it','B2','02','fill','La proposta è interessante, ____ presenta alcuni rischi.','tuttavia','“Tuttavia” marks a contrast between two clauses.'),
      make('it','B2','03','multiple','Scegli la forma più naturale: È necessario che il progetto ____ sostenibile.','sia','After “è necessario che”, the subjunctive is expected.',{options:['sia','è','sarà','essere']}),
      make('it','B2','04','builder','Metti le parole nell’ordine corretto:','La decisione è stata presa all’unanimità','Passive construction with “essere” + past participle.',{words:['presa','all’unanimità','La','è','decisione','stata']})
    ],
    C1: [
      make('it','C1','01','multiple','In questo contesto, “prescindere da” significa:','non tenere conto di','The expression means to disregard or set something aside.',{options:['non tenere conto di','dipendere esclusivamente da','essere contrario a','trarre vantaggio da']}),
      make('it','C1','02','fill','La conclusione non è ____ dai dati disponibili.','suffragata','“Suffragata” means supported or substantiated by evidence.'),
      make('it','C1','03','multiple','Quale aggettivo indica qualcosa di “unambiguous”?','inequivocabile','“Inequivocabile” leaves no room for doubt.',{options:['inequivocabile','approssimativo','controverso','superfluo']}),
      make('it','C1','04','builder','Metti le parole nell’ordine corretto:','La questione merita un’analisi approfondita','“Meritare” takes a noun phrase; “approfondita” agrees with “analisi”.',{words:['approfondita','La','un’analisi','questione','merita']})
    ],
    C2: [
      make('it','C2','01','multiple','“Ancorché” introduce generalmente una proposizione di:','concessione','It is a formal conjunction meaning “although/even though”.',{options:['concessione','causa','conseguenza','fine']}),
      make('it','C2','02','fill','La sentenza ha valore ____ ai fini del ricorso.','dirimente','“Dirimente” describes something decisive in resolving an issue.'),
      make('it','C2','03','multiple','Quale sinonimo si avvicina maggiormente a “inoppugnabile”?','incontestabile','Both mean impossible to refute or challenge.',{options:['incontestabile','ipotetico','opinabile','provvisorio']}),
      make('it','C2','04','builder','Metti le parole nell’ordine corretto:','La tesi, per quanto suggestiva, resta controversa','The concessive phrase “per quanto” adds a nuanced qualification.',{words:['controversa','La','resta','tesi,','suggestiva,','per','quanto']})
    ]
  },
  en: {
    A1: [
      make('en','A1','01','multiple','Choose the correct greeting for the morning.','Good morning',{options:['Good morning','Good night','Goodbye','See you yesterday'],explanation:'“Good morning” is used before midday.'}),
      make('en','A1','02','fill','Complete: She ____ a student.','is','Use “is” with he, she and it.'),
      make('en','A1','03','multiple','Choose the plural of “child”.','children',{options:['childs','children','childes','childrens'],explanation:'“Children” is an irregular plural.'}),
      make('en','A1','04','builder','Put the words in the correct order:','I live in London',{words:['London','I','in','live'],explanation:'The basic English word order is subject + verb + place.'})
    ],
    A2: [
      make('en','A2','01','multiple','We ____ to the coast last weekend.','went',{options:['go','gone','went','have go'],explanation:'Use the past simple “went” for a finished time in the past.'}),
      make('en','A2','02','fill','There isn’t ____ milk left in the fridge.','much','“Milk” is uncountable, so use “much” in this negative sentence.'),
      make('en','A2','03','multiple','Choose the correct comparative: This route is ____ than the other one.','more convenient',{options:['convenienter','more convenient','most convenient','the convenient'],explanation:'Longer adjectives usually form the comparative with “more”.'}),
      make('en','A2','04','builder','Put the words in the correct order:','I have never tried sushi before',{words:['before','I','sushi','never','have','tried'],explanation:'The present perfect is formed with have + past participle.'})
    ],
    B1: [
      make('en','B1','01','multiple','If I ____ about the delay, I would have left later.','had known',{options:['knew','would know','had known','have known'],explanation:'This is a third conditional: if + past perfect, would have + past participle.'}),
      make('en','B1','02','fill','The report, ____ was published yesterday, contains new figures.','which','Use “which” for a non-defining relative clause about a thing.'),
      make('en','B1','03','multiple','Choose the closest meaning of “reliable”.','dependable',{options:['temporary','dependable','unlikely','careless'],explanation:'A reliable person or source can be trusted.'}),
      make('en','B1','04','builder','Put the words in the correct order:','I wish I had taken your advice',{words:['your','I','advice','had','wish','taken'],explanation:'“Wish” + past perfect expresses regret about the past.'})
    ],
    B2: [
      make('en','B2','01','multiple','Choose the best linker: The sample was small; ____, the findings are useful.','nevertheless',{options:['therefore','nevertheless','similarly','for instance'],explanation:'“Nevertheless” introduces a contrast or concession.'}),
      make('en','B2','02','fill','Rarely ____ such a convincing explanation.','have we heard','Negative adverbials at the beginning trigger subject–auxiliary inversion.'),
      make('en','B2','03','multiple','Which phrase is the most diplomatic?','I wonder if we could reconsider this point.',{options:['You are completely wrong.','I wonder if we could reconsider this point.','This makes no sense.','Change it immediately.'],explanation:'The modal “could” softens the suggestion.'}),
      make('en','B2','04','builder','Put the words in the correct order:','Had I known, I would have acted differently',{words:['differently','Had','I','acted','known,','would','have','I'],explanation:'Formal conditional inversion omits “if”.'})
    ],
    C1: [
      make('en','C1','01','multiple','In academic writing, “to undermine a claim” means to:','weaken its credibility',{options:['repeat it verbatim','weaken its credibility','prove it conclusively','make it more accessible'],explanation:'“Undermine” means to weaken gradually or indirectly.'}),
      make('en','C1','02','fill','The wording is deliberately ____ and could be interpreted in two ways.','ambiguous','“Ambiguous” means open to more than one interpretation.'),
      make('en','C1','03','multiple','Choose the most precise collocation.','compelling evidence',{options:['compelling evidence','convincingness evidence','strongly evidence','evidenceful case'],explanation:'“Compelling evidence” is a natural, high-level collocation.'}),
      make('en','C1','04','builder','Put the words in the correct order:','Little did she realise how consequential the decision was',{words:['the','Little','decision','did','how','she','consequential','realise','was'],explanation:'“Little did she realise” uses inversion for emphasis.'})
    ],
    C2: [
      make('en','C2','01','multiple','“Equivocal” most nearly means:','open to more than one interpretation',{options:['entirely unequivocal','open to more than one interpretation','unintentionally humorous','strictly chronological'],explanation:'“Equivocal” describes something ambiguous or deliberately non-committal.'}),
      make('en','C2','02','fill','The reform was presented as ____; in practice, its effects were irreversible.','ostensibly','“Ostensibly” means apparently or purportedly, often implying a contrast with reality.'),
      make('en','C2','03','multiple','Which adjective best describes a process that cannot be stopped or avoided?','inexorable',{options:['inadvertent','inexorable','intermittent','incongruous'],explanation:'“Inexorable” means impossible to prevent or stop.'}),
      make('en','C2','04','builder','Put the words in the correct order:','Be that as it may, the evidence remains inconclusive',{words:['inconclusive','Be','the','may,','as','it','that','evidence','remains'],explanation:'“Be that as it may” is a formal concessive expression.'})
    ]
  },
  es: {
    A1: [
      make('es','A1','01','multiple','¿Cómo se dice “thank you” en español?','Gracias',{options:['Gracias','Adiós','Perdón','Hasta luego'],explanation:'“Gracias” means “thank you”.'}),
      make('es','A1','02','fill','Yo ____ de Polonia.','soy','Use “ser” to describe origin or nationality.'),
      make('es','A1','03','multiple','Elige el artículo correcto: ____ libro es interesante.','El',{options:['La','El','Los','Unas'],explanation:'“Libro” is masculine singular.'}),
      make('es','A1','04','builder','Ordena las palabras:','Vivo en Madrid',{words:['Madrid','Vivo','en'],explanation:'The usual order is verb + preposition + place.'})
    ],
    A2: [
      make('es','A2','01','multiple','Ayer ____ una película muy divertida.','vi',{options:['veo','veré','vi','he ver'],explanation:'“Ayer” signals a completed past action; use the preterite.'}),
      make('es','A2','02','fill','¿Puedes decirme dónde ____ la estación?','está','Use “estar” for location.'),
      make('es','A2','03','multiple','Quiero ____ habitación para dos noches.','una',{options:['un','una','unos','el'],explanation:'“Habitación” is feminine singular.'}),
      make('es','A2','04','builder','Ordena las palabras:','Normalmente desayuno a las ocho',{words:['a','ocho','Normalmente','desayuno','las'],explanation:'Frequency adverbs commonly come before the verb.'})
    ],
    B1: [
      make('es','B1','01','multiple','Si tuviera más tiempo, ____ otro idioma.','aprendería',{options:['aprendo','aprendería','aprendí','he aprendido'],explanation:'The imperfect subjunctive in the if-clause pairs with the conditional.'}),
      make('es','B1','02','fill','Aunque ____ tarde, terminaremos el proyecto.','sea','“Aunque” can take the subjunctive when the situation is uncertain.'),
      make('es','B1','03','multiple','¿Qué significa “aprovechar una oportunidad”?','make the most of an opportunity',{options:['miss an opportunity','make the most of an opportunity','cancel an appointment','change the subject'],explanation:'“Aprovechar” means to make good use of something.'}),
      make('es','B1','04','builder','Ordena las palabras:','Me habría gustado saberlo antes',{words:['antes','Me','saberlo','habría','gustado'],explanation:'The conditional perfect expresses an unrealised past wish.'})
    ],
    B2: [
      make('es','B2','01','multiple','Elige el conector de contraste más adecuado: No estaba de acuerdo; ____, respetó la decisión.','sin embargo',{options:['por lo tanto','sin embargo','además','por ejemplo'],explanation:'“Sin embargo” means “however/nevertheless”.'}),
      make('es','B2','02','fill','Es fundamental que todos ____ conscientes del impacto.','sean','“Es fundamental que” is followed by the subjunctive.'),
      make('es','B2','03','multiple','¿Qué significa “planteamiento” en un texto argumentativo?','approach or framing of an issue',{options:['approach or framing of an issue','a final conclusion only','a spelling mistake','a personal possession'],explanation:'“Planteamiento” refers to the way an issue or proposal is presented.'}),
      make('es','B2','04','builder','Ordena las palabras:','De haberlo sabido, habría actuado de otra manera',{words:['otra','De','manera','haberlo','habría','sabido,','actuado','de'],explanation:'“De haberlo sabido” is a formal alternative to “si lo hubiera sabido”.'})
    ],
    C1: [
      make('es','C1','01','multiple','“Matizar una afirmación” significa:','introducir precisiones o reservas',{options:['repetirla literalmente','introducir precisiones o reservas','rechazarla sin argumentos','simplificarla por completo'],explanation:'“Matizar” adds nuance or qualification.'}),
      make('es','C1','02','fill','No podemos ____ de los antecedentes históricos.','prescindir','“Prescindir de” means to do without or disregard.'),
      make('es','C1','03','multiple','¿Cuál es el sinónimo más cercano de “inequívoco”?','claro e indudable',{options:['ambiguo','provisional','claro e indudable','irrelevante'],explanation:'“Inequívoco” means clear and not open to doubt.'}),
      make('es','C1','04','builder','Ordena las palabras:','La medida, lejos de resolver el problema, lo agravó',{words:['lo','La','agravó','medida,','el','de','lejos','resolver','problema,'],explanation:'“Lejos de” introduces an outcome contrary to expectation.'})
    ],
    C2: [
      make('es','C2','01','multiple','“Fehaciente” describe algo que es:','fidedigno y demostrable',{options:['fidedigno y demostrable','meramente hipotético','difícil de percibir','irrelevante para el caso'],explanation:'“Fehaciente” means reliable and capable of proving something.'}),
      make('es','C2','02','fill','La causa última del fenómeno permanece ____ en el debate.','subyacente','“Subyacente” means underlying or existing beneath the surface.'),
      make('es','C2','03','multiple','“Inconmensurable” significa:','tan grande que no puede medirse',{options:['fácil de cuantificar','tan grande que no puede medirse','carente de importancia','idéntico a otro'],explanation:'“Inconmensurable” means immeasurable or beyond comparison.'}),
      make('es','C2','04','builder','Ordena las palabras:','Aun cuando la premisa sea plausible, la inferencia no es concluyente',{words:['concluyente','Aun','la','no','premisa','cuando','sea','plausible,','inferencia','es','la'],explanation:'The concessive “aun cuando” introduces a qualification.'})
    ]
  }
};

export const FALLBACK = Object.fromEntries(Object.entries(rows).map(([language, levels]) => [
  language, Object.values(levels).flat()
]));

export function normalizeExercise(exercise) {
  if (!exercise || !['it','en','es'].includes(exercise.language) || !['A1','A2','B1','B2','C1','C2'].includes(exercise.level)) return null;
  if (!['multiple','match','fill','builder','truefalse','translation','register'].includes(exercise.type)) return null;
  if (typeof exercise.prompt !== 'string' || typeof exercise.answer !== 'string' || typeof exercise.explanation !== 'string') return null;
  if (['multiple','match','truefalse','register'].includes(exercise.type) && (!Array.isArray(exercise.options) || exercise.options.length < 2)) return null;
  if (exercise.type === 'builder' && (!Array.isArray(exercise.words) || !exercise.words.length)) return null;
  return {...exercise, source:exercise.source || 'live API'};
}
