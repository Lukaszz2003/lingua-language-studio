import { getExercises } from "./api.js";
import { LEVELS, LEVEL_ORDER, LEVEL_DESCRIPTIONS } from "./levels.js";

const $ = (id) => document.getElementById(id);
const root = document.documentElement;
const state = {
  language:"it", level:"A1", exercises:[], index:0, selected:null, built:[], checked:false,
  completed:0, sessionCompleted:0, sessionTarget:4, correct:0, streak:0, xp:{A1:0,A2:0,B1:0,B2:0,C1:0,C2:0}, mistakes:[], sessionSeen:new Set()
};
const normalize = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/[¿¡.,!?;:]/g,"").replace(/\s+/g," ");
const typeLabels = {multiple:"MULTIPLE CHOICE",match:"WORD MATCHING",fill:"FILL IN THE BLANK",builder:"SENTENCE BUILDER",truefalse:"TRUE / FALSE",translation:"TRANSLATION CHECK",register:"REGISTER & TONE"};
const levelNames = {A1:"FOUNDATION",A2:"EVERYDAY",B1:"INTERMEDIATE",B2:"NUANCE",C1:"ADVANCED",C2:"MASTERY"};

function applyLanguage(language) {
  state.language=language; root.dataset.language=language;
  document.querySelectorAll(".language-option").forEach(btn=>btn.classList.toggle("selected",btn.dataset.language===language));
  loadExercises();
}
function applyTheme(theme) {
  root.dataset.theme=theme; localStorage.setItem("lingua-theme",theme);
  $("theme-icon").textContent=theme==="dark"?"☀":"☾";
}
function initTheme() {
  const saved=localStorage.getItem("lingua-theme");
  applyTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
}
function updateSource(source) {
  const live=source==="live API" || source==="cache";
  $("source-status").innerHTML=`<span class="status-dot ${live?"live":""}"></span><span>${live?"Live free API":"Local fallback set"}</span>`;
}
async function loadExercises(force=false) {
  $("refresh-button").disabled=true;
  $("refresh-button").innerHTML="<span>↻</span> Loading…";
  const result=await getExercises(state.language,state.level,force);
  state.exercises=result.items; state.sessionTarget=result.items.length; state.sessionCompleted=0; state.index=0; state.selected=null; state.built=[]; state.checked=false;
  updateSource(result.source); renderExercise(); updateStats();
  $("refresh-button").disabled=false; $("refresh-button").innerHTML="<span>↻</span> Refresh exercises";
}
function current(){return state.exercises[state.index % state.exercises.length];}
function renderExercise() {
  const card=$("exercise-card");
  card.style.animation="none";
  void card.offsetWidth;
  card.style.animation="softPop .42s ease both";
  const ex=current(); if(!ex)return;
  state.selected=null;state.built=[];state.checked=false;
  $("task-type").textContent=typeLabels[ex.type]||"PRACTICE";
  $("level-tag").textContent=`${ex.level} · ${levelNames[ex.level]}`;
  $("question-kicker").textContent=({multiple:"SELECT THE BEST ANSWER",match:"CONNECT WORD AND MEANING",fill:"COMPLETE THE SENTENCE",builder:"BUILD THE SENTENCE",truefalse:"CHECK YOUR UNDERSTANDING",translation:"VERIFY THE TRANSLATION",register:"IDENTIFY THE REGISTER"})[ex.type]||"YOUR TASK";
  $("question-text").textContent=ex.prompt;
  $("question-sub").textContent=ex.type==="builder"?"Tap the words in the correct order.":ex.type==="fill"?"Type your answer below.": "Take your time. Accuracy comes before speed.";
  $("speak-button").hidden=!("speechSynthesis" in window);
  $("answer-area").innerHTML=""; $("feedback").hidden=true;
  $("exercise-hint").textContent="Choose or enter your answer to continue.";
  $("check-button").textContent="Check answer →"; $("check-button").disabled=true;
  $("session-count").textContent=`${String(state.index+1).padStart(2,"0")} — ${String(state.exercises.length).padStart(2,"0")}`;
  if(["multiple","match","truefalse","register"].includes(ex.type)) renderOptions(ex);
  else if(ex.type==="builder") renderBuilder(ex);
  else renderInput(ex);
}
function renderOptions(ex) {
  const area=$("answer-area");
  ex.options.forEach((option,i)=>{
    const button=document.createElement("button");button.className="answer-option";button.type="button";
    button.innerHTML=`<span class="option-key">${String.fromCharCode(65+i)}</span><span></span>`;
    button.querySelector("span:last-child").textContent=option;
    button.addEventListener("click",()=>{if(state.checked)return;state.selected=option;area.querySelectorAll(".answer-option").forEach(b=>b.classList.toggle("selected",b===button));$("check-button").disabled=false;});
    area.append(button);
  });
}
function renderInput(ex) {
  const input=document.createElement("input");input.className="text-answer";input.type="text";input.autocomplete="off";
  input.placeholder=ex.inputLabel||"Type your answer…";input.setAttribute("aria-label","Your answer");
  input.addEventListener("input",()=>{state.selected=input.value;$("check-button").disabled=!input.value.trim();});
  input.addEventListener("keydown",e=>{if(e.key==="Enter"&&!$("check-button").disabled)checkAnswer();});
  $("answer-area").append(input);input.focus();
}
function renderBuilder(ex) {
  const built=document.createElement("div");built.className="built-sentence";built.setAttribute("aria-label","Your sentence");
  const bank=document.createElement("div");bank.className="word-bank";
  ex.words.forEach((word,i)=>{
    const button=document.createElement("button");button.className="word-chip";button.textContent=word;button.type="button";
    button.addEventListener("click",()=>{if(state.checked||state.built.includes(i))return;state.built.push(i);button.classList.add("used");renderBuilt();});
    bank.append(button);
  });
  const reset=document.createElement("button");reset.className="text-button";reset.textContent="Clear sentence";reset.type="button";
  reset.addEventListener("click",()=>{state.built=[];bank.querySelectorAll(".word-chip").forEach(b=>b.classList.remove("used"));renderBuilt();});
  function renderBuilt(){built.innerHTML="";state.built.forEach(i=>{const chip=document.createElement("span");chip.className="word-chip";chip.textContent=ex.words[i];built.append(chip);});state.selected=state.built.map(i=>ex.words[i]).join(" ");$("check-button").disabled=!state.built.length;}
  $("answer-area").append(built,bank,reset);
}
function checkAnswer() {
  if(state.checked)return;
  const ex=current();const user=state.selected??"";
  const isCorrect=normalize(user)===normalize(ex.answer);
  state.checked=true;state.completed++;state.sessionCompleted++;state.sessionSeen.add(ex.id);
  if(isCorrect){state.correct++;state.xp[ex.level]=(state.xp[ex.level]||0)+10;}
  else if(!state.mistakes.some(m=>m.id===ex.id)){state.mistakes.unshift({...ex,userAnswer:user});}
  const feedback=$("feedback");feedback.hidden=false;feedback.className=`feedback ${isCorrect?"good":"bad"}`;
  feedback.textContent=isCorrect?`Correct. +10 XP. ${ex.explanation}`:`Not quite. Correct answer: ${ex.answer}. ${ex.explanation}`;
  $("exercise-hint").textContent=isCorrect?"Good work — keep your momentum.":"This one is saved to your review list.";
  $("check-button").disabled=false;$("check-button").textContent="Next exercise →";
  $("answer-area").querySelectorAll("button,input").forEach(el=>el.disabled=true);
  if(ex.options){$("answer-area").querySelectorAll(".answer-option").forEach(btn=>{const value=btn.querySelector("span:last-child").textContent;if(normalize(value)===normalize(ex.answer))btn.classList.add("correct");else if(normalize(value)===normalize(user)&&!isCorrect)btn.classList.add("incorrect");});}
  renderMistakes();updateStats();
}
function nextExercise() {
  if(!state.checked){return;}
  if(state.sessionCompleted>=state.sessionTarget){$("question-kicker").textContent="SESSION COMPLETE";$("question-text").textContent="A little progress adds up."; $("question-sub").textContent=`You completed ${state.sessionCompleted} exercises and earned ${state.correct*10} XP.`;$("answer-area").innerHTML="";$("feedback").hidden=true;$("check-button").disabled=true;$("check-button").textContent="Session complete";return;}
  state.index=(state.index+1)%state.exercises.length;
  // Rotate through the full local curriculum at the selected level/language.
  renderExercise();
}
function updateStats() {
  const accuracy=state.completed?Math.round(state.correct/state.completed*100):null;
  $("accuracy-value").innerHTML=`${accuracy===null?"—":accuracy}<small>${accuracy===null?"":"%"}</small>`;
  $("accuracy-top").textContent=`${accuracy===null?"—":accuracy+"%"} accuracy`;
  $("completed-value").textContent=`${state.sessionCompleted} / ${state.sessionTarget}`;$("session-completed").textContent=state.sessionCompleted;
  $("hero-progress-bar").style.width=`${Math.min(100,state.sessionCompleted/Math.max(1,state.sessionTarget)*100)}%`;
  $("xp-value").textContent=`${Object.values(state.xp).reduce((a,b)=>a+b,0)} XP`;
  $("streak-value").innerHTML=`${state.streak} <small>days</small>`;$("streak-top").textContent=`${state.streak} day streak`;
  $("review-count").textContent=state.mistakes.length;
}
function renderMistakes() {
  $("mistake-total").textContent=`${state.mistakes.length} ${state.mistakes.length===1?"item":"items"}`;
  if(!state.mistakes.length){$("mistakes-panel").innerHTML='<div class="empty-state"><span>✓</span><strong>Nothing to review yet.</strong><p>Incorrect answers will appear here so you can revisit them.</p></div>';return;}
  $("mistakes-panel").innerHTML="";
  state.mistakes.forEach(m=>{
    const row=document.createElement("div");row.className="mistake-item";
    const copy=document.createElement("div"),title=document.createElement("strong"),sub=document.createElement("small");
    title.textContent=m.prompt;sub.textContent=`${m.level} · Your answer: ${m.userAnswer||"—"} · Correct: ${m.answer}`;
    copy.append(title,sub);const btn=document.createElement("button");btn.textContent="Practice again";
    btn.addEventListener("click",()=>{state.level=m.level;$("level-select").value=m.level;state.exercises=[m];state.sessionTarget=1;state.sessionCompleted=0;state.index=0;renderExercise();$("practice").scrollIntoView({behavior:"smooth"});});
    row.append(copy,btn);$("mistakes-panel").append(row);
  });
}
function renderLevels() {
  $("level-list").innerHTML="";
  LEVEL_ORDER.forEach((level,i)=>{
    const row=document.createElement("div");row.style.animationDelay=`${i*55}ms`;row.className=`level-row ${state.level===level?"current":""} ${state.xp[level]>0?"done":""}`;
    row.innerHTML=`<span class="level-bullet">${state.xp[level]>0?"✓":level}</span><span>${level} · ${LEVELS[level].label}</span>`;
    $("level-list").append(row);
  });
  $("level-progress-label").textContent=`${LEVEL_ORDER.indexOf(state.level)+1} / 6`;
}
function speak() {
  if(!("speechSynthesis" in window))return;
  const utterance=new SpeechSynthesisUtterance(current().prompt);
  utterance.lang=({it:"it-IT",en:"en-US",es:"es-ES"})[state.language];
  speechSynthesis.cancel();speechSynthesis.speak(utterance);
}
$("language-switch");document.querySelectorAll(".language-option").forEach(btn=>btn.addEventListener("click",()=>applyLanguage(btn.dataset.language)));
$("level-select").addEventListener("change",e=>{state.level=e.target.value;renderLevels();loadExercises();});
$("theme-toggle").addEventListener("click",()=>applyTheme(root.dataset.theme==="dark"?"light":"dark"));
$("refresh-button").addEventListener("click",()=>loadExercises(true));
$("check-button").addEventListener("click",()=>state.checked?nextExercise():checkAnswer());
$("skip-button").addEventListener("click",()=>{state.index=(state.index+1)%state.exercises.length;renderExercise();});
$("speak-button").addEventListener("click",speak);
$("today-label").textContent=new Intl.DateTimeFormat("en",{weekday:"long",month:"short",day:"numeric"}).format(new Date()).toUpperCase();
initTheme();renderLevels();renderMistakes();loadExercises();
