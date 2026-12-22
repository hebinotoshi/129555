// Data lives in words.csv and sentences.csv (edit/add rows there).
// words.csv: lesson,group,word,meaning
// sentences.csv: lesson,sentence,answer,japanese,wrong_answers (separate with |, optional)
let W=[],S=[];
function parseCSV(t){
  t=t.replace(/^\uFEFF/,"");const rows=[];let r=[],f="",q=false;
  for(let i=0;i<t.length;i++){const c=t[i];
    if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}
    else if(c=='"')q=true;
    else if(c==","){r.push(f);f=""}
    else if(c=="\n"||c=="\r"){if(c=="\r"&&t[i+1]=="\n")i++;r.push(f);f="";if(r.some(x=>x!==""))rows.push(r);r=[]}
    else f+=c}
  if(f!==""||r.length){r.push(f);rows.push(r)}
  const h=rows.shift();
  return rows.map(x=>Object.fromEntries(h.map((k,i)=>[k.trim(),(x[i]||"").trim()])));
}
const load=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(u);return r.text()}).then(parseCSV);
Promise.all([load("words.csv"),load("sentences.csv")]).then(([w,s])=>{
  W=w.map(r=>({l:+r.lesson,g:r.group,w:r.word,ja:r.meaning}));
  S=s.map(r=>({l:+r.lesson,s:r.sentence,a:r.answer,ja:r.japanese,o:r.wrong_answers}));
  main();
}).catch(e=>{document.querySelector("main").innerHTML="<p>Could not load the data files ("+e.message+"). Open the site through its web address, not as a local file.</p>"});

function main(){
const $=s=>document.querySelector(s);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const say=t=>{try{const u=new SpeechSynthesisUtterance(t.replace(/\(s\)/,""));u.lang="en-US";speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll("nav button,.panel").forEach(e=>e.classList.remove("on"));
  b.classList.add("on");$("#"+b.dataset.t).classList.add("on");
  $("#lsel").style.display=b.dataset.t=="words"?"none":""});

// Words
function showWords(){
  const q=$("#search").value.toLowerCase().trim();let h="",lastL=0,lastG="";
  W.filter(x=>!q||x.w.includes(q)||x.ja.includes(q)).forEach(x=>{
    if(x.l!=lastL){h+=`<h2>Lesson ${x.l}</h2>`;lastL=x.l;lastG=""}
    if(x.g!=lastG){h+=`<h3>${x.g}</h3>`;lastG=x.g}
    h+=`<div class="w" data-w="${x.w}"><b>${x.w}</b><span>${x.ja}</span></div>`});
  $("#wlist").innerHTML=h||"<p>No match.</p>";
  document.querySelectorAll(".w").forEach(e=>e.onclick=()=>say(e.dataset.w));
}
$("#search").oninput=showWords;showWords();

// Choose the word
const sel=$("#lesson");
sel.innerHTML='<option value="all">All lessons</option>'+[...new Set(S.map(x=>x.l))].map(l=>`<option value="${l}">${l==5?"Check test 1-4":"Lesson "+l}</option>`).join("");
const pool0=()=>S.filter(x=>sel.value=="all"||x.l==sel.value);
sel.onchange=()=>{cStart();oStart()};
let cOrd,ci,cScore;
function cStart(){cOrd=shuffle(pool0());ci=0;cScore=0;cShow()}
function cShow(){
  const box=$("#cbox");
  if(ci>=cOrd.length){box.innerHTML=`<div class="q">Score: ${cScore} / ${cOrd.length}</div><p><button class="btn" id="again">Try again</button></p>`;$("#again").onclick=cStart;return}
  const q=cOrd[ci];
  const pool=q.o?q.o.split("|"):shuffle(W.filter(x=>x.l==q.l&&x.w!==q.a&&x.w!=="detail(s)").map(x=>x.w)).slice(0,3);
  const opts=shuffle([q.a,...pool]);
  box.innerHTML=`<div class="prog">${ci+1} / ${cOrd.length}</div>
  <div class="q">${q.s.replace("___",'<span class="blank">&nbsp;</span>')}</div>
  <div class="opts">${opts.map(o=>`<button class="opt">${o}</button>`).join("")}</div>
  <div class="ja" id="cja"></div><p><button class="btn" id="next" style="display:none">Next</button></p>`;
  let done=false;
  box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
    if(done)return;done=true;
    const right=b.textContent===q.a;if(right)cScore++;
    b.classList.add(right?"ok":"ng");
    if(!right)box.querySelectorAll(".opt").forEach(o=>{if(o.textContent===q.a)o.classList.add("ok")});
    $("#cja").textContent=q.s.replace("___",q.a)+"  —  "+q.ja;
    $("#next").style.display="";say(q.s.replace("___",q.a));
  });
  $("#next").onclick=()=>{ci++;cShow()};
}
cStart();

// Choose the order
let oOrd,oi,oScore,picked,tiles;
function oStart(){oOrd=shuffle(pool0());oi=0;oScore=0;oShow()}
function oShow(){
  const box=$("#obox");
  if(oi>=oOrd.length){box.innerHTML=`<div class="q">Score: ${oScore} / ${oOrd.length}</div><p><button class="btn" id="again2">Try again</button></p>`;$("#again2").onclick=oStart;return}
  const q=oOrd[oi],full=q.s.replace("___",q.a),words=full.split(" ");
  tiles=shuffle(words.map((w,i)=>({w,i})));picked=[];let tried=false;
  box.innerHTML=`<div class="prog">${oi+1} / ${oOrd.length}</div><div class="ja" style="font-size:17px">${q.ja}</div>
  <div class="tiles ans" id="ans"></div><div class="tiles" id="pool"></div><div class="msg" id="msg"></div>
  <p><button class="btn" id="chk">Check</button> <button class="btn o" id="rst">Reset</button> <button class="btn" id="nx" style="display:none">Next</button></p>`;
  function draw(){
    $("#ans").innerHTML=picked.map((t,k)=>`<button class="tile" data-k="${k}">${t.w}</button>`).join("");
    $("#pool").innerHTML=tiles.filter(t=>!picked.includes(t)).map(t=>`<button class="tile" data-i="${t.i}">${t.w}</button>`).join("");
    $("#ans").querySelectorAll(".tile").forEach(e=>e.onclick=()=>{picked.splice(+e.dataset.k,1);draw()});
    $("#pool").querySelectorAll(".tile").forEach(e=>e.onclick=()=>{picked.push(tiles.find(t=>t.i==e.dataset.i));draw()});
  }
  draw();
  $("#rst").onclick=()=>{picked=[];draw();$("#msg").textContent=""};
  $("#chk").onclick=()=>{
    const ans=picked.map(t=>t.w).join(" "),m=$("#msg");
    if(picked.length<words.length){m.textContent="Use all the words.";return}
    if(ans===full){if(!tried)oScore++;m.textContent="Correct! ✓";m.style.color="var(--ok)";$("#chk").style.display="none";$("#nx").style.display="";say(full)}
    else{tried=true;m.textContent="Not quite. Try again.";m.style.color="var(--ng)"}
  };
  $("#nx").onclick=()=>{oi++;oShow()};
}
oStart();
}
