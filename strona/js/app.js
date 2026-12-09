/* ---------- Fiszki ---------- */

const DECKS=[["all","Wszystkie"],["k1","Kolos 1"],["z2","Zestaw 2"],["todo","Do powtórki"]];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let known=store.get("fiszki-known",{}), deck="all", order=[], i=0, flipped=false;
const $=id=>document.getElementById(id);
function build(){order=CARDS.map((c,x)=>x).filter(x=>deck==="all"||(deck==="todo"?!known[x]:CARDS[x][0]===deck));i=0;render()}
function render(){
  document.querySelectorAll("#decks .chip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.d===deck));
  const done=order.filter(x=>known[x]).length;
  $("known").textContent=`umiem ${done}/${order.length}`;
  $("prog").style.width=order.length?(done/order.length*100)+"%":"0";
  if(!order.length){$("tag").textContent="";$("q").textContent="Brak kart – wszystko umiesz 🎉";$("a").hidden=true;$("hint").hidden=true;$("pos").textContent="";return}
  const c=CARDS[order[i]];
  $("pos").textContent=`karta ${i+1} z ${order.length}`;
  $("tag").textContent=c[1]+(known[order[i]]?" (umiem)":"");
  $("q").innerHTML=texLine(c[2]);$("a").innerHTML=c[3].split("\n").map(l=>'<span class="ln">'+texLine(l)+"</span>").join("")
    +(LEGEND[order[i]]?'<span class="legend"><span class="lg-t">Oznaczenia</span>'+LEGEND[order[i]].split(" · ").map(x=>'<span class="lg-entry">'+texLine(x)+"</span>").join("")+"</span>":"");
  $("a").hidden=!flipped;$("hint").hidden=flipped;
}
/* Zamienia tekst z $..$ / $$..$$ / **..** na HTML z wzorami KaTeX */
function esc(s){return s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]))}
function k(t,d){try{return window.katex?katex.renderToString(t,{displayMode:d,throwOnError:false}):esc(t)}catch(e){return esc(t)}}
function texLine(s){
  const out=[];let last=0;const re=/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;let m;
  while((m=re.exec(s))){out.push(esc(s.slice(last,m.index)).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>"));
    out.push(m[1]!==undefined?k(m[1],true):k(m[2],false));last=re.lastIndex}
  out.push(esc(s.slice(last)).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>"));return out.join("");
}
function go(d){if(!order.length)return;i=(i+d+order.length)%order.length;flipped=false;render()}
function mark(v){if(!order.length)return;const id=order[i];if(v)known[id]=1;else delete known[id];store.set("fiszki-known",known);
  if(deck==="todo"&&v){order.splice(i,1);if(i>=order.length)i=0;flipped=false;render()}else go(1)}
DECKS.forEach(([d,l])=>{const b=document.createElement("button");b.className="chip";b.type="button";b.dataset.d=d;b.textContent=l;
  b.onclick=()=>{deck=d;flipped=false;build()};$("decks").appendChild(b)});
function flip(){
  if(order.length){flipped=!flipped;render()}
}
$("card").onclick=flip;
$("next").onclick=()=>go(1);$("prev").onclick=()=>go(-1);
let resetArmed=null;
$("reset").onclick=()=>{const b=$("reset");
  if(!resetArmed){b.textContent="Na pewno? Kliknij jeszcze raz";b.classList.add("armed");
    resetArmed=setTimeout(()=>{resetArmed=null;b.textContent="↺ Resetuj postęp";b.classList.remove("armed")},4000);return}
  clearTimeout(resetArmed);resetArmed=null;known={};store.set("fiszki-known",known);
  b.textContent="Postęp wyzerowany";b.classList.remove("armed");setTimeout(()=>b.textContent="↺ Resetuj postęp",2000);
  flipped=false;build()};
$("good").onclick=()=>mark(true);$("again").onclick=()=>mark(false);
$("shuffle").onclick=()=>{for(let k=order.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[order[k],order[j]]=[order[j],order[k]]}i=0;flipped=false;render()};
document.addEventListener("keydown",e=>{if(view!=="fiszki")return;if(e.target.closest&&e.target.closest("button")&&e.key===" ")return;
  if(e.key===" "){e.preventDefault();flip()}else if(e.key==="ArrowRight")go(1);else if(e.key==="ArrowLeft")go(-1);
  else if(e.key==="1")mark(false);else if(e.key==="2")mark(true)});
build();

/* ---------- Notatki (markdown + KaTeX + callouty + wykresy) ---------- */
/* Kolory wzorów: jaśniejsze w ciemnym motywie, ciemniejsze w jasnym (żeby był dobry kontrast) */
const SOFT_DARK={orange:"#f2a65a",darkorange:"#eba062",royalblue:"#8ab8ff",teal:"#5fd0c0",crimson:"#ff8f8f",purple:"#c4a3ff",green:"#7fd99a",mediumvioletred:"#f08cc8",gray:"#a9b8cc"};
const SOFT_LIGHT={orange:"#c2410c",darkorange:"#b45309",royalblue:"#1d5fe0",teal:"#0f766e",crimson:"#b91c1c",purple:"#7c3aed",green:"#15803d",mediumvioletred:"#a21caf",gray:"#475569"};
const isDark=()=>{const t=document.documentElement.dataset.theme;return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches};
const NOTES=[["k1","Ściąga – kolos 1"],["k2","Ściąga – kolos 2"],["z1","Zestaw 1 – rozwiązania"],["z2","Zestaw 2 – rozwiązania"]];
let notesData=null, noteSel=store.get("fiszki-note","k1"), mermaidReady=false, chartId=0;
function mdToHtml(src){
  const PAL=isDark()?SOFT_DARK:SOFT_LIGHT;
  src=src.replace(/\\color\{([a-z]+)\}/g,(m,c)=>PAL[c]?"\\color{"+PAL[c]+"}":m);
  const math=[];
  // chroń bloki kodu przed wycinaniem matmy
  const code=[];src=src.replace(/```[\s\S]*?```/g,m=>{code.push(m);return "\u0000C"+(code.length-1)+"\u0000"});
  src=src.replace(/\$\$([\s\S]+?)\$\$/g,(m,t)=>{math.push([t,true]);return "\u0000M"+(math.length-1)+"\u0000"});
  src=src.replace(/\$([^$\n]+?)\$/g,(m,t)=>{math.push([t,false]);return "\u0000M"+(math.length-1)+"\u0000"});
  src=src.replace(/\u0000C(\d+)\u0000/g,(m,n)=>code[n]);
  let html=marked.parse(src,{gfm:true,breaks:false});
  html=html.replace(/\u0000M(\d+)\u0000/g,(m,n)=>{const[t,d]=math[n];
    try{return katex.renderToString(t,{displayMode:d,throwOnError:false})}catch(e){return t}});
  return html;
}
function enhance(root){
  root.querySelectorAll("table").forEach(t=>{
    const heads=[...t.querySelectorAll("thead th")].map(th=>th.textContent.trim());
    // podpisy kolumn do widoku „kart” na telefonie
    t.querySelectorAll("tbody tr").forEach(tr=>[...tr.children].forEach((td,i)=>td.dataset.label=heads[i]||""));
    if(heads[heads.length-1]==="Oznaczenia")t.classList.add("legend-tbl");
    const w=document.createElement("div");w.className="tbl";t.replaceWith(w);w.appendChild(t)});
  root.querySelectorAll("blockquote").forEach(bq=>{const p=bq.querySelector("p");if(!p)return;
    const m=p.innerHTML.match(/^\[!(\w+)\]([^\n<]*)(?:\n|<br>)?/);if(!m)return;
    const type=m[1].toLowerCase(), label=m[2].trim()||({tip:"Wskazówka",info:"Info",warning:"Uwaga",success:"Sprawdzenie",example:"Przykład"}[type]||type);
    p.innerHTML=p.innerHTML.slice(m[0].length);if(!p.textContent.trim()&&!p.querySelector(".katex"))p.remove();
    bq.classList.add("callout",type);const t=document.createElement("div");t.className="ct";t.textContent=label;bq.prepend(t)});
  const charts=[...root.querySelectorAll("pre code.language-mermaid")];
  let live=0;
  charts.forEach(c=>{
    const title=(c.textContent.match(/title "([^"]*)"/)||[])[1]||"", ch=window.chartForTitle&&chartForTitle(title);
    if(ch){c.parentElement.replaceWith(makeChart(ch,texLine));live++;return}
    const d=document.createElement("div");d.className="mermaid";d.textContent=c.textContent.replace(/^%%\{.*\}%%\n/m,"");c.parentElement.replaceWith(d)});
  if(live)requestAnimationFrame(redrawAllCharts);
  charts.splice(0,charts.length,...root.querySelectorAll(".mermaid"));
  if(charts.length)loadLibrary("mermaid").then(() => {
    if(!window.mermaid || !root.querySelector(".mermaid"))return;
    if(!mermaidReady){const v=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
      mermaid.initialize({startOnLoad:false,theme:"base",themeVariables:{fontFamily:v("--serif"),
        xyChart:{backgroundColor:v("--surface"),titleColor:v("--fg"),xAxisLabelColor:v("--muted"),yAxisLabelColor:v("--muted"),
          xAxisTitleColor:v("--muted"),yAxisTitleColor:v("--muted"),xAxisLineColor:v("--line"),yAxisLineColor:v("--line"),
          xAxisTickColor:v("--line"),yAxisTickColor:v("--line"),plotColorPalette:v("--accent")}}});mermaidReady=true}
    mermaid.run({nodes:root.querySelectorAll(".mermaid")}).catch(()=>{});
  });
}
const LIBRARIES={
  marked:"https://cdnjs.cloudflare.com/ajax/libs/marked/12.0.2/marked.min.js",
  katex:"https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js",
  mermaid:"https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js"
};
const loadingLibs={};
function loadLibrary(name){
  if(!loadingLibs[name])loadingLibs[name]=new Promise(resolve=>{
    const script=document.createElement("script");script.src=LIBRARIES[name];
    script.onload=script.onerror=()=>resolve();document.head.append(script);
  });
  return loadingLibs[name];
}
async function loadNotes(){
  if(notesData)return notesData;
  try{const r=await fetch("data/notes.json");notesData=await r.json()}catch(e){notesData={}}
  return notesData;
}
const SOURCE_NOTES={k1:"do kolosa1.md",k2:"do kolosa2.md",z1:"zestaw 1.md",z2:"zestaw 2.md",wz:"karta wzorów.md"};
function noteLink(key, container){
  const link=document.createElement("a");
  link.href="../materialy/"+encodeURIComponent(SOURCE_NOTES[key]);link.textContent="Otwórz plik Markdown";
  container.append(link);
}
async function showDocument(key, el, stillCurrent = () => true){
  const data=await loadNotes();
  if(data[key])await Promise.all([loadLibrary("marked"),loadLibrary("katex")]);
  if(!stillCurrent())return false;
  if(data[key] && window.marked && window.katex){
    el.innerHTML=mdToHtml(data[key]);enhance(el);return true;
  }
  el.replaceChildren();
  if(data[key]){
    const fallback=document.createElement("pre");fallback.textContent=data[key];el.append(fallback);
  }else{
    const notice=document.createElement("p");notice.textContent="Podgląd notatek wymaga uruchomienia strony przez lokalny serwer. Możesz też otworzyć plik źródłowy.";el.append(notice);
  }
  noteLink(key, el);
  return true;
}
async function showNote(k){
  noteSel=k;store.set("fiszki-note",k);
  document.querySelectorAll("#notesel .chip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.d===k));
  return showDocument(k,$("notes"),()=>noteSel===k);
}
NOTES.forEach(([d,l])=>{const b=document.createElement("button");b.className="chip";b.type="button";b.dataset.d=d;b.textContent=l;
  b.onclick=()=>showNote(d);$("notesel").appendChild(b)});
let wzoryDone=false;
async function showWzory(){if(!wzoryDone)wzoryDone=await showDocument("wz",$("wzory"))}

/* ---------- Panele ---------- */
let view="nauka", notesShown=false, redrawCharts=null, currentLesson=null;
const LIBRARY_VIEWS=["materialy","notatki","wzory","wykresy"];
const VIEWS=["nauka","fiszki","kolokwium",...LIBRARY_VIEWS];
const completed=store.get("fizyka-lessons-done", {});
const setCurrent=(link, value)=>value?link.setAttribute("aria-current","page"):link.removeAttribute("aria-current");
$("skip-to-main").onclick=event=>{event.preventDefault();$("main").focus()};
function route(){
  const [page,topic]=location.hash.slice(1).split("/");
  if(page==="nauka" && topic===STUDY_ARCHIVE.id){
    location.replace(STUDY_ARCHIVE.href);
    return;
  }
  const previous=view;
  view=VIEWS.includes(page)?page:"nauka";
  const library=LIBRARY_VIEWS.includes(view);
  document.querySelectorAll(".tab").forEach(t=>setCurrent(t,t.dataset.v===(library?"materialy":view)));
  document.querySelectorAll("[data-lib]").forEach(t=>setCurrent(t,t.dataset.lib===view));
  $("library-nav").hidden=!library;
  VIEWS.forEach(v=>$("v-"+v).hidden=v!==view);
  if(view!==previous)window.scrollTo(0,0);
  if(view==="nauka"){
    const selected=LESSONS.find(item=>item.id===topic)?.id ?? LESSONS[0].id;
    if(selected!==currentLesson || previous!==view){
      renderStudy(selected,completed,state=>store.set("fizyka-lessons-done",state),Boolean(currentLesson&&topic));
      currentLesson=selected;
    }
  }
  if(view==="kolokwium"){
    initQuiz();
    if(topic && !$("quiz-setup").hidden && LESSONS.some(lesson=>lesson.id===topic))$("quiz-topic").value=topic;
  }
  if(view==="fiszki")loadLibrary("katex").then(()=>{if(view==="fiszki")render()});
  if(view==="notatki"&&!notesShown){notesShown=true;showNote(noteSel)}
  if(view==="wzory")showWzory();
  if(view==="wykresy"&&!redrawCharts)redrawCharts=buildCharts($("charts"),texLine);
  requestAnimationFrame(redrawAllCharts);
}
addEventListener("hashchange",route);route();
