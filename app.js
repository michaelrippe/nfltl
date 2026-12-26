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
var ESPN_URL="https://site.web.api.espn.com/apis/v2/sports/football/nfl/standings?season=2026&seasontype=2";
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
var SCORE_URL="https://site.web.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard?season=2026&seasontype=2";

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
var N="#0E3B22",O="#7C4A21",TAN="#E2B07A",LO="#FBF3EA",LN="#f4f1ea",GR="#15803D",RD="#DC2626",GY="#5a554c",GL="#F59E0B",INK="#111111",LINE="#e7e1d4";
var serif={fontFamily:"'Playfair Display',Georgia,serif"};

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
function shortWhen(v){
 if(v==null||v==="")return "";
 var d=new Date(v);
 if(isNaN(d.getTime()))return String(v);
 var time=d.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"});
 if(d.toDateString()===new Date().toDateString())return "Updated "+time;
 return "Updated "+d.toLocaleDateString("en-US",{month:"short",day:"numeric"})+", "+time;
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
function etYmd(date){
 return new Intl.DateTimeFormat("en-CA",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit"}).format(date).replace(/-/g,"");
}
function shiftYmd(ymd,days){
 var d=new Date(Date.UTC(+ymd.slice(0,4),+ymd.slice(4,6)-1,+ymd.slice(6,8)+days));
 return d.getUTCFullYear()+String(d.getUTCMonth()+1).padStart(2,"0")+String(d.getUTCDate()).padStart(2,"0");
}
function slateLabel(kind,ymd){
 if(kind==="next"){
  var months=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
  return "NEXT UP · "+months[Number(ymd.slice(4,6))-1]+" "+Number(ymd.slice(6,8));
 }
 if(kind==="recent")return "RECENT FINALS";
 return "";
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
  var state=st.state||"pre";
  var pre=state==="pre";
  function side(comp){
   var abbr=((comp.team&&comp.team.abbreviation)||"").toUpperCase();
   return {abbr:abbr,name:BY_ABBR[abbr]||(comp.team&&(comp.team.shortDisplayName||comp.team.displayName))||abbr,score:comp.score==null?"":String(comp.score)};
  }
  var a=side(away),h=side(home);
  var when=ev.date||c.date||"";
  games.push({
   id:String(ev.id||games.length),
   date:when,
   ymd:when?etYmd(new Date(when)):"",
   awayAbbr:a.abbr,awayName:a.name,awayScore:pre?"":a.score,
   homeAbbr:h.abbr,homeName:h.name,homeScore:pre?"":h.score,
   showScore:!pre,
   state:state,
   status:pre?kickoffCT(when):(st.shortDetail||st.detail||""),
   live:state==="in"
  });
 });
 return games;
}
function fetchScoreboard(ymd){
 var url=SCORE_URL+(ymd?"&dates="+ymd:"");
 return fetch(url,{cache:"no-store"}).then(function(res){
  if(!res.ok)throw new Error("scoreboard");
  return res.json();
 }).then(function(j){return parseScoreboard(j)});
}
function loadTickerSlate(now){
 var today=etYmd(now||new Date());
 function pack(games,kind,ymd){
  return {games:games,live:games.some(function(g){return g.live}),day:kind,label:slateLabel(kind,ymd),today:today};
 }
 function scan(start,dir,kind,left){
  if(left<=0)return Promise.resolve(null);
  var ymd=shiftYmd(start,dir);
  return fetchScoreboard(ymd).then(function(games){
   if(kind==="recent")games=games.filter(function(g){return g.state==="post"});
   if(games.length)return pack(games,kind,ymd);
   return scan(ymd,dir,kind,left-1);
  });
 }
 return fetchScoreboard(today).then(function(games){
  if(games.length)return pack(games,"today",today);
  return fetchScoreboard("").then(function(weekGames){
   var next="",prev="";
   weekGames.forEach(function(g){
    if(!g.ymd)return;
    if(g.ymd>today&&(!next||g.ymd<next))next=g.ymd;
    if(g.ymd<today&&g.state==="post"&&(!prev||g.ymd>prev))prev=g.ymd;
   });
   if(next){
    var upcoming=weekGames.filter(function(g){return g.ymd===next});
    if(upcoming.length)return pack(upcoming,"next",next);
   }
   if(prev){
    var recent=weekGames.filter(function(g){return g.ymd===prev&&g.state==="post"});
    if(recent.length)return pack(recent,"recent",prev);
   }
   return scan(today,1,"next",8).then(function(found){
    if(found)return found;
    return scan(today,-1,"recent",8).then(function(old){return old||pack([],"today",today)});
   });
  });
 });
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
 return html`<div className="sec-hd">
  <span className="lbl" style=${{color:"#fff",fontSize:12,fontWeight:700}}>${p.children}</span>
  ${p.r?html`<span className="lbl" style=${{color:TAN,fontSize:10,fontWeight:700}}>${p.r}</span>`:null}
 </div>`;
}
function Cd(p){
 return html`<div style=${Object.assign({background:"#fff",borderRadius:8,overflow:"hidden",border:"1px solid "+LINE},p.s||{})}>${p.children}</div>`;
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
 var sheetState=h(false);
 var sheetReady=sheetState[0],setSheetReady=sheetState[1];
 var shareState=h("idle");
 var sharePhase=shareState[0],setShare=shareState[1];
 var menuState=h(false);
 var shareMenu=menuState[0],setShareMenu=menuState[1];
 var toastState=h("");
 var toast=toastState[0],setToast=toastState[1];
 var capState=h(false);
 var capturing=capState[0],setCapturing=capState[1];
 var sRef=r(null);
 var toastTimer=r(null);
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
    setSheetReady(true);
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
    setSheetReady(true);
    if(!shouldPoll(rcRef.current,trusted))stop();
   });
  }
  loadRef.current=load;
  load();
  if(shouldPoll(rcRef.current,trustedRef.current))timer=setInterval(function(){load()},REFRESH_MS);
  return function(){alive=false;stop()};
 },[]);

 var tickState=h({games:[],live:false,day:"today",label:"",today:""});
 var tick=tickState[0],setTick=tickState[1];
 var ticker=tick.games;
 var todayState=h([]);
 var todayGames=todayState[0],setTodayGames=todayState[1];
 var focusState=h("All");
 var focus=focusState[0],setFocus=focusState[1];
 var tickReadyState=h(false);
 var tickReady=tickReadyState[0],setTickReady=tickReadyState[1];
 var tickTrack=r(null);
 var tickPauseState=h(false);
 var tickPaused=tickPauseState[0],setTickPaused=tickPauseState[1];
 var reduceMotion=r(typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches).current;
 var locked=src.trusted&&dataIsFinal(rc);
 var tickerOff=Date.now()>REG_SEASON_END||(src.trusted&&maxGpOf(rc)>=GAMES);
 u(function(){
  if(tickerOff){setTickReady(true);return;}
  var alive=true,timer=null;
  function stop(){if(timer){clearInterval(timer);timer=null}}
  function load(){
   var today=etYmd(new Date());
   return Promise.all([loadTickerSlate(),fetchScoreboard(today).catch(function(){return []})]).then(function(pair){
    if(!alive)return;
    var slate=pair[0]||{games:[],live:false,day:"today",label:"",today:today};
    setTick(slate);
    setTodayGames(pair[1]||[]);
    setTickReady(true);
    if(slate.live||(pair[1]||[]).some(function(g){return g.live})){if(!timer)timer=setInterval(load,60000)}
    else stop();
   }).catch(function(){if(alive)setTickReady(true);});
  }
  load();
  return function(){alive=false;stop()};
 },[tickerOff]);
 u(function(){
  var id=setTimeout(function(){setSheetReady(true);setTickReady(true);},3000);
  return function(){clearTimeout(id)};
 },[]);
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
  return {name:n,teams:t,tw:tw,gp:g,bt:bt,bw:bw,diff:diff,pace:pace};
 });
 var wonToday={};
 todayGames.forEach(function(g){
  if(g.state!=="post")return;
  var aw=parseInt(g.awayScore,10),hw=parseInt(g.homeScore,10);
  if(!isFinite(aw)||!isFinite(hw)||aw===hw)return;
  wonToday[aw>hw?g.awayName:g.homeName]=1;
 });
 mgrs.forEach(function(m){
  m.dayWins=m.teams.reduce(function(n,t){return n+(wonToday[t]?1:0)},0);
  m.prior=m.tw-m.dayWins;
 });
 var ranked=[].concat(mgrs).sort(function(a,b){return b.tw-a.tw||b.bw-a.bw});
 var priorRank={};
 [].concat(mgrs).sort(function(a,b){return b.prior-a.prior||b.bw-a.bw}).forEach(function(m,i){priorRank[m.name]=i+1});
 ranked.forEach(function(m,i){
  var delta=(priorRank[m.name]||i+1)-(i+1);
  m.move=delta>0?"▲"+delta:delta<0?"▼"+(-delta):"—";
  m.moveDir=delta>0?"up":delta<0?"down":"flat";
 });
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
 var mostDiff=[].concat(mgrs).sort(function(a,b){return b.diff-a.diff})[0];
 ranked.forEach(function(m){
  if(m.tw>=1)badges[m.name].push("First Win");
  [25,50,75].forEach(function(n){if(m.tw>=n)badges[m.name].push(n+" Wins")});
  if(best&&best.v.w>0&&best.m===m.name)badges[m.name].push("Sharpshooter · "+best.t+" "+best.v.w+"W");
  if(mostDiff&&mostDiff.diff>0&&mostDiff.name===m.name)badges[m.name].push("Point Machine · +"+mostDiff.diff);
  var hc=hot.filter(function(x){return x.m===m.name}).length;
  if(hc>=1)badges[m.name].push(hc>=2?"Hot Streak · "+hc+" teams":"Hot Streak");
 });
 var focusGames=focus==="All"?[]:todayGames.filter(function(g){return getOwnerSafe(g.awayName)===focus||getOwnerSafe(g.homeName)===focus});
 function getOwnerSafe(t){var o="";MNAMES.forEach(function(n,i){if(ROSTERS[i].indexOf(t)>=0)o=n});return o}

 function getOwner(t){var o="";mgrs.forEach(function(m){if(m.teams.indexOf(t)>=0)o=m.name});return o}

 function showToast(msg){
  setToast(msg);
  if(toastTimer.current)clearTimeout(toastTimer.current);
  toastTimer.current=setTimeout(function(){setToast("")},2200);
 }
 function shareLink(){
  setShareMenu(false);
  var url="https://nfl.playteamleague.com/";
  var payload={title:"NFL Team League 2026",text:"Draft whole NFL teams with friends. Most combined wins takes it. Free to play.",url:url};
  if(navigator.share){
   navigator.share(payload).then(function(){showToast("Shared")}).catch(function(err){
    if(err&&err.name==="AbortError")return;
    copyLink(url);
   });
   return;
  }
  copyLink(url);
 }
 function copyLink(url){
  if(navigator.clipboard&&navigator.clipboard.writeText){
   navigator.clipboard.writeText(url).then(function(){showToast("Link copied")}).catch(function(){showToast("Link copied")});
   return;
  }
  showToast("Link copied");
 }
 function shareImage(){
  if(!sRef.current||sharePhase==="working")return;
  setShareMenu(false);
  setShare("working");
  setCapturing(true);
 }
 u(function(){
  if(!capturing||!sRef.current)return;
  var node=sRef.current;
  loadHtml2Canvas().then(function(h2c){
   return h2c(node,{backgroundColor:"#f4f1ea",scale:2,useCORS:true});
  }).then(function(canvas){
   return new Promise(function(resolve,reject){
    canvas.toBlob(function(blob){blob?resolve(blob):reject(new Error("empty"))},"image/png");
   });
  }).then(function(blob){
   var file=new File([blob],"nfl-tl-2026.png",{type:"image/png"});
   if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){
    return navigator.share({files:[file],title:"NFL Team League 2026 Standings"}).then(function(){showToast("Shared")}).catch(function(err){if(!err||err.name!=="AbortError")throw err});
   }
   var a=document.createElement("a");
   a.href=URL.createObjectURL(blob);
   a.download=file.name;
   a.click();
   setTimeout(function(){URL.revokeObjectURL(a.href)},1500);
   showToast("Image saved");
  }).then(function(){setShare("idle");setCapturing(false)}).catch(function(){setShare("idle");setCapturing(false);showToast("Image failed")});
 },[capturing]);

 var badge=src.error&&!src.trusted?["SNAPSHOT",GL]
  :src.error?["STALE","#B45309"]
  :(src.phase==="final"||(locked&&src.phase!=="checking"))?["FINAL",O]
  :src.phase==="live"?["LIVE",GR]
  :src.trusted?["SAVED","#B45309"]
  :["SNAPSHOT",GL];
 var sub=src.error&&!src.trusted?"Week 5 snapshot · "+BASE_DATE+" · not current"
  :src.error?"Updated "+stamp(src.at)+" · not current"
  :src.phase==="checking"&&src.trusted?"Updated "+stamp(src.at)
  :src.phase==="checking"?"Checking ESPN"
  :(src.phase==="final"||locked)?"Updated "+stamp(src.at)
  :src.phase==="live"?"Updated "+stamp(src.at)+" · every 5 min"
  :"As of "+stamp(src.at);
 var seasonLine=locked?"2026 final":"Week "+week;
 var when=src.error&&!src.trusted?"Snapshot · "+BASE_DATE
  :src.phase==="checking"&&!src.trusted?"Checking"
  :shortWhen(src.at);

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

 var showBody=sheetReady&&(tickerOff||tickReady);
 return html`<div>
 ${showBody?html`<div className="status-strip" data-phase=${src.phase} data-locked=${locked?"1":"0"}>
  <div className="status-strip-phase"><span className=${"status-dot"+(badge[0]==="LIVE"?" live":"")} aria-hidden="true"></span><span>${badge[0]} · ${seasonLine}</span></div>
  <div className="status-strip-mid">
   <div className="status-track" role="progressbar" aria-label="Season progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(progress)}><div className="status-fill" style=${{width:progress+"%"}}></div></div>
   <span className="status-pct">${Math.round(progress)}%</span>
  </div>
  <div className="status-strip-time">${when}</div>
 </div>
 ${ticker.length?html`<div className=${"ticker-wrap"+(tickPaused?" is-paused":"")+(focus!=="All"?" is-filtered":"")} role="region" aria-label="NFL scoreboard" onPointerDown=${function(e){if(e.pointerType==="touch")setTickPaused(true)}} onPointerUp=${function(e){if(e.pointerType==="touch")setTickPaused(false)}} onPointerCancel=${function(){setTickPaused(false)}} onPointerLeave=${function(e){if(e.pointerType==="touch")setTickPaused(false)}}>
  <div className="ticker-track" ref=${tickTrack}>
   ${(reduceMotion?[0]:[0,1]).map(function(copy){return html`<span key=${"copy"+copy} style=${{display:"inline-flex",alignItems:"center",gap:28}}>
    ${tick.label?html`<span className="tick-kicker">${tick.label}</span>`:null}
    ${ticker.map(function(g){
     var awayOwner=getOwner(g.awayName),homeOwner=getOwner(g.homeName);
     var mine=focus!=="All"&&(awayOwner===focus||homeOwner===focus);
     var label=g.awayName+" at "+g.homeName+(g.showScore?", "+g.awayScore+" to "+g.homeScore:"")+(g.status?", "+g.status:"");
     function side(which){
      var owner=which==="away"?awayOwner:homeOwner;
      var abbr=which==="away"?g.awayAbbr:g.homeAbbr;
      var name=which==="away"?g.awayName:g.homeName;
      var score=which==="away"?g.awayScore:g.homeScore;
      var crest=owner&&CREST[owner];
      return html`<span className=${"tick-side"+(crest?" is-owned":"")} style=${crest?{"--crest":crest.fill}:{}}>
       <span className="tick-mark"><${Logo} abbr=${abbr} name=${name} sz=${20} alt="" eager=${true} /></span>
       ${g.showScore?html`<span className="tick-score">${score}</span>`:null}
       ${crest?html`<${Crest} name=${owner} sz=${16} />`:null}
      </span>`;
     }
     return html`<span key=${g.id+"-"+copy} className=${"ticker-item"+(g.live?" live":"")+(mine?" is-mine":"")} role="group" aria-label=${label}>
      <span aria-hidden="true" style=${{display:"inline-flex",alignItems:"center",gap:8}}>
       ${side("away")}<span className="tick-at">@</span>${side("home")}
       <span className="tick-status">${g.status}</span>
      </span>
     </span>`;
    })}
   </span>`})}
  </div>
 </div>`:null}

 <div className="cnt">
  ${src.error?html`<div className="alert" role="alert">
   <div>
    <strong>${src.trusted?"Standings are stale":"ESPN unavailable"}</strong>
    <p>${src.trusted
      ?"Last update "+stamp(src.at)+". Not current."
      :"Week 5 snapshot, "+BASE_DATE+". Not current."}</p>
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
   <div className="mgr-filter" role="toolbar" aria-label="Manager filter">
    <button type="button" className=${"mgr-pill"+(focus==="All"?" on":"")} aria-pressed=${focus==="All"?"true":"false"} onClick=${function(){setFocus("All")}}>All</button>
    ${MNAMES.map(function(name){return html`<button type="button" key=${name} className=${"mgr-pill"+(focus===name?" on":"")} aria-pressed=${focus===name?"true":"false"} onClick=${function(){setFocus(name)}}><${Crest} name=${name} sz=${16} />${name}</button>`})}
   </div>
   ${focus!=="All"?html`<div className="root-bar" role="region" aria-label=${"Today's Games for "+focus}>
    <div className="root-bar-hd"><strong>Today's Games for ${focus}</strong><button type="button" className="root-reset" onClick=${function(){setFocus("All")}}>All</button></div>
    ${focusGames.length?focusGames.map(function(g){
     var mineAway=getOwner(g.awayName)===focus;
     var team=mineAway?g.awayName:g.homeName;
     var opp=mineAway?g.homeName:g.awayName;
     var detail=g.showScore?(mineAway?g.awayScore+"–"+g.homeScore:g.homeScore+"–"+g.awayScore)+" · "+g.status:g.status;
     return html`<div className="root-game" key=${g.id}><span><${Tm} name=${team} sz=${16} elim=${isElim(team)}></${Tm}> vs ${opp}</span><span>${detail}</span></div>`;
    }):html`<div className="mile-empty">No games today.</div>`}
   </div>`:null}
   <${Cd} s=${{marginBottom:16}}>
    <div ref=${sRef} className=${capturing?"is-capturing":""}>
     <div className="sec-hd">
      <span className="lbl" style=${{color:"#fff",fontSize:12,fontWeight:700}}>LEAGUE STANDINGS · ${SEASON}</span>
      <div className="share-wrap">
       <button type="button" className="share-btn" aria-expanded=${shareMenu?"true":"false"} aria-haspopup="menu" onClick=${function(){setShareMenu(!shareMenu)}}>SHARE</button>
       ${shareMenu?html`<div className="share-menu" role="menu">
        <button type="button" role="menuitem" onClick=${shareLink}>Share link</button>
        <button type="button" role="menuitem" onClick=${shareImage}>Share standings image</button>
       </div>`:null}
      </div>
     </div>
     <div style=${{overflowX:"auto"}}>
      <table className="st" style=${{width:"100%"}}><thead><tr style=${{background:LN}}>${["#","MGR","MOVE","WINS","PACE","GB"].map(function(hh){return html`<th key=${hh} className="lbl" style=${{padding:"8px",fontSize:11,fontWeight:800,color:hh==="WINS"?"#137338":hh==="PACE"?O:INK,letterSpacing:"0.06em",textTransform:"uppercase",textAlign:hh==="MGR"?"left":"center"}}>${hh}</th>`})}</tr></thead>
      <tbody>${ranked.map(function(m,i){return html`<tr key=${m.name} style=${{background:i===0?LO:i%2===0?"#faf8f4":"#fff",borderTop:"1px solid "+LINE}}>
       <td style=${Object.assign({padding:"6px 8px",textAlign:"center",fontWeight:800,fontSize:15,color:i===0?O:INK},serif)}>${i+1}${m.moveDir!=="flat"?html`<span className=${"rank-move move-"+m.moveDir}>${m.move}</span>`:null}</td>
       <td style=${{padding:"6px 8px"}}><div className="mgr-line" style=${{fontWeight:700,fontSize:13,color:lightName(m.name,INK),flexWrap:"nowrap"}}><${Crest} name=${m.name} sz=${18} /><span>${m.name}</span>${m.name===CHAMPS.reg?html`<span title="Defending champ" style=${{marginLeft:4}}>🏆</span>`:null}</div></td>
       <td style=${{padding:"6px 8px",textAlign:"center",fontSize:13}}><span className=${"move-"+m.moveDir}>${m.move}</span></td>
       <td className="wins" style=${Object.assign({padding:"6px 8px",textAlign:"center",fontWeight:900,fontSize:18,color:INK},serif)}>${m.tw}${m.dayWins?html`<span className="win-delta">+${m.dayWins}</span>`:null}</td>
       <td className="pace" style=${{padding:"6px 8px",textAlign:"center",fontSize:12,fontWeight:800,color:O}}>${m.gp?m.pace:"—"}</td>
       <td style=${{padding:"6px 8px",textAlign:"center",fontSize:11,color:i===0?GY:RD,fontWeight:700}}>${i===0?"-":topW-m.tw}</td>
      </tr>`})}</tbody></table>
     </div>
     <div className="share-stamp">nfl.playteamleague.com</div>
    </div>
   </${Cd}>

   <${Cd} s=${{marginBottom:16}}>
    <${Hd}>MILESTONE BADGES</${Hd}>
    <div className="mile-grid">${ranked.map(function(m){return html`<div className="mile-mgr" key=${m.name}>
     <div className="mile-name" style=${{color:lightName(m.name,INK)}}><${Crest} name=${m.name} sz=${16} />${m.name}</div>
     ${badges[m.name].length?html`<div className="mile-list">${badges[m.name].map(function(b){return html`<span className="mile-chip" key=${b}>${b}</span>`})}</div>`:html`<div className="mile-empty">No badges yet.</div>`}
    </div>`})}</div>
   </${Cd}>

   <div className="two" style=${{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:16}}>
    <${Cd}><${Hd} r="W3+">🔥 HOT STREAKS</${Hd}><div style=${{padding:"8px 14px"}}>${hot.length===0?html`<div className="lbl" style=${{fontSize:12,color:GY,padding:6}}>No 3-win streaks.</div>`:hot.slice(0,6).map(function(x){return html`<div key=${x.t} style=${{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 0",borderBottom:"1px solid "+LINE,fontSize:13,gap:8}}><${Tm} name=${x.t} elim=${isElim(x.t)}></${Tm}><span style=${{display:"flex",gap:6,alignItems:"center"}}><span className="lbl mgr-line" style=${{fontSize:9,color:lightName(x.m,O),fontWeight:700}}><${Crest} name=${x.m} sz=${14} />${x.m}</span><${Stk} v=${x.v.stk}></${Stk}></span></div>`})}</div></${Cd}>
    <${Cd}><${Hd} r="L3+">🥶 FROZEN TUNDRA</${Hd}><div style=${{padding:"8px 14px"}}>${cold.length===0?html`<div className="lbl" style=${{fontSize:12,color:GY,padding:6}}>No 3-loss streaks.</div>`:cold.slice(0,6).map(function(x){return html`<div key=${x.t} style=${{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 0",borderBottom:"1px solid "+LINE,fontSize:13,gap:8}}><${Tm} name=${x.t} elim=${isElim(x.t)}></${Tm}><span style=${{display:"flex",gap:6,alignItems:"center"}}><span className="lbl mgr-line" style=${{fontSize:9,color:lightName(x.m,O),fontWeight:700}}><${Crest} name=${x.m} sz=${14} />${x.m}</span><${Stk} v=${x.v.stk}></${Stk}></span></div>`})}</div></${Cd}>
   </div>

  </div>`:null}

  ${tab==="rosters"?html`<div className="rosters" style=${{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:12,animation:"fadeIn .25s"}}>
   ${ranked.map(function(m,mi){var srt=[].concat(m.teams).sort(function(a,b){return rec(b).w-rec(a).w});return html`<${Cd} key=${m.name}>
    <div style=${{background:mi===0?O:N,padding:"10px 14px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
     <span className="mgr-line" style=${{color:"#fff",fontWeight:700,fontSize:13}}><${Crest} name=${m.name} sz=${18} />${m.name} <span className="lbl" style=${{fontSize:9,opacity:.7}}>· Pick ${PICK[m.name]}</span></span>
     <span style=${Object.assign({color:"#fff",fontWeight:900,fontSize:18},serif)}>${m.tw}</span>
    </div>
    <table style=${{width:"100%"}}><thead><tr style=${{background:LN}}>${["TEAM","WINS","W-L-T","STK"].map(function(x){return html`<th key=${x} className="lbl" style=${{padding:"6px 8px",fontSize:11,fontWeight:800,color:INK,letterSpacing:"0.06em",textTransform:"uppercase",textAlign:x==="TEAM"?"left":"center"}}>${x}</th>`})}</tr></thead>
    <tbody>${srt.map(function(t){var v=rec(t);return html`<tr key=${t} style=${{borderTop:"1px solid "+LINE}}>
     <td style=${{padding:"7px 8px",fontSize:13}}><${Tm} name=${t} elim=${isElim(t)}></${Tm}></td>
     <td style=${Object.assign({padding:"7px 8px",fontSize:14,textAlign:"center",fontWeight:900,color:INK},serif)}>${v.w}</td>
     <td style=${{padding:"7px 8px",fontSize:12,textAlign:"center",color:GY}}>${wlt(v)}</td>
     <td style=${{padding:"7px 8px",textAlign:"center"}}><${Stk} v=${v.stk}></${Stk}></td>
    </tr>`})}</tbody></table>
   </${Cd}>`})}
  </div>`:null}

  ${tab==="draft"?html`<div style=${{animation:"fadeIn .25s"}}><${Cd}>
   <${Hd} r="LOCKED · SNAKE · 8 RDS">${SEASON} DRAFT · ${DRAFT_DATE.toUpperCase()}</${Hd}>
   <div className="draft-scroll"><table className="dt" style=${{width:"100%",minWidth:460}}><thead><tr style=${{background:LN}}>
    <th className="lbl" style=${{padding:"8px",fontSize:11,width:34,fontWeight:800,letterSpacing:"0.06em",textTransform:"uppercase",color:INK}}>RD</th>
    ${order.map(function(m){return html`<th key=${m} className="lbl" style=${{padding:"8px",fontSize:11,fontWeight:800,letterSpacing:"0.06em",textTransform:"uppercase",color:lightName(m,INK),textAlign:"left"}}><span className="mgr-line"><${Crest} name=${m} sz=${16} />${m}</span> <span style=${{color:GY,fontWeight:600}}>#${PICK[m]}</span></th>`})}
   </tr></thead><tbody>
    ${rounds.map(function(row,ri){return html`<tr key=${ri} style=${{borderTop:"1px solid "+LINE,background:ri%2?"#faf8f4":"#fff"}}>
     <td style=${{padding:"8px",textAlign:"center",fontWeight:800,fontSize:12,color:O}}>${ri+1}${ri%2===0?"→":"←"}</td>
     ${row.map(function(c){var v=rec(c.t);return html`<td key=${c.m} style=${{padding:"8px",fontSize:12}}><div style=${{display:"flex",alignItems:"center",justifyContent:"space-between",gap:4}}><span><span className="lbl" style=${{fontSize:8,color:GY,marginRight:4}}>${c.pick}</span><${Tm} name=${c.t} sz=${14} elim=${isElim(c.t)}></${Tm}></span><span className="lbl" style=${{fontSize:9,color:GY,fontWeight:700}}>${v.w}W</span></div></td>`})}
    </tr>`})}
   </tbody></table></div>
   <div className="draft-cards">
    ${rounds.map(function(row,ri){return html`<section className="draft-round" key=${"c"+ri}>
     <h2>ROUND ${ri+1} ${ri%2===0?"→":"←"}</h2>
     <div className="draft-grid">
      ${row.map(function(c){var v=rec(c.t);return html`<div className="draft-pick" key=${c.m}>
       <div className="meta"><span className="mgr-line" style=${{color:lightName(c.m,INK)}}><${Crest} name=${c.m} sz=${16} />${c.m}</span><span>#${c.pick}</span></div>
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
     <div className="nfl-d"><table style=${{width:"100%"}}><thead><tr style=${{background:LN}}>${["TEAM","MGR","GP","W","L","T","DIFF"].map(function(x){return html`<th key=${x} className="lbl" style=${{padding:"6px",fontSize:11,fontWeight:800,color:INK,letterSpacing:"0.06em",textTransform:"uppercase",textAlign:x==="TEAM"||x==="MGR"?"left":"center"}}>${x}</th>`})}</tr></thead>
     <tbody>${srt.map(function(t,i){var v=rec(t),df=v.pf-v.pa;return html`<tr key=${t} style=${{borderTop:i===1?"2px dashed #d9d0c0":"1px solid "+LINE,background:i===0?LO:"#fff"}}>
      <td style=${{padding:"6px",fontSize:12}}><${Tm} name=${t} sz=${14} elim=${isElim(t)}></${Tm}></td>
      <td className="lbl" style=${{padding:"6px",fontSize:9,color:lightName(getOwner(t),O),fontWeight:700}}><span className="mgr-line"><${Crest} name=${getOwner(t)} sz=${14} />${getOwner(t)}</span></td>
      <td style=${{padding:"6px",fontSize:12,textAlign:"center"}}>${gp(t)}</td>
      <td style=${{padding:"6px",fontSize:12,textAlign:"center",fontWeight:800}}>${v.w}</td>
      <td style=${{padding:"6px",fontSize:12,textAlign:"center"}}>${v.l}</td>
      <td style=${{padding:"6px",fontSize:12,textAlign:"center"}}>${v.t}</td>
      <td style=${{padding:"6px",fontSize:12,textAlign:"center",color:df>=0?GR:RD}}>${df>0?"+":""}${df}</td>
     </tr>`})}</tbody></table></div>
     <div className="nfl-m">${srt.map(function(t,i){var v=rec(t),df=v.pf-v.pa;return html`<div key=${t} className="nfl-row" style=${{borderTop:i===1?"2px dashed #d9d0c0":"1px solid "+LINE,background:i===0?LO:"#fff"}}>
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
   <div className="lbl" style=${{fontSize:9,color:GY,marginTop:8}}>By wins. Shaded row is the division leader.</div>
  </div>`:null}

  ${tab==="history"?html`<div style=${{animation:"fadeIn .25s"}}>
   <div className="prizes" style=${{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
    <div style=${{flex:1,minWidth:160,background:"#fff",borderRadius:8,padding:"14px",border:"1px solid "+LINE}}>
     <div className="lbl" style=${{fontSize:11,color:O,fontWeight:800,letterSpacing:"0.06em",textTransform:"uppercase"}}>2025 REG CHAMP</div>
     <div style=${Object.assign({fontSize:24,fontWeight:900,color:INK},serif)}>🏆 Rippe</div>
     <div className="lbl" style=${{fontSize:10,color:GY}}>83 wins · won by 11</div>
    </div>
    <div style=${{flex:1,minWidth:160,background:"#fff",borderRadius:8,padding:"14px",border:"1px solid "+LINE}}>
     <div className="lbl" style=${{fontSize:11,color:GR,fontWeight:800,letterSpacing:"0.06em",textTransform:"uppercase"}}>SUPER BOWL LX</div>
     <div style=${Object.assign({fontSize:24,fontWeight:900,color:INK},serif)}>🏈 Rippe</div>
     <div className="lbl" style=${{fontSize:10,color:GY,display:"flex",alignItems:"center",gap:4}}><${Tm} name="Seahawks" sz=${14} elim=${false}></${Tm}> Champions</div>
    </div>
   </div>
   <${Cd} s=${{marginBottom:16}}><${Hd} r="FINAL">2025 FINAL STANDINGS</${Hd}>
    ${HIST.mgrs.map(function(m,i){return html`<div key=${m.name} style=${{padding:"12px 16px",borderTop:i?"1px solid "+LINE:"none",background:i===0?LO:"#fff"}}>
     <div style=${{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6,gap:8}}>
      <span className="mgr-line" style=${Object.assign({fontWeight:900,fontSize:15,color:lightName(m.name,INK)},serif)}>${i+1}. <${Crest} name=${m.name} sz=${18} />${m.name}</span>
      <span style=${Object.assign({fontWeight:900,fontSize:18,color:i===0?O:INK},serif)}>${m.tw} <span className="lbl" style=${{fontSize:10,color:GY,fontFamily:"inherit"}}>${i===0?"":"(-"+(HIST.mgrs[0].tw-m.tw)+")"}</span></span>
     </div>
     <div style=${{display:"flex",flexWrap:"wrap",gap:"4px 12px"}}>${m.teams.map(function(t){return html`<span key=${t[0]} className="lbl" style=${{fontSize:10}}><${Tm} name=${t[0]} sz=${12} elim=${false}></${Tm}> <b>${t[1]}</b></span>`})}</div>
    </div>`})}
   </${Cd}>
  </div>`:null}

  ${tab==="rules"?html`<div style=${{animation:"fadeIn .25s"}}><${Cd} s=${{marginBottom:16}}><${Hd}>RULES</${Hd}><div style=${{padding:"16px"}}>
   <div style=${Object.assign({fontSize:14,fontWeight:900,color:INK,marginBottom:12},serif)}>WINS ARE ALL THAT MATTER</div>
   ${[["THE GAME","4 managers. 8 NFL teams each. Most regular-season wins takes it."],["DRAFT","Snake. 8 rounds. All 32 teams. "+DRAFT_DATE+". Order: Swaggy, G$, Gainzy, Rippe."],["SCORING","A regular-season win counts as 1. Losses, ties, and playoffs do not."],["TIEBREAKER","Tied on wins: the best single team takes it."],["FREE","No buy-in. No prizes. Most wins takes the league."]].map(function(x){return html`<div key=${x[0]} style=${{marginBottom:12}}><div className="lbl" style=${{fontSize:11,fontWeight:800,color:O,letterSpacing:"0.06em",textTransform:"uppercase"}}>${x[0]}</div><div style=${{fontSize:13,color:INK,lineHeight:1.5}}>${x[1]}</div></div>`})}
  </div></${Cd}></div>`:null}
 </div>
 <div className="site-footer">Team League · <a href="https://playteamleague.com">playteamleague.com</a> · Live via ESPN</div>`:null}
 ${toast?html`<div className="toast" role="status">${toast}</div>`:null}
 </div>`;
}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
