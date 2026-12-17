// ===== DATA: add new lessons here =====
// Words: l = lesson, g = group, w = word, ja = meaning
const W=[
{l:1,g:"生活で使う語",w:"aisle",ja:"(列車などの)通路"},{l:1,g:"生活で使う語",w:"closet",ja:"クローゼット"},{l:1,g:"生活で使う語",w:"clothes",ja:"服"},{l:1,g:"生活で使う語",w:"furniture",ja:"家具"},{l:1,g:"生活で使う語",w:"journey",ja:"旅行"},{l:1,g:"生活で使う語",w:"traffic",ja:"交通"},
{l:1,g:"人を表す語",w:"audience",ja:"聴衆"},{l:1,g:"人を表す語",w:"employee",ja:"従業員"},{l:1,g:"人を表す語",w:"owner",ja:"所有者"},{l:1,g:"人を表す語",w:"politician",ja:"政治家"},{l:1,g:"人を表す語",w:"president",ja:"社長"},{l:1,g:"人を表す語",w:"tourist",ja:"観光客"},
{l:1,g:"性質や状態を表す語",w:"beauty",ja:"美"},{l:1,g:"性質や状態を表す語",w:"courage",ja:"勇気"},{l:1,g:"性質や状態を表す語",w:"danger",ja:"危険"},{l:1,g:"性質や状態を表す語",w:"security",ja:"安全"},{l:1,g:"性質や状態を表す語",w:"sense",ja:"感覚"},{l:1,g:"性質や状態を表す語",w:"silence",ja:"静けさ"},
{l:1,g:"論文・議論で使われる語",w:"activity",ja:"活動"},{l:1,g:"論文・議論で使われる語",w:"condition",ja:"条件"},{l:1,g:"論文・議論で使われる語",w:"detail(s)",ja:"詳細"},{l:1,g:"論文・議論で使われる語",w:"purpose",ja:"目的"},{l:1,g:"論文・議論で使われる語",w:"theme",ja:"テーマ"},{l:1,g:"論文・議論で使われる語",w:"result",ja:"結果 (⇔ cause 原因)"},
{l:1,g:"人生・人間関係で使われる語",w:"attitude",ja:"態度"},{l:1,g:"人生・人間関係で使われる語",w:"experience",ja:"経験"},{l:1,g:"人生・人間関係で使われる語",w:"generation",ja:"世代"},{l:1,g:"人生・人間関係で使われる語",w:"pressure",ja:"圧力"},{l:1,g:"人生・人間関係で使われる語",w:"success",ja:"成功"},{l:1,g:"人生・人間関係で使われる語",w:"tradition",ja:"伝統"},
{l:1,g:"名詞の語尾 -ion/-tion",w:"decision",ja:"決定 (動 decide)"},{l:1,g:"名詞の語尾 -ion/-tion",w:"reservation",ja:"予約 (動 reserve)"},{l:1,g:"名詞の語尾 -ion/-tion",w:"suggestion",ja:"提案 (動 suggest)"},
{l:1,g:"名詞の語尾 -ment",w:"argument",ja:"議論 (動 argue)"},{l:1,g:"名詞の語尾 -ment",w:"payment",ja:"支払い (動 pay)"},
{l:1,g:"その他の名詞形",w:"choice",ja:"選択 (動 choose)"},{l:1,g:"その他の名詞形",w:"freedom",ja:"自由 (形 free)"},{l:1,g:"その他の名詞形",w:"knowledge",ja:"知識 (動 know)"}
];
// Sentences: ___ marks the blank, a = answer
const S=[
{l:1,s:"I washed my ___ and hung them outside.",a:"clothes",ja:"服を洗って外に干した。"},
{l:1,s:"Your coat is in the ___ by the door.",a:"closet",ja:"コートはドアのそばのクローゼットにあるよ。"},
{l:1,s:"We need new ___ for our living room.",a:"furniture",ja:"リビング用の新しい家具が必要だ。"},
{l:1,s:"The ___ to the mountain took three hours.",a:"journey",ja:"山への旅は3時間かかった。"},
{l:1,s:"There was a lot of ___ on the road, so we were late.",a:"traffic",ja:"道が混んでいて遅れた。"},
{l:1,s:"The singer thanked the ___ after the show.",a:"audience",ja:"歌手はショーのあと聴衆に感謝した。"},
{l:1,s:"The ___ visited the temple and took many photos.",a:"tourist",ja:"観光客は寺を訪れて写真をたくさん撮った。"},
{l:1,s:"My father is an ___ at a big company.",a:"employee",ja:"父は大会社の従業員だ。"},
{l:1,s:"The ___ of the shop is a kind old man.",a:"owner",ja:"その店の主人は親切なおじいさんだ。"},
{l:1,s:"The ___ of the company gave a speech to the workers.",a:"president",ja:"社長は従業員にスピーチをした。"},
{l:1,s:"The firefighter showed great ___ when he saved the boy.",a:"courage",ja:"消防士は少年を助けたとき大きな勇気を見せた。"},
{l:1,s:"The sign says there is ___ ahead, so be careful.",a:"danger",ja:"標識に前方危険とあるので気をつけて。"},
{l:1,s:"What is the ___ of this event?",a:"purpose",ja:"このイベントの目的は何ですか。"},
{l:1,s:"The ___ of the test was better than I expected.",a:"result",ja:"テストの結果は思ったより良かった。"},
{l:1,s:"Her good ___ helped her get along with everyone.",a:"attitude",ja:"彼女の良い態度のおかげでみんなと仲良くなれた。"},
{l:1,s:"Studying abroad was a great ___ for me.",a:"experience",ja:"留学は私にとって素晴らしい経験だった。"},
{l:1,s:"He felt a lot of ___ before the big game.",a:"pressure",ja:"彼は大事な試合の前に大きなプレッシャーを感じた。"},
{l:1,s:"Hard work leads to ___.",a:"success",ja:"努力は成功につながる。"},
{l:1,s:"It was a hard ___, but I chose to study abroad.",a:"decision",ja:"難しい決断だったが、留学を選んだ。"},
{l:1,s:"Thank you for your ___. Let's try your idea.",a:"suggestion",ja:"提案ありがとう。あなたの案を試そう。"}
];
// ===== APP =====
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
sel.innerHTML='<option value="all">All lessons</option>'+[...new Set(S.map(x=>x.l))].map(l=>`<option value="${l}">Lesson ${l}</option>`).join("");
const pool0=()=>S.filter(x=>sel.value=="all"||x.l==sel.value);
sel.onchange=()=>{cStart();oStart()};
let cOrd,ci,cScore;
function cStart(){cOrd=shuffle(pool0());ci=0;cScore=0;cShow()}
function cShow(){
  const box=$("#cbox");
  if(ci>=cOrd.length){box.innerHTML=`<div class="q">Score: ${cScore} / ${cOrd.length}</div><p><button class="btn" id="again">Try again</button></p>`;$("#again").onclick=cStart;return}
  const q=cOrd[ci];
  const pool=shuffle(W.map(x=>x.w).filter(w=>w!==q.a&&w!=="detail(s)")).slice(0,3);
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
