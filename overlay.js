/* CHERRY1 kozos overlay — egyetlen forras a studio es a cherry1music oldalhoz.
   Arculatmodositas CSAK itt: mindket oldal automatikusan szinkronizal. */
(function(){
"use strict";
var LOGO="<defs><radialGradient id=\"c1Cherry6\" cx=\"34%\" cy=\"26%\" r=\"92%\"><stop offset=\"0%\" stop-color=\"#fff0f3\"/><stop offset=\"14%\" stop-color=\"#ff8fa5\"/><stop offset=\"38%\" stop-color=\"#f43f5e\"/><stop offset=\"68%\" stop-color=\"#dc123c\"/><stop offset=\"100%\" stop-color=\"#7f0d27\"/></radialGradient><linearGradient id=\"c1Leaf6\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#15803d\"/><stop offset=\"55%\" stop-color=\"#22c55e\"/><stop offset=\"100%\" stop-color=\"#bbf7d0\"/></linearGradient><linearGradient id=\"c1Stem6\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#166534\"/><stop offset=\"100%\" stop-color=\"#65a30d\"/></linearGradient></defs><path d=\"M50 42 C51 30 57 19 70 11\" fill=\"none\" stroke=\"url(#c1Stem6)\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M50 42 C51 30 57 19 70 11\" fill=\"none\" stroke=\"#bef264\" stroke-width=\"1.5\" stroke-linecap=\"round\" opacity=\".9\"/><path d=\"M69 12 C76 3 89 1 96 6 C94 16 82 21 69 12 Z\" fill=\"url(#c1Leaf6)\" stroke=\"#14532d\" stroke-width=\"1\"/><path d=\"M71 12 C78 8 86 6 93 6\" fill=\"none\" stroke=\"#ecfccb\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><path d=\"M80 16 C84 13 88 11 92 10\" fill=\"none\" stroke=\"#dcfce7\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M50 92 C33 92 21 80 21 64 C21 50 31 40 42 41 C46.5 41.4 48.8 43.6 50 46.5 C51.2 43.6 53.5 41.4 58 41 C69 40 79 50 79 64 C79 80 67 92 50 92 Z\" fill=\"url(#c1Cherry6)\" stroke=\"#881337\" stroke-width=\"1.3\"/><path d=\"M28 77 C34 85 42 88.5 51 88.5\" fill=\"none\" stroke=\"#fecdd3\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\".75\"/><path d=\"M42 53 L42 73 Q42 76 45 74.5 L62 65 Q65 63.5 62 61.5 L45 51.5 Q42 50 42 53 Z\" fill=\"#ffffff\" opacity=\".94\"/><ellipse cx=\"37\" cy=\"50\" rx=\"6.5\" ry=\"3.6\" fill=\"#fff\" opacity=\".9\" transform=\"rotate(-30 37 50)\"/><circle cx=\"65\" cy=\"49\" r=\"2.2\" fill=\"#fff\" opacity=\".8\"/><path d=\"M82 52 A16 16 0 0 1 82 74\" fill=\"none\" stroke=\"#fda4af\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".65\"/><path d=\"M88 47 A22 22 0 0 1 88 79\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".45\"/><text x=\"51\" y=\"114\" text-anchor=\"middle\" font-family=\"'Outfit',sans-serif\" font-size=\"17.5\" font-weight=\"900\" letter-spacing=\"2.1\" fill=\"#ffffff\" stroke=\"rgba(0,0,0,.55)\" stroke-width=\"2.4\" paint-order=\"stroke\" stroke-linejoin=\"round\">CHERRY<tspan fill=\"#ff2e63\">1</tspan></text>";
var NOTES="<svg viewBox=\"0 0 150 72\" fill=\"none\"><defs><linearGradient id=\"c1NoteGold\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#d4af37\"/><stop offset=\"100%\" stop-color=\"#ffe9a8\"/></linearGradient><linearGradient id=\"c1NotePink\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#e0113f\"/><stop offset=\"100%\" stop-color=\"#ff8fa5\"/></linearGradient></defs><path d=\"M18 58 C45 30 82 22 132 30\" stroke=\"#f3d27a\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\".45\"/><path d=\"M14 66 C48 40 88 32 138 40\" stroke=\"#ff8fa5\" stroke-width=\"1.3\" stroke-linecap=\"round\" opacity=\".35\"/><g opacity=\".95\"><ellipse cx=\"34\" cy=\"56\" rx=\"8\" ry=\"5.6\" fill=\"url(#c1NoteGold)\" transform=\"rotate(-18 34 56)\"/><path d=\"M41.5 54 L41.5 22\" stroke=\"url(#c1NoteGold)\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M41.5 22 C50 24 55 29 54 37 C49 32 45 31 41.5 31 Z\" fill=\"url(#c1NoteGold)\"/></g><g opacity=\".9\"><ellipse cx=\"82\" cy=\"50\" rx=\"7\" ry=\"5\" fill=\"url(#c1NotePink)\" transform=\"rotate(-18 82 50)\"/><ellipse cx=\"112\" cy=\"44\" rx=\"7\" ry=\"5\" fill=\"url(#c1NotePink)\" transform=\"rotate(-18 112 44)\"/><path d=\"M88.5 48 L88.5 18 M118.5 42 L118.5 12\" stroke=\"url(#c1NotePink)\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M88.5 18 L118.5 12 L118.5 20 L88.5 26 Z\" fill=\"url(#c1NotePink)\"/></g><circle cx=\"62\" cy=\"34\" r=\"2.2\" fill=\"#ffe9a8\" opacity=\".8\"/><circle cx=\"128\" cy=\"58\" r=\"1.8\" fill=\"#ff8fa5\" opacity=\".8\"/></svg>";
var CSS="\n.wm-logo-col{width:6.4cqw!important;min-width:56px!important;max-width:92px!important;background:transparent!important;box-shadow:none!important;border:none!important}\n.tv-watermark-anchor,.bnc-logo-box,.stinger-box{background:transparent!important;box-shadow:none!important;border:none!important}\n.c1-master-logo-svg,.bnc-logo-box,.c1-card-emblem,.stinger-logo{aspect-ratio:100/122!important;filter:drop-shadow(0 1px 3px rgba(0,0,0,.45))!important;background:transparent!important;box-shadow:none!important}\n.bnc-logo-box{width:4.6cqw!important;min-width:40px!important}\n.stinger-logo{width:9cqw!important;min-width:72px!important;max-width:128px!important;animation:c1LogoPulse 2.4s ease-in-out infinite}\n@keyframes c1LogoPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}\n@media(prefers-reduced-motion:reduce){.stinger-logo{animation:none}}\n.wm-sub-music-badge{display:none!important}\n.tv-cherry-track-card{left:11cqw!important;right:max(11cqw,calc(var(--rating-right-val,2.8cqw) + var(--rating-size-val,3.8cqw) + 2.2cqw))!important;bottom:3.1cqw!important;max-width:none!important;border:.14cqw solid rgba(255,255,255,.28)!important;border-top:.16cqw solid rgba(255,255,255,.9)!important;border-radius:1.15cqw!important;padding:.8cqw 1.7cqw .9cqw 1.3cqw!important;display:flex!important;align-items:center!important;gap:1.1cqw!important;overflow:hidden!important;background:linear-gradient(90deg,rgba(8,12,24,.92),rgba(30,10,24,.88))!important;box-shadow:0 14px 38px rgba(0,0,0,.85)!important}\n.tv-cherry-track-card>.c1-card-emblem{order:1!important;flex:0 0 auto!important;width:5.4cqw!important;min-width:42px!important;max-width:76px!important}\n.c1-card-notes{order:2!important;position:relative!important;flex:0 0 auto!important;width:11.5cqw!important;min-width:104px!important;max-width:190px!important;opacity:1!important;z-index:1!important;pointer-events:none!important;padding:.35cqw .7cqw!important;border-radius:.9cqw!important;background:linear-gradient(135deg,rgba(224,17,63,.20),rgba(212,175,55,.14) 55%,rgba(255,143,165,.16))!important;border:1px solid rgba(243,210,122,.45)!important;box-shadow:inset 0 0 18px rgba(224,17,63,.18)!important}\n.c1-card-notes svg{display:block!important;width:100%!important;height:auto!important}\n.tv-cherry-track-card>.c1-card-body{order:3!important;flex:1 1 auto!important;min-width:0!important;position:relative;z-index:1}\n.c1-card-label{display:block;font:800 clamp(.5rem,.62cqw,.72rem)/1.2 'Outfit',sans-serif;letter-spacing:1.6px;color:#f3d27a;text-transform:uppercase}\n@media(max-width:760px){.tv-cherry-track-card{left:5cqw!important;right:max(5cqw,calc(var(--rating-right-val,2.8cqw) + var(--rating-size-val,3.8cqw) + 1.6cqw))!important;bottom:2.6cqw!important;gap:.8cqw!important;padding:.7cqw 1cqw .8cqw .9cqw!important}.c1-card-emblem{width:9cqw!important;min-width:38px!important;max-width:56px!important}.c1-card-notes{width:17cqw!important;min-width:68px!important;max-width:110px!important;padding:.25cqw .45cqw!important}}\n\n/* FULLSCREEN + PERF + CARD 2026-12-13c */\n.tv-master-osd-layer{transform:none!important;-webkit-transform:none!important;isolation:isolate;z-index:2147483000!important}\n.tv-screen-wrapper:fullscreen,.tv-screen-wrapper:-webkit-full-screen{transform:none!important}\n.tv-screen-wrapper:fullscreen .tv-video-deck,.tv-screen-wrapper:-webkit-full-screen .tv-video-deck{transform:translateZ(0);z-index:2!important}\n.tv-screen-wrapper:fullscreen .tv-video-deck.active,.tv-screen-wrapper:-webkit-full-screen .tv-video-deck.active{z-index:3!important}\n.tv-screen-wrapper:fullscreen .tv-news-bg-video,.tv-screen-wrapper:-webkit-full-screen .tv-news-bg-video{z-index:4!important}\n.tv-watermark-anchor{transform:scale(var(--logo-scale-val,1)) translateZ(0)!important;backface-visibility:hidden}\n.tv-age-rating-container{transform:scale(.9) translateZ(0)!important;backface-visibility:hidden}\n.tv-age-rating-container.rating-visible{transform:scale(1) translateZ(0)!important}\n.tv-cherry-track-card{backface-visibility:hidden}\n.c1-card-body{display:flex!important;align-items:center!important;gap:1.1cqw!important;flex:1 1 auto!important;min-width:0!important}\n.c1-card-field{display:flex;flex-direction:column;justify-content:center;gap:.18cqw;min-width:0}\n.c1-card-field-artist{flex:1.15 1 0}.c1-card-field-title{flex:1.5 1 0}\n.c1-card-divider{width:1px;align-self:stretch;background:linear-gradient(180deg,transparent,rgba(243,210,122,.75),transparent);flex:0 0 auto}\n.c1-card-right{display:flex;flex-direction:column;align-items:flex-end;gap:.22cqw;flex:0 0 auto;margin-left:auto}\n.c1-card-channel-name{font:900 clamp(.72rem,.95cqw,1rem)/1 'Outfit',sans-serif;letter-spacing:1.4px;color:#fff}\n.c1-card-channel-name span{color:#ff2e63}\n.c1-card-channel-sub{font:800 clamp(.48rem,.58cqw,.66rem)/1 'Outfit',sans-serif;letter-spacing:2.2px;color:#f3d27a}\n.c1-card-time{display:none}\n@media(max-width:760px){.c1-card-right{display:none!important}.c1-card-divider{display:none!important}}\nbody.c1-eco .c1-master-logo-svg,body.c1-eco .bnc-logo-box,body.c1-eco .c1-card-emblem,body.c1-eco .stinger-logo,body.c1-eco .tv-age-rating-container,body.c1-eco .tv-watermark-anchor{filter:none!important}\nbody.c1-eco .tv-cherry-track-card,body.c1-eco .tv-bottom-news-crawler,body.c1-eco .tv-hourly-news-magazine,body.c1-eco .tv-epg-guide-banner,body.c1-eco .tv-station-clock-overlay{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important}\nbody.c1-eco .stinger-logo,body.c1-eco .wm-sub-live-badge,body.c1-eco .epg-pulsing-dot{animation:none!important}\nbody.c1-eco .tv-ambient-blur-canvas{display:none!important}\nbody.c1-eco .tv-watermark-anchor,body.c1-eco .tv-age-rating-container,body.c1-eco .bnc-desc-text{will-change:auto!important}\nbody.c1-eco .tv-cherry-track-card{transition:opacity .18s linear,transform .18s ease-out!important}\n@media(prefers-reduced-motion:reduce){.stinger-logo,.wm-sub-live-badge,.epg-pulsing-dot{animation:none!important}}\n\n/* FULL SYNC 2026-12-13d: studio kapcsolok */\nbody.c1-hide-logo .tv-watermark-anchor{display:none!important}\nbody.c1-hide-rating .tv-age-rating-container{display:none!important}\nbody.c1-hide-card .tv-cherry-track-card{display:none!important}\nbody.c1-hide-crawler .tv-bottom-news-crawler{display:none!important}\nbody.c1-hide-clock .tv-station-clock-overlay{display:none!important}\nbody.c1-offair .tv-watermark-anchor,body.c1-offair .tv-age-rating-container,body.c1-offair .tv-cherry-track-card{display:none!important}\nbody.c1-aspect-zoom .tv-video-deck{object-fit:cover!important}\n";
function uniq(html,i){return html.replace(/c1Cherry\d+/g,"c1CherryO"+i).replace(/c1Leaf\d+/g,"c1LeafO"+i).replace(/c1Stem\d+/g,"c1StemO"+i);}
function apply(){
  if(!document.getElementById("cherry1-shared-overlay-css")){
    var s=document.createElement("style");s.id="cherry1-shared-overlay-css";s.textContent=CSS;document.head.appendChild(s);
  }
  var ua=navigator.userAgent||"";
  if(/Android TV|Google TV|BRAVIA|SmartTV|MiTV|AFT[A-Z0-9]*/i.test(ua)||(navigator.deviceMemory&&navigator.deviceMemory<=2)||(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches))document.body.classList.add("c1-eco");
  var sels=".c1-master-logo-svg,.bnc-logo-box,.c1-card-emblem,.stinger-logo,.c1-brand-badge-wrap>svg";
  document.querySelectorAll(sels).forEach(function(el,i){
    if(el.dataset.c1Overlay==="c")return;el.dataset.c1Overlay="c";
    el.setAttribute("viewBox","0 0 100 122");el.innerHTML=uniq(LOGO,i);
  });
  document.querySelectorAll("svg[viewBox='0 0 70 100']").forEach(function(el,i){
    if(el.dataset.c1Overlay==="c")return;el.dataset.c1Overlay="c";
    el.setAttribute("viewBox","0 0 100 122");el.innerHTML=uniq(LOGO,100+i);
  });
  var card=document.querySelector(".tv-cherry-track-card");
  if(card){
    var notes=card.querySelector(".c1-card-notes");
    if(!notes){notes=document.createElement("div");notes.className="c1-card-notes";notes.setAttribute("aria-hidden","true");
      var body=card.querySelector(".c1-card-body");card.insertBefore(notes,body||null);}
    if(notes.dataset.c1Overlay!=="c"){notes.dataset.c1Overlay="c";notes.innerHTML=NOTES;}
    [["#c1-card-artist","ELŐADÓ"],["#c1-card-title","DALCÍM"]].forEach(function(pair){
      var el=card.querySelector(pair[0]);
      if(el&&!(el.previousElementSibling&&el.previousElementSibling.classList&&el.previousElementSibling.classList.contains("c1-card-label"))){
        var lab=document.createElement("span");lab.className="c1-card-label";lab.textContent=pair[1];el.parentElement.insertBefore(lab,el);
      }
    });
    /* Dalkartya: studio-val azonos szerkezet, meglevo csomopontok mozgatasaval */
    var body2=card.querySelector(".c1-card-body");
    var artist=card.querySelector("#c1-card-artist"),title=card.querySelector("#c1-card-title"),tag=card.querySelector("#c1-card-tag");
    if(body2&&artist&&title&&!body2.querySelector(".c1-card-field")){
      function mk(cls,html){var d=document.createElement("div");d.className=cls;if(html)d.innerHTML=html;return d;}
      function labelOf(el,txt){var p=el.previousElementSibling;if(p&&p.classList&&p.classList.contains("c1-card-label"))return p;
        var l=document.createElement("span");l.className="c1-card-label";l.textContent=txt;return l;}
      var fa=mk("c1-card-field c1-card-field-artist"),ft=mk("c1-card-field c1-card-field-title");
      fa.appendChild(labelOf(artist,"ELŐADÓ"));fa.appendChild(artist);
      ft.appendChild(labelOf(title,"DALCÍM"));ft.appendChild(title);
      var right=mk("c1-card-right"),meta=mk("c1-card-meta-row");
      if(tag)meta.appendChild(tag);
      var time=card.querySelector(".c1-card-time")||mk("c1-card-time");meta.appendChild(time);
      right.appendChild(meta);
      right.appendChild(mk("c1-card-channel-name","CHERRY<span>1</span>"));
      right.appendChild(mk("c1-card-channel-sub","MUSIC TELEVISION"));
      body2.innerHTML="";body2.appendChild(fa);
      var div=document.createElement("span");div.className="c1-card-divider";div.setAttribute("aria-hidden","true");body2.appendChild(div);
      body2.appendChild(ft);body2.appendChild(right);
    }
    /* sorrend: emblem, notes, body */
    var emblem=card.querySelector(".c1-card-emblem");
    if(emblem&&notes&&body2){card.appendChild(emblem);card.appendChild(notes);card.appendChild(body2);}
  }
}

function buildNewClock(){
  var ov=document.getElementById("tv-station-clock-overlay");
  if(!ov||ov.dataset.c1Clock==="e")return;ov.dataset.c1Clock="e";
  var badge=ov.querySelector(".clock-title-badge");
  if(badge&&!badge.querySelector(".c1-clock-date")){
    var d=document.createElement("span");d.className="c1-clock-date";d.id="c1-clock-date";
    var n=document.createElement("span");n.className="c1-clock-next";n.id="c1-clock-next";n.textContent="HÍREK KÖVETKEZNEK";
    badge.appendChild(d);badge.appendChild(n);
  }
  var title=ov.querySelector(".clock-title-text");
  if(title)title.textContent="CHERRY1 PONTOS IDŐ";
}
function tickNewClock(){
  var ov=document.getElementById("tv-station-clock-overlay");
  if(!ov||!ov.classList.contains("active"))return;
  var now=new Date();
  try{now=new Date(now.toLocaleString("en-US",{timeZone:"Europe/Budapest"}));}catch(e){}
  var ms=now.getMilliseconds(),sec=now.getSeconds()+ms/1000,min=now.getMinutes()+sec/60,hr=(now.getHours()%12)+min/60;
  var set=function(id,deg){var el=document.getElementById(id);if(el)el.setAttribute("transform","rotate("+deg+", 100, 100)");};
  set("analog-sec-group",sec*6);set("analog-min-hand",min*6);set("analog-hour-hand",hr*30);
  var dig=document.getElementById("clock-digital-sub");
  if(dig)dig.textContent=now.toLocaleTimeString("hu-HU");
  var d=document.getElementById("c1-clock-date");
  if(d)d.textContent=now.toLocaleDateString("hu-HU",{weekday:"long",month:"long",day:"numeric"});
  var n=document.getElementById("c1-clock-next");
  if(n){var left=60-now.getSeconds();n.textContent=left<=20?"HÍREK KÖVETKEZNEK · "+left+" MP":"HÍREK KÖVETKEZNEK";}
}
function raiseOsd(){
  var wrap=document.getElementById("tv-screen-container")||document.querySelector(".tv-screen-wrapper");
  var osd=wrap&&wrap.querySelector(".tv-master-osd-layer");
  if(wrap&&osd&&wrap.lastElementChild!==osd)wrap.appendChild(osd);
}

/* ===== TELJES SZINKRON: studio -> cherry1music =====
   A studio a beallitasokat a Worker /api/radio/settings vegpontra teszi kozze
   valtozaskor; a cherry1music takarekosan figyeli es csak valtozaskor frissit. */
var WORKER="https://kepbenoszlop.androjid21.workers.dev";
var isStudio=!!document.getElementById("btn-tv-toggle");
var lastSettingsHash="";
function applySettings(st){
  if(!st||typeof st!=="object")return;
  var map={show_logo:"c1-hide-logo",show_rating:"c1-hide-rating",show_card:"c1-hide-card",show_crawler:"c1-hide-crawler",show_clock:"c1-hide-clock"};
  Object.keys(map).forEach(function(k){
    if(st[k]!==undefined)document.body.classList.toggle(map[k],!st[k]);
  });
  var c=document.getElementById("tv-screen-container");
  if(c){
    if(st.logo_pos_t)c.style.setProperty("--logo-top-val",st.logo_pos_t+"cqw");
    if(st.logo_pos_side)c.style.setProperty("--logo-side-val",st.logo_pos_side+"cqw");
    if(st.logo_scale)c.style.setProperty("--logo-scale-val",String(st.logo_scale/100));
    if(st.rating_pos_b)c.style.setProperty("--rating-bottom-val",st.rating_pos_b+"cqw");
    if(st.rating_pos_r)c.style.setProperty("--rating-right-val",st.rating_pos_r+"cqw");
    if(st.rating_pos_s)c.style.setProperty("--rating-size-val",st.rating_pos_s+"cqw");
  }
  if(st.logo_corner){
    var wm=document.querySelector(".tv-watermark-anchor");
    if(wm)wm.className="tv-watermark-anchor "+(st.logo_corner==="top-left"?"pos-top-left":"pos-top-right");
  }
  if(st.aspect_ratio_mode)document.body.classList.toggle("c1-aspect-zoom",st.aspect_ratio_mode==="zoom");
  var bpHour=0;try{bpHour=Number(new Date().toLocaleString("en-US",{timeZone:"Europe/Budapest",hour:"numeric",hour12:false}))%24;}catch(e){bpHour=new Date().getHours();}
  var newsOff=bpHour===0?(st.enable_midnight_news!==undefined&&!st.enable_midnight_news):(st.enable_daytime_news!==undefined&&!st.enable_daytime_news);
  document.body.classList.toggle("c1-hide-news",newsOff);
  if(newsOff&&!isStudio&&typeof window.endHourlyNewsBulletin==="function"){
    var mag=document.getElementById("tv-hourly-news-magazine");
    var clk=document.getElementById("tv-station-clock-overlay");
    if((mag&&mag.classList.contains("active"))||(clk&&clk.classList.contains("active")))window.endHourlyNewsBulletin();
  }
  if(!isStudio&&st.isBroadcasting!==undefined){
    document.body.classList.toggle("c1-offair",!st.isBroadcasting);
    var cb=document.getElementById("tv-colorbar-layer");
    if(cb)cb.classList.toggle("active",!st.isBroadcasting);
  }
  apply();raiseOsd();
}
function pollSettings(){
  if(document.visibilityState==="hidden")return;
  fetch(WORKER+"/api/radio/settings?_t="+Date.now(),{cache:"no-store"})
    .then(function(r){return r.ok?r.json():null;})
    .then(function(st){
      if(!st)return;
      var h=JSON.stringify(st);
      if(h===lastSettingsHash)return;
      lastSettingsHash=h;
      applySettings(st);
    }).catch(function(){});
}
function bootSync(){
  if(isStudio){
    /* Studio: minden beallito-mezo valtozasa azonnal kozzetesz (debounce) */
    var t=null;
    var publish=function(){
      clearTimeout(t);
      t=setTimeout(function(){
        if(typeof window.syncBroadcastSettingsToCloud==="function")window.syncBroadcastSettingsToCloud();
      },700);
    };
    ["inp-news-start-time","inp-news-end-time","inp-news-bg-url","inp-midnight-bg-url",
     "inp-rating-start-time","inp-rating-end-time"].forEach(function(id){
      var el=document.getElementById(id);
      if(el){el.addEventListener("change",publish);el.addEventListener("input",publish);}
    });
  }else{
    pollSettings();
    setInterval(pollSettings,document.body.classList.contains("c1-eco")?6000:4000);
  }
}
function boot(){bootSync();apply();buildNewClock();raiseOsd();setInterval(tickNewClock,500);[300,1000,2500].forEach(function(t){setTimeout(function(){apply();raiseOsd();},t);});
  ["fullscreenchange","webkitfullscreenchange"].forEach(function(ev){document.addEventListener(ev,function(){raiseOsd();requestAnimationFrame(raiseOsd);setTimeout(raiseOsd,120);});});
  document.querySelectorAll(".tv-video-deck").forEach(function(deck){
    new MutationObserver(function(){if(document.fullscreenElement||document.webkitFullscreenElement)raiseOsd();})
      .observe(deck,{attributes:true,attributeFilter:["class"]});});
  var obs=new MutationObserver(function(muts){var need=false;
    muts.forEach(function(m){if(m.type==="childList"&&m.addedNodes.length)need=true;});
    if(need&&!document.querySelector(".c1-card-notes"))apply();});
  if(document.body)obs.observe(document.body,{childList:true,subtree:true});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
window.CHERRY1_OVERLAY={apply:apply,applySettings:applySettings,pollSettings:pollSettings,version:"2026-12-13e"};
})();
