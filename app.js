/* ═══ 2026 SEASON CONFIG ═══ */
var SEASON="2026";
var GAMES=17;
var MNAMES=["Swaggy","G$","Gainzy","Rippe"];
var PICK={"Swaggy":1,"G$":2,"Gainzy":3,"Rippe":4};
/* Rosters listed in draft-round order (round 1 → round 8) — from the NFL 2026 TL sheet */
var ROSTERS=[
 ["Rams","Chiefs","Eagles","49ers","Steelers","Commanders","Panthers","Browns"],
 ["Ravens","Lions","Bengals","Packers","Vikings","Giants","Falcons","Jets"],
 ["Broncos","Patriots","Texans","Cowboys","Colts","Saints","Raiders","Titans"],
 ["Seahawks","Bills","Chargers","Bears","Jaguars","Buccaneers","Dolphins","Cardinals"]
];
var CHAMPS={reg:"Rippe",sb:"Rippe",sbTeam:"Seahawks"};
var DRAFT_DATE="September 1, 2026";

/* Week 5 snapshot, Oct 13, 2026. Used only until a complete 2026 payload has been saved. */
/* [W, L, T, PF, PA, STREAK] */
var BASE={
"49ers":[5,0,0,154,93,"W5"],"Vikings":[5,0,0,109,64,"W5"],"Chiefs":[4,0,0,118,77,"W4"],"Ravens":[4,1,0,146,119,"W3"],
"Jaguars":[4,1,0,123,70,"W3"],"Bills":[4,1,0,164,141,"W1"],"Giants":[3,1,1,109,106,""],"Packers":[3,2,0,104,112,"W2"],
"Patriots":[3,2,0,110,94,"W2"],"Broncos":[3,2,0,97,111,"W1"],"Lions":[3,2,0,164,148,"W1"],"Bears":[3,2,0,119,96,"L1"],
"Raiders":[3,2,0,132,129,"L2"],"Browns":[3,2,0,93,112,"L1"],"Seahawks":[3,2,0,134,105,"L1"],"Steelers":[3,2,0,111,109,"W1"],
"Bengals":[3,2,0,128,109,"W1"],"Panthers":[2,2,0,121,109,"W1"],"Rams":[2,3,0,119,120,"L1"],"Falcons":[2,3,0,119,122,"L1"],
"Jets":[2,3,0,93,96,"W1"],"Eagles":[2,3,0,92,112,"L3"],"Cowboys":[2,3,0,138,136,"L1"],"Colts":[2,3,0,124,138,"L1"],
"Commanders":[1,3,1,115,149,""],"Texans":[1,4,0,110,112,"W1"],"Buccaneers":[1,4,0,100,112,"W1"],"Saints":[1,4,0,118,151,"L3"],
"Cardinals":[1,4,0,108,162,"L4"],"Dolphins":[0,5,0,70,132,"L5"],"Chargers":[0,5,0,84,129,"L5"],"Titans":[0,5,0,58,109,"L5"]
};
var BASE_DATE="Oct 13, 2026";
var ESPN_URL="https://site.api.espn.com/apis/v2/sports/football/nfl/standings?season=2026&seasontype=2";
var CACHE_KEY="nfltl-2026-standings-v1";
/* ESPN's 2026 regular-season window ends 2027-01-13T07:59Z. Week 18 is Jan 10, 2027. */
var REG_SEASON_END=Date.parse("2027-01-13T07:59:00Z");
var REFRESH_MS=300000;

var ABBR={"Cardinals":"ARI","Falcons":"ATL","Ravens":"BAL","Bills":"BUF","Panthers":"CAR","Bears":"CHI","Bengals":"CIN","Browns":"CLE","Cowboys":"DAL","Broncos":"DEN","Lions":"DET","Packers":"GB","Texans":"HOU","Colts":"IND","Jaguars":"JAX","Chiefs":"KC","Raiders":"LV","Chargers":"LAC","Rams":"LAR","Dolphins":"MIA","Vikings":"MIN","Patriots":"NE","Saints":"NO","Giants":"NYG","Jets":"NYJ","Eagles":"PHI","Steelers":"PIT","49ers":"SF","Seahawks":"SEA","Buccaneers":"TB","Titans":"TEN","Commanders":"WSH"};
var BY_ABBR={};Object.keys(ABBR).forEach(function(k){BY_ABBR[ABBR[k]]=k});BY_ABBR.WAS="Commanders";
function logoSrc(abbr){return abbr?"https://a.espncdn.com/combiner/i?img=/i/teamlogos/nfl/500/"+String(abbr).toLowerCase()+".png&w=40&h=40":""}
function logo(t){return logoSrc(ABBR[t])}
/* Letters are the ones assigned for these managers, not initials of the nicknames on the page.
   G$ is Gallup, Gainzy is Schoen, Swaggy is Nick, Rippe is R.
   Rippe matches the NBA crest: lavender #C4B5E8, letter #1A1408.
   text is the AA color for his name on a light background. */
var CREST={
 "G$":{letter:"G",fill:"#000000",ink:"#A5ACAF"},
 "Rippe":{letter:"R",fill:"#C4B5E8",ink:"#1A1408",text:"#6B4FB3"},
 "Gainzy":{letter:"S",fill:"#D3BC8D",ink:"#1A1A1A"},
 "Swaggy":{letter:"T",fill:"#FB4F14",ink:"#1A1A1A"}
};
function lightName(name,fallback){var c=CREST[name];return c&&c.text?c.text:fallback}
var SCORE_URL="https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?season=2026&seasontype=2";

var DIVS=[
{name:"AFC East",conf:"AFC",teams:["Bills","Dolphins","Patriots","Jets"]},
{name:"NFC East",conf:"NFC",teams:["Cowboys","Giants","Eagles","Commanders"]},
{name:"AFC North",conf:"AFC",teams:["Ravens","Bengals","Browns","Steelers"]},
{name:"NFC North",conf:"NFC",teams:["Bears","Lions","Packers","Vikings"]},
{name:"AFC South",conf:"AFC",teams:["Texans","Colts","Jaguars","Titans"]},
{name:"NFC South",conf:"NFC",teams:["Falcons","Panthers","Saints","Buccaneers"]},
{name:"AFC West",conf:"AFC",teams:["Broncos","Chiefs","Raiders","Chargers"]},
{name:"NFC West",conf:"NFC",teams:["Cardinals","Rams","49ers","Seahawks"]}
];

/* ═══ 2025 ARCHIVE — FINAL (NFL 2025 TL sheet) ═══ */
var HIST={season:"2025",mgrs:[
{name:"Rippe",tw:83,teams:[["Broncos",14],["Seahawks",14],["Jaguars",13],["Bills",12],["49ers",12],["Texans",12],["Raiders",3],["Titans",3]]},
{name:"Swaggy",tw:72,teams:[["Patriots",14],["Rams",12],["Eagles",11],["Chargers",11],["Packers",9],["Colts",8],["Giants",4],["Cardinals",3]]},
{name:"G$",tw:60,teams:[["Steelers",10],["Vikings",9],["Falcons",8],["Panthers",8],["Dolphins",7],["Chiefs",6],["Bengals",6],["Saints",6]]},
{name:"Gainzy",tw:56,teams:[["Bears",11],["Lions",9],["Ravens",8],["Buccaneers",8],["Cowboys",7],["Commanders",5],["Browns",5],["Jets",3]]}
]};

/* Turf green + pigskin brown */
var N="#0E3B22",O="#7C4A21",TAN="#E2B07A",LO="#FBF3EA",LN="#EEF2EB",GR="#15803D",RD="#DC2626",GY="#5A6A60",GL="#F59E0B";
var serif={fontFamily:"'Playfair Display',serif"};

function baseRecords(){var o={};Object.keys(BASE).forEach(function(t){var b=BASE[t];o[t]={w:b[0],l:b[1],t:b[2],pf:b[3],pa:b[4],stk:b[5],clinch:""}});return o}
function collect(node,out){if(!node)return out;if(node.standings&&node.standings.entries)node.standings.entries.forEach(function(e){out.push(e)});if(node.children)node.children.forEach(function(c){collect(c,out)});return out}
/*
  ESPN clincher.displayValue, confirmed on the 2025 final regular-season feed:
    e  Eliminated from Playoff Contention   (strikethrough)
    y  Clinched Wild Card
    z  Clinched Division
    *  Clinched Division and Bye
  The 2026 Week 11 feed omits the clincher stat until a team is eliminated or clinches.
*/
function parseApi(j){
 var entries=collect(j,[]);if(entries.length<32)return null;
 var o={};
 entries.forEach(function(e){
  var tm=e.team||{};var t=BY_ABBR[(tm.abbreviation||"").toUpperCase()]||tm.shortDisplayName||"";
  if(!ABBR[t])return;
  var st={};(e.stats||[]).forEach(function(s){st[s.name]=s});
  function n(k){return st[k]?(parseInt(st[k].value,10)||0):0}
  var stk=st.streak?String(st.streak.displayValue||""):"";
  var clinch="";
  if(st.clincher){
   var raw=String(st.clincher.displayValue||"").trim();
   var desc=String(st.clincher.description||"");
   clinch=(raw.toLowerCase()==="e"||/eliminated/i.test(desc))?"e":raw;
  }
  o[t]={w:n("wins"),l:n("losses"),t:n("ties"),pf:n("pointsFor"),pa:n("pointsAgainst"),stk:/^[WL]\d+$/.test(stk)?stk:"",clinch:clinch};
 });
 return Object.keys(o).length>=32?o:null;
}
function slateGames(o){var n=0;Object.keys(o).forEach(function(t){var v=o[t];n+=(v.w||0)+(v.l||0)+(v.t||0)});return n}
function maxGpOf(o){var m=0;Object.keys(o).forEach(function(t){var v=o[t];var g=(v.w||0)+(v.l||0)+(v.t||0);if(g>m)m=g});return m}
function dataIsFinal(o,now){return maxGpOf(o)>=GAMES||(now==null?Date.now():now)>REG_SEASON_END}
function wlt(v){return v.w+"-"+v.l+(v.t?"-"+v.t:"")}
function stamp(v){
 if(v==null||v==="")return "";
 var d=new Date(v);
 if(isNaN(d.getTime()))return String(v);
 return d.toLocaleString("en-US",{month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"});
}
function normalize(records){
 if(!records)return null;
 var o={};
 Object.keys(records).forEach(function(t){
  if(!ABBR[t])return;
  var v=records[t];
  if(!v||[v.w,v.l,v.t,v.pf,v.pa].some(function(n){return typeof n!=="number"||!isFinite(n)}))return;
  o[t]={w:v.w,l:v.l,t:v.t,pf:v.pf,pa:v.pa,stk:String(v.stk||""),clinch:String(v.clinch||"")};
 });
 return Object.keys(o).length>=32?o:null;
}
function readCache(){
 try{
  var raw=localStorage.getItem(CACHE_KEY);if(!raw)return null;
  var c=JSON.parse(raw);
  if(!c||c.season!=="2026"||c.seasontype!==2||!c.at)return null;
  var records=normalize(c.records);if(!records)return null;
  return {at:String(c.at),records:records};
 }catch(e){return null}
}
function writeCache(records,at){
 try{localStorage.setItem(CACHE_KEY,JSON.stringify({season:"2026",seasontype:2,at:at,records:records}))}catch(e){}
}
var h2cPromise=null;
function loadHtml2Canvas(){
 if(window.html2canvas)return Promise.resolve(window.html2canvas);
 if(h2cPromise)return h2cPromise;
 h2cPromise=new Promise(function(resolve,reject){
  var s=document.createElement("script");
  s.src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
  s.async=true;
  s.onload=function(){if(window.html2canvas)resolve(window.html2canvas);else reject(new Error("html2canvas missing"))};
  s.onerror=function(){h2cPromise=null;reject(new Error("share tool failed"))};
  document.head.appendChild(s);
 });
 return h2cPromise;
}
function champLabel(list){
 if(list.length===1)return list[0].name;
 if(list.length===2)return list[0].name+" and "+list[1].name;
 return list.slice(0,-1).map(function(m){return m.name}).join(", ")+" and "+list[list.length-1].name;
}
function kickoffCT(iso){
 var d=new Date(iso);
 if(isNaN(d.getTime()))return "";
 return d.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",timeZone:"America/Chicago"})+" CT";
}
function parseScoreboard(j){
 var games=[];
 ((j&&j.events)||[]).forEach(function(ev){
  var c=ev.competitions&&ev.competitions[0];
  if(!c)return;
  var away=(c.competitors||[]).filter(function(t){return t.homeAway==="away"})[0];
  var home=(c.competitors||[]).filter(function(t){return t.homeAway==="home"})[0];
  if(!away||!home)return;
  var st=(ev.status&&ev.status.type)||{};
  var pre=st.state==="pre";
  function side(comp){
   var abbr=((comp.team&&comp.team.abbreviation)||"").toUpperCase();
   return {abbr:abbr,name:BY_ABBR[abbr]||(comp.team&&(comp.team.shortDisplayName||comp.team.displayName))||abbr,score:comp.score==null?"":String(comp.score)};
  }
  var a=side(away),h=side(home);
  games.push({id:String(ev.id||games.length),awayAbbr:a.abbr,awayName:a.name,awayScore:a.score,homeAbbr:h.abbr,homeName:h.name,homeScore:h.score,showScore:!pre,status:pre?kickoffCT(ev.date||c.date):(st.shortDetail||st.detail||""),live:st.state==="in"});
 });
 return games;
}

var html=htm.bind(React.createElement);
function Crest(p){
 var c=CREST[p.name];if(!c)return null;
 var sz=p.sz||18,h=Math.round(sz*1.12);
 return html`<span className="crest" role="img" aria-label=${p.name} style=${{width:sz,height:h,color:c.ink}}>
  <svg viewBox="0 0 64 72" width=${sz} height=${h} aria-hidden="true">
   <path d="M32 2 L58 14 V38 C58 54 46 66 32 70 C18 66 6 54 6 38 V14 Z" fill=${c.fill}></path>
   <path d="M32 8 L52 18 V38 C52 51 43 61 32 64 C21 61 12 51 12 38 V18 Z" fill="none" stroke=${c.ink} strokeOpacity="0.55" strokeWidth="2"></path>
  </svg>
  <span className="crest-mono" style=${{fontSize:Math.max(10,Math.round(sz*0.46))}}>${c.letter}</span>
 </span>`;
}
function Logo(p){
 var pair=React.useState(false);var err=pair[0],setErr=pair[1];
 var sz=p.sz||16;var name=p.name||"";var abbr=p.abbr||ABBR[name]||"";
 var src=logoSrc(abbr);
 if(err||!src)return html`<span className="logo-fallback" aria-hidden="true" style=${{width:sz,height:sz,fontSize:Math.max(10,Math.round(sz*0.38))}}>${(abbr||"?").slice(0,3)}</span>`;
 return html`<img className="team-logo" src=${src} alt=${p.alt==null?name:p.alt} width=${sz} height=${sz} loading=${p.eager?"eager":"lazy"} decoding="async" crossOrigin="anonymous" style=${{width:sz,height:sz,opacity:p.dim?0.45:1}} onError=${function(){setErr(true)}} />`;
}
function Tm(p){
 var sz=p.sz||16;var name=p.name;var el=!!p.elim;
 return html`<span className="tm">
  <${Logo} name=${name} sz=${sz} dim=${el} alt=${name} />
  <span className=${el?"elim":""} title=${el?"Eliminated from playoff contention":null}>${name}</span>
 </span>`;
}
function Hd(p){
 return html`<div style=${{background:N,padding:"10px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,flexWrap:"wrap"}}>
  <span className="lbl" style=${{color:"#fff",fontSize:12,fontWeight:700}}>${p.children}</span>
  ${p.r?html`<span className="lbl" style=${{color:TAN,fontSize:10,fontWeight:700}}>${p.r}</span>`:null}
 </div>`;
}
function Cd(p){
 return html`<div style=${Object.assign({background:"#fff",borderRadius:8,overflow:"hidden",border:"1px solid #E2E8DF"},p.s||{})}>${p.children}</div>`;
}
function Stk(p){
 if(!p.v)return null;
 var w=p.v.charAt(0)==="W";
 return html`<span className="badge stk" style=${{color:w?GR:"#9B2C2C",background:w?"#DCFCE7":"#FEE2E2"}}>${p.v}</span>`;
}

function App(){
 var h=React.useState,u=React.useEffect,r=React.useRef;
 var TABS=[["standings","Standings"],["rosters","Rosters"],["draft","Draft"],["nfl","NFL Standings"],["history","2025"],["rules","Rules"]];
 var tabState=h(function(){var x=location.hash.slice(1);return TABS.map(function(t){return t[0]}).indexOf(x)>=0?x:"standings"});
 var tab=tabState[0],setTab=tabState[1];
 u(function(){
  function sync(){
   var x=location.hash.slice(1);
   var names=TABS.map(function(t){return t[0]});
   setTab(names.indexOf(x)>=0?x:"standings");
  }
  window.addEventListener("hashchange",sync);
  return function(){window.removeEventListener("hashchange",sync)};
 },[]);
 var boot=r(readCache()).current;
 var rcState=h(boot?boot.records:baseRecords());
 var rc=rcState[0],setRc=rcState[1];
 var srcState=h({phase:"checking",trusted:!!boot,at:boot?boot.at:BASE_DATE,error:null});
 var src=srcState[0],setSrc=srcState[1];
 var boostState=h({});
 var boost=boostState[0],setBoost=boostState[1];
 var shareState=h("idle");
 var sharePhase=shareState[0],setShare=shareState[1];
 var sRef=r(null);
 var loadRef=r(function(){});
 var trustedRef=r(!!boot);
 var rcRef=r(boot?boot.records:baseRecords());
 var atRef=r(boot?boot.at:BASE_DATE);

 u(function(){
  var alive=true,timer=null,seq=0;
  function stop(){if(timer){clearInterval(timer);timer=null}}
  function shouldPoll(records,trusted){
   if(Date.now()>REG_SEASON_END)return false;
   if(trusted&&maxGpOf(records)>=GAMES)return false;
   return true;
  }
  function load(opts){
   var my=++seq;
   var manual=opts&&opts.manual;
   if(manual)setSrc(function(s){return {phase:"checking",trusted:s.trusted,at:s.at,error:null}});
   return fetch(ESPN_URL,{cache:"no-store"}).then(function(res){
    if(!res.ok)throw new Error("ESPN "+res.status);
    return res.json();
   }).then(function(j){
    if(!alive||my!==seq)return;
    var p=parseApi(j);
    if(!p)throw new Error("incomplete");
    if(trustedRef.current&&slateGames(p)+32<slateGames(rcRef.current))throw new Error("older");
    var at=new Date().toISOString();
    writeCache(p,at);
    trustedRef.current=true;
    rcRef.current=p;
    atRef.current=at;
    setRc(p);
    var fin=dataIsFinal(p);
    setSrc({phase:fin?"final":"live",trusted:true,at:at,error:null});
    if(!shouldPoll(p,true))stop();
   }).catch(function(){
    if(!alive||my!==seq)return;
    var trusted=trustedRef.current;
    var fin=trusted&&dataIsFinal(rcRef.current);
    setSrc({
     phase:!trusted?"baseline":(fin?"final":"stale"),
     trusted:trusted,
     at:trusted?atRef.current:BASE_DATE,
     error:trusted?"refresh":"baseline"
    });
    if(!shouldPoll(rcRef.current,trusted))stop();
   });
  }
  loadRef.current=load;
  load();
  if(shouldPoll(rcRef.current,trustedRef.current))timer=setInterval(function(){load()},REFRESH_MS);
  return function(){alive=false;stop()};
 },[]);

 var tickState=h([]);
 var ticker=tickState[0],setTicker=tickState[1];
 var tickTrack=r(null);
 var tickPauseState=h(false);
 var tickPaused=tickPauseState[0],setTickPaused=tickPauseState[1];
 var reduceMotion=r(typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches).current;
 var locked=src.trusted&&dataIsFinal(rc);
 var tickerOff=Date.now()>REG_SEASON_END||(src.trusted&&maxGpOf(rc)>=GAMES);
 u(function(){
  if(tickerOff)return;
  var alive=true,timer=null;
  function stop(){if(timer){clearInterval(timer);timer=null}}
  function load(){
   return fetch(SCORE_URL,{cache:"no-store"}).then(function(res){
    if(!res.ok)throw new Error("scoreboard");
    return res.json();
   }).then(function(j){
    if(!alive)return;
    var games=parseScoreboard(j);
    setTicker(games);
    if(games.some(function(g){return g.live})){if(!timer)timer=setInterval(load,60000)}
    else stop();
   }).catch(function(){});
  }
  load();
  return function(){alive=false;stop()};
 },[tickerOff]);
 u(function(){
  var track=tickTrack.current;
  if(!track||reduceMotion)return;
  function fit(){var distance=track.scrollWidth/2;if(distance>0)track.style.animationDuration=(distance/35)+"s"}
  fit();
  var id=setTimeout(fit,500);
  return function(){clearTimeout(id)};
 },[ticker,reduceMotion]);

 function rec(t){return rc[t]||{w:0,l:0,t:0,pf:0,pa:0,stk:"",clinch:""}}
 function gp(t){var v=rec(t);return v.w+v.l+v.t}
 function isElim(t){return String(rec(t).clinch||"").toLowerCase()==="e"}
 function retry(){loadRef.current({manual:true})}

 var mgrs=MNAMES.map(function(n,i){
  var t=ROSTERS[i],tw=0,g=0,bt="",bw=-1,diff=0;
  t.forEach(function(x){var v=rec(x);tw+=v.w;g+=gp(x);diff+=v.pf-v.pa;if(v.w>bw){bw=v.w;bt=x}});
  var pace=g>0?Math.round(tw/g*GAMES*8):0;
  var extra=boost[n]||0;
  return {name:n,teams:t,tw:tw,gp:g,bt:bt,bw:bw,diff:diff,pace:pace,proj:pace+extra};
 });
 var ranked=[].concat(mgrs).sort(function(a,b){return b.tw-a.tw||b.bw-a.bw});
 var champs=ranked.filter(function(m){return m.tw===ranked[0].tw&&m.bw===ranked[0].bw});
 var topW=ranked[0].tw;
 var totalGP=mgrs.reduce(function(a,m){return a+m.gp},0);
 var progress=Math.min(100,totalGP/(GAMES*32)*100);
 var week=Math.max.apply(null,Object.keys(ABBR).map(function(t){return gp(t)}));

 var badges={};ranked.forEach(function(m){badges[m.name]=[]});
 var all=[];mgrs.forEach(function(m){m.teams.forEach(function(t){all.push({t:t,m:m.name,v:rec(t)})})});
 var hot=all.filter(function(x){return /^W([3-9]|\d\d)/.test(x.v.stk)}).sort(function(a,b){return parseInt(b.v.stk.slice(1),10)-parseInt(a.v.stk.slice(1),10)});
 var cold=all.filter(function(x){return /^L([3-9]|\d\d)/.test(x.v.stk)}).sort(function(a,b){return parseInt(b.v.stk.slice(1),10)-parseInt(a.v.stk.slice(1),10)});
 var best=[].concat(all).sort(function(a,b){return b.v.w-a.v.w})[0];
 if(best&&best.v.w>0)badges[best.m].push("Sharpshooter · "+best.t+" "+best.v.w+"W");
 ranked.forEach(function(m){var hc=hot.filter(function(x){return x.m===m.name}).length;if(hc>=2)badges[m.name].push("On Fire · "+hc+" hot teams")});
 var mostDiff=[].concat(mgrs).sort(function(a,b){return b.diff-a.diff})[0];if(mostDiff.diff>0)badges[mostDiff.name].push("Point Machine · +"+mostDiff.diff);

 function getOwner(t){var o="";mgrs.forEach(function(m){if(m.teams.indexOf(t)>=0)o=m.name});return o}

 function share(){
  if(!sRef.current||sharePhase==="working")return;
  setShare("working");
  loadHtml2Canvas().then(function(h2c){
   return h2c(sRef.current,{backgroundColor:"#F6F7F2",scale:2,useCORS:true});
  }).then(function(canvas){
   return new Promise(function(resolve,reject){
    canvas.toBlob(function(blob){blob?resolve(blob):reject(new Error("empty"))},"image/png");
   });
  }).then(function(blob){
   var file=new File([blob],"nfl-tl-2026.png",{type:"image/png"});
   if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){
    return navigator.share({files:[file]}).catch(function(err){if(!err||err.name!=="AbortError")throw err});
   }
   var a=document.createElement("a");
   a.href=URL.createObjectURL(blob);
   a.download=file.name;
   a.click();
   setTimeout(function(){URL.revokeObjectURL(a.href)},1500);
  }).then(function(){setShare("idle")}).catch(function(){setShare("error")});
 }

 var badge=src.error&&!src.trusted?["SNAPSHOT",GL]
  :src.error?["STALE","#B45309"]
  :(src.phase==="final"||(locked&&src.phase!=="checking"))?["FINAL",O]
  :src.phase==="live"?["LIVE",GR]
  :src.trusted?["SAVED","#B45309"]
  :["SNAPSHOT",GL];
 var sub=src.error&&!src.trusted?"Week 5 snapshot · "+BASE_DATE+" · not current"
  :src.error?"Last successful update "+stamp(src.at)+" · not current"
  :src.phase==="checking"&&src.trusted?"Last successful update "+stamp(src.at)+" · checking ESPN"
  :src.phase==="checking"?"Checking ESPN for 2026 standings"
  :(src.phase==="final"||locked)?"Updated "+stamp(src.at)
  :src.phase==="live"?"Updated "+stamp(src.at)+" · refreshes every 5 min"
  :"Standings as of "+stamp(src.at);
 var seasonLine=locked?"2026 Season Final":"REGULAR SEASON · THROUGH WEEK "+week;

 var order=[].concat(MNAMES).sort(function(a,b){return PICK[a]-PICK[b]});
 var rounds=[];
 for(var rd=0;rd<8;rd++){
  var row=[];
  order.forEach(function(m,ci){
   var pickInRd=rd%2===0?ci+1:4-ci;
   row.push({m:m,t:ROSTERS[MNAMES.indexOf(m)][rd],pick:rd*4+pickInRd});
  });
  rounds.push(row);
 }

 return html`<div>
 ${ticker.length?html`<div className=${"ticker-wrap"+(tickPaused?" is-paused":"")} role="region" aria-label="NFL scoreboard" onPointerDown=${function(e){if(e.pointerType==="touch")setTickPaused(true)}} onPointerUp=${function(e){if(e.pointerType==="touch")setTickPaused(false)}} onPointerCancel=${function(){setTickPaused(false)}} onPointerLeave=${function(e){if(e.pointerType==="touch")setTickPaused(false)}}>
  <div className="ticker-track" ref=${tickTrack}>
   ${(reduceMotion?ticker:[].concat(ticker,ticker)).map(function(g,i){
    var awayOwner=getOwner(g.awayName),homeOwner=getOwner(g.homeName);
    var shared=awayOwner&&awayOwner===homeOwner;
    var label=g.awayName+" at "+g.homeName+(g.showScore?", "+g.awayScore+" to "+g.homeScore:"")+(g.status?", "+g.status:"");
    function side(which){
     var owner=which==="away"?awayOwner:homeOwner;
     var abbr=which==="away"?g.awayAbbr:g.homeAbbr;
     var name=which==="away"?g.awayName:g.homeName;
     var score=which==="away"?g.awayScore:g.homeScore;
     var crest=owner&&!shared&&CREST[owner];
     return html`<span className=${"tick-side"+(crest?" is-owned":"")} style=${crest?{"--crest":crest.fill}:{}}>
      <${Logo} abbr=${abbr} name=${name} sz=${20} alt="" eager=${true} />
      ${g.showScore?html`<span className="tick-score">${score}</span>`:null}
      ${crest?html`<${Crest} name=${owner} sz=${16} />`:null}
     </span>`;
    }
    return html`<span key=${g.id+"-"+i} className=${"ticker-item"+(g.live?" live":"")} role="group" aria-label=${label}>
     <span aria-hidden="true" style=${{display:"inline-flex",alignItems:"center",gap:8}}>
      ${side("away")}<span className="tick-at">@</span>${side("home")}
      ${shared?html`<${Crest} name=${awayOwner} sz=${16} />`:null}
      <span className="tick-status">${g.status}</span>
     </span>
    </span>`;
   })}
  </div>
 </div>`:null}
 <div style=${{background:O,padding:"0 20px"}}><div className="laces"></div></div>

 <div className="cnt" style=${{maxWidth:1060,margin:"0 auto",padding:"14px"}}>
  <div data-phase=${src.phase} data-locked=${locked?"1":"0"} style=${{background:"linear-gradient(90deg,"+N+",#1F5135)",borderRadius:8,padding:"10px 16px",marginBottom:14,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8}}>
   <div style=${{display:"flex",alignItems:"center",gap:8}}>
    <span className="pill" style=${{background:badge[1]}}>${badge[0]}</span>
    <span className="status-line">${seasonLine}</span>
   </div>
   <div style=${{display:"flex",alignItems:"center",gap:8}}>
    <span className="status-sub">${sub}</span>
    ${badge[0]==="LIVE"?html`<span style=${{display:"inline-block",width:8,height:8,borderRadius:"50%",background:"#4ADE80",animation:"pulse 2s infinite"}}></span>`:null}
   </div>
  </div>

  ${src.error?html`<div className="alert" role="alert">
   <div>
    <strong>${src.trusted?"Standings may be out of date":"Live standings unavailable"}</strong>
    <p>${src.trusted
      ?"ESPN didn't respond. Last successful update: "+stamp(src.at)+". These results are not current."
      :"ESPN didn't respond. Showing the Week 5 snapshot from "+BASE_DATE+". This snapshot is not current."}</p>
   </div>
   <button className="retry-btn" onClick=${retry}>Retry</button>
  </div>`:null}

  ${locked?html`<div className="champ">
   <div className="eyebrow">2026 Season Final</div>
   <div className="who mgr-line">${champs.map(function(m){return html`<${Crest} key=${m.name} name=${m.name} sz=${28} />`})}${champLabel(champs)}</div>
   <div className="sub">${champs.length>1?"Co-champions":"League champion"} · ${champs[0].tw} wins</div>
   <div className="sub">${champs.length===1
     ?"Best team "+champs[0].bt+" · "+champs[0].bw+" wins"
     :champs.map(function(m){return m.name+" · "+m.bt+" "+m.bw+"W"}).join(" · ")}</div>
  </div>`:null}

  ${tab==="standings"?html`<div style=${{animation:"fadeIn .25s"}}>
   <div className="prizes" style=${{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
    ${[["Reg Season","$150","$50 buy-in · most wins"],["Super Bowl Winner","$75","$25 buy-in · own the champ"],["Leader",ranked[0].name,ranked[0].tw+" wins"]].map(function(x){return html`<div key=${x[0]} style=${{flex:1,minWidth:120,background:"#fff",borderRadius:8,padding:"12px",border:"1px solid #E2E8DF",borderTop:"3px solid "+O}}>
     <div className="lbl" style=${{fontSize:8,color:GY,fontWeight:600,letterSpacing:1,textTransform:"uppercase"}}>${x[0]}</div>
     <div className=${x[0]==="Leader"?"mgr-line":""} style=${Object.assign({fontSize:20,fontWeight:900,color:x[0]==="Leader"?lightName(x[1],N):N},serif)}>${x[0]==="Leader"?html`<${Crest} name=${x[1]} sz=${22} />`:null}${x[1]}</div>
     <div className="lbl" style=${{fontSize:9,color:GY}}>${x[2]}</div>
    </div>`})}
   </div>

   <${Cd} s=${{marginBottom:16}}><div style=${{padding:"12px 16px"}}>
    <div style=${{display:"flex",justifyContent:"space-between",marginBottom:8,gap:8}}>
     <span className="lbl" style=${{fontSize:9,fontWeight:700,color:N,letterSpacing:1}}>SEASON PROGRESS</span>
     <span className="lbl" style=${{fontSize:9,fontWeight:700,color:O}}>${progress.toFixed(1)}% · ${Math.round(totalGP/32*10)/10} avg GP</span>
    </div>
    <div className="field"><div style=${{background:"linear-gradient(90deg,#166534,"+GR+")",width:progress+"%",height:"100%",borderRadius:10}}></div><span style=${{position:"absolute",top:-6,left:"min("+progress+"%, calc(100% - 10px))",transform:"translateX(-50%)",fontSize:16,lineHeight:1}}>🏈</span></div>
    <div className="lbl" style=${{display:"flex",justifyContent:"space-between",marginTop:6,fontSize:8,color:GY,fontWeight:700}}><span>KICKOFF</span><span>HALFWAY</span><span>WEEK 18</span></div>
   </div></${Cd}>

   <${Cd} s=${{marginBottom:16}}>
    <div ref=${sRef}>
     <div style=${{background:N,padding:"10px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:6}}>
      <span className="lbl" style=${{color:"#fff",fontSize:12,fontWeight:700}}>LEAGUE STANDINGS · ${SEASON}</span>
      <button className="share-btn" onClick=${share}>${sharePhase==="working"?"SAVING…":"SHARE"}</button>
     </div>
     ${sharePhase==="error"?html`<div className="lbl" style=${{background:"#FEF3C7",color:O,padding:"8px 16px",fontSize:12,fontWeight:700}}>Couldn't build the image. Try again.</div>`:null}
     <div style=${{overflowX:"auto"}}>
      <table className="st" style=${{width:"100%"}}><thead><tr style=${{background:LN}}>${["#","MGR","WINS","GB","GP","PACE","PT DIFF","TOP TEAM"].map(function(hh){return html`<th key=${hh} className="lbl" style=${{padding:"8px",fontSize:8,fontWeight:800,color:hh==="WINS"?"#137338":hh==="PACE"?O:N,letterSpacing:1,textAlign:hh==="MGR"||hh==="TOP TEAM"?"left":"center"}}>${hh}</th>`})}</tr></thead>
      <tbody>${ranked.map(function(m,i){return html`<tr key=${m.name} style=${{background:i===0?LO:i%2===0?"#FAFBF8":"#fff",borderTop:"1px solid #EEF2EB"}}>
       <td style=${Object.assign({padding:"10px 8px",textAlign:"center",fontWeight:800,fontSize:15,color:i===0?O:N},serif)}>${i+1}</td>
       <td style=${{padding:"10px 8px"}}><div className="mgr-line" style=${{fontWeight:700,fontSize:13,color:lightName(m.name,N),flexWrap:"nowrap"}}><${Crest} name=${m.name} sz=${18} /><span>${m.name}</span>${m.name===CHAMPS.reg?html`<span title="Defending champ" style=${{marginLeft:4}}>🏆</span>`:null}${badges[m.name].length>1?html`<span className="badge chip chip-sum" title=${badges[m.name].join(" · ")}>${badges[m.name].length}</span>`:null}</div>${badges[m.name].length?html`<div className=${"mgr-badges"+(badges[m.name].length>1?" has-many":"")}>${badges[m.name].map(function(b){return html`<span className="badge chip" key=${b}>${b}</span>`})}</div>`:null}</td>
       <td className="wins" style=${Object.assign({padding:"10px 8px",textAlign:"center",fontWeight:900,fontSize:18,color:N},serif)}>${m.tw}</td>
       <td style=${{padding:"10px 8px",textAlign:"center",fontSize:11,color:i===0?GY:RD,fontWeight:700}}>${i===0?"-":topW-m.tw}</td>
       <td className="gp" style=${{padding:"10px 8px",textAlign:"center",fontSize:12,color:N}}>${m.gp}</td>
       <td style=${{padding:"10px 8px",textAlign:"center",fontSize:12,fontWeight:800,color:O}}>${m.pace}</td>
       <td style=${{padding:"10px 8px",textAlign:"center",fontSize:11,fontWeight:700,color:m.diff>=0?GR:RD}}>${m.diff>0?"+":""}${m.diff}</td>
       <td style=${{padding:"10px 8px",fontSize:12}}><${Tm} name=${m.bt} sz=${14} elim=${isElim(m.bt)}></${Tm}> <span style=${{color:GY}}>${m.bw}W</span></td>
      </tr>`})}</tbody></table>
     </div>
    </div>
   </${Cd}>

   <div className="two" style=${{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:16}}>
    <${Cd}><${Hd} r="W3+">🔥 HOT STREAKS</${Hd}><div style=${{padding:"8px 14px"}}>${hot.length===0?html`<div className="lbl" style=${{fontSize:12,color:GY,padding:6}}>No active 3+ win streaks.</div>`:hot.slice(0,6).map(function(x){return html`<div key=${x.t} style=${{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 0",borderBottom:"1px solid #EEF2EB",fontSize:13,gap:8}}><${Tm} name=${x.t} elim=${isElim(x.t)}></${Tm}><span style=${{display:"flex",gap:6,alignItems:"center"}}><span className="lbl mgr-line" style=${{fontSize:9,color:lightName(x.m,O),fontWeight:700}}><${Crest} name=${x.m} sz=${14} />${x.m}</span><${Stk} v=${x.v.stk}></${Stk}></span></div>`})}</div></${Cd}>
    <${Cd}><${Hd} r="L3+">🥶 FROZEN TUNDRA</${Hd}><div style=${{padding:"8px 14px"}}>${cold.length===0?html`<div className="lbl" style=${{fontSize:12,color:GY,padding:6}}>No active 3+ losing streaks.</div>`:cold.slice(0,6).map(function(x){return html`<div key=${x.t} style=${{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 0",borderBottom:"1px solid #EEF2EB",fontSize:13,gap:8}}><${Tm} name=${x.t} elim=${isElim(x.t)}></${Tm}><span style=${{display:"flex",gap:6,alignItems:"center"}}><span className="lbl mgr-line" style=${{fontSize:9,color:lightName(x.m,O),fontWeight:700}}><${Crest} name=${x.m} sz=${14} />${x.m}</span><${Stk} v=${x.v.stk}></${Stk}></span></div>`})}</div></${Cd}>
   </div>

   <${Cd} s=${{marginBottom:16}}><${Hd} r="DRAG TO ADJUST">WHAT-IF · PROJECTED FINAL WINS</${Hd}><div style=${{padding:"14px 16px"}}>
    <div className="lbl" style=${{fontSize:12,color:GY,marginBottom:12,lineHeight:1.45}}>Current pace over a full 136-game slate (8 teams × 17). Slide to add or subtract wins and see how the race shakes out.</div>
    ${[].concat(mgrs).sort(function(a,b){return b.proj-a.proj}).map(function(m,i){var mx=Math.max.apply(null,mgrs.map(function(z){return z.proj}))||1;return html`<div key=${m.name} style=${{marginBottom:12}}>
     <div style=${{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}><span className="lbl mgr-line" style=${{fontWeight:700,color:lightName(m.name,N),fontSize:11}}>${i===0?"👑 ":""}<${Crest} name=${m.name} sz=${16} />${m.name}</span><span style=${Object.assign({fontWeight:900,color:i===0?O:N,fontSize:14},serif)}>${m.proj}</span></div>
     <div style=${{background:"#E4ECE1",borderRadius:6,height:6,marginBottom:6}}><div style=${{width:Math.max(0,m.proj/mx*100)+"%",height:"100%",borderRadius:6,background:i===0?O:"#4B6B57"}}></div></div>
     <input type="range" min="-15" max="15" value=${boost[m.name]||0} aria-label=${"Adjust "+m.name} onChange=${function(e){var v=+e.target.value;setBoost(function(b){var n=Object.assign({},b);n[m.name]=v;return n})}} style=${{width:"100%",accentColor:O}} />
    </div>`})}
    <button className="reset-btn" onClick=${function(){setBoost({})}}>RESET</button>
   </div></${Cd}>

   <${Cd} s=${{marginBottom:16}}><${Hd} r="$75 POT">SUPER BOWL LXI CHAMPION</${Hd}><div style=${{padding:"12px 16px"}}>
    <div className="lbl" style=${{fontSize:12,color:GY,marginBottom:10,lineHeight:1.45}}>Own the champ - take the pot. Each manager's top contender by wins:</div>
    ${ranked.map(function(m){var top=[].concat(m.teams).sort(function(a,b){return rec(b).w-rec(a).w||gp(a)-gp(b)})[0];var v=rec(top);return html`<div key=${m.name} style=${{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:"1px solid #EEF2EB",fontSize:13,gap:8}}>
     <span className="mgr-line" style=${{fontWeight:700,color:lightName(m.name,N),minWidth:88}}><${Crest} name=${m.name} sz=${16} />${m.name}</span><${Tm} name=${top} elim=${isElim(top)}></${Tm}><span style=${Object.assign({fontWeight:900,fontSize:14,color:N},serif)}>${v.w} <span className="lbl" style=${{fontSize:9,color:GY,fontFamily:"inherit"}}>WINS</span></span>
    </div>`})}
   </div></${Cd}>
  </div>`:null}

  ${tab==="rosters"?html`<div className="rosters" style=${{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:12,animation:"fadeIn .25s"}}>
   ${ranked.map(function(m,mi){var srt=[].concat(m.teams).sort(function(a,b){return rec(b).w-rec(a).w});return html`<${Cd} key=${m.name}>
    <div style=${{background:mi===0?O:N,padding:"10px 14px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
     <span className="mgr-line" style=${{color:"#fff",fontWeight:700,fontSize:13}}><${Crest} name=${m.name} sz=${18} />${m.name} <span className="lbl" style=${{fontSize:9,opacity:.7}}>· Pick ${PICK[m.name]}</span></span>
     <span style=${Object.assign({color:"#fff",fontWeight:900,fontSize:18},serif)}>${m.tw}</span>
    </div>
    <table style=${{width:"100%"}}><thead><tr style=${{background:LN}}>${["TEAM","WINS","W-L-T","STK"].map(function(x){return html`<th key=${x} className="lbl" style=${{padding:"6px 8px",fontSize:8,fontWeight:700,color:N,textAlign:x==="TEAM"?"left":"center"}}>${x}</th>`})}</tr></thead>
    <tbody>${srt.map(function(t){var v=rec(t);return html`<tr key=${t} style=${{borderTop:"1px solid #EEF2EB"}}>
     <td style=${{padding:"7px 8px",fontSize:13}}><${Tm} name=${t} elim=${isElim(t)}></${Tm}></td>
     <td style=${Object.assign({padding:"7px 8px",fontSize:14,textAlign:"center",fontWeight:900,color:N},serif)}>${v.w}</td>
     <td style=${{padding:"7px 8px",fontSize:12,textAlign:"center",color:GY}}>${wlt(v)}</td>
     <td style=${{padding:"7px 8px",textAlign:"center"}}><${Stk} v=${v.stk}></${Stk}></td>
    </tr>`})}</tbody></table>
   </${Cd}>`})}
  </div>`:null}

  ${tab==="draft"?html`<div style=${{animation:"fadeIn .25s"}}><${Cd}>
   <${Hd} r="LOCKED · SNAKE · 8 RDS">${SEASON} DRAFT · ${DRAFT_DATE.toUpperCase()}</${Hd}>
   <div className="draft-scroll"><table className="dt" style=${{width:"100%",minWidth:460}}><thead><tr style=${{background:LN}}>
    <th className="lbl" style=${{padding:"8px",fontSize:8,width:34,color:N}}>RD</th>
    ${order.map(function(m){return html`<th key=${m} className="lbl" style=${{padding:"8px",fontSize:9,fontWeight:800,color:lightName(m,N),textAlign:"left"}}><span className="mgr-line"><${Crest} name=${m} sz=${16} />${m}</span> <span style=${{color:GY,fontWeight:600}}>#${PICK[m]}</span></th>`})}
   </tr></thead><tbody>
    ${rounds.map(function(row,ri){return html`<tr key=${ri} style=${{borderTop:"1px solid #EEF2EB",background:ri%2?"#FAFBF8":"#fff"}}>
     <td style=${{padding:"8px",textAlign:"center",fontWeight:800,fontSize:12,color:O}}>${ri+1}${ri%2===0?"→":"←"}</td>
     ${row.map(function(c){var v=rec(c.t);return html`<td key=${c.m} style=${{padding:"8px",fontSize:12}}><div style=${{display:"flex",alignItems:"center",justifyContent:"space-between",gap:4}}><span><span className="lbl" style=${{fontSize:8,color:GY,marginRight:4}}>${c.pick}</span><${Tm} name=${c.t} sz=${14} elim=${isElim(c.t)}></${Tm}></span><span className="lbl" style=${{fontSize:9,color:GY,fontWeight:700}}>${v.w}W</span></div></td>`})}
    </tr>`})}
   </tbody></table></div>
   <div className="draft-cards">
    ${rounds.map(function(row,ri){return html`<section className="draft-round" key=${"c"+ri}>
     <h2>ROUND ${ri+1} ${ri%2===0?"→":"←"}</h2>
     <div className="draft-grid">
      ${row.map(function(c){var v=rec(c.t);return html`<div className="draft-pick" key=${c.m}>
       <div className="meta"><span className="mgr-line" style=${{color:lightName(c.m,"#0E3B22")}}><${Crest} name=${c.m} sz=${16} />${c.m}</span><span>#${c.pick}</span></div>
       <div style=${{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6}}>
        <${Tm} name=${c.t} sz=${16} elim=${isElim(c.t)}></${Tm}>
        <span style=${{fontWeight:800,color:GY,fontSize:12}}>${v.w}W</span>
       </div>
      </div>`})}
     </div>
    </section>`})}
   </div>
  </${Cd}></div>`:null}

  ${tab==="nfl"?html`<div style=${{animation:"fadeIn .25s"}}>
   <div className="divs" style=${{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
    ${DIVS.map(function(d){var srt=[].concat(d.teams).sort(function(a,b){var A=rec(a),B=rec(b);return B.w-A.w||gp(a)-gp(b)});return html`<${Cd} key=${d.name}>
     <${Hd} r=${d.conf}>${d.name.toUpperCase()}</${Hd}>
     <div className="nfl-d"><table style=${{width:"100%"}}><thead><tr style=${{background:LN}}>${["TEAM","MGR","GP","W","L","T","DIFF"].map(function(x){return html`<th key=${x} className="lbl" style=${{padding:"6px",fontSize:8,fontWeight:700,color:N,textAlign:x==="TEAM"||x==="MGR"?"left":"center"}}>${x}</th>`})}</tr></thead>
     <tbody>${srt.map(function(t,i){var v=rec(t),df=v.pf-v.pa;return html`<tr key=${t} style=${{borderTop:i===1?"2px dashed #B9C8B3":"1px solid #EEF2EB",background:i===0?LO:"#fff"}}>
      <td style=${{padding:"6px",fontSize:12}}><${Tm} name=${t} sz=${14} elim=${isElim(t)}></${Tm}></td>
      <td className="lbl" style=${{padding:"6px",fontSize:9,color:lightName(getOwner(t),O),fontWeight:700}}><span className="mgr-line"><${Crest} name=${getOwner(t)} sz=${14} />${getOwner(t)}</span></td>
      <td style=${{padding:"6px",fontSize:12,textAlign:"center"}}>${gp(t)}</td>
      <td style=${{padding:"6px",fontSize:12,textAlign:"center",fontWeight:800}}>${v.w}</td>
      <td style=${{padding:"6px",fontSize:12,textAlign:"center"}}>${v.l}</td>
      <td style=${{padding:"6px",fontSize:12,textAlign:"center"}}>${v.t}</td>
      <td style=${{padding:"6px",fontSize:12,textAlign:"center",color:df>=0?GR:RD}}>${df>0?"+":""}${df}</td>
     </tr>`})}</tbody></table></div>
     <div className="nfl-m">${srt.map(function(t,i){var v=rec(t),df=v.pf-v.pa;return html`<div key=${t} className="nfl-row" style=${{borderTop:i===1?"2px dashed #B9C8B3":"1px solid #EEF2EB",background:i===0?LO:"#fff"}}>
      <div style=${{display:"flex",justifyContent:"space-between",gap:8,alignItems:"center"}}>
       <${Tm} name=${t} sz=${16} elim=${isElim(t)}></${Tm}>
       <span style=${{fontWeight:800,fontSize:13}}>${wlt(v)}</span>
      </div>
      <div className="lbl" style=${{display:"flex",justifyContent:"space-between",marginTop:4,fontSize:12,fontWeight:700}}>
       <span className="mgr-line" style=${{color:lightName(getOwner(t),O)}}><${Crest} name=${getOwner(t)} sz=${14} />${getOwner(t)}</span>
       <span>GP ${gp(t)}</span>
       <span style=${{color:df>=0?GR:RD}}>${df>0?"+":""}${df}</span>
      </div>
     </div>`})}</div>
    </${Cd}>`})}
   </div>
   <div className="lbl" style=${{fontSize:9,color:GY,marginTop:8}}>Sorted by wins. Shaded row above the dashed line = division leader.</div>
  </div>`:null}

  ${tab==="history"?html`<div style=${{animation:"fadeIn .25s"}}>
   <div className="prizes" style=${{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
    <div style=${{flex:1,minWidth:160,background:LO,borderRadius:8,padding:"14px",border:"1px solid #E9D3BC"}}>
     <div className="lbl" style=${{fontSize:8,color:O,fontWeight:700,letterSpacing:1}}>2025 REGULAR SEASON CHAMPION</div>
     <div style=${Object.assign({fontSize:24,fontWeight:900,color:N},serif)}>🏆 Rippe</div>
     <div className="lbl" style=${{fontSize:10,color:GY}}>83 wins · won by 11 · $150</div>
    </div>
    <div style=${{flex:1,minWidth:160,background:"#ECF7EE",borderRadius:8,padding:"14px",border:"1px solid #BBE0C3"}}>
     <div className="lbl" style=${{fontSize:8,color:GR,fontWeight:700,letterSpacing:1}}>SUPER BOWL LX SIDE BET</div>
     <div style=${Object.assign({fontSize:24,fontWeight:900,color:N},serif)}>🏈 Rippe</div>
     <div className="lbl" style=${{fontSize:10,color:GY,display:"flex",alignItems:"center",gap:4}}><${Tm} name="Seahawks" sz=${14} elim=${false}></${Tm}> Super Bowl LX champions · $75</div>
    </div>
   </div>
   <${Cd} s=${{marginBottom:16}}><${Hd} r="FINAL · RIPPE SWEPT BOTH POTS">2025 FINAL STANDINGS</${Hd}>
    ${HIST.mgrs.map(function(m,i){return html`<div key=${m.name} style=${{padding:"12px 16px",borderTop:i?"1px solid #EEF2EB":"none",background:i===0?LO:"#fff"}}>
     <div style=${{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6,gap:8}}>
      <span className="mgr-line" style=${Object.assign({fontWeight:900,fontSize:15,color:lightName(m.name,N)},serif)}>${i+1}. <${Crest} name=${m.name} sz=${18} />${m.name}</span>
      <span style=${Object.assign({fontWeight:900,fontSize:18,color:i===0?O:N},serif)}>${m.tw} <span className="lbl" style=${{fontSize:10,color:GY,fontFamily:"inherit"}}>${i===0?"":"(-"+(HIST.mgrs[0].tw-m.tw)+")"}</span></span>
     </div>
     <div style=${{display:"flex",flexWrap:"wrap",gap:"4px 12px"}}>${m.teams.map(function(t){return html`<span key=${t[0]} className="lbl" style=${{fontSize:10}}><${Tm} name=${t[0]} sz=${12} elim=${false}></${Tm}> <b>${t[1]}</b></span>`})}</div>
    </div>`})}
   </${Cd}>
  </div>`:null}

  ${tab==="rules"?html`<div style=${{animation:"fadeIn .25s"}}><${Cd} s=${{marginBottom:16}}><${Hd}>OFFICIAL RULES</${Hd}><div style=${{padding:"16px"}}>
   <div style=${Object.assign({fontSize:14,fontWeight:900,color:N,marginBottom:12},serif)}>WINS ARE ALL THAT MATTER</div>
   ${[["THE GAME","4 managers draft 8 NFL teams each. Most combined regular season wins across all 8 teams wins the league."],["DRAFT","Snake format, 8 rounds, all 32 NFL teams. Held "+DRAFT_DATE+". Order: Swaggy, G$, Gainzy, Rippe."],["SCORING","Every regular season win counts as 1. Losses and ties count for nothing. Playoff games don't count toward the league."],["TIEBREAKER","If tied on total wins, the manager whose single best team has the most wins takes it."],["REG SEASON POT","$50 buy-in. Most wins at the end of Week 18 takes $150."],["SUPER BOWL SIDE BET","$25 buy-in. Own the champ - take the pot. The manager who drafted the Super Bowl LXI champion takes $75."]].map(function(x){return html`<div key=${x[0]} style=${{marginBottom:12}}><div className="lbl" style=${{fontSize:9,fontWeight:800,color:O,letterSpacing:1}}>${x[0]}</div><div style=${{fontSize:13,color:N,lineHeight:1.5}}>${x[1]}</div></div>`})}
  </div></${Cd}></div>`:null}
 </div>
 <div className="lbl" style=${{textAlign:"center",padding:"10px 12px 14px",fontSize:12,color:GY}}>NFL Team League ${SEASON} · Defending Champ: <span style=${{color:"#6B4FB3"}}>Rippe</span> · Super Bowl: <span style=${{color:"#6B4FB3"}}>Rippe</span> (Seahawks)</div>
 </div>`;
}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
