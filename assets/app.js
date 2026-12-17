/* Pravasolsavam 2027 · festival page.  Everything you may want to change is in CONFIG, CATS, EVENTS and TL. */
var CONFIG={
 SHEET_URL:"https://script.google.com/macros/s/AKfycby1Ib5hn8pMXLZ0HnKXoZBmYNZE8doRZUR-6qzTtka4A9-1UHWFB2M3tOgJ0boBQEUD/exec",                     /* paste the Google Apps Script Web App URL here (see README) */
 SITE_URL:"https://pravasolsavam-2027-registration.vercel.app",
 WHATSAPP:"97336617916",           /* fallback number: Akbar Shah */
 OPEN:Date.UTC(2027,0,8,13,0,0),   /* 8 Jan 2027, 4:00 PM Bahrain */
 LIVE_MIN:25,                      /* show the live count only above this number */
 TIMEOUT:8000,
 DEADLINES:{ind:"2027-01-03",wri:"2027-02-05",sing:"2027-01-03",dance:"2027-02-28",speech:"2027-01-03",grp:"2027-02-28"}
};
var CATS=[
 {k:"ind",en:"Individual Stage",ml:"വ്യക്തിഗത ഇനങ്ങൾ",date:"Fri 8 Jan",venue:"Pravasi Center, Zinj",img:"comedy.jpg",c:"#c8102e"},
 {k:"wri",en:"Writing",ml:"രചനാ മത്സരങ്ങൾ",date:"Fri 12, 19 & 26 Feb",venue:"Disha Center, Riffa",img:"writing.jpg",c:"#1f7a55"},
 {k:"sing",en:"Singing",ml:"ഗാനാലാപനം",date:"Fri 15 Jan",venue:"Pravasi Center, Zinj",img:"singing.jpg",c:"#7a1fa2"},
 {k:"dance",en:"Classical Dance",ml:"ശാസ്ത്രീയ നൃത്തം",date:"Fri 12 Mar",venue:"BMC Media City",art:"bharatanatyam.png",c:"#ff7a00"},
 {k:"speech",en:"Speech",ml:"പ്രസംഗം",date:"Fri 22 Jan",venue:"Pravasi Center, Zinj",img:"speech.jpg",c:"#c8102e"},
 {k:"grp",en:"Group Stage",ml:"സംഘ ഇനങ്ങൾ",date:"Fri 19 Mar",venue:"BMC Media City",img:"oppana.jpg",c:"#1f7a55"}
];
/* n, cat, English, Malayalam, min age, max age, team min, team max */
var EVENTS=[
 [1,"ind","Mimicry","മിമിക്രി",15,99],[2,"ind","Mono Act","മോണോ ആക്ട്",15,99],[3,"ind","Stand-up Comedy","",15,99],
 [4,"wri","Story Writing · Malayalam","കഥാരചന",19,99],[5,"wri","Story Writing · English","",15,18],
 [6,"wri","Poem Writing · Malayalam","കവിതാരചന",19,99],[7,"wri","Poem Writing · English","",15,18],
 [8,"wri","Essay Writing · Malayalam","പ്രബന്ധ രചന",19,99],[9,"wri","Essay Writing · English","",15,18],
 [10,"sing","Mappilappattu","മാപ്പിളപ്പാട്ട്",15,99],[11,"sing","Nadan Pattu","നാടൻ പാട്ട്",15,99],[12,"sing","Lalithaganam","ലളിതഗാനം",15,99],[13,"sing","Kavithalapanam","കവിതാലാപനം",15,99],
 [14,"dance","Kuchipudi","കുച്ചിപ്പുഡി",15,99],[15,"dance","Bharatanatyam","ഭരതനാട്യം",15,99],
 [16,"speech","Speech · Malayalam","പ്രസംഗം",15,99],[17,"speech","Speech · English","",15,99],
 [18,"grp","Oppana","ഒപ്പന",15,99,7,10],[19,"grp","Kolkali","കോൽക്കളി",15,99,8,12],[20,"grp","Thiruvathira","തിരുവാതിര",15,99,8,10],[21,"grp","Margamkali","മാർഗംകളി",15,99,8,10],[22,"grp","Duff Muttu","ദഫ് മുട്ട്",15,99,8,12],[23,"grp","Drama","നാടകം",15,99,5,12],[24,"grp","Mime","മൈം",15,99,4,8]
].map(function(a){return{n:a[0],k:a[1],en:a[2],ml:a[3],amin:a[4],amax:a[5],tmin:a[6]||0,tmax:a[7]||0,grp:a[1]==="grp"}});
var TL=[
 {d:"19 Dec",t:"Press meet and logo launch",p:"The festival is announced to the media.",r:"Sat 19 Dec 2026"},
 {d:"21 Dec",t:"District leaders' meeting",p:"Rules, entries and dates are finalised with every district. Pravasi Center, Zinj · 8 PM.",r:"Mon 21 Dec 2026"},
 {d:"8 Jan",t:"Opening Friday · Individual stage",p:"Mimicry, Mono Act and Stand-up Comedy. Pravasi Center, Zinj.",r:"Fri 8 Jan 2027"},
 {d:"15 Jan",t:"Singing Friday",p:"Mappilappattu, Nadan Pattu, Lalithaganam and Kavithalapanam. Pravasi Center, Zinj.",r:"Fri 15 Jan"},
 {d:"22 Jan",t:"Speech Friday",p:"Speech in Malayalam and English. Pravasi Center, Zinj. Fri 29 Jan is kept as the reserve day.",r:"Fri 22 Jan"},
 {d:"12 · 19 · 26 Feb",t:"Writing on the Ramadan Fridays",p:"Story on 12 Feb, poem on 19 Feb and essay on 26 Feb, each in Malayalam and English, from 2 PM at Disha Center, Riffa. No stage events in Ramadan.",r:"Ramadan Fridays",cls:"rm"},
 {d:"12 Mar",t:"Classical dance Friday",p:"Kuchipudi and Bharatanatyam. BMC Media City.",r:"Fri 12 Mar"},
 {d:"19 Mar",t:"Group stage Friday",p:"Two stages run at the same time at BMC Media City: Oppana, Thiruvathira, Margamkali and Drama on one, Kolkali, Duff Muttu and Mime on the other.",r:"Fri 19 Mar"},
 {d:"26 Mar",t:"Grand Finale · ഗ്രാൻഡ് ഫിനാലെ",p:"Winners perform and the Ever-Rolling Trophy is presented. Indian Club, Bahrain · 6 to 9 PM.",r:"Fri 26 Mar 2027",cls:"fn"}
];
var DIST=[["Thiruvananthapuram","തിരുവനന്തപുരം"],["Kollam","കൊല്ലം"],["Pathanamthitta","പത്തനംതിട്ട"],["Alappuzha","ആലപ്പുഴ"],["Kottayam","കോട്ടയം"],["Idukki","ഇടുക്കി"],["Ernakulam","എറണാകുളം"],["Thrissur","തൃശ്ശൂർ"],["Palakkad","പാലക്കാട്"],["Malappuram","മലപ്പുറം"],["Kozhikode","കോഴിക്കോട്"],["Wayanad","വയനാട്"],["Kannur","കണ്ണൂർ"],["Kasaragod","കാസർഗോഡ്"]];
(function(){
"use strict";
var $=function(i){return document.getElementById(i)},RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var NS="http://www.w3.org/2000/svg";
function el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function rnd(a,b){return a+Math.random()*(b-a)}
function catOf(k){return CATS.filter(function(c){return c.k===k})[0]}
function closed(k){var d=CONFIG.DEADLINES[k].split("-");return Date.now()>Date.UTC(+d[0],+d[1]-1,+d[2],20,59,59)}
function dlText(k){var d=CONFIG.DEADLINES[k].split("-"),m=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return(+d[2])+" "+m[+d[1]-1]}

/* ---------- scenery ---------- */
function stars(){var c=$("stars").children,n=[0,0].map(function(){var s=[];for(var i=0;i<70;i++)s.push(rnd(0,100).toFixed(1)+"vw "+rnd(0,100).toFixed(1)+"vh 0 "+(Math.random()<.2?1:0)+"px rgba(255,"+(235+Math.floor(rnd(0,20)))+",210,"+rnd(.5,1).toFixed(2)+")");return s.join(",")});c[0].style.boxShadow=n[0];c[1].style.boxShadow=n[1]}
function bulbs(svg,W,sw,y0,sag,per){var cols=["#ffd166","#ff8a1f","#ff4d5a","#7be0a4","#fff3c4"],i=0;
 sw.forEach(function(s){var x0=s[0],x1=s[1],my=y0+sag;el("path",{d:"M"+x0+" "+y0+" Q"+((x0+x1)/2)+" "+(y0+sag*2)+" "+x1+" "+y0,fill:"none",stroke:"#3a2a12","stroke-width":2},svg);
  for(var t=.04;t<1;t+=per){var x=(1-t)*(1-t)*x0+2*(1-t)*t*((x0+x1)/2)+t*t*x1,y=(1-t)*(1-t)*y0+2*(1-t)*t*(y0+sag*2)+t*t*y0,c=cols[i%cols.length],g=el("g",{"class":"b",style:"animation-delay:"+((i%9)*.27)+"s"},svg);
   el("circle",{cx:x,cy:y+7,r:11,fill:c,opacity:.28},g);el("ellipse",{cx:x,cy:y+7,rx:4,ry:6,fill:c},g);i++}})}
function lights(){var s=$("lights");bulbs(s,1200,[[-20,420],[400,820],[780,1220]],8,34,.09);}
function palm(svg,x,y,sc,lean){var g=el("g",{transform:"translate("+x+" "+y+") scale("+sc+")",fill:"#07040f"},svg),h=330;
 el("path",{d:"M-9 0 Q"+(lean*.4)+" "+(-h*.5)+" "+lean+" "+(-h)+" L"+(lean+8)+" "+(-h)+" Q"+(lean*.4+9)+" "+(-h*.5)+" 9 0Z"},g);
 for(var a=-170;a<=-10;a+=22){var r=a*Math.PI/180,L=rnd(120,170),ex=lean+Math.cos(r)*L,ey=-h+Math.sin(r)*L*.55+55,cx=lean+Math.cos(r)*L*.5,cy=-h+Math.sin(r)*L*.9-25;
  el("path",{d:"M"+lean+" "+(-h)+" Q"+cx+" "+cy+" "+ex+" "+ey+" Q"+cx+" "+(cy+16)+" "+lean+" "+(-h+6)+"Z"},g)}}
function palms(){var s=$("palms");palm(s,70,600,1.15,-34);palm(s,200,600,.8,22);palm(s,1130,600,1.2,30);palm(s,1010,600,.85,-26);palm(s,610,600,.55,10)}
function pook(){var s=$("pook"),R=[[40,236,22,52,"#fff7e6"],[32,198,22,46,"#ff9a1f"],[28,162,20,42,"#c8102e"],[24,128,19,38,"#f5c451"],[18,96,18,34,"#1f7a55"],[12,66,16,30,"#ff6a00"],[8,38,14,26,"#fff7e6"]];
 R.forEach(function(r,ri){var g=el("g",{transform:"rotate("+(ri%2?180/r[0]:0)+")"},s);for(var i=0;i<r[0];i++)el("ellipse",{cx:0,cy:-r[1],rx:r[2]/2,ry:r[3]/2,fill:r[4],stroke:"rgba(0,0,0,.3)","stroke-width":1.2,transform:"rotate("+(i*360/r[0])+")"},g)});
 el("circle",{r:20,fill:"#f5c451",stroke:"#8a5a10","stroke-width":3},s)}
function kuda(){var sy=el("svg",{width:0,height:0,style:"position:absolute"},document.body);sy.setAttribute("aria-hidden","true");
 var d=el("defs",{},sy),sm=el("symbol",{id:"kd",viewBox:"0 0 100 128"},d);
 el("line",{x1:50,y1:60,x2:50,y2:126,stroke:"#c8962e","stroke-width":3.5,"stroke-linecap":"round"},sm);
 el("path",{d:"M4 62 Q50 -14 96 62Z",fill:"currentColor",stroke:"#f5c451","stroke-width":2.5},sm);
 for(var i=0;i<8;i++){el("circle",{cx:12+i*11.1,cy:62,r:6.5,fill:"currentColor",stroke:"#f5c451","stroke-width":1.8},sm);el("line",{x1:12+i*11.1,y1:68,x2:12+i*11.1,y2:80,stroke:"#f5c451","stroke-width":1.6},sm);el("circle",{cx:12+i*11.1,cy:82,r:3,fill:"#ffe08a"},sm)}
 [[50,18],[36,32],[64,32],[24,46],[50,36],[76,46],[40,50],[60,50]].forEach(function(p){el("circle",{cx:p[0],cy:p[1],r:3,fill:"#ffe08a"},sm)});
 el("circle",{cx:50,cy:6,r:5,fill:"#f5c451"},sm);
 var cols=["#c8102e","#1f7a55","#7a1fa2","#ff7a00","#c8102e","#1f7a55","#7a1fa2"],w=$("kuda");
 cols.forEach(function(c,i){var v=el("svg",{viewBox:"0 0 100 128",style:"--i:"+i+";color:"+c},w);el("use",{href:"#kd"},v)})}
function lanterns(){var w=$("lant"),n=window.innerWidth<600?7:12;for(var i=0;i<n;i++){var l=document.createElement("i");l.style.cssText="left:"+rnd(2,96)+"%;--s:"+rnd(14,26).toFixed(0)+"px;--t:"+rnd(14,26).toFixed(1)+"s;--dl:"+(-rnd(0,24)).toFixed(1)+"s;--x:"+rnd(-40,40).toFixed(0)+"px";w.appendChild(l)}}
function ticker(){var t=$("tick"),h="";for(var r=0;r<2;r++)EVENTS.forEach(function(e){h+="<span>"+(e.ml||e.en)+"</span>"});t.innerHTML=h}
function parade(){var a=["kathakali","woman","chenda","dancer","bharatanatyam","veena","book"],h="";for(var r=0;r<2;r++)a.forEach(function(n){h+='<img loading="lazy" src="assets/art/'+n+'.png" alt="">'});$("pt").innerHTML=h}

/* ---------- fireworks ---------- */
var fw={c:null,x:null,p:[],on:false,
 init:function(){this.c=$("fw");this.x=this.c.getContext("2d");var s=this,f=function(){var d=Math.min(window.devicePixelRatio||1,1.5);s.c.width=innerWidth*d;s.c.height=innerHeight*d;s.d=d};f();addEventListener("resize",f)},
 burst:function(x,y,n,cols){if(RM)return;n=n||(innerWidth<600?46:70);cols=cols||["#ffd166","#ff8a1f","#ff4d5a","#7be0a4","#fff3c4","#ffb3ff"];var c=cols[Math.floor(Math.random()*cols.length)],c2=cols[Math.floor(Math.random()*cols.length)];
  for(var i=0;i<n;i++){var a=Math.PI*2*i/n+rnd(-.05,.05),v=rnd(1.6,5.4);this.p.push({x:x*this.d,y:y*this.d,vx:Math.cos(a)*v*this.d,vy:Math.sin(a)*v*this.d,l:1,c:i%3?c:c2,r:rnd(1.2,2.6)*this.d})}
  if(!this.on){this.on=true;requestAnimationFrame(this.loop.bind(this))}},
 show:function(k){if(RM)return;var s=this;for(var i=0;i<k;i++)setTimeout(function(){s.burst(rnd(.12,.88)*innerWidth,rnd(.12,.5)*innerHeight)},i*340)},
 loop:function(){var x=this.x,c=this.c;x.globalCompositeOperation="destination-out";x.fillStyle="rgba(0,0,0,.2)";x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation="lighter";
  var alive=[];for(var i=0;i<this.p.length;i++){var q=this.p[i];q.vx*=.985;q.vy=q.vy*.985+.045*this.d;q.x+=q.vx;q.y+=q.vy;q.l-=.014;if(q.l>0){x.globalAlpha=Math.max(0,q.l);x.fillStyle=q.c;x.beginPath();x.arc(q.x,q.y,q.r,0,6.3);x.fill();alive.push(q)}}
  x.globalAlpha=1;this.p=alive;if(alive.length)requestAnimationFrame(this.loop.bind(this));else{this.on=false;x.clearRect(0,0,c.width,c.height)}}};

/* ---------- audio ---------- */
var B=$("bgm"),LA=$("logoamb"),S=$("snd"),V=$("vid"),muted=false,AC;
function ctx(){try{if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}if(AC&&AC.state==="suspended")AC.resume()}catch(e){}return AC}
function tone(f,t,d,g){var a=ctx();if(!a||muted)return;var o=a.createOscillator(),n=a.createGain(),s=a.currentTime+t;o.type="sine";o.frequency.value=f;n.gain.setValueAtTime(0,s);n.gain.linearRampToValueAtTime(g,s+.02);n.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(n);n.connect(a.destination);o.start(s);o.stop(s+d+.05)}
function whoosh(){var a=ctx();if(!a||muted)return;var len=Math.floor(a.sampleRate*1.3),buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);for(var i=0;i<len;i++)d[i]=Math.random()*2-1;var src=a.createBufferSource();src.buffer=buf;var f=a.createBiquadFilter();f.type="bandpass";f.Q.value=1.1;var n=a.createGain(),t=a.currentTime;f.frequency.setValueAtTime(260,t);f.frequency.exponentialRampToValueAtTime(4800,t+1.1);n.gain.setValueAtTime(0,t);n.gain.linearRampToValueAtTime(.32,t+.6);n.gain.linearRampToValueAtTime(0,t+1.25);src.connect(f);f.connect(n);n.connect(a.destination);src.start(t)}
function chime(){[523.25,659.25,783.99,1046.5,1318.5].forEach(function(f,i){tone(f,i*.11,1.6,.15);tone(f*2,i*.11,.8,.035)})}
function ramp(a,to,ms,stop){var st=a.volume,n=Math.max(1,ms/60),i=0,f=setInterval(function(){i++;a.volume=Math.max(0,Math.min(1,st+(to-st)*i/n));if(i>=n){clearInterval(f);if(stop)a.pause()}},60)}
var laDone=false;
function logoOnce(){if(laDone||muted)return;laDone=true;LA.volume=1;var p=LA.play();if(p&&p.catch)p.catch(function(){laDone=false;arm()})}
function arm(){var f=function(e){removeEventListener("pointerdown",f,true);removeEventListener("keydown",f,true);if(e&&e.target&&e.target.closest&&e.target.closest("#enter"))return;if(!entered)logoOnce()};addEventListener("pointerdown",f,true);addEventListener("keydown",f,true)}
function festivalMusic(){if(muted)return;if(!B.paused){ramp(B,.4,1800);return}B.muted=false;try{B.volume=0}catch(e){}var p=B.play();if(p&&p.then)p.then(function(){ramp(B,.35,2400)}).catch(function(){var r=function(){removeEventListener("pointerdown",r);if(!muted){B.volume=.35;B.play()}};addEventListener("pointerdown",r)});else ramp(B,.35,2400)}
S.onclick=function(){muted=!muted;S.textContent=muted?"🔇":"🔊";S.setAttribute("aria-pressed",muted?"true":"false");if(muted){B.pause();LA.pause()}else if(entered){B.volume=.35;B.play()}};

/* ---------- entry ---------- */
var entered=false,opened=false,wTimer;
function openGates(){if(opened)return;opened=true;clearTimeout(wTimer);try{V.pause()}catch(e){}
 var r=$("reel");r.style.transition="opacity .5s";r.style.opacity="0";setTimeout(function(){r.classList.remove("on");r.style.opacity="";r.style.transition=""},520);
 var g=$("gate");g.classList.add("open");document.body.classList.add("on");whoosh();setTimeout(chime,500);
 setTimeout(festivalMusic,700);setTimeout(function(){fw.show(7)},RM?0:900);
 setTimeout(function(){g.classList.add("done");document.body.classList.remove("lock");setTimeout(function(){g.style.display="none"},1100)},RM?50:2300)}
function enter(){if(entered)return;entered=true;try{LA.pause()}catch(e){}laDone=true;ctx();
 B.muted=false;try{B.volume=0}catch(e){}if(!muted){var u=B.play();if(u&&u.then)u.then(function(){ramp(B,.3,1800)}).catch(function(){var rr=function(){removeEventListener("pointerdown",rr);if(!muted){B.volume=.3;B.play()}};addEventListener("pointerdown",rr)});else ramp(B,.3,1800)}
 var r=$("reel");r.classList.add("on");try{V.currentTime=0}catch(e){}V.muted=true;V.volume=0;
 wTimer=setTimeout(openGates,7000);V.onplaying=function(){clearTimeout(wTimer)};V.onended=openGates;V.onerror=openGates;
 var p;try{p=V.play()}catch(e){openGates();return}
 if(p&&p.catch)p.catch(function(){V.muted=true;var q;try{q=V.play()}catch(e){openGates();return}if(q&&q.catch)q.catch(openGates)})}
$("enter").onclick=enter;$("skip").onclick=openGates;

/* ---------- content ---------- */
function stalls(){var h="";CATS.forEach(function(c){var ev=EVENTS.filter(function(e){return e.k===c.k}),cl=closed(c.k);
 h+='<article class="stall rv m-'+c.k+'" style="--c1:'+c.c+'"><div class="awn"></div><div class="ph'+(c.art?" art":"")+'"><i style="background-image:url(assets/'+(c.art?"art/"+c.art:"images/"+c.img)+')"></i></div><div class="in"><h3>'+c.en+'</h3><div class="m">'+c.ml+'</div><div class="when"><span>📅 <b>'+c.date+'</b></span><span>📍 '+c.venue+'</span><span>⏳ '+(cl?"Registration closed":"Closes "+dlText(c.k))+'</span></div><button class="xb" type="button" aria-expanded="false">'+ev.length+' events</button><div class="evl"><div>';
 ev.forEach(function(e){var rule=e.grp?(e.tmin+"–"+e.tmax+" members"):"solo",age=e.amax<99?e.amin+"–"+e.amax+" yrs":e.amin+"+";h+='<div class="ev"><span class="no">'+e.n+'</span><span class="tx"><b>'+e.en+(e.ml?' · <span class="ml">'+e.ml+'</span>':"")+'</b><small>Age '+age+' · '+rule+'</small></span><button class="go" type="button" data-n="'+e.n+'"'+(cl?" disabled":"")+'>Register</button></div>'});
 h+='</div></div></div></article>'});$("stalls").innerHTML=h;
 $("stalls").onclick=function(ev){var x=ev.target.closest(".xb");if(x){var s=x.closest(".stall"),o=s.classList.toggle("open");x.setAttribute("aria-expanded",o);return}
  var g=ev.target.closest(".go");if(g&&!g.disabled){var n=+g.dataset.n;if(sel[n]){delete sel[n];sync()}else{sel[n]=true;sync();toast("Added: "+byN(n).en)}}}}

/* Rules and regulations: draft, confirmed at the district meeting. en = English, ml = Malayalam */
var RULES=[
 {t:"General",m:"പൊതുവായ നിയമങ്ങൾ",r:[
  ["Pravasolsavam 2027 is organised by Pravasi Welfare Bahrain. The decisions of the organising committee are final.","പ്രവാസി വെൽഫെയർ ബഹ്റൈൻ സംഘടിപ്പിക്കുന്ന മത്സരമാണ് പ്രവാസോത്സവം 2027. സംഘാടക സമിതിയുടെ തീരുമാനം അന്തിമമായിരിക്കും."],
  ["Entry is only through districts. Every participant competes for the one Kerala district they belong to.","ജില്ലകൾ വഴി മാത്രമാണ് പ്രവേശനം. ഓരോ മത്സരാർഥിയും തന്റെ സ്വന്തം ജില്ലയ്ക്കുവേണ്ടിയാണ് മത്സരിക്കുന്നത്."],
  ["Members of any organisation may take part. Points and trophies count at district level only.","ഏത് സംഘടനയിലെ അംഗത്തിനും പങ്കെടുക്കാം. പോയിന്റുകളും ട്രോഫികളും ജില്ലാ തലത്തിൽ മാത്രമാണ് കണക്കാക്കുക."]]},
 {t:"Who can take part",m:"യോഗ്യത",r:[
  ["Participants must be 15 years or older on 25 December 2026 and hold a valid Bahrain CPR.","2026 ഡിസംബർ 25-ന് 15 വയസ്സോ അതിൽ കൂടുതലോ പ്രായമുള്ളവരും സാധുവായ ബഹ്റൈൻ സി.പി.ആർ ഉള്ളവരുമായിരിക്കണം മത്സരാർഥികൾ."],
  ["Writing: English for ages 15 to 18, Malayalam for 19 and above.","രചനാ മത്സരങ്ങൾ: ഇംഗ്ലീഷ് 15 മുതൽ 18 വയസ്സ് വരെ, മലയാളം 19 വയസ്സും അതിനുമുകളിലും."],
  ["Participants under 18 need the consent of a parent or guardian.","18 വയസ്സിന് താഴെയുള്ളവർക്ക് രക്ഷിതാവിന്റെ സമ്മതം വേണം."]]},
 {t:"Registration and fees",m:"രജിസ്ട്രേഷനും ഫീസും",r:[
  ["Register on this page. One registration can include several events, and you receive a Registration ID.","ഈ പേജിൽ രജിസ്റ്റർ ചെയ്യുക. ഒരു രജിസ്ട്രേഷനിൽ ഒന്നിലധികം ഇനങ്ങൾ ചേർക്കാം. നിങ്ങൾക്ക് ഒരു രജിസ്ട്രേഷൻ ഐ.ഡി ലഭിക്കും."],
  ["Give your name exactly as it is in your CPR. Wrong or duplicate details may lead to cancellation.","പേര് സി.പി.ആറിൽ ഉള്ളതുപോലെ തന്നെ നൽകണം. തെറ്റായതോ ആവർത്തിച്ചതോ ആയ വിവരങ്ങൾ റദ്ദാക്കലിന് ഇടയാക്കാം."],
  ["@DL@","രജിസ്ട്രേഷൻ അവസാനിക്കുന്ന തീയതികൾ മുകളിൽ നൽകിയിരിക്കുന്നു."],
  ["Fee: BD 1 per person for each individual event, BD 3 per team for each group event. Pay nothing now. Your district announces how to pay.","ഫീസ്: വ്യക്തിഗത ഇനത്തിന് ഒരാൾക്ക് 1 ദിനാർ, സംഘ ഇനത്തിന് ഒരു ടീമിന് 3 ദിനാർ. ഇപ്പോൾ പണമടയ്ക്കേണ്ടതില്ല. എങ്ങനെ അടയ്ക്കണമെന്ന് നിങ്ങളുടെ ജില്ല അറിയിക്കും."]]},
  {t:"Dates",m:"തീയതികൾ",r:[
   ["All competitions are held on Fridays between 8 January and 26 March 2027. There is no Ramadan break: stage events are in January and March, and writing is held on the Ramadan Fridays from 2 PM.","എല്ലാ മത്സരങ്ങളും 2027 ജനുവരി 8 മുതൽ മാർച്ച് 26 വരെയുള്ള വെള്ളിയാഴ്ചകളിലാണ്. റമദാൻ ഇടവേളയില്ല: വേദി ഇനങ്ങൾ ജനുവരിയിലും മാർച്ചിലും, രചനാ മത്സരങ്ങൾ റമദാനിലെ വെള്ളിയാഴ്ചകളിൽ ഉച്ചയ്ക്ക് 2 മണി മുതലും നടക്കും."]]},
  {t:"Group events",m:"സംഘ ഇനങ്ങൾ",r:[
   ["@TS@","ടീം അംഗങ്ങളുടെ എണ്ണം ഓരോ ഇനത്തിനും മുകളിൽ കാണിച്ച പരിധിക്കുള്ളിൽ ആയിരിക്കണം."],
   ["Classical dance is on Friday 12 March and the group stage on Friday 19 March, both at BMC Media City. The group stage runs on two stages at the same time.","ശാസ്ത്രീയ നൃത്തം മാർച്ച് 12 വെള്ളിയാഴ്ചയും ഗ്രൂപ്പ് ഇനങ്ങൾ മാർച്ച് 19 വെള്ളിയാഴ്ചയും ബി.എം.സി മീഡിയ സിറ്റിയിലാണ്. ഗ്രൂപ്പ് ഇനങ്ങൾ ഒരേ സമയം രണ്ട് വേദികളിലായി നടക്കും."]]},
  {t:"Time limit and the bell",m:"സമയപരിധിയും ബെല്ലും",r:[
   ["Every performance has a fixed time limit: 6 minutes for mimicry and stand-up comedy, 7 for mono act, 5 for singing and speech, 8 for classical dance, 10 for group items and 20 for drama. Writing is 60 minutes.","ഓരോ അവതരണത്തിനും നിശ്ചിത സമയപരിധിയുണ്ട്: മിമിക്രിക്കും സ്റ്റാൻഡ്-അപ്പ് കോമഡിക്കും 6 മിനിറ്റ്, മോണോ ആക്ടിന് 7, ഗാനാലാപനത്തിനും പ്രസംഗത്തിനും 5, ശാസ്ത്രീയ നൃത്തത്തിന് 8, സംഘ ഇനങ്ങൾക്ക് 10, നാടകത്തിന് 20 മിനിറ്റ്. രചനാ മത്സരങ്ങൾക്ക് 60 മിനിറ്റ്."],
   ["When the time is up the timekeeper rings the bell, and the performance is stopped at the bell.","സമയം കഴിഞ്ഞാൽ ടൈംകീപ്പർ ബെൽ മുഴക്കും. ബെൽ മുഴങ്ങിയാൽ അവതരണം അവിടെ നിർത്തണം."],
   ["The clock starts with your first word, note, beat or movement. Entry and set-up are not counted. Drama gets 5 extra minutes for set-up.","ആദ്യത്തെ വാക്ക്, സ്വരം, താളം അല്ലെങ്കിൽ ചലനം മുതലാണ് സമയം കണക്കാക്കുന്നത്. വേദിയിൽ കയറുന്നതും ഒരുക്കങ്ങളും കണക്കിൽപ്പെടില്ല. നാടകത്തിന് ഒരുക്കത്തിനായി 5 മിനിറ്റ് അധികം ലഭിക്കും."],
   ["Each Friday runs strictly to the time table. If a participant or team is not ready when called, the next item goes ahead.","ഓരോ വെള്ളിയാഴ്ചയും സമയക്രമം കർശനമായി പാലിക്കും. വിളിക്കുമ്പോൾ മത്സരാർഥിയോ ടീമോ തയ്യാറല്ലെങ്കിൽ അടുത്ത ഇനം തുടങ്ങും."]]},
  {t:"Writing competitions",m:"രചനാ മത്സരങ്ങൾ",r:[
   ["Each writing paper is 60 minutes and the topic is given on the spot. At the bell, pens down; papers are collected at once.","ഓരോ രചനാ മത്സരത്തിനും 60 മിനിറ്റാണ്. വിഷയം അപ്പോൾ തന്നെ നൽകും. ബെൽ മുഴങ്ങിയാൽ എഴുത്ത് നിർത്തണം; പേപ്പറുകൾ ഉടൻ ശേഖരിക്കും."],
   ["Mobile phones are not allowed in the writing hall. Volunteers hold your phone at the door and give it back after the session.","രചനാ മത്സര ഹാളിൽ മൊബൈൽ ഫോൺ അനുവദിക്കില്ല. വാതിൽക്കൽ വളണ്ടിയർമാർ ഫോൺ വാങ്ങി സൂക്ഷിക്കുകയും മത്സരം കഴിഞ്ഞ് തിരികെ നൽകുകയും ചെയ്യും."],
   ["Writing is on the Ramadan Fridays, 12, 19 and 26 February, from 2 PM, and ends before iftar.","രചനാ മത്സരങ്ങൾ റമദാനിലെ വെള്ളിയാഴ്ചകളായ ഫെബ്രുവരി 12, 19, 26 തീയതികളിൽ ഉച്ചയ്ക്ക് 2 മണി മുതലാണ്; നോമ്പുതുറയ്ക്ക് മുമ്പ് അവസാനിക്കും."]]},
  {t:"On the day",m:"മത്സര ദിവസം",r:[
   ["Exact timings are released 3 days before each festival Friday. Be at the venue 1 hour before your slot (30 minutes for writing).","ഓരോ മത്സര വെള്ളിയാഴ്ചയ്ക്കും 3 ദിവസം മുമ്പ് സമയക്രമം അറിയിക്കും. നിങ്ങളുടെ സമയത്തിന് 1 മണിക്കൂർ മുമ്പ് വേദിയിൽ എത്തണം (രചനാ മത്സരങ്ങൾക്ക് 30 മിനിറ്റ്)."],
   ["Carry your CPR. It may be checked before you compete.","സി.പി.ആർ കരുതുക. മത്സരത്തിന് മുമ്പ് പരിശോധിച്ചേക്കാം."]]},
 {t:"Judging and prizes",m:"വിധിനിർണയവും സമ്മാനങ്ങളും",r:[
  ["The judges' decision is final.","വിധികർത്താക്കളുടെ തീരുമാനം അന്തിമമാണ്."],
  ["First and second prizes are given in every competition. The district with the most points lifts the Ever-Rolling Trophy at the Grand Finale on 26 March 2027.","എല്ലാ ഇനങ്ങളിലും ഒന്നും രണ്ടും സമ്മാനങ്ങൾ നൽകും. ഏറ്റവും കൂടുതൽ പോയിന്റ് നേടുന്ന ജില്ല 2027 മാർച്ച് 26-ലെ ഗ്രാൻഡ് ഫിനാലെയിൽ ഏവർ റോളിങ് ട്രോഫി ഏറ്റുവാങ്ങും."],
  ["The points for each position are announced at the district leaders' meeting.","ഓരോ സ്ഥാനത്തിനുമുള്ള പോയിന്റുകൾ ജില്ലാ നേതൃയോഗത്തിൽ അറിയിക്കും."]]},
 {t:"Conduct and privacy",m:"പെരുമാറ്റവും സ്വകാര്യതയും",r:[
  ["Keep every performance respectful. Content that is abusive, political, or against Bahrain law or community harmony is not allowed.","എല്ലാ അവതരണങ്ങളും മാന്യമായിരിക്കണം. അധിക്ഷേപകരമോ രാഷ്ട്രീയമോ ബഹ്റൈൻ നിയമത്തിനോ സാമുദായിക സൗഹാർദത്തിനോ എതിരോ ആയ ഉള്ളടക്കം അനുവദിക്കില്ല."],
  ["Photos and videos are taken at the festival. By registering you agree that the organisers may use them to promote the festival.","ഉത്സവവേദിയിൽ ഫോട്ടോയും വീഡിയോയും എടുക്കും. രജിസ്റ്റർ ചെയ്യുന്നതിലൂടെ ഇവ ഉത്സവപ്രചാരണത്തിന് സംഘാടകർ ഉപയോഗിക്കുന്നതിന് നിങ്ങൾ സമ്മതിക്കുന്നു."],
  ["Your CPR number is used only to verify your entry. It is kept private and is never shown on your pass or sent on WhatsApp.","നിങ്ങളുടെ സി.പി.ആർ നമ്പർ എൻട്രി പരിശോധിക്കാൻ മാത്രമാണ് ഉപയോഗിക്കുന്നത്. അത് രഹസ്യമായി സൂക്ഷിക്കും. പാസിൽ കാണിക്കുകയോ വാട്സ്ആപ്പിൽ അയയ്ക്കുകയോ ഇല്ല."]]}
];
function rules(){
 var M=["Jan","Feb","Mar"],f=function(d){var p=d.split("-");return +p[2]+" "+M[+p[1]-1]};
 var dl=CATS.map(function(c){return c.en+" "+f(CONFIG.DEADLINES[c.k])}).join(" · ");
 var ts=EVENTS.filter(function(e){return e.grp}).map(function(e){return e.en+" "+e.tmin+"–"+e.tmax}).join(", ");
 var h="";RULES.forEach(function(g,i){h+='<details class="rgx rv"'+(i===0?" open":"")+'><summary><span>'+esc(g.t)+'</span><em>'+g.m+'</em></summary><ol>';
  g.r.forEach(function(x){var en=x[0]==="@DL@"?"Registration closes on: "+dl+".":x[0]==="@TS@"?"Team sizes: "+ts+".":x[0];h+='<li><span>'+esc(en)+'</span><span class="mlt">'+x[1]+'</span></li>'});
  h+='</ol></details>'});
 $("rg").innerHTML=h}
function route(){var h="";TL.forEach(function(t){h+='<div class="rn'+(t.cls?" "+t.cls:"")+'"><div class="lamp"><div class="flame"></div><div class="bowl"></div></div><div class="rc"><div class="dd">'+t.d+'</div><h3>'+t.t+'</h3><p>'+t.p+'</p><span class="rs">'+t.r+'</span></div></div>'});$("rt").insertAdjacentHTML("beforeend",h)}
function byN(n){return EVENTS.filter(function(e){return e.n===n})[0]}

/* ---------- countdown / reveal / scroll ---------- */
function cd(){var d=Math.max(0,CONFIG.OPEN-Date.now());$("c1").textContent=Math.floor(d/864e5);$("c2").textContent=Math.floor(d%864e5/36e5);$("c3").textContent=Math.floor(d%36e5/6e4);$("c4").textContent=Math.floor(d%6e4/1e3)}
function observers(){
 var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});document.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
 var so=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){var n=+x.target.dataset.n,st=null;if(RM){x.target.textContent=n}else(function f(ts){if(!st)st=ts;var p=Math.min(1,(ts-st)/1300);x.target.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(performance.now());so.unobserve(x.target)}})},{threshold:.6});document.querySelectorAll(".stats b").forEach(function(b){so.observe(b)});
 var lo=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("lit");if(x.target.classList.contains("fn")){fw.show(5)}lo.unobserve(x.target)}})},{rootMargin:"-35% 0px -35% 0px"});document.querySelectorAll(".rn").forEach(function(e){lo.observe(e)});
 var po=new IntersectionObserver(function(en){en.forEach(function(x){x.target.classList.toggle("pz-off",!x.isIntersecting)})},{rootMargin:"120px"});[".hero",".troph",".parade",".tick"].forEach(function(s){var e=document.querySelector(s);if(e)po.observe(e)});
 var to=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting&&!to.done){to.done=true;fw.show(4)}})},{threshold:.5});to.observe(document.querySelector(".tsvg"));
 var hero=document.querySelector(".hero");
 var rt=$("rt"),tick=false;function pr(){tick=false;var r=rt.getBoundingClientRect(),p=(innerHeight*.55-r.top)/r.height;rt.style.setProperty("--p",Math.max(0,Math.min(1,p)).toFixed(3))}
 addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(pr)}},{passive:true});pr();
 hero.addEventListener("pointerdown",function(e){if(e.target.closest("a,button"))return;fw.burst(e.clientX,e.clientY,36)})}
function toast(m){var t=document.createElement("div");t.style.cssText="position:fixed;left:50%;bottom:78px;transform:translateX(-50%);z-index:120;background:#3b0d1c;color:#ffe6a0;border:1.5px solid #f5c451;border-radius:16px;padding:11px 16px;font-weight:600;font-size:15px;box-shadow:0 10px 30px rgba(0,0,0,.5);display:flex;gap:12px;align-items:center;max-width:92vw";t.innerHTML="<span>✔ "+esc(m)+"</span><a href='#register' style='color:#1c0a05;background:#f5c451;border-radius:999px;padding:6px 13px;text-decoration:none;font-size:14px;white-space:nowrap'>Continue →</a>";document.body.appendChild(t);setTimeout(function(){t.style.transition="opacity .5s";t.style.opacity="0";setTimeout(function(){t.remove()},520)},4500)}

/* ---------- registration ---------- */
var sel={},step=1,saved=null;
var fm=$("fm");
DIST.forEach(function(d){var o=document.createElement("option");o.value=d[0];o.textContent=d[0]+" · "+d[1];$("r_dist").appendChild(o)});
function ph(){var p=$("r_phone").value.replace(/[^\d]/g,"");if(p.length===8&&/^[36]/.test(p))p="973"+p;return p}
function validPh(v){var p=v.replace(/[^\d]/g,"");return p.length>=8&&p.length<=15}
function normPh(v){var p=v.replace(/[^\d]/g,"");if(p.length===8&&/^[36]/.test(p))p="973"+p;return p}
function setErr(f,m){var b=fm.querySelector('[data-f="'+f+'"]');if(!b)return;b.classList.toggle("bad",!!m);b.querySelector(".er").textContent=m||""}
function go(s){step=s;fm.querySelectorAll(".stp").forEach(function(x){x.classList.toggle("on",+x.dataset.s===s)});document.querySelectorAll(".lamps .st").forEach(function(x){var n=+x.dataset.s;x.classList.toggle("on",n===s);x.classList.toggle("dn",n<s)});if(s===2)pick();if(s===3)review();var c=$("card");window.scrollTo({top:c.getBoundingClientRect().top+scrollY-70,behavior:RM?"auto":"smooth"})}
var REF=Date.UTC(2026,11,25);
function age(){var v=$("r_dob").value;if(!/^\d{4}-\d{2}-\d{2}$/.test(v))return NaN;var p=v.split("-").map(Number),a=2026-p[0];if(p[1]>12||(p[1]===12&&p[2]>25))a--;return a}
$("r_dob").addEventListener("input",function(){var a=age();$("gbox").hidden=!(a>0&&a<18);$("gok").hidden=!(a>0&&a<18)});
$("n1").onclick=function(){var ok=true,nm=$("r_name").value.trim();setErr("name",nm.length<2?"Please enter your full name as in CPR":"");if(nm.length<2)ok=false;
 var cp=/^\d{9}$/.test($("r_cpr").value.trim());setErr("cpr",cp?"":"CPR number is 9 digits");if(!cp)ok=false;
 var a=age(),vd=a>=0&&a<=95;setErr("dob",vd?(a<15?"Participants must be 15 or older on 25 Dec 2026":""):"Enter your date of birth");if(!vd||a<15)ok=false;
 setErr("gender",$("r_gender").value?"":"Please select male or female");if(!$("r_gender").value)ok=false;
 var vp=validPh($("r_phone").value);setErr("phone",vp?"":"Enter a valid mobile number");if(!vp)ok=false;
 setErr("district",$("r_dist").value?"":"Choose your district");if(!$("r_dist").value)ok=false;
 setErr("a15",$("r_15").checked?"":"Please confirm your age");if(!$("r_15").checked)ok=false;
 if(a>0&&a<18){var g=validPh($("r_g").value);setErr("gphone",g?"":"Guardian mobile is needed under 18");if(!g)ok=false}else setErr("gphone","");
 if(ok)go(2)};
fm.querySelectorAll("[data-b]").forEach(function(b){b.onclick=function(){go(+b.dataset.b)}});
function eligible(e){var a=age();return a>=e.amin&&a<=e.amax}
function pick(){var a=age(),h="";CATS.forEach(function(c){var ev=EVENTS.filter(function(e){return e.k===c.k}),cl=closed(c.k);
 h+='<div class="grp"><h4>'+c.en+' <small>'+c.date+' · '+(cl?"closed":"closes "+dlText(c.k))+'</small></h4>';
 ev.forEach(function(e){var ok=eligible(e)&&!cl,on=sel[e.n]&&ok;if(!ok)delete sel[e.n];
  var why=cl?"Closed":(a<e.amin?"Age "+e.amin+"+":a>e.amax?"Age "+e.amin+"–"+e.amax+" only":"");
  h+='<label class="opt'+(on?" on":"")+(ok?"":" dis")+'"><input type="checkbox" data-n="'+e.n+'"'+(on?" checked":"")+(ok?"":" disabled")+'><span class="bx">✓</span><span class="tx"><b>'+e.en+'</b><small>'+(e.ml?e.ml+" · ":"")+(e.grp?"team of "+e.tmin+"–"+e.tmax:(e.amax<99?"ages "+e.amin+"–"+e.amax:"solo"))+'</small></span><span class="fe">'+(why||(e.grp?"BD 3":"BD 1"))+'</span></label>';
  if(e.grp&&on)h+=teamBox(e)});
 h+='</div>'});$("evpick").innerHTML=h;$("e2").textContent=""}
function teamBox(e){var t=teams[e.n]||{};return'<div class="tm" data-t="'+e.n+'"><h5>Team details · '+e.en+'</h5><label class="f">Team name <em>*</em><input type="text" data-tn="'+e.n+'" value="'+esc(t.name||"")+'" placeholder="e.g. Kozhikode Oppana Team"></label><label class="f" style="margin-top:8px">Team members <em>*</em> <small style="font-weight:400;color:var(--mute)">one name per line, include the leader ('+e.tmin+' to '+e.tmax+')</small><textarea data-tm="'+e.n+'">'+esc(t.members||"")+'</textarea></label></div>'}
var teams={};
$("evpick").addEventListener("change",function(ev){var c=ev.target;if(c.dataset.n){var n=+c.dataset.n;if(c.checked)sel[n]=true;else delete sel[n];keepTeams();pick();sync()}});
$("evpick").addEventListener("input",function(){keepTeams()});
function keepTeams(){document.querySelectorAll("[data-tn]").forEach(function(i){var n=i.dataset.tn;teams[n]=teams[n]||{};teams[n].name=i.value});document.querySelectorAll("[data-tm]").forEach(function(i){var n=i.dataset.tm;teams[n]=teams[n]||{};teams[n].members=i.value})}
function sync(){document.querySelectorAll(".go").forEach(function(b){var on=!!sel[+b.dataset.n];b.textContent=on?"Added ✓":"Register"})}
function members(n){return(teams[n]&&teams[n].members||"").split(/\n+/).map(function(s){return s.trim()}).filter(Boolean)}
$("n2").onclick=function(){keepTeams();var ns=Object.keys(sel).map(Number).sort(function(a,b){return a-b}),m="";
 if(!ns.length)m="Choose at least one event.";
 else ns.forEach(function(n){var e=byN(n);if(e.grp&&!m){var t=teams[n]||{},mm=members(n);if(!t.name||t.name.trim().length<2)m="Enter a team name for "+e.en+".";else if(mm.length<e.tmin||mm.length>e.tmax)m=e.en+" needs "+e.tmin+" to "+e.tmax+" member names (you have "+mm.length+")."}});
 $("e2").textContent=m;if(!m)go(3)};
function fee(){var f=0;Object.keys(sel).forEach(function(n){f+=byN(+n).grp?3:1});return f}
function review(){var ns=Object.keys(sel).map(Number).sort(function(a,b){return a-b}),h="";
 h+="<div><span>Name</span><b>"+esc($("r_name").value.trim())+"</b></div><div><span>District</span><b>"+esc($("r_dist").value)+"</b></div>";
 if($("r_org").value.trim())h+="<div><span>Organisation</span><b>"+esc($("r_org").value.trim())+"</b></div>";
 h+="<div><span>Mobile</span><b>+"+esc(normPh($("r_phone").value))+"</b></div><div><span>Date of birth</span><b>"+esc($("r_dob").value)+"</b></div><div><span>Gender</span><b>"+esc($("r_gender").value)+"</b></div>";
 ns.forEach(function(n){var e=byN(n);h+="<div><span>"+(e.grp?"Group":"Event")+" "+n+"</span><b>"+esc(e.en)+(e.grp?" · "+esc(teams[n].name):"")+"</b></div>"});
 $("sum").innerHTML=h;$("tot").textContent="BD "+fee();$("e3").textContent=""}
function payload(){var ns=Object.keys(sel).map(Number).sort(function(a,b){return a-b});
 return{v:1,name:$("r_name").value.trim(),cpr:$("r_cpr").value.trim(),dob:$("r_dob").value,gender:$("r_gender").value,phone:normPh($("r_phone").value),age:age(),district:$("r_dist").value,org:$("r_org").value.trim(),guardian:age()<18?normPh($("r_g").value):"",fee:fee(),
  events:ns.map(function(n){var e=byN(n);return{n:n,name:e.en,cat:e.k,team:e.grp?{name:teams[n].name.trim(),members:members(n)}:null}}),ua:navigator.userAgent.slice(0,120),ts:new Date().toISOString()}}
function waText(p,id){var l=["Pravasolsavam 2027 registration"+(id?" ("+id+")":""),"Name: "+p.name,"District: "+p.district,"WhatsApp: +"+p.phone,"Age on 25 Dec 2026: "+p.age,"(CPR number will be sent separately to the organiser)"];if(p.org)l.push("Organisation: "+p.org);if(p.guardian)l.push("Guardian: +"+p.guardian);
 p.events.forEach(function(e){l.push("• "+e.n+". "+e.name+(e.team?" – team "+e.team.name+" ("+e.team.members.length+"): "+e.team.members.join(", "):""))});l.push("Fee: BD "+p.fee);return l.join("\n")}
function openWa(text,num){var u="https://wa.me/"+(num||CONFIG.WHATSAPP)+"?text="+encodeURIComponent(text),w=null;try{w=window.open(u,"_blank")}catch(e){}if(!w)location.href=u}
fm.onsubmit=function(ev){ev.preventDefault();
 if(!$("r_ok").checked){$("e3").textContent="Please tick the confirmation box.";return}
 if(age()<18&&!$("r_gok").checked){$("e3").textContent="Please confirm that your parent or guardian agrees.";return}
 if($("hp").value){finish(payload(),{ok:true,id:"PRV-0000"});return}
 var p=payload(),b=$("sub");b.disabled=true;b.textContent="Saving…";$("e3").textContent="";
 if(!CONFIG.SHEET_URL){finish(p,{ok:false});return}
 var ac=window.AbortController?new AbortController():null,t=setTimeout(function(){if(ac)ac.abort()},CONFIG.TIMEOUT),done=false;
 var lim=setTimeout(function(){if(!done){done=true;finish(p,{ok:false})}},CONFIG.TIMEOUT+800);
 fetch(CONFIG.SHEET_URL,{method:"POST",body:JSON.stringify(p),signal:ac?ac.signal:undefined}).then(function(r){return r.json()}).then(function(j){clearTimeout(t);clearTimeout(lim);if(done)return;done=true;finish(p,j&&j.ok?{ok:true,id:j.id}:{ok:false})}).catch(function(){clearTimeout(t);clearTimeout(lim);if(done)return;done=true;finish(p,{ok:false})})};
function localId(){return"PRV-"+Date.now().toString(36).slice(-5).toUpperCase()}
function finish(p,r){var b=$("sub");
 if(!r.ok){b.disabled=false;b.textContent="🎉 Join the festival";$("e3").textContent="We could not save your registration just now. Please check your internet connection and tap the button again. If it keeps failing, contact Akbar Shah on +973 3661 7916.";return}
 saved={p:p,ok:true,id:r.id};$("formwrap").style.display="none";var ps=$("pass");ps.classList.add("on");
 $("ph").textContent="You are in! 🎉";
 $("pp").textContent="Registration ID "+saved.id+". Your district committee will confirm your slot and send timings. Save your pass below.";
 $("pend").hidden=true;
 drawPass();window.scrollTo({top:$("card").getBoundingClientRect().top+scrollY-70,behavior:RM?"auto":"smooth"});
 fw.show(8);whoosh();setTimeout(chime,300)}
$("another").onclick=function(){saved=null;sel={};teams={};fm.reset();$("gbox").hidden=true;$("gok").hidden=true;$("sub").disabled=false;$("sub").textContent="🎉 Join the festival";sync();$("pass").classList.remove("on");$("formwrap").style.display="";go(1)};

/* ---------- festival pass ---------- */
function wrap(c,t,x,y,w,lh,max){var ws=t.split(" "),l="",n=0;for(var i=0;i<ws.length;i++){var s=l?l+" "+ws[i]:ws[i];if(c.measureText(s).width>w&&l){c.fillText(l,x,y);y+=lh;l=ws[i];if(++n>=max-1)break}else l=s}c.fillText(l,x,y);return y+lh}
function drawPass(){var cv=$("pcv"),c=cv.getContext("2d"),W=1080,H=1500,p=saved.p;
 var run=function(){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#0b0820");g.addColorStop(.6,"#2a0f33");g.addColorStop(1,"#4a1030");c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<130;i++){c.fillStyle="rgba(255,240,200,"+(.2+((i*37)%70)/100)+")";c.fillRect((i*733)%W,(i*491)%H,2+(i%3===0),2+(i%3===0))}
  var m=c.createRadialGradient(W/2,430,20,W/2,430,520);m.addColorStop(0,"rgba(255,200,100,.35)");m.addColorStop(1,"rgba(255,200,100,0)");c.fillStyle=m;c.fillRect(0,0,W,H);
  c.strokeStyle="#f5c451";c.lineWidth=8;c.strokeRect(34,34,W-68,H-68);c.lineWidth=2;c.strokeRect(54,54,W-108,H-108);
  var k=function(y){for(var x=54;x<W-54;x+=40){c.fillStyle=(x/40)%2?"#c8102e":"#f5c451";c.fillRect(x,y,x+40>W-54?W-54-x:40,16)}};k(54);k(H-70);
  var done=function(){c.textAlign="center";c.fillStyle="#ffe6a0";c.font="600 30px Outfit, SansML, sans-serif";   var gt=c.createLinearGradient(0,170,0,350);gt.addColorStop(0,"#fff7cf");gt.addColorStop(1,"#d8962c");c.fillStyle=gt;c.font="700 104px Manjari, SerifML, serif";c.fillText("പ്രവാസോത്സവം",W/2,355);c.fillStyle="#ffe6a0";c.font="600 28px Outfit, sans-serif";c.fillText("F E S T I V A L    P A S S",W/2,420);
   c.fillStyle="#fbeed0";c.font="italic 700 40px Playfair, serif";c.fillText("Pravasolsavam 2027 · Bahrain",W/2,480);
   c.strokeStyle="rgba(245,196,81,.6)";c.lineWidth=2;c.beginPath();c.moveTo(180,520);c.lineTo(W-180,520);c.stroke();
   c.fillStyle="#d9c18c";c.font="600 26px Outfit, sans-serif";c.fillText("PARTICIPANT",W/2,580);
   c.fillStyle="#fff4d9";c.font="700 70px Playfair, SansML, serif";var y=wrap(c,p.name,W/2,660,W-240,80,2);
   c.fillStyle="#f5c451";c.font="700 46px Playfair, SansML, serif";c.fillText("Representing "+p.district,W/2,y+16);y+=60;
   c.fillStyle="#d9c18c";c.font="600 26px Outfit, sans-serif";c.fillText("ENTERED EVENTS",W/2,y+40);y+=84;
   c.fillStyle="#fff4d9";c.font="600 38px Outfit, SansML, sans-serif";var ev=p.events,mx=7;ev.slice(0,mx).forEach(function(e){c.fillText(e.name+(e.team?" · "+e.team.name:""),W/2,y);y+=54});if(ev.length>mx){c.fillStyle="#f5c451";c.fillText("+ "+(ev.length-mx)+" more",W/2,y);y+=54}
   var by=H-330;c.fillStyle="rgba(255,244,217,.1)";c.strokeStyle="#f5c451";c.lineWidth=3;c.beginPath();c.roundRect?c.roundRect(150,by,W-300,120,24):c.rect(150,by,W-300,120);c.fill();c.stroke();
   c.fillStyle="#d9c18c";c.font="600 24px Outfit, sans-serif";c.fillText(saved.ok?"REGISTRATION ID":"PENDING · SEND ON WHATSAPP",W/2,by+40);c.fillStyle="#ffe6a0";c.font="900 54px Playfair, serif";c.fillText(saved.id,W/2,by+98);
   c.fillStyle="#fbeed0";c.font="600 30px Outfit, sans-serif";c.fillText("8 Jan – 26 Mar 2027 · Grand Finale at Indian Club",W/2,H-150);
   c.fillStyle="#d9c18c";c.font="400 24px Outfit, sans-serif";c.fillText("Pravasi Welfare Bahrain · 15th Anniversary",W/2,H-108)};
  var im=new Image();im.onload=function(){c.fillStyle="#fff";c.beginPath();c.roundRect?c.roundRect(W/2-70,92,140,140,30):c.rect(W/2-70,92,140,140);c.fill();c.drawImage(im,W/2-62,100,124,124);done()};im.onerror=done;im.src="assets/images/logo.png"};
 var fl=[document.fonts&&document.fonts.load("700 60px Manjari","പ്രവാസോത്സവം"),document.fonts&&document.fonts.load("700 40px Playfair","Ag"),document.fonts&&document.fonts.load("600 30px Outfit","Ag"),document.fonts&&document.fonts.load("600 30px SansML",p.name+p.events.map(function(e){return e.name}).join(""))].filter(Boolean);
 Promise.all(fl).then(run,run)}
$("dl").onclick=function(){$("pcv").toBlob(function(b){var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="Pravasolsavam-Festival-Pass-"+(saved?saved.id:"")+".png";document.body.appendChild(a);a.click();a.remove()},"image/png")};
function shareText(){return"I'm taking part in Pravasolsavam 2027 for "+(saved?saved.p.district:"my district")+"! 🎪 Kerala's inter-district arts festival in Bahrain, 8 Jan – 26 Mar 2027. Register here: "+CONFIG.SITE_URL}
$("shr").onclick=function(){var go=function(){openWa(shareText(),"")};
 if(navigator.canShare&&navigator.share){$("pcv").toBlob(function(b){var f=new File([b],"Pravasolsavam-Pass.png",{type:"image/png"});if(navigator.canShare({files:[f]}))navigator.share({files:[f],text:shareText()}).catch(function(){});else go()},"image/png")}else go()};
$("share").onclick=function(){openWa("Join Pravasolsavam 2027 🎪 Kerala's inter-district arts festival in Bahrain. 24 competitions, 14 districts, one Ever-Rolling Trophy. Register: "+CONFIG.SITE_URL,"")};
/* live count (shown only when it is a healthy number) */
function live(){if(!CONFIG.SHEET_URL)return;fetch(CONFIG.SHEET_URL+(CONFIG.SHEET_URL.indexOf("?")>-1?"&":"?")+"count=1").then(function(r){return r.json()}).then(function(j){if(j&&j.ok&&j.count>=CONFIG.LIVE_MIN){$("livet").textContent=j.count+" entries registered so far";$("live").classList.add("on")}}).catch(function(){})}

/* ---------- init ---------- */
stars();lights();palms();pook();kuda();lanterns();ticker();parade();stalls();route();rules();fw.init();cd();setInterval(cd,1000);observers();live();logoOnce();
addEventListener("load",function(){setTimeout(function(){if(!entered){try{V.preload="auto";V.load()}catch(e){}}},1500)});
document.addEventListener("visibilitychange",function(){if(document.hidden){B.pause()}else if(entered&&opened&&!muted){B.play().catch(function(){})}});
})();
