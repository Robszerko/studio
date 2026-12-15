/* CHERRY1 kozos overlay — egyetlen forras a studio es a cherry1music oldalhoz.
   Arculatmodositas CSAK itt: mindket oldal automatikusan szinkronizal. */
(function(){
"use strict";
var LOGO="<defs><radialGradient id=\"c1Cherry6\" cx=\"34%\" cy=\"26%\" r=\"92%\"><stop offset=\"0%\" stop-color=\"#fff0f3\"/><stop offset=\"14%\" stop-color=\"#ff8fa5\"/><stop offset=\"38%\" stop-color=\"#f43f5e\"/><stop offset=\"68%\" stop-color=\"#dc123c\"/><stop offset=\"100%\" stop-color=\"#7f0d27\"/></radialGradient><linearGradient id=\"c1Leaf6\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#15803d\"/><stop offset=\"55%\" stop-color=\"#22c55e\"/><stop offset=\"100%\" stop-color=\"#bbf7d0\"/></linearGradient><linearGradient id=\"c1Stem6\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#166534\"/><stop offset=\"100%\" stop-color=\"#65a30d\"/></linearGradient></defs><path d=\"M50 42 C51 30 57 19 70 11\" fill=\"none\" stroke=\"url(#c1Stem6)\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M50 42 C51 30 57 19 70 11\" fill=\"none\" stroke=\"#bef264\" stroke-width=\"1.5\" stroke-linecap=\"round\" opacity=\".9\"/><path d=\"M69 12 C76 3 89 1 96 6 C94 16 82 21 69 12 Z\" fill=\"url(#c1Leaf6)\" stroke=\"#14532d\" stroke-width=\"1\"/><path d=\"M71 12 C78 8 86 6 93 6\" fill=\"none\" stroke=\"#ecfccb\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><path d=\"M80 16 C84 13 88 11 92 10\" fill=\"none\" stroke=\"#dcfce7\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M50 92 C33 92 21 80 21 64 C21 50 31 40 42 41 C46.5 41.4 48.8 43.6 50 46.5 C51.2 43.6 53.5 41.4 58 41 C69 40 79 50 79 64 C79 80 67 92 50 92 Z\" fill=\"url(#c1Cherry6)\" stroke=\"#881337\" stroke-width=\"1.3\"/><path d=\"M28 77 C34 85 42 88.5 51 88.5\" fill=\"none\" stroke=\"#fecdd3\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\".75\"/><path d=\"M42 53 L42 73 Q42 76 45 74.5 L62 65 Q65 63.5 62 61.5 L45 51.5 Q42 50 42 53 Z\" fill=\"#ffffff\" opacity=\".94\"/><ellipse cx=\"37\" cy=\"50\" rx=\"6.5\" ry=\"3.6\" fill=\"#fff\" opacity=\".9\" transform=\"rotate(-30 37 50)\"/><circle cx=\"65\" cy=\"49\" r=\"2.2\" fill=\"#fff\" opacity=\".8\"/><path d=\"M18 52 A16 16 0 0 0 18 74\" fill=\"none\" stroke=\"#fda4af\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".65\"/><path d=\"M12 47 A22 22 0 0 0 12 79\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".45\"/><path d=\"M82 52 A16 16 0 0 1 82 74\" fill=\"none\" stroke=\"#fda4af\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".65\"/><path d=\"M88 47 A22 22 0 0 1 88 79\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".45\"/><text x=\"51\" y=\"114\" text-anchor=\"middle\" font-family=\"'Outfit',sans-serif\" font-size=\"17.5\" font-weight=\"900\" letter-spacing=\"2.1\" fill=\"#ffffff\" stroke=\"rgba(0,0,0,.55)\" stroke-width=\"2.4\" paint-order=\"stroke\" stroke-linejoin=\"round\">CHERRY<tspan fill=\"#ff2e63\">1</tspan></text>";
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
      var oldTime=card.querySelector(".c1-card-time");if(oldTime)oldTime.remove();
      right.appendChild(meta);
      right.appendChild(mk("c1-card-channel-name","CHERRY<span>1</span>"));
      right.appendChild(mk("c1-card-channel-sub","MUSIC TELEVISION"));
      body2.innerHTML="";body2.appendChild(fa);
      var div=document.createElement("span");div.className="c1-card-divider";div.setAttribute("aria-hidden","true");body2.appendChild(div);
      body2.appendChild(ft);body2.appendChild(right);
    }
    /* sorrend: emblem, notes, body */
    var emblem=card.querySelector(".c1-card-emblem");
    if(emblem&&notes&&body2&&(card.children[0]!==emblem||card.children[1]!==notes||card.children[2]!==body2)){card.appendChild(emblem);card.appendChild(notes);card.appendChild(body2);}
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
  var newsOff=bpHour<6||st.enable_daytime_news===false; /* hirek 06:00-23:00, studio-kapcsoloval kikapcsolhato */
  document.body.classList.toggle("c1-hide-news",newsOff);
  if(newsOff&&typeof window.endHourlyNewsBulletin==="function"){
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
var pollInFlight=false,lastScheduleRev="";
function pollSettings(){
  if(document.visibilityState==="hidden"||pollInFlight)return;
  pollInFlight=true;
  fetch(WORKER+"/api/radio/settings?_t="+Date.now(),{cache:"no-store"})
    .then(function(r){return r.ok?r.json():null;})
    .then(function(st){
      if(!st)return;
      var rev=String(st.schedule_rev||"");
      if(rev&&rev!==lastScheduleRev){
        var firstRev=!lastScheduleRev;lastScheduleRev=rev;
        if(!firstRev)try{window.dispatchEvent(new CustomEvent("c1-schedule-rev",{detail:st}));}catch(e){}
      }
      var copy={};Object.keys(st).forEach(function(k){if(k!=="updatedAt")copy[k]=st[k];});
      var h=JSON.stringify(copy);
      if(h===lastSettingsHash)return;
      lastSettingsHash=h;
      applySettings(st);
      try{window.dispatchEvent(new CustomEvent("c1-settings",{detail:st}));}catch(e){}
    }).catch(function(){}).then(function(){pollInFlight=false;});
}
function bootSync(){
  if(isStudio){
    /* Studio: minden beallito-mezo valtozasa azonnal kozzetesz (debounce) */
    var t=null;
    var publish=function(){
      clearTimeout(t);
      t=setTimeout(function(){
        if(typeof window.syncBroadcastSettingsToCloud==="function")window.syncBroadcastSettingsToCloud();
      },150);
    };
    ["inp-news-start-time","inp-news-end-time","inp-news-bg-url","inp-midnight-bg-url",
     "inp-rating-start-time","inp-rating-end-time"].forEach(function(id){
      var el=document.getElementById(id);
      if(el){el.addEventListener("change",publish);el.addEventListener("input",publish);}
    });
  }else{
    pollSettings();
    /* Realtime szinkron: 1 mp-enkent, gyenge eszkozon 2 mp-enkent; csak
       valtozaskor rajzol ujra, rejtett fulon nem kerdez, visszatereskor azonnal. */
    setInterval(pollSettings,document.body.classList.contains("c1-eco")?2000:1000);
    document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")pollSettings();});
  }
}
function boot(){bootSync();apply();buildNewClock();raiseOsd();setInterval(function(){var ov=document.getElementById("tv-station-clock-overlay");if(ov&&ov.classList.contains("active")&&document.visibilityState==="visible")tickNewClock();},250);[300,1000,2500].forEach(function(t){setTimeout(function(){apply();raiseOsd();},t);});
  ["fullscreenchange","webkitfullscreenchange"].forEach(function(ev){document.addEventListener(ev,function(){raiseOsd();requestAnimationFrame(raiseOsd);setTimeout(raiseOsd,120);});});
  document.querySelectorAll(".tv-video-deck").forEach(function(deck){
    new MutationObserver(function(){if(document.fullscreenElement||document.webkitFullscreenElement)raiseOsd();})
      .observe(deck,{attributes:true,attributeFilter:["class"]});});
  var obs=new MutationObserver(function(muts){var need=false;
    muts.forEach(function(m){if(m.type==="childList"&&m.addedNodes.length)need=true;});
    if(need&&!document.querySelector(".c1-card-notes"))apply();});
  if(document.body)obs.observe(document.body,{childList:true,subtree:true});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
var perfCss=document.createElement("style");perfCss.id="c1-perf-20261214h";perfCss.textContent=
".tv-video-deck{background:transparent!important;transition:opacity .9s ease-in-out!important;will-change:auto!important}"+
"body.c1-eco .tv-video-deck,body.eco-lite-mode .tv-video-deck{transition:opacity .45s linear!important}"+
"body.c1-eco .tv-cherry-track-card,body.c1-eco .tv-epg-guide-banner,body.c1-eco .tv-bottom-news-crawler,body.c1-eco .weather-card-rich{box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}"+
".tv-ambient-blur-canvas{display:none!important}";
document.head.appendChild(perfCss);
window.CHERRY1_OVERLAY={apply:apply,applySettings:applySettings,pollSettings:pollSettings,version:"2026-12-14h-aidaily-perf"};
})();

/* ===== 2026-12-13f: kartya-azonositas, uj ora, realtime idojaras ===== */
(function(){
"use strict";
var LOGO="<defs><radialGradient id=\"c1Cherry6\" cx=\"34%\" cy=\"26%\" r=\"92%\"><stop offset=\"0%\" stop-color=\"#fff0f3\"/><stop offset=\"14%\" stop-color=\"#ff8fa5\"/><stop offset=\"38%\" stop-color=\"#f43f5e\"/><stop offset=\"68%\" stop-color=\"#dc123c\"/><stop offset=\"100%\" stop-color=\"#7f0d27\"/></radialGradient><linearGradient id=\"c1Leaf6\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#15803d\"/><stop offset=\"55%\" stop-color=\"#22c55e\"/><stop offset=\"100%\" stop-color=\"#bbf7d0\"/></linearGradient><linearGradient id=\"c1Stem6\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#166534\"/><stop offset=\"100%\" stop-color=\"#65a30d\"/></linearGradient></defs><path d=\"M50 42 C51 30 57 19 70 11\" fill=\"none\" stroke=\"url(#c1Stem6)\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M50 42 C51 30 57 19 70 11\" fill=\"none\" stroke=\"#bef264\" stroke-width=\"1.5\" stroke-linecap=\"round\" opacity=\".9\"/><path d=\"M69 12 C76 3 89 1 96 6 C94 16 82 21 69 12 Z\" fill=\"url(#c1Leaf6)\" stroke=\"#14532d\" stroke-width=\"1\"/><path d=\"M71 12 C78 8 86 6 93 6\" fill=\"none\" stroke=\"#ecfccb\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><path d=\"M80 16 C84 13 88 11 92 10\" fill=\"none\" stroke=\"#dcfce7\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M50 92 C33 92 21 80 21 64 C21 50 31 40 42 41 C46.5 41.4 48.8 43.6 50 46.5 C51.2 43.6 53.5 41.4 58 41 C69 40 79 50 79 64 C79 80 67 92 50 92 Z\" fill=\"url(#c1Cherry6)\" stroke=\"#881337\" stroke-width=\"1.3\"/><path d=\"M28 77 C34 85 42 88.5 51 88.5\" fill=\"none\" stroke=\"#fecdd3\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\".75\"/><path d=\"M42 53 L42 73 Q42 76 45 74.5 L62 65 Q65 63.5 62 61.5 L45 51.5 Q42 50 42 53 Z\" fill=\"#ffffff\" opacity=\".94\"/><ellipse cx=\"37\" cy=\"50\" rx=\"6.5\" ry=\"3.6\" fill=\"#fff\" opacity=\".9\" transform=\"rotate(-30 37 50)\"/><circle cx=\"65\" cy=\"49\" r=\"2.2\" fill=\"#fff\" opacity=\".8\"/><path d=\"M18 52 A16 16 0 0 0 18 74\" fill=\"none\" stroke=\"#fda4af\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".65\"/><path d=\"M12 47 A22 22 0 0 0 12 79\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".45\"/><path d=\"M82 52 A16 16 0 0 1 82 74\" fill=\"none\" stroke=\"#fda4af\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".65\"/><path d=\"M88 47 A22 22 0 0 1 88 79\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".45\"/><text x=\"51\" y=\"114\" text-anchor=\"middle\" font-family=\"'Outfit',sans-serif\" font-size=\"17.5\" font-weight=\"900\" letter-spacing=\"2.1\" fill=\"#ffffff\" stroke=\"rgba(0,0,0,.55)\" stroke-width=\"2.4\" paint-order=\"stroke\" stroke-linejoin=\"round\">CHERRY<tspan fill=\"#ff2e63\">1</tspan></text>", NOTES="<svg viewBox=\"0 0 150 72\" fill=\"none\"><defs><linearGradient id=\"c1NoteGold\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#d4af37\"/><stop offset=\"100%\" stop-color=\"#ffe9a8\"/></linearGradient><linearGradient id=\"c1NotePink\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#e0113f\"/><stop offset=\"100%\" stop-color=\"#ff8fa5\"/></linearGradient></defs><path d=\"M18 58 C45 30 82 22 132 30\" stroke=\"#f3d27a\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\".45\"/><path d=\"M14 66 C48 40 88 32 138 40\" stroke=\"#ff8fa5\" stroke-width=\"1.3\" stroke-linecap=\"round\" opacity=\".35\"/><g opacity=\".95\"><ellipse cx=\"34\" cy=\"56\" rx=\"8\" ry=\"5.6\" fill=\"url(#c1NoteGold)\" transform=\"rotate(-18 34 56)\"/><path d=\"M41.5 54 L41.5 22\" stroke=\"url(#c1NoteGold)\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M41.5 22 C50 24 55 29 54 37 C49 32 45 31 41.5 31 Z\" fill=\"url(#c1NoteGold)\"/></g><g opacity=\".9\"><ellipse cx=\"82\" cy=\"50\" rx=\"7\" ry=\"5\" fill=\"url(#c1NotePink)\" transform=\"rotate(-18 82 50)\"/><ellipse cx=\"112\" cy=\"44\" rx=\"7\" ry=\"5\" fill=\"url(#c1NotePink)\" transform=\"rotate(-18 112 44)\"/><path d=\"M88.5 48 L88.5 18 M118.5 42 L118.5 12\" stroke=\"url(#c1NotePink)\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M88.5 18 L118.5 12 L118.5 20 L88.5 26 Z\" fill=\"url(#c1NotePink)\"/></g><circle cx=\"62\" cy=\"34\" r=\"2.2\" fill=\"#ffe9a8\" opacity=\".8\"/><circle cx=\"128\" cy=\"58\" r=\"1.8\" fill=\"#ff8fa5\" opacity=\".8\"/></svg>";
var css=document.createElement("style");css.id="c1-bigdev-css";css.textContent=`
.tv-cherry-track-card{left:11cqw!important;right:max(11cqw,calc(var(--rating-right-val,2.8cqw) + var(--rating-size-val,3.8cqw) + 2.2cqw))!important;bottom:3.1cqw!important;display:flex!important;align-items:center!important;gap:1.1cqw!important;padding:.8cqw 1.7cqw .9cqw 1.3cqw!important;border-radius:1.15cqw!important;border:.14cqw solid rgba(255,255,255,.28)!important;border-top:.16cqw solid rgba(255,255,255,.9)!important;background:linear-gradient(90deg,rgba(8,12,24,.92),rgba(30,10,24,.88))!important;overflow:hidden!important}
.tv-cherry-track-card>.c1-card-emblem{order:1!important;width:5.4cqw!important;min-width:42px!important;max-width:76px!important;flex:0 0 auto!important}
.tv-cherry-track-card>.c1-card-notes{order:2!important;width:11.5cqw!important;min-width:104px!important;max-width:190px!important;flex:0 0 auto!important}
.tv-cherry-track-card>.c1-card-body{order:3!important;display:flex!important;flex-direction:row!important;align-items:center!important;gap:1.1cqw!important;flex:1 1 auto!important;min-width:0!important}
.c1-card-field{display:flex!important;flex-direction:column!important;justify-content:center!important;gap:.18cqw!important;min-width:0!important}
.c1-card-field-artist{flex:1.15 1 0!important}.c1-card-field-title{flex:1.5 1 0!important}
.c1-card-label{display:block!important;font:800 clamp(.5rem,.62cqw,.72rem)/1.2 'Outfit',sans-serif!important;letter-spacing:2.2px!important;color:#d4af37!important;text-transform:uppercase!important}
.c1-card-artist{font:800 clamp(.95rem,1.7cqw,1.9rem)/1.12 'Outfit',sans-serif!important;color:#f3d27a!important;letter-spacing:.4px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
.c1-card-title{font:800 clamp(.85rem,1.35cqw,1.5rem)/1.15 'Outfit',sans-serif!important;color:#fff!important;text-transform:uppercase!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
.c1-card-divider{width:1px!important;align-self:stretch!important;flex:0 0 auto!important;background:linear-gradient(180deg,transparent,rgba(243,210,122,.75),transparent)!important}
.c1-card-right{display:flex!important;flex-direction:column!important;align-items:flex-end!important;gap:.22cqw!important;flex:0 0 auto!important;margin-left:auto!important}
.c1-card-tag{background:rgba(20,4,10,.75)!important;border:1px solid rgba(212,175,55,.7)!important;border-radius:999px!important;color:#fff!important;padding:.16cqw .6cqw!important;font:800 clamp(.5rem,.65cqw,.75rem)/1.2 'Outfit',sans-serif!important;letter-spacing:1px!important}
.c1-card-channel-name{font:900 clamp(.72rem,.95cqw,1rem)/1 'Outfit',sans-serif!important;letter-spacing:1.4px!important;color:#fff!important}
.c1-card-channel-name span{color:#ff2e63!important}
.c1-card-channel-sub{font:800 clamp(.48rem,.58cqw,.66rem)/1 'Outfit',sans-serif!important;letter-spacing:2.2px!important;color:#f3d27a!important}
.c1-card-time{display:none!important}
@media(max-width:760px){.tv-cherry-track-card{left:5cqw!important;right:max(5cqw,calc(var(--rating-right-val,2.8cqw) + var(--rating-size-val,3.8cqw) + 1.6cqw))!important}.c1-card-right{display:none!important}.c1-card-divider{display:none!important}}
/* uj ora */
.tv-station-clock-overlay{background:radial-gradient(ellipse at 50% 42%,rgba(90,8,32,.88),rgba(5,4,14,.96) 72%)!important}
.c1-newclock{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.1cqw;width:100%;height:100%;padding:2cqw;box-sizing:border-box}
.c1-newclock svg{height:min(58cqh,58cqw);width:auto;max-width:92cqw;filter:drop-shadow(0 18px 44px rgba(0,0,0,.65))}
body.c1-eco .c1-newclock svg{filter:none}
.c1-newclock-digital{font:900 clamp(2rem,6.2cqw,6rem)/1 'JetBrains Mono',monospace;color:#fff;letter-spacing:.08em;text-shadow:0 4px 24px rgba(0,0,0,.8)}
.c1-newclock-date{font:800 clamp(.8rem,1.5cqw,1.4rem)/1.2 'Outfit',sans-serif;color:#f3d27a;letter-spacing:2.6px;text-transform:uppercase}
.c1-newclock-next{font:900 clamp(.75rem,1.35cqw,1.25rem)/1 'Outfit',sans-serif;color:#fff;background:linear-gradient(90deg,#b30d36,#e0113f);border:1px solid rgba(243,210,122,.75);border-radius:999px;padding:.55em 1.3em;letter-spacing:2px}
.c1-newclock-brand{font:900 clamp(.7rem,1.1cqw,1rem)/1 'Outfit',sans-serif;color:#fff;letter-spacing:3px}.c1-newclock-brand span{color:#ff2e63}
/* realtime idojaras kartyak */
.weather-card-rich{background:linear-gradient(150deg,rgba(16,24,48,.92),rgba(46,8,28,.9))!important;border:1px solid rgba(243,210,122,.42)!important;border-top:.18cqw solid rgba(255,46,99,.85)!important;border-radius:1.1cqw!important;padding:1cqw 1.1cqw!important}
body.c1-eco .weather-card-rich{box-shadow:none!important;backdrop-filter:none!important}
.wcr-temp{font-size:clamp(1.5rem,2.6cqw,2.6rem)!important;font-weight:900!important;color:#fff!important}
`;
document.head.appendChild(css);
function mk(cls,html){var d=document.createElement("div");d.className=cls;if(html)d.innerHTML=html;return d;}
function normalizeCard(){
  var card=document.querySelector(".tv-cherry-track-card");if(!card)return;
  if(card.dataset.c1Canonical==="f"&&card.querySelector(".c1-card-body .c1-card-field")&&card.querySelector(".c1-card-notes"))return;
  var artist=card.querySelector("#c1-card-artist"),title=card.querySelector("#c1-card-title"),tag=card.querySelector("#c1-card-tag");
  if(!artist||!title)return;
  var emblem=card.querySelector(".c1-card-emblem");
  if(!emblem){emblem=document.createElementNS("http://www.w3.org/2000/svg","svg");emblem.setAttribute("class","c1-card-emblem");emblem.setAttribute("viewBox","0 0 100 122");emblem.innerHTML=LOGO.replace(/c1Cherry\d+/g,"c1CherryF").replace(/c1Leaf\d+/g,"c1LeafF").replace(/c1Stem\d+/g,"c1StemF");}
  var notes=card.querySelector(".c1-card-notes");
  if(!notes){notes=mk("c1-card-notes",NOTES);notes.setAttribute("aria-hidden","true");}
  var body=card.querySelector(".c1-card-body")||mk("c1-card-body");
  var fa=mk("c1-card-field c1-card-field-artist"),ft=mk("c1-card-field c1-card-field-title");
  fa.appendChild(mk("c1-card-label","ELŐADÓ"));fa.appendChild(artist);
  ft.appendChild(mk("c1-card-label","DALCÍM"));ft.appendChild(title);
  var right=mk("c1-card-right"),meta=mk("c1-card-meta-row");
  if(tag){tag.textContent=(tag.textContent||"MOST SZÓL").trim()||"MOST SZÓL";meta.appendChild(tag);}
  right.appendChild(meta);right.appendChild(mk("c1-card-channel-name","CHERRY<span>1</span>"));right.appendChild(mk("c1-card-channel-sub","MUSIC TELEVISION"));
  body.textContent="";body.appendChild(fa);
  var div=document.createElement("span");div.className="c1-card-divider";div.setAttribute("aria-hidden","true");body.appendChild(div);
  body.appendChild(ft);body.appendChild(right);
  card.textContent="";card.appendChild(emblem);card.appendChild(notes);card.appendChild(body);
  card.dataset.c1Canonical="f";
}
/* uj ora */
function buildClock(){
  var ov=document.getElementById("tv-station-clock-overlay");if(!ov||ov.dataset.c1NewClock==="f")return;ov.dataset.c1NewClock="f";
  var ticks="";for(var i=0;i<60;i++){var a=i*6*Math.PI/180,big=i%5===0,r1=big?82:87;
    ticks+='<line x1="'+(100+r1*Math.sin(a)).toFixed(1)+'" y1="'+(100-r1*Math.cos(a)).toFixed(1)+'" x2="'+(100+92*Math.sin(a)).toFixed(1)+'" y2="'+(100-92*Math.cos(a)).toFixed(1)+'" stroke="'+(big?"#f3d27a":"rgba(255,255,255,.45)")+'" stroke-width="'+(big?2.6:1.1)+'" stroke-linecap="round"/>';}
  ov.innerHTML='<div class="c1-newclock"><div class="c1-newclock-brand">CHERRY<span>1</span> · PONTOS IDŐ</div>'+
  '<svg viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="c1ClockFace" cx="50%" cy="38%" r="75%"><stop offset="0%" stop-color="#2a0a1e"/><stop offset="70%" stop-color="#12061a"/><stop offset="100%" stop-color="#07030f"/></radialGradient></defs>'+
  '<circle cx="100" cy="100" r="96" fill="url(#c1ClockFace)" stroke="#d4af37" stroke-width="2.4"/>'+
  '<circle cx="100" cy="100" r="91" fill="none" stroke="rgba(255,46,99,.55)" stroke-width="1.2"/>'+ticks+
  '<circle id="c1-clock-progress" cx="100" cy="100" r="96" fill="none" stroke="#ff2e63" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="603.2" stroke-dashoffset="603.2" transform="rotate(-90 100 100)"/>'+
  '<g transform="translate(82,24) scale(0.36)" opacity=".96">'+LOGO.replace(/c1Cherry\d+/g,"c1CherryCLK").replace(/c1Leaf\d+/g,"c1LeafCLK").replace(/c1Stem\d+/g,"c1StemCLK")+'</g>'+
  '<line id="analog-hour-hand" x1="100" y1="100" x2="100" y2="56" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>'+
  '<line id="analog-min-hand" x1="100" y1="100" x2="100" y2="30" stroke="#f3d27a" stroke-width="3.2" stroke-linecap="round"/>'+
  '<g id="analog-sec-group"><line x1="100" y1="114" x2="100" y2="18" stroke="#ff2e63" stroke-width="2" stroke-linecap="round"/><circle cx="100" cy="18" r="3.6" fill="#ff2e63"/></g>'+
  '<circle cx="100" cy="100" r="5" fill="#ff2e63" stroke="#fff" stroke-width="1.6"/></svg>'+
  '<div class="c1-newclock-digital" id="clock-digital-sub">--:--:--</div>'+
  '<div class="c1-newclock-date" id="c1-clock-date"></div>'+
  '<div class="c1-newclock-next" id="c1-clock-next">HÍREK KÖVETKEZNEK</div></div>';
}
function tickClock(){
  var ov=document.getElementById("tv-station-clock-overlay");if(!ov||!ov.classList.contains("active"))return;
  var now=new Date();try{now=new Date(now.toLocaleString("en-US",{timeZone:"Europe/Budapest"}));}catch(e){}
  var sec=now.getSeconds()+now.getMilliseconds()/1000,min=now.getMinutes()+sec/60,hr=(now.getHours()%12)+min/60;
  var set=function(id,deg){var el=document.getElementById(id);if(el)el.setAttribute("transform","rotate("+deg+", 100, 100)");};
  set("analog-sec-group",sec*6);set("analog-min-hand",min*6);set("analog-hour-hand",hr*30);
  var prog=document.getElementById("c1-clock-progress");
  if(prog)prog.setAttribute("stroke-dashoffset",String(603.2*(1-sec/60)));
  var dig=document.getElementById("clock-digital-sub");if(dig)dig.textContent=now.toLocaleTimeString("hu-HU");
  var d=document.getElementById("c1-clock-date");if(d)d.textContent=now.toLocaleDateString("hu-HU",{weekday:"long",year:"numeric",month:"long",day:"numeric"});
  var n=document.getElementById("c1-clock-next");
  if(n){var left=60-now.getSeconds();var nh=(now.getHours()+1)%24;n.textContent="HÍREK KÖVETKEZNEK · "+String(nh).padStart(2,"0")+":00 · "+left+" MP";}
}
/* realtime idojaras: Open-Meteo, ingyenes, kulcs nelkul */
var GROUPS=[
 {title:"⛅ IDŐJÁRÁS · MAGYARORSZÁG",cities:[["Budapest",47.4979,19.0402],["Debrecen",47.5316,21.6273],["Szeged",46.253,20.1414],["Miskolc",48.1035,20.7784],["Pécs",46.0727,18.2323],["Győr",47.6875,17.6504],["Nyíregyháza",47.9554,21.7167],["Kecskemét",46.9075,19.6917]]},
 {title:"⛅ IDŐJÁRÁS · VILÁGVÁROSOK",cities:[["London",51.5074,-0.1278],["Párizs",48.8566,2.3522],["New York",40.7128,-74.006],["Róma",41.9028,12.4964],["Berlin",52.52,13.405],["Bécs",48.2082,16.3738],["Madrid",40.4168,-3.7038],["Tokió",35.6762,139.6503]]},
 {title:"🌋 IDŐJÁRÁS · EXTRÉM PONTOK",cities:[["Ojmjakon",63.4641,142.7737],["Death Valley",36.5323,-116.9325],["Atacama",-23.8634,-69.1328],["Mawsynram",25.2975,91.5826],["Déli-sark",-89.9999,0],["Dubaj",25.2048,55.2708],["Reykjavík",64.1466,-21.9426],["Zugspitze",47.4211,10.9853]]}
];
var wxData=null,wxAt=0,wxPromise=null;
function wxDesc(code,day){
  if(code===0)return[day?"☀️":"🌙","Tiszta idő"];
  if(code===1)return[day?"🌤️":"🌙","Derült"];if(code===2)return["⛅","Közepesen felhős"];if(code===3)return["☁️","Borult"];
  if(code===45||code===48)return["🌫️","Köd"];
  if(code>=51&&code<=57)return["🌦️","Szitálás"];if(code>=61&&code<=67)return["🌧️","Eső"];
  if(code>=71&&code<=77)return["🌨️","Havazás"];if(code>=80&&code<=82)return["🌦️","Zápor"];
  if(code===85||code===86)return["🌨️","Hózápor"];if(code>=95)return["⛈️","Zivatar"];
  return["🌡️","Változékony"];
}
function fetchWeather(){
  if(wxPromise)return wxPromise;
  var all=[];GROUPS.forEach(function(g){g.cities.forEach(function(c){all.push(c);});});
  var url="https://api.open-meteo.com/v1/forecast?latitude="+all.map(function(c){return c[1];}).join(",")+
   "&longitude="+all.map(function(c){return c[2];}).join(",")+
   "&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_gusts_10m"+
   "&hourly=uv_index,precipitation_probability&forecast_days=1&timezone=auto";
  wxPromise=fetch(url,{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("wx "+r.status);return r.json();})
  .then(function(j){
    var arr=Array.isArray(j)?j:[j];if(arr.length!==all.length)throw new Error("wx count");
    wxData=arr.map(function(d,i){var c=d.current||{},h=d.hourly||{},hi=0;
      if(h.time&&c.time){var ix=h.time.indexOf(String(c.time).slice(0,13)+":00");if(ix>=0)hi=ix;}
      var desc=wxDesc(Number(c.weather_code),Number(c.is_day)===1);
      return{name:all[i][0],temp:c.temperature_2m,feels:c.apparent_temperature,hum:c.relative_humidity_2m,
        wind:c.wind_speed_10m,gust:c.wind_gusts_10m,press:c.pressure_msl,cloud:c.cloud_cover,
        precip:c.precipitation,prob:h.precipitation_probability?h.precipitation_probability[hi]:null,
        uv:h.uv_index?h.uv_index[hi]:null,icon:desc[0],desc:desc[1]};});
    wxAt=Date.now();return wxData;
  }).catch(function(){return null;}).finally(function(){wxPromise=null;});
  return wxPromise;
}
function fmt(v,unit,dec){if(v===null||v===undefined||!isFinite(Number(v)))return"—";
  return Number(v).toLocaleString("hu-HU",{minimumFractionDigits:dec,maximumFractionDigits:dec})+(unit||"");}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function renderWeather(){
  var dash=document.getElementById("mag-weather-dashboard"),cont=document.getElementById("weather-rich-cards-container");
  if(!dash||!cont||dash.style.display==="none"||!wxData)return;
  var titleEl=document.getElementById("weather-dash-title-txt");
  var t=titleEl?titleEl.textContent:"";
  var tier=/VILÁGVÁROSOK/.test(t)?1:(/EXTRÉM/.test(t)?2:0);
  var key=tier+"|"+wxAt;
  if(cont.dataset.c1wx===key&&cont.querySelector("[data-c1wx-card]"))return;
  if(titleEl)titleEl.textContent=GROUPS[tier].title;
  var clock=document.getElementById("weather-dash-clock");
  if(clock)clock.textContent="REALTIME · OPEN-METEO · "+new Date(wxAt).toLocaleTimeString("hu-HU",{timeZone:"Europe/Budapest"});
  cont.dataset.c1wx=key;
  cont.innerHTML=wxData.slice(tier*8,tier*8+8).map(function(c){
    return '<div class="weather-card-rich" data-c1wx-card="1"><div class="wcr-city">'+esc(c.name.toUpperCase())+'</div>'+
    '<div class="wcr-main-row"><div class="wcr-icon-desc"><span class="wcr-emoji-icon">'+c.icon+'</span><span>'+esc(c.desc)+'</span></div>'+
    '<div class="wcr-temp">'+(Number(c.temp)>0?"+":"")+fmt(c.temp,"°C",1)+'</div></div>'+
    '<div class="wcr-feels">Hőérzet <strong>'+fmt(c.feels,"°C",1)+'</strong></div>'+
    '<div class="wcr-details-grid"><span>Felhőzet <strong>'+fmt(c.cloud,"%",0)+'</strong></span><span>Pára <strong>'+fmt(c.hum,"%",0)+'</strong></span>'+
    '<span>Szél <strong>'+fmt(c.wind," km/h",1)+'</strong></span><span>Lökés <strong>'+fmt(c.gust," km/h",1)+'</strong></span>'+
    '<span>Nyomás <strong>'+fmt(c.press," hPa",1)+'</strong></span><span>Csapadék <strong>'+fmt(c.precip," mm",1)+'</strong></span>'+
    '<span>Csap. esély <strong>'+fmt(c.prob,"%",0)+'</strong></span><span>UV-index <strong>'+fmt(c.uv,"",1)+'</strong></span></div></div>';
  }).join("");
}
var newsVolSaved=null;
function watchNewsFade(){
  var mag=document.getElementById("tv-hourly-news-magazine"),vid=document.getElementById("tv-news-bg-video");
  if(!mag||!vid)return;
  if(mag.classList.contains("active")&&isFinite(vid.duration)&&vid.duration>10){
    var left=vid.duration-vid.currentTime;
    if(left<=5&&left>0){if(newsVolSaved===null)newsVolSaved=vid.volume;vid.volume=Math.max(0,newsVolSaved*(left/5));}
  }else if(newsVolSaved!==null){vid.volume=newsVolSaved;newsVolSaved=null;}
}
function bootBig(){
  normalizeCard();buildClock();tickClock();
  setInterval(function(){if(document.visibilityState!=="visible")return;tickClock();watchNewsFade();
    var clk=document.getElementById("tv-station-clock-overlay"),mag=document.getElementById("tv-hourly-news-magazine");
    var active=(clk&&clk.classList.contains("active"))||(mag&&mag.classList.contains("active"));
    if(active&&Date.now()-wxAt>120000)fetchWeather().then(renderWeather);
  },500);
  setInterval(normalizeCard,8000);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bootBig);else bootBig();
window.CHERRY1_BIGDEV={normalizeCard:normalizeCard,fetchWeather:fetchWeather,version:"2026-12-13g"};
})();

/* ===== 2026-12-13g: negyedoras EPG kartya uj arculat + szimmetrikus logo ===== */
(function(){
"use strict";
var css=document.createElement("style");css.id="c1-epg-css";css.textContent=`
.tv-epg-guide-banner{left:7cqw!important;right:max(7cqw,calc(var(--rating-right-val,2.8cqw) + var(--rating-size-val,3.8cqw) + 2cqw))!important;bottom:3cqw!important;background:linear-gradient(120deg,rgba(24,4,14,.94),rgba(10,10,28,.92) 60%,rgba(40,8,20,.94))!important;border:1px solid rgba(212,175,55,.55)!important;border-top:.28cqw solid #d4af37!important;border-radius:1.4cqw!important;padding:1cqw 1.6cqw 1.1cqw!important;box-shadow:0 18px 50px rgba(0,0,0,.8)!important;backdrop-filter:blur(10px)}
body.c1-eco .tv-epg-guide-banner{backdrop-filter:none!important;box-shadow:none!important}
.c1-epg-head{display:flex!important;align-items:center!important;gap:1cqw!important;border-bottom:1px solid rgba(243,210,122,.35)!important;padding-bottom:.6cqw!important}
.c1-epg-emblem{width:3.4cqw!important;min-width:34px!important;max-width:54px!important;flex:0 0 auto!important}
.c1-epg-notes{width:7cqw!important;min-width:64px!important;max-width:110px!important;flex:0 0 auto!important;opacity:.95}
.c1-epg-notes svg{display:block;width:100%;height:auto}
.tv-epg-guide-banner .epg-header-tag{background:linear-gradient(90deg,#dc123c,#ff2e63)!important;border-radius:999px!important;letter-spacing:1.6px!important;padding:.22cqw .8cqw!important}
.tv-epg-guide-banner .epg-main-headline{color:#fff!important;letter-spacing:.4px!important}
.tv-epg-guide-banner .epg-main-headline b{color:#f3d27a}
.tv-epg-guide-banner .epg-grid{gap:.7cqw!important}
.tv-epg-guide-banner .epg-item{background:linear-gradient(150deg,rgba(255,46,99,.14),rgba(255,255,255,.05) 55%)!important;border:1px solid rgba(243,210,122,.30)!important;border-left:.32cqw solid #d4af37!important;border-radius:.9cqw!important;padding:.6cqw .85cqw!important}
.tv-epg-guide-banner .epg-item:first-child{border-color:rgba(255,143,165,.75)!important;background:linear-gradient(150deg,rgba(255,46,99,.30),rgba(212,175,55,.14))!important}
.tv-epg-guide-banner .epg-time{color:#f3d27a!important;background:rgba(20,4,10,.65)!important;border:1px solid rgba(212,175,55,.55)!important;border-radius:999px!important;padding:.08cqw .55cqw!important}
.tv-epg-guide-banner .epg-artist{color:#fff!important;letter-spacing:.4px!important}
.tv-epg-guide-banner .epg-title{color:#ffb3c2!important}
.tv-epg-guide-banner .epg-countdown-bar-wrap{background:rgba(255,255,255,.14)!important;height:4px!important;border-radius:99px!important}
.tv-epg-guide-banner .epg-countdown-bar-fill{background:linear-gradient(90deg,#ff2e63,#d4af37)!important;border-radius:99px!important}
@media(max-width:760px){.tv-epg-guide-banner{left:4cqw!important;right:max(4cqw,calc(var(--rating-right-val,2.8cqw) + var(--rating-size-val,3.8cqw) + 1.4cqw))!important}.c1-epg-notes{display:none!important}}
`;
document.head.appendChild(css);
function decorate(){
  var banner=document.getElementById("tv-epg-guide-banner");
  if(!banner||banner.dataset.c1EpgNew==="1")return;
  var bar=banner.querySelector(".epg-top-bar");if(!bar)return;
  banner.dataset.c1EpgNew="1";bar.classList.add("c1-epg-head");
  var emb=document.createElementNS("http://www.w3.org/2000/svg","svg");
  emb.setAttribute("viewBox","0 0 100 122");emb.setAttribute("class","c1-epg-emblem c1-card-emblem");
  bar.insertBefore(emb,bar.firstChild);
  var notes=document.createElement("div");notes.className="c1-epg-notes";notes.setAttribute("aria-hidden","true");
  var clock=document.getElementById("epg-current-clock");
  if(clock&&clock.parentElement===bar)bar.insertBefore(notes,clock);else bar.appendChild(notes);
  if(window.CHERRY1_OVERLAY&&window.CHERRY1_OVERLAY.apply)window.CHERRY1_OVERLAY.apply();
  var src=document.querySelector(".c1-card-notes");
  if(src&&src.innerHTML)notes.innerHTML=src.innerHTML;
}
function boot(){decorate();[400,1200,3000].forEach(function(ms){setTimeout(decorate,ms);});
  var b=document.getElementById("tv-epg-guide-banner");
  if(b)new MutationObserver(function(){decorate();}).observe(b,{attributes:true,attributeFilter:["class"]});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
window.CHERRY1_EPG={decorate:decorate,version:"2026-12-13g"};
})();

/* ===== 2026-12-13i: 60fps ablakos modban is, teljes dalkartya-szoveg,
   realtime idok, kisebb logo ===== */
(function(){
"use strict";
var css=document.createElement("style");css.id="c1-perfcard-css";css.textContent=`
/* --- Teljesitmeny: ablakos modban is ugyanaz a konnyu kompozitalas,
       mint teljes kepernyon. Nincs blur/ambient/drop-shadow az OSD-n. --- */
.tv-ambient-blur-canvas{display:none!important}
.tv-cherry-track-card,.tv-epg-guide-banner,.tv-bottom-news-crawler,.tv-hourly-news-magazine,.tv-station-clock-overlay,.weather-card-rich{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:0 6px 18px rgba(0,0,0,.55)!important}
.c1-master-logo-svg,.bnc-logo-box,.c1-card-emblem,.stinger-logo,.c1-epg-emblem,.tv-age-rating-container,.tv-watermark-anchor{filter:none!important}
.epg-pulsing-dot,.wm-sub-live-badge{animation:none!important}
.tv-screen-wrapper{box-shadow:none!important;contain:layout paint}
.tv-video-deck,.tv-news-bg-video{transform:translateZ(0);backface-visibility:hidden}
.tv-master-osd-layer{contain:layout paint}
/* --- Kisebb logo mindket feluleten (forma valtozatlan) --- */
.wm-logo-col{width:5.3cqw!important;min-width:46px!important;max-width:76px!important}
.bnc-logo-box{width:3.9cqw!important;min-width:34px!important}
.tv-cherry-track-card>.c1-card-emblem{width:4.5cqw!important;min-width:36px!important;max-width:62px!important}
.c1-epg-emblem{width:2.9cqw!important;min-width:28px!important;max-width:46px!important}
.stinger-logo{width:7.6cqw!important;min-width:60px!important;max-width:108px!important}
/* --- Dalkartya: eloado es dalcim TELJESEN, csonkolas nelkul --- */
.tv-cherry-track-card{align-items:stretch!important;left:8cqw!important}
.tv-cherry-track-card>.c1-card-notes{width:9cqw!important;min-width:78px!important;max-width:150px!important;align-self:center!important}
.c1-card-body{align-items:center!important}
.c1-card-artist,.c1-card-title{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;overflow-wrap:break-word!important;word-break:normal!important;hyphens:auto}
.c1-card-artist{font-size:clamp(.82rem,1.45cqw,1.55rem)!important;line-height:1.18!important}
.c1-card-title{font-size:clamp(.76rem,1.18cqw,1.3rem)!important;line-height:1.2!important}
.c1-card-realtime{display:block;font:800 clamp(.62rem,.78cqw,.85rem)/1.2 'JetBrains Mono',monospace;color:#f3d27a;letter-spacing:1.2px;text-align:right}
.c1-card-time,.c1-card-clock{display:none!important}
@media(max-width:760px){.tv-cherry-track-card{left:4cqw!important}.tv-cherry-track-card>.c1-card-notes{display:none!important}.c1-card-artist{font-size:clamp(.78rem,3.4cqw,1.05rem)!important}.c1-card-title{font-size:clamp(.72rem,3cqw,.95rem)!important}}
/* --- Kovetkezik 30 perc: minden dal, teljes szoveg --- */
.tv-epg-guide-banner .epg-grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important}
.tv-epg-guide-banner .epg-artist,.tv-epg-guide-banner .epg-title{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;overflow-wrap:break-word!important}
.tv-epg-guide-banner .epg-artist{font-size:clamp(.72rem,1.05cqw,1.05rem)!important;line-height:1.2!important}
.tv-epg-guide-banner .epg-title{font-size:clamp(.66rem,.92cqw,.95rem)!important;line-height:1.22!important}
@media(max-width:760px){.tv-epg-guide-banner .epg-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
`;
document.head.appendChild(css);
function budapestTime(){
  try{return new Date().toLocaleTimeString("hu-HU",{timeZone:"Europe/Budapest",hour12:false});}
  catch(e){return new Date().toLocaleTimeString("hu-HU",{hour12:false});}
}
function tickRealtime(){
  if(document.hidden)return;
  var t=budapestTime();
  var clk=document.getElementById("epg-current-clock");
  if(clk&&clk.textContent!==t)clk.textContent=t;
  var card=document.querySelector(".tv-cherry-track-card");
  if(card){
    var rt=card.querySelector(".c1-card-realtime");
    if(!rt){
      rt=document.createElement("span");rt.className="c1-card-realtime";rt.setAttribute("aria-hidden","true");
      var right=card.querySelector(".c1-card-right");
      if(right)right.appendChild(rt);
      else{var body=card.querySelector(".c1-card-body");if(body)body.appendChild(rt);}
    }
    if(rt.textContent!==t)rt.textContent=t;
    card.querySelectorAll(".c1-card-clock,.c1-card-time").forEach(function(el){el.remove();});
    var rts=card.querySelectorAll(".c1-card-realtime");
    for(var i=1;i<rts.length;i++)rts[i].remove();
  }
}
function boot(){tickRealtime();setInterval(tickRealtime,1000);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
window.CHERRY1_PERFCARD={tickRealtime:tickRealtime,version:"2026-12-13i"};
})();

/* ===== 2026-12-14d: dalkartya javitas + unnepi logok mindenhol ===== */
(function(){
"use strict";
var css=document.createElement("style");css.id="c1-cardfix-css";css.textContent=`
.tv-cherry-track-card{overflow:hidden!important;align-items:center!important;right:max(11cqw,calc(var(--rating-right-val,2.8cqw) + var(--rating-size-val,3.8cqw) + 3.2cqw))!important}
.tv-cherry-track-card>.c1-card-notes{position:relative!important;right:auto!important;top:auto!important;transform:none!important;order:2!important;width:9cqw!important;min-width:78px!important;max-width:150px!important;opacity:1!important;overflow:hidden!important;align-self:center!important}
.tv-cherry-track-card>.c1-card-notes svg{display:block!important;width:100%!important;height:auto!important}
.c1-card-meta-row{display:flex!important;align-items:center!important;justify-content:flex-end!important;gap:.5cqw!important;position:static!important;transform:none!important;overflow:visible!important}
.c1-card-tag{position:static!important;transform:none!important;display:inline-flex!important;align-items:center!important;white-space:nowrap!important;font-size:clamp(.5rem,.65cqw,.75rem)!important;line-height:1.2!important;padding:.16cqw .6cqw!important;border-radius:999px!important}
.c1-card-time,.c1-card-clock{display:none!important}
.c1-card-right{padding-right:.4cqw!important}
.c1-card-realtime{display:block!important;font-size:clamp(.72rem,.95cqw,1rem)!important}
body.c1-theme-husvet .tv-cherry-track-card{background:linear-gradient(100deg,rgba(46,32,8,.97),rgba(16,28,20,.96))!important}
body.c1-theme-halloween .tv-cherry-track-card{background:linear-gradient(100deg,rgba(42,18,4,.97),rgba(14,10,28,.96))!important}
@media(max-width:760px){.tv-cherry-track-card{right:max(5cqw,calc(var(--rating-right-val,2.8cqw) + var(--rating-size-val,3.8cqw) + 2.2cqw))!important}}
`;
document.head.appendChild(css);
var BADGE={mikulas:"🎅",karacsony:"🎄",szilveszter:"🥂",valentin:"🌹",husvet:"🐣",halloween:"🎃"};
function ensureThemes(){
 if(!window.C1_SEASONAL)window.C1_SEASONAL={alap:{greet:"",decor:""}};
 if(!window.C1_SEASONAL.husvet)window.C1_SEASONAL.husvet={greet:"Kellemes Húsvéti Ünnepeket!",decor:'<div style="position:absolute;right:-50%;bottom:0;font-size:3.6cqw">🐣</div><div style="position:absolute;left:-48%;bottom:4%;font-size:3cqw">🌷</div>'};
 if(!window.C1_SEASONAL.halloween)window.C1_SEASONAL.halloween={greet:"Boldog Halloweent!",decor:'<div style="position:absolute;right:-50%;bottom:0;font-size:3.6cqw">🎃</div><div style="position:absolute;left:-48%;top:0;font-size:2.6cqw">🦇</div>'};
}
function decorateAll(){
 var theme=window.c1SeasonalTheme||"alap";
 document.querySelectorAll(".c1-master-logo-svg,.bnc-logo-box,.c1-card-emblem,.stinger-logo,.c1-epg-emblem").forEach(function(el){
  var old=el.querySelector(".c1-holiday-badge");
  if(!BADGE[theme]){if(old)old.remove();el.dataset.c1Holiday="alap";return;}
  if(el.dataset.c1Holiday===theme&&old)return;
  if(old)old.remove();
  el.dataset.c1Holiday=theme;
  el.insertAdjacentHTML("beforeend",'<text class="c1-holiday-badge" x="86" y="30" font-size="24" text-anchor="middle">'+BADGE[theme]+'</text>');
 });
}
function wrapApply(){
 if(typeof window.applySeasonalTheme!=="function"||window.applySeasonalTheme.c1Wrapped)return;
 var orig=window.applySeasonalTheme;
 var wrapped=function(name){
  ensureThemes();
  document.body.classList.remove("c1-theme-husvet","c1-theme-halloween");
  orig(name);
  if(window.c1SeasonalTheme==="husvet"||window.c1SeasonalTheme==="halloween")document.body.classList.add("c1-theme-"+window.c1SeasonalTheme);
  try{localStorage.setItem("c1-seasonal-theme",window.c1SeasonalTheme);}catch(e){}
  decorateAll();
 };
 wrapped.c1Wrapped=true;window.applySeasonalTheme=wrapped;
}
window.setSeasonalTheme=function(name){
 ensureThemes();wrapApply();
 if(typeof window.applySeasonalTheme==="function")window.applySeasonalTheme(name);
 if(typeof window.syncBroadcastSettingsToCloud==="function")window.syncBroadcastSettingsToCloud();
};
function injectButtons(){
 var first=document.querySelector('[data-seasonal-btn="valentin"]');
 if(!first||document.querySelector('[data-seasonal-btn="husvet"]'))return;
 [["husvet","🐣 Húsvét"],["halloween","🎃 Halloween"]].forEach(function(p){
  var b=document.createElement("button");b.className="btn-act";b.setAttribute("data-seasonal-btn",p[0]);
  b.textContent=p[1];b.addEventListener("click",function(){window.setSeasonalTheme(p[0]);});
  first.parentElement.appendChild(b);
 });
}
var origSettings=window.CHERRY1_OVERLAY&&window.CHERRY1_OVERLAY.applySettings;
if(window.CHERRY1_OVERLAY&&origSettings){
 window.CHERRY1_OVERLAY.applySettings=function(st){
  origSettings(st);
  if(st&&st.seasonal_theme){ensureThemes();wrapApply();if(typeof window.applySeasonalTheme==="function")window.applySeasonalTheme(st.seasonal_theme);}
 };
}
function boot(){
 ensureThemes();wrapApply();injectButtons();
 var saved=null;try{saved=localStorage.getItem("c1-seasonal-theme");}catch(e){}
 if(saved&&saved!=="alap"&&typeof window.applySeasonalTheme==="function")window.applySeasonalTheme(saved);
 decorateAll();
 setInterval(function(){if(document.visibilityState!=="visible")return;ensureThemes();wrapApply();injectButtons();decorateAll();},15000);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
window.CHERRY1_HOLIDAY={decorateAll:decorateAll,version:"2026-12-14e"};
})();

/* ===== 2026-12-14k: letisztult adasora, diszkret teljes dalkartya, habkonnyu player ===== */
(function(){
"use strict";
var css=document.createElement("style");css.id="c1-clean-clock-card-css";css.textContent=`
/* Konnyu kompozitalas mindket playeren, ablakban es teljes kepernyon */
html body .tv-screen-wrapper .tv-ambient-blur-canvas{display:none!important}
html body .tv-screen-wrapper .tv-cherry-track-card,
html body .tv-screen-wrapper .tv-epg-guide-banner,
html body .tv-screen-wrapper .tv-bottom-news-crawler,
html body .tv-screen-wrapper .tv-hourly-news-magazine,
html body .tv-screen-wrapper .tv-station-clock-overlay,
html body .tv-screen-wrapper .weather-card-rich{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:0 4px 14px rgba(0,0,0,.45)!important}
html body .tv-screen-wrapper .c1-master-logo-svg,
html body .tv-screen-wrapper .bnc-logo-box,
html body .tv-screen-wrapper .c1-card-emblem,
html body .tv-screen-wrapper .stinger-logo,
html body .tv-screen-wrapper .c1-epg-emblem,
html body .tv-screen-wrapper .tv-age-rating-container,
html body .tv-screen-wrapper .tv-watermark-anchor{filter:none!important;will-change:auto!important}
html body .tv-screen-wrapper .epg-pulsing-dot,
html body .tv-screen-wrapper .wm-sub-live-badge,
html body .tv-screen-wrapper .bnc-live-dot,
html body .tv-screen-wrapper .live-dot-static,
html body .tv-screen-wrapper .pill-on-air{animation:none!important}
html body .tv-screen-wrapper{contain:layout paint}
html body .tv-screen-wrapper .tv-master-osd-layer{contain:layout paint}
/* Letisztult adasora: csak analog ora + egy sor szoveg alatta */
html body .tv-screen-wrapper .tv-station-clock-overlay{background:radial-gradient(ellipse at 50% 42%,rgba(70,6,26,.92),rgba(5,4,14,.97) 72%)!important}
html body .tv-screen-wrapper .c1-cleanclock{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.4cqw;width:100%;height:100%;padding:2cqw;box-sizing:border-box}
html body .tv-screen-wrapper .c1-cleanclock svg{height:min(72cqh,72cqw);width:auto;max-width:94cqw}
html body .tv-screen-wrapper .c1-cleanclock-next{font:800 clamp(.95rem,2cqw,1.9rem)/1.25 'Outfit',sans-serif;color:#fff;letter-spacing:.04em;text-align:center}
html body .tv-screen-wrapper .c1-newclock-brand,
html body .tv-screen-wrapper .c1-newclock-digital,
html body .tv-screen-wrapper .c1-newclock-date{display:none!important}
/* Diszkret dalkartya: kisebb, beljebb, minden felirat teljesen latszik */
html body .tv-screen-wrapper .tv-cherry-track-card{left:14cqw!important;right:max(14cqw,calc(var(--rating-right-val,2.8cqw) + var(--rating-size-val,3.8cqw) + 3.4cqw))!important;bottom:2.6cqw!important;width:auto!important;max-width:none!important;padding:.55cqw 1.1cqw .65cqw .9cqw!important;gap:.8cqw!important;border-radius:1cqw!important;overflow:hidden!important;align-items:center!important;flex-wrap:nowrap!important;background:linear-gradient(100deg,rgba(24,8,28,.94),rgba(8,12,24,.92) 55%,rgba(36,10,30,.94))!important}
html body .tv-screen-wrapper .tv-cherry-track-card>.c1-card-emblem{width:3.6cqw!important;min-width:30px!important;max-width:50px!important}
html body .tv-screen-wrapper .tv-cherry-track-card>.c1-card-notes{width:7cqw!important;min-width:58px!important;max-width:110px!important}
html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-body{gap:.8cqw!important;min-width:0!important;overflow:visible!important}
html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-field{min-width:0!important}
html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-label{font-size:clamp(.44rem,.52cqw,.6rem)!important;letter-spacing:1.8px!important;white-space:normal!important}
html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-artist{font-size:clamp(.72rem,1.12cqw,1.15rem)!important;line-height:1.18!important;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;overflow-wrap:anywhere!important;word-break:normal!important}
html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-title{font-size:clamp(.66rem,.95cqw,1rem)!important;line-height:1.2!important;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;overflow-wrap:anywhere!important;word-break:normal!important}
html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-right{flex:0 1 auto!important;max-width:26%!important;min-width:0!important;padding-right:0!important}
html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-meta-row{max-width:100%!important}
html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-tag{font-size:clamp(.46rem,.58cqw,.66rem)!important;line-height:1.25!important;padding:.14cqw .55cqw!important;white-space:normal!important;text-align:center!important;overflow-wrap:anywhere!important}
html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-channel-name{font-size:clamp(.62rem,.8cqw,.85rem)!important;white-space:normal!important;text-align:right!important}
html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-channel-sub{font-size:clamp(.42rem,.5cqw,.58rem)!important;white-space:normal!important;text-align:right!important}
html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-realtime{font-size:clamp(.6rem,.78cqw,.85rem)!important;white-space:normal!important}
@media(max-width:760px){
 html body .tv-screen-wrapper .tv-cherry-track-card{left:5cqw!important;right:max(5cqw,calc(var(--rating-right-val,2.8cqw) + var(--rating-size-val,3.8cqw) + 2.4cqw))!important;bottom:2.2cqw!important;padding:.5cqw .8cqw .6cqw .7cqw!important}
 html body .tv-screen-wrapper .tv-cherry-track-card>.c1-card-notes{display:none!important}
 html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-artist{font-size:clamp(.7rem,3cqw,.95rem)!important}
 html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-title{font-size:clamp(.64rem,2.7cqw,.88rem)!important}
}
`;
document.head.appendChild(css);
function buildCleanClock(){
 var ov=document.getElementById("tv-station-clock-overlay");
 if(!ov||ov.dataset.c1CleanClock==="k")return;
 var src=document.querySelector(".c1-master-logo-svg")||document.querySelector(".c1-card-emblem");
 var logo=src?src.innerHTML:"";
 logo=logo.replace(/<text class="c1-holiday-badge"[\s\S]*?<\/text>/g,"");
 var ticks="";for(var i=0;i<60;i++){var a=i*6*Math.PI/180,big=i%5===0,r1=big?82:87;
  ticks+='<line x1="'+(100+r1*Math.sin(a)).toFixed(1)+'" y1="'+(100-r1*Math.cos(a)).toFixed(1)+'" x2="'+(100+92*Math.sin(a)).toFixed(1)+'" y2="'+(100-92*Math.cos(a)).toFixed(1)+'" stroke="'+(big?"#f3d27a":"rgba(255,255,255,.45)")+'" stroke-width="'+(big?2.6:1.1)+'" stroke-linecap="round"/>';}
 ov.dataset.c1CleanClock="k";
 ov.innerHTML='<div class="c1-cleanclock">'+
 '<svg viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="c1CleanClockFace" cx="50%" cy="38%" r="75%"><stop offset="0%" stop-color="#2a0a1e"/><stop offset="70%" stop-color="#12061a"/><stop offset="100%" stop-color="#07030f"/></radialGradient></defs>'+
 '<circle cx="100" cy="100" r="96" fill="url(#c1CleanClockFace)" stroke="#d4af37" stroke-width="2.4"/>'+
 '<circle cx="100" cy="100" r="91" fill="none" stroke="rgba(255,46,99,.55)" stroke-width="1.2"/>'+ticks+
 '<g transform="translate(64,56) scale(0.72)" opacity=".97">'+logo+'</g>'+
 '<line id="analog-hour-hand" x1="100" y1="100" x2="100" y2="56" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>'+
 '<line id="analog-min-hand" x1="100" y1="100" x2="100" y2="30" stroke="#f3d27a" stroke-width="3.2" stroke-linecap="round"/>'+
 '<g id="analog-sec-group"><line x1="100" y1="114" x2="100" y2="18" stroke="#ff2e63" stroke-width="2" stroke-linecap="round"/><circle cx="100" cy="18" r="3.6" fill="#ff2e63"/></g>'+
 '<circle cx="100" cy="100" r="5" fill="#ff2e63" stroke="#fff" stroke-width="1.6"/></svg>'+
 '<div class="c1-cleanclock-next">Következik: Hírek röviden</div></div>';
}
function tickHands(){var ov=document.getElementById("tv-station-clock-overlay");if(!ov||!ov.classList.contains("active")||document.visibilityState!=="visible")return;
  var now=new Date();try{now=new Date(now.toLocaleString("en-US",{timeZone:"Europe/Budapest"}));}catch(e){}
  var h=now.getHours()%12,m=now.getMinutes(),sec=now.getSeconds();
  var hh=ov.querySelector("#analog-hour-hand"),mm=ov.querySelector("#analog-min-hand"),ss=ov.querySelector("#analog-sec-group");
  if(hh)hh.setAttribute("transform","rotate("+(h*30+m*0.5)+", 100, 100)");
  if(mm)mm.setAttribute("transform","rotate("+(m*6+sec*0.1)+", 100, 100)");
  if(ss)ss.setAttribute("transform","rotate("+(sec*6)+", 100, 100)");}
function boot(){buildCleanClock();[300,1000,2500].forEach(function(ms){setTimeout(buildCleanClock,ms);});setInterval(tickHands,1000);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
window.CHERRY1_CLEAN={buildCleanClock:buildCleanClock,version:"2026-12-14k"};
})();

/* ===== 2026-12-14l: elozo szep cseresznye logo vissza mindenhol =====
   Egy kerek termeszetes fenyess piros cseresznye, play-haromszog csillanas,
   zold hangjegy-szeru szar, hanghullam level mindket oldalon szimmetrikusan,
   nincs karika/hatter/reteg, CHERRY1 alatta piros 1-gyel. Szezonális diszites
   alapallapotban nem takarja; a kapcsoló tovabbra is mukodik. */
(function(){
"use strict";
var LOGO="<defs><radialGradient id=\"c1Cherry6\" cx=\"34%\" cy=\"26%\" r=\"92%\"><stop offset=\"0%\" stop-color=\"#fff0f3\"/><stop offset=\"14%\" stop-color=\"#ff8fa5\"/><stop offset=\"38%\" stop-color=\"#f43f5e\"/><stop offset=\"68%\" stop-color=\"#dc123c\"/><stop offset=\"100%\" stop-color=\"#7f0d27\"/></radialGradient><linearGradient id=\"c1Leaf6\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#15803d\"/><stop offset=\"55%\" stop-color=\"#22c55e\"/><stop offset=\"100%\" stop-color=\"#bbf7d0\"/></linearGradient><linearGradient id=\"c1Stem6\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#166534\"/><stop offset=\"100%\" stop-color=\"#65a30d\"/></linearGradient></defs><path d=\"M50 42 C51 30 57 19 70 11\" fill=\"none\" stroke=\"url(#c1Stem6)\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M50 42 C51 30 57 19 70 11\" fill=\"none\" stroke=\"#bef264\" stroke-width=\"1.5\" stroke-linecap=\"round\" opacity=\".9\"/><path d=\"M69 12 C76 3 89 1 96 6 C94 16 82 21 69 12 Z\" fill=\"url(#c1Leaf6)\" stroke=\"#14532d\" stroke-width=\"1\"/><path d=\"M71 12 C78 8 86 6 93 6\" fill=\"none\" stroke=\"#ecfccb\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><path d=\"M80 16 C84 13 88 11 92 10\" fill=\"none\" stroke=\"#dcfce7\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M50 92 C33 92 21 80 21 64 C21 50 31 40 42 41 C46.5 41.4 48.8 43.6 50 46.5 C51.2 43.6 53.5 41.4 58 41 C69 40 79 50 79 64 C79 80 67 92 50 92 Z\" fill=\"url(#c1Cherry6)\" stroke=\"#881337\" stroke-width=\"1.3\"/><path d=\"M28 77 C34 85 42 88.5 51 88.5\" fill=\"none\" stroke=\"#fecdd3\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\".75\"/><path d=\"M42 53 L42 73 Q42 76 45 74.5 L62 65 Q65 63.5 62 61.5 L45 51.5 Q42 50 42 53 Z\" fill=\"#ffffff\" opacity=\".94\"/><ellipse cx=\"37\" cy=\"50\" rx=\"6.5\" ry=\"3.6\" fill=\"#fff\" opacity=\".9\" transform=\"rotate(-30 37 50)\"/><circle cx=\"65\" cy=\"49\" r=\"2.2\" fill=\"#fff\" opacity=\".8\"/><path d=\"M18 52 A16 16 0 0 0 18 74\" fill=\"none\" stroke=\"#fda4af\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".65\"/><path d=\"M12 47 A22 22 0 0 0 12 79\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".45\"/><path d=\"M82 52 A16 16 0 0 1 82 74\" fill=\"none\" stroke=\"#fda4af\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".65\"/><path d=\"M88 47 A22 22 0 0 1 88 79\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".45\"/><text x=\"51\" y=\"114\" text-anchor=\"middle\" font-family=\"'Outfit',sans-serif\" font-size=\"17.5\" font-weight=\"900\" letter-spacing=\"2.1\" fill=\"#ffffff\" stroke=\"rgba(0,0,0,.55)\" stroke-width=\"2.4\" paint-order=\"stroke\" stroke-linejoin=\"round\">CHERRY<tspan fill=\"#ff2e63\">1</tspan></text>";
var css=document.createElement("style");css.id="c1-logo-restore-css";css.textContent=`
html body .tv-screen-wrapper .c1-master-logo-svg,
html body .tv-screen-wrapper .bnc-logo-box,
html body .tv-screen-wrapper .c1-card-emblem,
html body .tv-screen-wrapper .stinger-logo,
html body .tv-screen-wrapper .c1-epg-emblem{filter:drop-shadow(0 1px 3px rgba(0,0,0,.45))!important;background:transparent!important;box-shadow:none!important;border:none!important}
body.c1-eco .c1-master-logo-svg,body.c1-eco .bnc-logo-box,body.c1-eco .c1-card-emblem,body.c1-eco .stinger-logo,body.c1-eco .c1-epg-emblem{filter:none!important}
html body .tv-screen-wrapper .tv-cherry-track-card>.c1-card-emblem{width:4.6cqw!important;min-width:38px!important;max-width:64px!important}
`;
document.head.appendChild(css);
function uniq(html,i){return html.replace(/c1Cherry\d+/g,"c1CherryL"+i).replace(/c1Leaf\d+/g,"c1LeafL"+i).replace(/c1Stem\d+/g,"c1StemL"+i);}
function applyLogo(){
  var sels=".c1-master-logo-svg,.bnc-logo-box,.c1-card-emblem,.stinger-logo,.c1-epg-emblem,.c1-brand-badge-wrap>svg";
  document.querySelectorAll(sels).forEach(function(el,i){
    if(el.dataset.c1LogoL==="1")return;
    el.setAttribute("viewBox","0 0 100 122");
    el.innerHTML=uniq(LOGO,i);
    el.dataset.c1LogoL="1";el.dataset.c1Overlay="c";
  });
  document.querySelectorAll("svg[viewBox='0 0 70 100']").forEach(function(el,i){
    if(el.dataset.c1LogoL==="1")return;
    el.setAttribute("viewBox","0 0 100 122");
    el.innerHTML=uniq(LOGO,100+i);
    el.dataset.c1LogoL="1";el.dataset.c1Overlay="c";
  });
  /* adasora kozepe: pontosan az elozo szep logo, szezonális jelveny nelkul */
  var g=document.querySelector(".c1-cleanclock svg g[transform]");
  if(g&&g.dataset.c1LogoL!=="1"){g.innerHTML=uniq(LOGO,"CLK");g.dataset.c1LogoL="1";}
  /* alapallapotban semmi ne takarja a logot */
  var theme=window.c1SeasonalTheme||"alap";
  if(theme==="alap"){
    document.querySelectorAll(".c1-seasonal-decor").forEach(function(d){if(d.innerHTML)d.innerHTML="";});
    document.querySelectorAll(".c1-seasonal-greeting").forEach(function(d){if(d.textContent)d.textContent="";});
  }
}
function boot(){applyLogo();[300,1000,2500,5000].forEach(function(ms){setTimeout(applyLogo,ms);});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
window.CHERRY1_LOGO={apply:applyLogo,version:"2026-12-14l"};
})();

/* ===== 2026-12-15: uj musormenet grafika (blokk-vizjel, ajanlo, evszam,
   nagyobb logo, reggeli/delutani infosav idojaras) =====
   Kozos overlay: studio es cherry1music automatikusan szinkronban.
   Faliora (Europe/Budapest) alapjan mindket oldalon egyszerre.
   Habkonnyu: nincs blur/filter/animacio, csak opacity/transform atmenet,
   ritka idozitok, csak valtozaskor rajzol. Eco modban is ugyanilyen konnyu. */
(function(){
"use strict";
/* [kezdo ora, zaro ora, kulcs, nev, ikon, szin] */
var BLOCKS=[
 [0,6,"ejszaka","Cherry1 Éjszaka","🌙","#38bdf8"],
 [6,8,"reggel","Cherry1 Reggel","🌅","#fbbf24"],
 [8,9,"80as","80-asok 8-kor","📼","#f472b6"],
 [9,10,"90es","90-esek 9-kor","💿","#a78bfa"],
 [10,12,"mix","Cherry1 Mix","🍒","#ff2e63"],
 [12,18,"delutan","Cherry1 Délután","☀️","#fb923c"],
 [18,20,"hungary","Cherry1 Hungary","🇭🇺","#22c55e"],
 [20,21,"80as","80-asok 8-kor","📼","#f472b6"],
 [21,22,"90es","90-esek 9-kor","💿","#a78bfa"],
 [22,24,"rock","RockCseresznye","🎸","#ef4444"]
];
function blockAtHour(h){h=((h%24)+24)%24;for(var i=0;i<BLOCKS.length;i++){if(h>=BLOCKS[i][0]&&h<BLOCKS[i][1])return{start:BLOCKS[i][0],end:BLOCKS[i][1],key:BLOCKS[i][2],name:BLOCKS[i][3],icon:BLOCKS[i][4],color:BLOCKS[i][5],index:i};}return null;}
function nextBlocks(h,count){
  var cur=blockAtHour(h),out=[],idx=cur?cur.index:0;
  for(var n=1;n<=count;n++){var b=BLOCKS[(idx+n)%BLOCKS.length];
    out.push({start:b[0],end:b[1],key:b[2],name:b[3],icon:b[4],color:b[5]});}
  return out;
}
function budapestNow(){var n=new Date();try{return new Date(n.toLocaleString("en-US",{timeZone:"Europe/Budapest"}));}catch(e){return n;}}
function hhmm(h){return String(((h%24)+24)%24).padStart(2,"0")+":00";}

var css=document.createElement("style");css.id="c1-program-20261215-css";css.textContent=`
/* Logo kicsivel nagyobb mindket oldalon, forma valtozatlan */
html body .tv-screen-wrapper .wm-logo-col{width:6.8cqw!important;min-width:58px!important;max-width:98px!important}
html body .tv-screen-wrapper .bnc-logo-box{width:4.9cqw!important;min-width:42px!important}
html body .tv-screen-wrapper .tv-cherry-track-card>.c1-card-emblem{width:5.7cqw!important;min-width:46px!important;max-width:78px!important}
html body .tv-screen-wrapper .c1-epg-emblem{width:3.6cqw!important;min-width:34px!important;max-width:56px!important}
html body .tv-screen-wrapper .stinger-logo{width:9.3cqw!important;min-width:72px!important;max-width:130px!important}
/* Blokk-vizjel: layer nelkul, sima szovegkent a bal felso reszben,
   diszkret vizjelkent. Logo (jobb felul), dalkartya (lent) es
   korhatarkarika (jobb lent) nem utkozik vele. */
.c1-block-watermark{position:absolute;left:var(--logo-side-val,2.8cqw);right:auto;top:var(--logo-top-val,2.5cqw);z-index:56;display:flex;align-items:center;justify-content:flex-start;gap:.4cqw;
 padding:0;border:none;background:transparent;box-shadow:none;
 color:#fff;font:800 clamp(.5rem,.68cqw,.75rem)/1.2 'Outfit',sans-serif;letter-spacing:1px;
 text-transform:uppercase;white-space:nowrap;pointer-events:none;opacity:.8;
 text-shadow:0 1px 4px rgba(0,0,0,.7),0 0 10px rgba(0,0,0,.45);
 transition:opacity .35s linear;contain:layout paint}
.c1-block-watermark .c1-bw-icon{font-size:1em;line-height:1;opacity:.9}
body.c1-offair .c1-block-watermark,body.c1-hide-logo .c1-block-watermark,
body.c1-offair .c1-program-promo{display:none!important}
body.c1-eco .c1-block-watermark,body.c1-eco .c1-program-promo{box-shadow:none!important}
/* Musorajanlo kartya: bal also, a dalkartya fole emelve, korhatarkarikatol tavol */
.c1-program-promo{position:absolute;left:2.8cqw;bottom:13cqw;z-index:57;max-width:36cqw;
 padding:.75cqw 1.05cqw .85cqw;border-radius:1cqw;background:rgba(10,8,24,.88);
 border:1px solid rgba(255,255,255,.24);border-top:.3cqw solid var(--c1-promo-color,#ff2e63);
 color:#fff;font-family:'Outfit',sans-serif;pointer-events:none;
 opacity:0;transform:translateY(10px);visibility:hidden;
 transition:opacity .4s linear,transform .4s ease-out,visibility 0s linear .4s;contain:layout paint}
.c1-program-promo.c1-promo-on{opacity:1;transform:translateY(0);visibility:visible;transition:opacity .4s linear,transform .4s ease-out}
.c1-promo-kicker{font:800 clamp(.5rem,.62cqw,.7rem)/1.2 'Outfit',sans-serif;letter-spacing:2.2px;color:#f3d27a;text-transform:uppercase}
.c1-promo-main{font:900 clamp(.85rem,1.35cqw,1.45rem)/1.18 'Outfit',sans-serif;margin:.22cqw 0 .3cqw;white-space:normal;overflow-wrap:anywhere}
.c1-promo-row{font:700 clamp(.6rem,.8cqw,.9rem)/1.45 'Outfit',sans-serif;color:rgba(255,255,255,.88);white-space:normal;overflow-wrap:anywhere}
.c1-promo-row b{color:#fff;font-weight:900}
/* Evszam-jelveny a dalkartyan, a blokkfelirat mellett */
html body .tv-screen-wrapper .c1-card-year{display:inline-block;margin-left:.4cqw;padding:.14cqw .55cqw;
 border-radius:999px;border:1px solid rgba(243,210,122,.85);background:rgba(20,14,4,.8);color:#f3d27a;
 font:900 clamp(.5rem,.66cqw,.78rem)/1.2 'Outfit',sans-serif;letter-spacing:1px;vertical-align:middle}
@media(max-width:760px){
 .c1-block-watermark{top:var(--logo-top-val,2.5cqw);left:3cqw;right:auto;font-size:.55rem}
 .c1-program-promo{left:4cqw;bottom:16cqw;max-width:72cqw}
}`;
document.head.appendChild(css);

var wmEl=null,promoEl=null,lastWmKey="",promoOn=false,lastPromoKey="";
function osdHost(){
  return document.querySelector(".tv-master-osd-layer")||
         document.getElementById("tv-screen-container")||
         document.querySelector(".tv-screen-wrapper");
}
function ensureEls(){
  var host=osdHost();if(!host)return false;
  if(!wmEl||!wmEl.isConnected){
    wmEl=document.createElement("div");wmEl.className="c1-block-watermark";
    wmEl.setAttribute("aria-hidden","true");host.appendChild(wmEl);lastWmKey="";
  }
  if(!promoEl||!promoEl.isConnected){
    promoEl=document.createElement("div");promoEl.className="c1-program-promo";
    promoEl.setAttribute("aria-hidden","true");host.appendChild(promoEl);promoOn=false;lastPromoKey="";
  }
  return true;
}
function busyOverlay(){
  var mag=document.getElementById("tv-hourly-news-magazine");
  var clk=document.getElementById("tv-station-clock-overlay");
  return !!((mag&&mag.classList.contains("active"))||(clk&&clk.classList.contains("active")));
}
function cardOrBannerBusy(){
  var card=document.querySelector(".tv-cherry-track-card");
  var crawler=document.querySelector(".tv-bottom-news-crawler");
  var epg=document.getElementById("tv-epg-guide-banner");
  return !!((card&&card.classList.contains("card-active"))||
            (crawler&&crawler.classList.contains("comb-in"))||
            (epg&&epg.classList.contains("comb-in")));
}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){
  return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}

function tick(){
  if(document.visibilityState!=="visible")return;
  if(!ensureEls())return;
  var now=budapestNow(),h=now.getHours(),m=now.getMinutes(),s=now.getSeconds();
  var cur=blockAtHour(h),busy=busyOverlay();
  /* Vizjel: csak blokkvaltaskor / hirblokk allapotvaltaskor rajzol */
  var wmKey=cur.key+"|"+cur.start+"|"+(busy?"0":"1");
  if(wmKey!==lastWmKey){
    lastWmKey=wmKey;
    wmEl.style.setProperty("--c1-block-color",cur.color);
    wmEl.innerHTML='<span class="c1-bw-icon">'+cur.icon+'</span><span>'+esc(cur.name)+'</span>';
    wmEl.style.opacity=busy?"0":".8";
  }
  /* Ajanlo: orankent egyszer (:20) es blokkvaltas elott 10 perccel (:50,
     ha a kovetkezo oraban uj blokk indul), 12 masodpercig. Hirek/adasora,
     dalkartya, hirsav es EPG alatt nem jelenik meg. */
  var nextHourBlock=blockAtHour(h+1);
  var blockChangesNextHour=nextHourBlock.start===((h+1)%24);
  var inWindow=(s<12)&&((m===20)||(m===50&&blockChangesNextHour));
  var show=inWindow&&!busy&&!cardOrBannerBusy();
  if(show&&!promoOn){
    var nxt=nextBlocks(h,3),first=nxt[0];
    var key=h+"|"+m+"|"+first.key+"|"+first.start;
    if(key!==lastPromoKey){
      lastPromoKey=key;
      promoEl.style.setProperty("--c1-promo-color",first.color);
      promoEl.innerHTML='<div class="c1-promo-kicker">Következik · '+hhmm(first.start)+'</div>'+
        '<div class="c1-promo-main">'+first.icon+' '+esc(first.name)+'</div>'+
        nxt.slice(1).map(function(b){
          return '<div class="c1-promo-row"><b>'+hhmm(b.start)+'</b> &nbsp;'+b.icon+' '+esc(b.name)+'</div>';
        }).join("");
    }
    promoEl.classList.add("c1-promo-on");promoOn=true;
  }else if(!show&&promoOn){
    promoEl.classList.remove("c1-promo-on");promoOn=false;
  }
  maybeFetchWeather(cur);
}

/* Evszam a dalkartyan: csak biztos (schedule item year) evszamnal */
function setCardYear(year){
  var card=document.querySelector(".tv-cherry-track-card");if(!card)return;
  var y=Number(year),valid=Number.isFinite(y)&&y>=1900&&y<=2100;
  var el=card.querySelector(".c1-card-year");
  if(!valid){if(el)el.style.display="none";return;}
  if(!el){
    el=document.createElement("span");el.className="c1-card-year";
    var meta=card.querySelector(".c1-card-meta-row")||card.querySelector(".c1-card-right")||card;
    meta.appendChild(el);
  }
  var txt=String(Math.floor(y));
  if(el.textContent!==txt)el.textContent=txt;
  el.style.display="inline-block";
}

/* Reggeli/delutani infosav: magyar telepulesek Open-Meteo aktualis
   idojarasa, 10 perces cache, csak lathato lapon es csak e ket blokkban. */
var CITIES=[["Budapest",47.4979,19.0402],["Debrecen",47.5316,21.6273],
 ["Szeged",46.253,20.1414],["Miskolc",48.1035,20.7784],["Pécs",46.0727,18.2323],
 ["Győr",47.6875,17.6504],["Nyíregyháza",47.9554,21.7167]];
var wxCache=null,wxAt=0,wxInFlight=false;
function wxDesc(code,day){
  if(code===0)return day?"tiszta idő":"derült éjszaka";
  if(code===1)return"derült";if(code===2)return"közepesen felhős";if(code===3)return"borult";
  if(code===45||code===48)return"köd";
  if(code>=51&&code<=57)return"szitálás";if(code>=61&&code<=67)return"eső";
  if(code>=71&&code<=77)return"havazás";if(code>=80&&code<=82)return"zápor";
  if(code===85||code===86)return"hózápor";if(code>=95)return"zivatar";
  return"változékony";
}
function maybeFetchWeather(cur){
  if(!cur||(cur.key!=="reggel"&&cur.key!=="delutan"))return;
  if(wxInFlight||Date.now()-wxAt<10*60*1000)return;
  wxInFlight=true;
  var url="https://api.open-meteo.com/v1/forecast?latitude="+
    CITIES.map(function(c){return c[1];}).join(",")+"&longitude="+
    CITIES.map(function(c){return c[2];}).join(",")+
    "&current=temperature_2m,is_day,weather_code&timezone=Europe%2FBudapest";
  fetch(url,{cache:"no-store"}).then(function(r){return r.ok?r.json():null;})
  .then(function(j){
    var arr=Array.isArray(j)?j:(j?[j]:null);
    if(!arr||arr.length!==CITIES.length)return;
    wxCache=arr.map(function(d,i){var c=(d&&d.current)||{};
      return{name:CITIES[i][0],temp:Number(c.temperature_2m),
        desc:wxDesc(Number(c.weather_code),Number(c.is_day)===1)};})
      .filter(function(c){return isFinite(c.temp);});
    if(wxCache.length)wxAt=Date.now();else wxCache=null;
  }).catch(function(){}).then(function(){wxInFlight=false;});
}
function fmtTemp(v){return (v>0?"+":"")+v.toLocaleString("hu-HU",
  {minimumFractionDigits:1,maximumFractionDigits:1})+"°C";}
function getWeatherStories(){
  if(!wxCache||Date.now()-wxAt>20*60*1000)return[];
  var parts=wxCache.map(function(c){return c.name+" "+fmtTemp(c.temp)+", "+c.desc;});
  return[{source:"IDŐJÁRÁS · OPEN-METEO",date:new Date(wxAt).toISOString(),
    title:parts.slice(0,3).join(" · "),
    description:"Aktuális időjárás: "+parts.join(" · ")}];
}
var TRAFFIC_RE=/közlekedés|forgalom|baleset|útlezárás|torlódás|autópálya|vasút|MÁV|vonat|járatkimaradás|dugó/i;
/* Infosav-sorrend Reggel/Délután blokkban: friss hir, idojaras,
   kozlekedes (csak valos hirforrasbol, ha van ilyen tetel), friss hir.
   Mas blokkban a meglevo hirsor valtozatlan. */
function buildInfoStories(newsStories){
  var news=Array.isArray(newsStories)?newsStories.slice():[];
  var cur=blockAtHour(budapestNow().getHours());
  if(!cur||(cur.key!=="reggel"&&cur.key!=="delutan"))return news.slice(0,3);
  var wx=getWeatherStories();
  var traffic=null;
  for(var i=0;i<news.length;i++){
    if(TRAFFIC_RE.test(String(news[i].title||"")+" "+String(news[i].description||""))){
      traffic={source:"KÖZLEKEDÉS · "+String(news[i].source||"HÍR").toUpperCase(),
        date:news[i].date,title:news[i].title,description:news[i].description};
      news.splice(i,1);break;
    }
  }
  var out=[];
  if(news[0])out.push(news[0]);
  if(wx[0])out.push(wx[0]);
  if(traffic)out.push(traffic);
  if(news[1])out.push(news[1]);
  if(out.length<3&&news[2])out.push(news[2]);
  return out.slice(0,4);
}

function boot(){ensureEls();tick();setInterval(tick,1000);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();

/* ===== AKADASVEDELEM (stall guard) — kozos studio + cherry1music =====
   Ha egy klip 3 alkalomnal tobbszor megakad (4. kulon akadas-epizod),
   vagy egy akadas folyamatosan 10 mp-ig tart, vagy a forras hibazik,
   a lejatszo automatikusan kovetkezo klipre valt. A musorido nem
   csuszik: a megakadt klip idosavat a blokkhoz hasonlo potlo klip
   tolti ki pontosan a kovetkezo tervezett musor kezdesegig.
   A potlo a heti adasmenet mas napjaibol jon (aznapi ismetles nelkul),
   determinisztikus valasztassal, igy azonos allapotbol mindket felulet
   ugyanazt valasztja. Csak esemenyre fut, kepkockankent semmit nem csinal. */
function c1StallHash(str){
  var h=2166136261;str=String(str||"");
  for(var i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}
  return (h>>>0)/4294967296;
}
function c1StallIdentity(clip){
  if(!clip)return "";
  return String(clip.url||clip.filename||clip.title||"").trim().toLowerCase();
}
function c1StallArtist(clip){
  var t=String((clip&&clip.title)||"");
  var p=t.split(/\s*[-–—·:]\s*/);
  return (p[0]||"").trim().toLowerCase();
}
function c1StallFmtHMS(sec){
  sec=((Math.floor(Number(sec)||0)%86400)+86400)%86400;
  var h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60),s=sec%60;
  return (h<10?"0":"")+h+":"+(m<10?"0":"")+m+":"+(s<10?"0":"")+s;
}
var C1_STALL_BLOCK_RANGES=[
  [0,21600,"ejszaka","Cherry1 Éjszaka"],[21600,28800,"reggel","Cherry1 Reggel"],
  [28800,32400,"80as","80-asok 8-kor"],[32400,36000,"90es","90-esek 9-kor"],
  [36000,43200,"mix","Cherry1 Mix"],[43200,64800,"delutan","Cherry1 Délután"],
  [64800,72000,"hungary","Cherry1 Hungary"],[72000,75600,"80as","80-asok 8-kor"],
  [75600,79200,"90es","90-esek 9-kor"],[79200,86400,"rock","RockCseresznye"]];
function c1StallBlockOf(clip){
  if(!clip)return C1_STALL_BLOCK_RANGES[0];
  if(clip.blockKey){
    for(var i=0;i<C1_STALL_BLOCK_RANGES.length;i++)
      if(C1_STALL_BLOCK_RANGES[i][2]===clip.blockKey)return C1_STALL_BLOCK_RANGES[i];
  }
  var name=clip.block||clip.aiBlock||"";
  var legacy={"Cherry AI Night":"Cherry1 Éjszaka","Cherry AI Daily":"Cherry1 Reggel",
    "Cherry AI Evening":"90-esek 9-kor"};
  if(legacy[name])name=legacy[name];
  for(var j=0;j<C1_STALL_BLOCK_RANGES.length;j++)
    if(C1_STALL_BLOCK_RANGES[j][3]===name)return C1_STALL_BLOCK_RANGES[j];
  var s=((Number(clip.startSec)||0)%86400+86400)%86400;
  for(var k=0;k<C1_STALL_BLOCK_RANGES.length;k++)
    if(s>=C1_STALL_BLOCK_RANGES[k][0]&&s<C1_STALL_BLOCK_RANGES[k][1])
      return C1_STALL_BLOCK_RANGES[k];
  return C1_STALL_BLOCK_RANGES[0];
}
function c1StallBlockRuleOk(clip,blockKey){
  var year=Number(clip&&clip.year)||0;
  var genre=String((clip&&clip.genre)||"").toLowerCase();
  var lang=String((clip&&clip.lang)||"").toLowerCase();
  var ownKey=c1StallBlockOf(clip)[2];
  if(blockKey==="hungary")return lang==="hu"||ownKey==="hungary";
  if(blockKey==="rock")return ownKey==="rock"||/rock|metal|punk/.test(genre);
  if(blockKey==="80as")return year>=1980&&year<=1989;
  if(blockKey==="90es")return year>=1990&&year<=1999;
  if(blockKey==="ejszaka")return ownKey==="ejszaka"||/metal|punk|hip|electronic|dance|techno|trance/.test(genre);
  return true;
}
function c1StallScore(cand,cur,blockKey,remaining){
  var score=0;
  var candBlock=c1StallBlockOf(cand)[2];
  if(candBlock===blockKey)score+=100;
  if(c1StallBlockRuleOk(cand,blockKey))score+=60;
  if(cur.genre&&cand.genre&&String(cand.genre).toLowerCase()===String(cur.genre).toLowerCase())score+=25;
  if(cur.lang&&cand.lang&&String(cand.lang).toLowerCase()===String(cur.lang).toLowerCase())score+=20;
  var cy=Number(cur.year)||0,ny=Number(cand.year)||0;
  if(cy&&ny){
    if(Math.floor(cy/10)===Math.floor(ny/10))score+=15;
    score+=Math.max(0,10-Math.abs(cy-ny)/3);
  }
  if(Boolean(cand.aiPick)===Boolean(cur.aiPick))score+=10;
  if(cur.folder&&cand.folder&&cand.folder===cur.folder)score+=5;
  if(c1StallArtist(cand)&&c1StallArtist(cand)===c1StallArtist(cur))score-=20;
  var dur=Number(cand.duration)||180;
  if(dur>=remaining)score+=30-Math.min(20,(dur-remaining)/30);
  else score+=15-Math.min(25,(remaining-dur)/20);
  return score;
}
function c1StallChooseCandidate(weekSchedules,todayKey,schedule,cur,remaining,seed,exclude){
  var todayIds={},i,item;
  for(i=0;i<schedule.length;i++){item=schedule[i];if(item)todayIds[c1StallIdentity(item)]=1;}
  var block=c1StallBlockOf(cur),blockKey=block[2];
  var pool=[],strict=[];
  Object.keys(weekSchedules||{}).forEach(function(dayKey){
    var day=weekSchedules[dayKey];
    if(!Array.isArray(day))return;
    for(var j=0;j<day.length;j++){
      var c=day[j];
      if(!c||c.isNews||c.isSpecialLink||c.isLiveStream||c.isCarryOver||c.isStallFiller)continue;
      var id=c1StallIdentity(c);
      if(!id||todayIds[id]||(exclude&&exclude[id]))continue;
      if(!(Number(c.duration)>20))continue;
      pool.push(c);
      if(c1StallBlockRuleOk(c,blockKey))strict.push(c);
    }
  });
  var use=(strict.length>=3)?strict:pool;
  if(!use.length)return null;
  var scored=use.map(function(c){
    return {clip:c,score:c1StallScore(c,cur,blockKey,remaining),
      tie:c1StallHash(seed+"|"+c1StallIdentity(c))};
  });
  scored.sort(function(a,b){return (b.score-a.score)||(a.tie-b.tie);});
  return scored[0].clip;
}
function c1StallMakeFiller(cand,cur,startSec,endSec,ordinal){
  var item={},k;
  for(k in cand){if(Object.prototype.hasOwnProperty.call(cand,k)&&k.charAt(0)!=="_")item[k]=cand[k];}
  var block=c1StallBlockOf(cur);
  item.id="stallfill_"+Math.floor(startSec)+"_"+ordinal;
  item.startSec=startSec;item.endSec=endSec;item.duration=Math.max(1,endSec-startSec);
  item.startTimeStr=c1StallFmtHMS(startSec);item.endTimeStr=c1StallFmtHMS(endSec);
  item.block=block[3];item.blockKey=block[2];
  item.isStallFiller=true;item.stallFor=String(cur.title||"");
  item.stallRetry=0;
  delete item.isNews;delete item.isSpecialLink;delete item.isLiveStream;
  delete item.isCarryOver;delete item.isContinuation;
  return item;
}
/* Terv: potlo klip(ek) a megakadt klip hatralevo idosavara.
   remaining<=8 mp: nincs ertelme potlonak, a kovetkezo tervezett musor
   indul azonnal (idosava elore huzva, vege valtozatlan). */
function c1StallPlanFill(args){
  var schedule=args.schedule||[],cur=schedule[args.curIdx];
  if(!cur)return {action:"wait",fillers:[],remaining:0};
  var nowSec=Number(args.nowSec)||0;
  var remaining=Number(cur.endSec||0)-nowSec;
  if(args.forceAdvance||remaining<=8)
    return {action:"advance",fillers:[],remaining:remaining,blockKey:c1StallBlockOf(cur)[2]};
  var fillers=[],exclude={},cursor=nowSec,end=Number(cur.endSec||0);
  var seed=String(args.todayKey||"")+"|"+c1StallIdentity(cur)+"|"+Math.floor(Number(cur.startSec)||0);
  if(args.exclude)Object.keys(args.exclude).forEach(function(k){exclude[k]=1;});
  while(end-cursor>8&&fillers.length<3){
    var rem=end-cursor;
    var cand=c1StallChooseCandidate(args.weekSchedules,args.todayKey,schedule,cur,rem,
      seed+"|"+fillers.length,exclude);
    if(!cand)break;
    exclude[c1StallIdentity(cand)]=1;
    var candDur=Number(cand.duration)||180;
    var slotDur=Math.min(candDur,rem);
    fillers.push(c1StallMakeFiller(cand,cur,cursor,cursor+slotDur,fillers.length));
    cursor+=slotDur;
  }
  if(!fillers.length)
    return {action:"advance",fillers:[],remaining:remaining,blockKey:c1StallBlockOf(cur)[2]};
  if(cursor<end){
    var last=fillers[fillers.length-1];
    last.endSec=end;last.duration=Math.max(1,end-last.startSec);
    last.endTimeStr=c1StallFmtHMS(end);
  }
  return {action:"fill",fillers:fillers,remaining:remaining,blockKey:c1StallBlockOf(cur)[2]};
}
/* Alkalmazas a helyi adasmenetre: megakadt klip levagasa mostanra,
   potlo(k) beillesztese, vagy kovetkezo musor elore huzasa.
   Visszaadja a cel-indexet, amire valtani kell (-1: nincs). */
function c1StallApplyPlan(schedule,curIdx,nowSec,plan){
  var cur=schedule[curIdx];
  if(!cur||!plan)return -1;
  var origEnd=Number(cur.endSec||0);
  cur.endSec=nowSec;cur.duration=Math.max(1,nowSec-Number(cur.startSec||0));
  cur.endTimeStr=c1StallFmtHMS(nowSec);
  cur.stallSkipped=true;
  if(plan.action==="fill"&&plan.fillers.length){
    for(var i=plan.fillers.length-1;i>=0;i--)schedule.splice(curIdx+1,0,plan.fillers[i]);
    return curIdx+1;
  }
  var next=schedule[curIdx+1];
  if(!next)return -1;
  if(!next.isNews&&!next.isSpecialLink&&!next.isLiveStream){
    next.startSec=nowSec;
    next.duration=Math.max(1,Number(next.endSec||origEnd)-nowSec);
    next.startTimeStr=c1StallFmtHMS(nowSec);
  }
  return curIdx+1;
}
/* Helyi (viewer) potlas ujraalkalmazasa felhomenetrend-frissites utan,
   ha a felhoben meg nincs benne. true, ha ujra kellett alkalmazni. */
function c1StallReapply(schedule,record){
  if(!Array.isArray(schedule)||!record)return false;
  for(var i=0;i<schedule.length;i++){
    if(schedule[i]&&schedule[i].isStallFiller&&
       Math.abs(Number(schedule[i].startSec||0)-Number(record.nowSec||0))<2)return false;
  }
  var idx=-1;
  for(var j=0;j<schedule.length;j++){
    var it=schedule[j];
    if(it&&c1StallIdentity(it)===record.origIdentity&&
       Math.abs(Number(it.startSec||0)-Number(record.origStartSec||0))<2){idx=j;break;}
  }
  if(idx===-1)return false;
  var plan={action:record.action,
    fillers:(record.fillers||[]).map(function(f){return JSON.parse(JSON.stringify(f));})};
  return c1StallApplyPlan(schedule,idx,Number(record.nowSec||0),plan)>=0;
}
/* Hibas potlo helyett masik, blokkhoz illo jelolt ugyanarra az idosavra. */
function c1StallReplaceFiller(args){
  var schedule=args.schedule||[],old=schedule[args.idx];
  if(!old)return null;
  var exclude={};exclude[c1StallIdentity(old)]=1;
  if(args.exclude)Object.keys(args.exclude).forEach(function(k){exclude[k]=1;});
  var remaining=Number(old.endSec||0)-Number(old.startSec||0);
  var cand=c1StallChooseCandidate(args.weekSchedules,args.todayKey,schedule,old,
    remaining,String(args.todayKey||"")+"|retry|"+old.id,exclude);
  if(!cand)return null;
  var item=c1StallMakeFiller(cand,old,Number(old.startSec||0),Number(old.endSec||0),0);
  item.id=old.id;item.stallRetry=(Number(old.stallRetry)||0)+1;
  schedule[args.idx]=item;
  return item;
}
/* Akadas-samlalo: kulon epizodok szamitasa masodperces mintavetellel.
   Epizod = legalabb 1,2 mp-ig allo kep/hang lejatszas kozben, amit
   legalabb 2 mp sima lejatszas valaszt el a kovetkezotol.
   Kivalto: 4. epizod (>3), vagy 10 mp folyamatos akadas, vagy hiba. */
function c1StallCreateTracker(){
  var st=null;
  function fresh(key){
    return {key:key,count:0,hasPlayed:false,inStall:false,counted:false,
      frozenSince:0,smoothMs:0,lastMs:0,lastTime:0,lastWaitingAt:0,triggered:false};
  }
  function sample(s){
    if(!s||!s.key)return null;
    if(!st||st.key!==s.key){st=fresh(s.key);st.lastMs=s.nowMs;st.lastTime=s.currentTime||0;}
    var dt=s.nowMs-st.lastMs;
    var progress=(s.currentTime||0)-st.lastTime;
    st.lastMs=s.nowMs;st.lastTime=s.currentTime||0;
    if(dt>3000||dt<0){st.frozenSince=0;st.smoothMs=0;return null;}
    if(s.error&&st.hasPlayed&&!st.triggered){
      st.triggered=true;return {reason:"error",count:st.count};
    }
    if(s.ended||s.seeking){st.frozenSince=0;st.smoothMs=0;return null;}
    var advancing=progress>=Math.max(0.12,dt*0.00035);
    if(advancing&&(s.currentTime||0)>1.5)st.hasPlayed=true;
    if(advancing){
      st.smoothMs+=dt;st.frozenSince=0;
      if(st.smoothMs>=2000){st.inStall=false;st.counted=false;}
      return null;
    }
    st.smoothMs=0;
    if(!st.hasPlayed)return null;
    var frozen=(s.readyState<=2)||(s.nowMs-st.lastWaitingAt<1800)||progress<0.05;
    if(!frozen||(s.paused&&s.readyState>=3)){st.frozenSince=0;return null;}
    /* Az akadas az elozo mintaveteli idoszakban kezdodott (a progress
       hianya azt bizonyitja), ezert visszadatuma­zzuk: igy egy ~2 mp-es
       akadas is epizodnak szamit, a rovid puffereles viszont nem. */
    if(!st.frozenSince)st.frozenSince=s.nowMs-Math.min(dt,1500);
    var frozenFor=s.nowMs-st.frozenSince;
    if(frozenFor>=1200&&!st.counted){
      st.counted=true;st.inStall=true;st.count++;
      if(st.count>3&&!st.triggered){
        st.triggered=true;return {reason:"count",count:st.count};
      }
    }
    if(frozenFor>=(s.film?45000:10000)&&!st.triggered){
      st.triggered=true;return {reason:"continuous",count:st.count};
    }
    return null;
  }
  return {
    sample:sample,
    noteWaiting:function(nowMs){if(st)st.lastWaitingAt=nowMs;},
    holding:function(){return Boolean(st&&(st.inStall||st.frozenSince));},
    count:function(){return st?st.count:0;},
    reset:function(){st=null;}
  };
}
function c1IsArchiveUrl(u){return /archive\.org\//i.test(String(u||""));}
function c1BufferedAhead(deck){
  try{
    if(!deck||!deck.buffered||!deck.buffered.length)return 0;
    var t=deck.currentTime||0,best=0;
    for(var i=0;i<deck.buffered.length;i++){
      if(deck.buffered.start(i)<=t+0.5&&deck.buffered.end(i)>t)
        best=Math.max(best,deck.buffered.end(i)-t);
    }
    return best;
  }catch(e){return 0;}
}
function c1AudioDecoded(deck){
  try{
    if(!deck)return null;
    if(typeof deck.mozHasAudio==="boolean")return deck.mozHasAudio;
    if(typeof deck.webkitAudioDecodedByteCount==="number")
      return deck.webkitAudioDecodedByteCount>0;
    if(deck.audioTracks&&typeof deck.audioTracks.length==="number")
      return deck.audioTracks.length>0;
  }catch(e){}
  return null;
}
var CHERRY1_STALL_GUARD={
  isArchiveUrl:c1IsArchiveUrl,
  bufferedAhead:c1BufferedAhead,
  audioDecoded:c1AudioDecoded,
  createTracker:c1StallCreateTracker,
  planFill:c1StallPlanFill,
  applyPlan:c1StallApplyPlan,
  reapply:c1StallReapply,
  replaceFiller:c1StallReplaceFiller,
  identityOf:c1StallIdentity,
  blockOf:c1StallBlockOf,
  fmtHMS:c1StallFmtHMS,
  version:"20261215l"
};
if(typeof window!=="undefined")window.CHERRY1_STALL_GUARD=CHERRY1_STALL_GUARD;

window.CHERRY1_PROGRAM={blocks:BLOCKS,blockAtHour:blockAtHour,nextBlocks:nextBlocks,stallGuard:CHERRY1_STALL_GUARD,
  setCardYear:setCardYear,getWeatherStories:getWeatherStories,
  buildInfoStories:buildInfoStories,version:"2026-12-15-hirkapcsolo"};
})();

/* ===== 2026-12-15h: Cherry1 Film (magyar szinkronos filmek) =====
   2026-12-15 22:00-24:00 teszt film, 2026-12-16-tol minden nap
   06:00-24:00 filmek; 00:00-06:00 tovabbra is AI klipek.
   Film ora 00-kor indul; ha vege elott er veget, sajat klipek toltik
   ki a kovetkezo oraig. Determinisztikus valasztas: studio es viewer
   ugyanazt szamolja, szinkronban marad. Habkonnyu: csak betolteskor
   es menetrend-atalakitasnal fut, lejatszas kozben nincs munka. */
(function(){
"use strict";
var TEST_DATE="2026-12-15", FILM_FROM="2026-12-16";
var pool=null, readyResolve=null;
var ready=new Promise(function(r){readyResolve=r;});
function baseUrl(){
  var s=document.querySelector('script[src*="overlay.js"]');
  if(s&&s.src)return s.src.replace(/overlay\.js.*$/,"");
  return "https://robszerko.github.io/studio/";
}
function loadPool(){
  if(Array.isArray(window.C1_FILM_POOL)&&window.C1_FILM_POOL.length){pool=window.C1_FILM_POOL;readyResolve(pool);return;}
  var sc=document.createElement("script");
  sc.src=baseUrl()+"film-pool.js?v=20261215l";
  sc.onload=function(){pool=Array.isArray(window.C1_FILM_POOL)?window.C1_FILM_POOL:[];readyResolve(pool);};
  sc.onerror=function(){pool=[];readyResolve(pool);};
  document.head.appendChild(sc);
}
function fmt(sec){sec=Math.max(0,Math.floor(sec));var h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;
  return String(h).padStart(2,"0")+":"+String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");}
function windowStart(dateKey){
  if(dateKey===TEST_DATE)return 79200; /* ma 22:00 teszt */
  if(dateKey>=FILM_FROM)return 21600; /* 06:00 */
  return null;
}
function ratingOk(film,startSec){
  var r=String(film.rating||"12");
  if(r==="18")return startSec>=21*3600;
  if(r==="16")return startSec>=20*3600;
  return true;
}
function c1Hash(str){var h=2166136261;for(var i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function pickFilm(dayNum,slot,startSec,used,films,dateKey){
  var n=films.length;if(!n)return null;
  var base=c1Hash(String(dateKey||dayNum)+"|film|"+slot+"|"+startSec)%n;
  for(var k=0;k<n;k++){
    var f=films[(base+k)%n];
    if(used.has(f.url))continue;
    if(!ratingOk(f,startSec))continue;
    if(startSec+Number(f.duration)>86400+300)continue; /* ejfel utan nem nyulik */
    return f;
  }
  return null;
}
function transformSchedule(dateKey,schedule){
  var ws=windowStart(dateKey);
  if(ws===null||!Array.isArray(schedule)||!schedule.length)return schedule;
  if(!pool||!pool.length)return schedule;
  var films=pool.filter(function(f){return f&&f.url&&Number(f.duration)>=3300;})
    .slice().sort(function(a,b){return String(a.title).localeCompare(String(b.title),"hu")||String(a.url).localeCompare(String(b.url));});
  if(!films.length)return schedule;
  var kept=[];
  schedule.forEach(function(it){
    if(!it||Number(it.startSec)>=ws)return;
    var c=Object.assign({},it);
    if(Number(c.endSec)>ws){c.endSec=ws;c.duration=Math.max(1,ws-Number(c.startSec));c.endTimeStr=fmt(ws);}
    kept.push(c);
  });
  /* Saját klipek a kitöltéshez: nem AI, nem hír, 1-7 perces */
  var own=schedule.filter(function(it){return it&&!it.isNews&&!it.isFilm&&!it.aiPick&&
    String(it.folder||"")!=="ai"&&it.url&&Number(it.duration)>=60&&Number(it.duration)<=420;});
  if(!own.length)own=schedule.filter(function(it){return it&&!it.isNews&&it.url&&Number(it.duration)>=60&&Number(it.duration)<=420;});
  own=own.slice().sort(function(a,b){return String(a.url||a.title).localeCompare(String(b.url||b.title));});
  var dayNum=Math.floor(Date.parse(dateKey+"T00:00:00Z")/86400000);
  var used=new Set(),out=kept.slice(),t=ws,slot=0,ownIdx=c1Hash(dateKey+"|fill")%Math.max(1,own.length);
  function fillUntil(until){
    var guard=0;
    while(t<until&&own.length&&guard++<300){
      var remain=until-t,best=null;
      for(var k=0;k<own.length;k++){
        var c=own[(ownIdx+k)%own.length];
        if(Number(c.duration)<=remain+30){best=c;ownIdx=(ownIdx+k+1)%own.length;break;}
      }
      if(!best){best=own[ownIdx%own.length];ownIdx++;}
      var dur=Math.min(remain,Math.max(30,Number(best.duration)||180));
      out.push(Object.assign({},best,{id:"filmfill_"+t,isFilmFiller:true,isNews:false,
        block:"Cherry1 Film",blockKey:"film",duration:dur,startSec:t,endSec:t+dur,
        startTimeStr:fmt(t),endTimeStr:fmt(t+dur)}));
      t+=dur;
    }
    if(t<until)t=until;
  }
  while(t<86400){
    var film=(dateKey===TEST_DATE&&slot>0)?null:(dateKey===TEST_DATE?films.find(function(f){return f.title==="Macskafogó";})||pickFilm(dayNum,slot,t,used,films,dateKey):pickFilm(dayNum,slot,t,used,films,dateKey));
    if(!film){fillUntil(86400);break;}
    used.add(film.url);
    var dur=Math.min(Number(film.duration),86400-t);
    out.push({id:"film_"+t,title:film.title,url:film.url,rating:String(film.rating||"12"),
      duration:dur,startSec:t,endSec:t+dur,startTimeStr:fmt(t),endTimeStr:fmt(t+dur),
      folder:"film",isFilm:true,block:"Cherry1 Film",blockKey:"film",
      source:"Internet Archive",lang:"hu",year:film.year||undefined,altUrl:film.altUrl||undefined,
      country:film.country||"",genre:film.genre||"",desc:film.desc||"",
      filmTest:dateKey===TEST_DATE||undefined});
    t+=dur;slot++;
    if(t>=86400)break;
    var nextHour=Math.ceil(t/3600)*3600;
    if(nextHour>t)fillUntil(Math.min(nextHour,86400));
  }
  return out;
}
function isFilmTime(dateKey,hour){
  var ws=windowStart(dateKey);return ws!==null&&hour*3600>=ws;
}
var css=document.createElement("style");css.id="c1-film-20261215-css";
css.textContent=
/* Film kozben csak logo + korhatarkarika */
"body.c1-film-mode .tv-cherry-track-card,body.c1-film-mode .tv-bottom-news-crawler,"+
"body.c1-film-mode .c1-block-watermark,body.c1-film-mode .c1-program-promo,"+
"body.c1-film-mode .tv-epg-guide-banner,body.c1-film-mode .tv-station-clock-overlay{display:none!important}"+
"body.c1-film-mode .tv-watermark-anchor,body.c1-film-mode.c1-hide-logo .tv-watermark-anchor{display:flex!important;opacity:.95!important;visibility:visible!important;right:var(--logo-side-val,2.8cqw)!important;left:auto!important;top:var(--logo-top-val,2.5cqw)!important}"+
".epg-item-film{grid-column:span 2;background:linear-gradient(135deg,rgba(224,17,63,.28),rgba(212,175,55,.16))!important;border:1px solid rgba(243,210,122,.55)!important}"+
".epg-film-badge{font:900 clamp(.5rem,.62cqw,.72rem)/1 'Outfit',sans-serif;letter-spacing:1.6px;color:#f3d27a}"+
".epg-film-meta{font-size:clamp(.56rem,.7cqw,.82rem);color:#fde68a;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"+
".epg-film-desc{font-size:clamp(.56rem,.72cqw,.84rem);color:rgba(255,255,255,.88);line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}"+
".epg-item-clips{background:rgba(56,189,248,.10)!important;border:1px dashed rgba(56,189,248,.45)!important}"+
"@media(max-width:760px){.epg-item-film{grid-column:span 2}}"+
".nmhh-ring.ring-green{border-color:#22c55e!important}"+
".nmhh-ring.ring-orange{border-color:#f97316!important}";
document.head.appendChild(css);
window.C1_EPG={html:function(schedule,tomorrow,curSec,esc){
  function fmt(sec){sec=((sec%86400)+86400)%86400;return String(Math.floor(sec/3600)).padStart(2,"0")+":"+String(Math.floor(sec%3600/60)).padStart(2,"0");}
  var items=[];
  (schedule||[]).forEach(function(it){if(it&&!it.isNews&&Number(it.endSec)>curSec)items.push({it:it,start:Number(it.startSec),end:Number(it.endSec)});});
  (tomorrow||[]).forEach(function(it){if(it&&!it.isNews)items.push({it:it,start:86400+Number(it.startSec),end:86400+Number(it.endSec)});});
  items.sort(function(a,b){return a.start-b.start;});
  var entries=[],films=0;
  for(var i=0;i<items.length&&entries.length<6;i++){
    var e=items[i];
    if(e.it.isFilm){
      entries.push({type:"film",start:Math.max(e.start,curSec),end:e.end,it:e.it});films++;
      if(films>=2&&entries.length>=3)break;
    }else{
      var last=entries[entries.length-1];
      if(last&&last.type==="clips"&&e.start-last.end<=120){last.end=e.end;}
      else entries.push({type:"clips",start:Math.max(e.start,curSec),end:e.end});
    }
    if(e.start-curSec>4*3600)break;
  }
  if(!entries.length)return null;
  var html=entries.map(function(en,idx){
    var range=fmt(en.start)+"\u2013"+fmt(en.end);
    if(en.type==="clips"){
      return '<div class="epg-item epg-item-clips"><div class="epg-item-header"><span class="epg-time">'+(idx===0?"\u25b6 ":"")+range+'</span></div>'+
        '<div class="epg-artist">\ud83c\udfb5 Klipek</div><div class="epg-title">Zenei klipek</div></div>';
    }
    var f=en.it,mins=Math.round((en.end-en.start)/60);
    var meta=[f.year,f.country,f.genre,mins+" perc",f.rating?("korhat\u00e1r: "+f.rating):""].filter(Boolean).join(" \u00b7 ");
    return '<div class="epg-item epg-item-film"><div class="epg-item-header"><span class="epg-time">'+(idx===0?"\u25b6 ":"")+range+'</span>'+
      '<span class="epg-film-badge">\ud83c\udfac FILM</span></div>'+
      '<div class="epg-artist">'+esc(f.title||"")+'</div>'+
      '<div class="epg-film-meta">'+esc(meta)+'</div>'+
      (f.desc?'<div class="epg-film-desc">'+esc(f.desc)+'</div>':"")+'</div>';
  }).join("");
  return {html:html,count:entries.length};
}};
window.C1_FILM={ready:ready,transformSchedule:transformSchedule,isFilmTime:isFilmTime,
  pool:function(){return pool||[];},version:"2026-12-15h"};
loadPool();
})();
