/* CHERRY1 kozos overlay — egyetlen forras a studio es a cherry1music oldalhoz.
   Arculatmodositas CSAK itt: mindket oldal automatikusan szinkronizal. */
/* Teljesitmeny: cache-elt Budapest-faliora (Intl csak masodpercenkent egyszer),
   az overlay minden IIFE-je ezt hasznalja toLocaleString(timeZone) helyett. */
window.__c1BpNow = window.__c1BpNow || (function(){
  var fmt = null, cacheSec = -1, cacheWallMs = 0;
  try { fmt = new Intl.DateTimeFormat("en-US",{timeZone:"Europe/Budapest",
    year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",
    second:"2-digit",hour12:false}); } catch(e) {}
  return function(){
    var nowMs = Date.now(), sec = Math.floor(nowMs/1000);
    if (!fmt) return new Date(nowMs);
    if (sec !== cacheSec) {
      cacheSec = sec;
      var v = {};
      fmt.formatToParts(new Date(nowMs)).forEach(function(p){
        if (p.type !== "literal") v[p.type] = Number(p.value); });
      cacheWallMs = new Date(v.year, v.month-1, v.day, v.hour % 24, v.minute, v.second).getTime();
    }
    return new Date(cacheWallMs + (nowMs - sec*1000));
  };
})();
(function(){
"use strict";
var LOGO="<defs><radialGradient id=\"c1Cherry6\" cx=\"34%\" cy=\"26%\" r=\"92%\"><stop offset=\"0%\" stop-color=\"#fff0f3\"/><stop offset=\"14%\" stop-color=\"#ff8fa5\"/><stop offset=\"38%\" stop-color=\"#f43f5e\"/><stop offset=\"68%\" stop-color=\"#dc123c\"/><stop offset=\"100%\" stop-color=\"#7f0d27\"/></radialGradient><linearGradient id=\"c1Leaf6\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#15803d\"/><stop offset=\"55%\" stop-color=\"#22c55e\"/><stop offset=\"100%\" stop-color=\"#bbf7d0\"/></linearGradient><linearGradient id=\"c1Stem6\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#166534\"/><stop offset=\"100%\" stop-color=\"#65a30d\"/></linearGradient></defs><path d=\"M50 42 C51 30 57 19 70 11\" fill=\"none\" stroke=\"url(#c1Stem6)\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M50 42 C51 30 57 19 70 11\" fill=\"none\" stroke=\"#bef264\" stroke-width=\"1.5\" stroke-linecap=\"round\" opacity=\".9\"/><path d=\"M69 12 C76 3 89 1 96 6 C94 16 82 21 69 12 Z\" fill=\"url(#c1Leaf6)\" stroke=\"#14532d\" stroke-width=\"1\"/><path d=\"M71 12 C78 8 86 6 93 6\" fill=\"none\" stroke=\"#ecfccb\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><path d=\"M80 16 C84 13 88 11 92 10\" fill=\"none\" stroke=\"#dcfce7\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M50 92 C33 92 21 80 21 64 C21 50 31 40 42 41 C46.5 41.4 48.8 43.6 50 46.5 C51.2 43.6 53.5 41.4 58 41 C69 40 79 50 79 64 C79 80 67 92 50 92 Z\" fill=\"url(#c1Cherry6)\" stroke=\"#881337\" stroke-width=\"1.3\"/><path d=\"M28 77 C34 85 42 88.5 51 88.5\" fill=\"none\" stroke=\"#fecdd3\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\".75\"/><path d=\"M42 53 L42 73 Q42 76 45 74.5 L62 65 Q65 63.5 62 61.5 L45 51.5 Q42 50 42 53 Z\" fill=\"#ffffff\" opacity=\".94\"/><ellipse cx=\"37\" cy=\"50\" rx=\"6.5\" ry=\"3.6\" fill=\"#fff\" opacity=\".9\" transform=\"rotate(-30 37 50)\"/><circle cx=\"65\" cy=\"49\" r=\"2.2\" fill=\"#fff\" opacity=\".8\"/><path d=\"M18 52 A16 16 0 0 0 18 74\" fill=\"none\" stroke=\"#fda4af\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".65\"/><path d=\"M12 47 A22 22 0 0 0 12 79\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".45\"/><path d=\"M82 52 A16 16 0 0 1 82 74\" fill=\"none\" stroke=\"#fda4af\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".65\"/><path d=\"M88 47 A22 22 0 0 1 88 79\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".45\"/><text x=\"51\" y=\"114\" text-anchor=\"middle\" font-family=\"'Outfit',sans-serif\" font-size=\"17.5\" font-weight=\"900\" letter-spacing=\"2.1\" fill=\"#ffffff\" stroke=\"rgba(0,0,0,.55)\" stroke-width=\"2.4\" paint-order=\"stroke\" stroke-linejoin=\"round\">CHERRY<tspan fill=\"#ff2e63\">1</tspan></text>";
var NOTES="<svg viewBox=\"0 0 150 72\" fill=\"none\"><defs><linearGradient id=\"c1NoteGold\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#d4af37\"/><stop offset=\"100%\" stop-color=\"#ffe9a8\"/></linearGradient><linearGradient id=\"c1NotePink\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#e0113f\"/><stop offset=\"100%\" stop-color=\"#ff8fa5\"/></linearGradient></defs><path d=\"M18 58 C45 30 82 22 132 30\" stroke=\"#f3d27a\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\".45\"/><path d=\"M14 66 C48 40 88 32 138 40\" stroke=\"#ff8fa5\" stroke-width=\"1.3\" stroke-linecap=\"round\" opacity=\".35\"/><g opacity=\".95\"><ellipse cx=\"34\" cy=\"56\" rx=\"8\" ry=\"5.6\" fill=\"url(#c1NoteGold)\" transform=\"rotate(-18 34 56)\"/><path d=\"M41.5 54 L41.5 22\" stroke=\"url(#c1NoteGold)\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M41.5 22 C50 24 55 29 54 37 C49 32 45 31 41.5 31 Z\" fill=\"url(#c1NoteGold)\"/></g><g opacity=\".9\"><ellipse cx=\"82\" cy=\"50\" rx=\"7\" ry=\"5\" fill=\"url(#c1NotePink)\" transform=\"rotate(-18 82 50)\"/><ellipse cx=\"112\" cy=\"44\" rx=\"7\" ry=\"5\" fill=\"url(#c1NotePink)\" transform=\"rotate(-18 112 44)\"/><path d=\"M88.5 48 L88.5 18 M118.5 42 L118.5 12\" stroke=\"url(#c1NotePink)\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M88.5 18 L118.5 12 L118.5 20 L88.5 26 Z\" fill=\"url(#c1NotePink)\"/></g><circle cx=\"62\" cy=\"34\" r=\"2.2\" fill=\"#ffe9a8\" opacity=\".8\"/><circle cx=\"128\" cy=\"58\" r=\"1.8\" fill=\"#ff8fa5\" opacity=\".8\"/></svg>";
var CSS="\n.wm-logo-col{width:6.4cqw!important;min-width:56px!important;max-width:92px!important;background:transparent!important;box-shadow:none!important;border:none!important}\n.tv-watermark-anchor,.bnc-logo-box,.stinger-box{background:transparent!important;box-shadow:none!important;border:none!important}\n.c1-master-logo-svg,.bnc-logo-box,.c1-card-emblem,.stinger-logo{aspect-ratio:100/122!important;filter:drop-shadow(0 1px 3px rgba(0,0,0,.45))!important;background:transparent!important;box-shadow:none!important}\n.bnc-logo-box{width:4.6cqw!important;min-width:40px!important}\n.stinger-logo{width:9cqw!important;min-width:72px!important;max-width:128px!important;animation:c1LogoPulse 2.4s ease-in-out infinite}\n@keyframes c1LogoPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}\n@media(prefers-reduced-motion:reduce){.stinger-logo{animation:none}}\n.wm-sub-music-badge{display:none!important}\n.tv-cherry-track-card{left:11cqw!important;right:max(11cqw,calc(var(--rating-right-val,10.125cqw) + var(--rating-size-val,3.9375cqw) + 2.2cqw))!important;bottom:3.1cqw!important;max-width:none!important;border:.14cqw solid rgba(255,255,255,.28)!important;border-top:.16cqw solid rgba(255,255,255,.9)!important;border-radius:1.15cqw!important;padding:.8cqw 1.7cqw .9cqw 1.3cqw!important;display:flex!important;align-items:center!important;gap:1.1cqw!important;overflow:hidden!important;background:linear-gradient(90deg,rgba(8,12,24,.92),rgba(30,10,24,.88))!important;box-shadow:0 14px 38px rgba(0,0,0,.85)!important}\n.tv-cherry-track-card>.c1-card-emblem{order:1!important;flex:0 0 auto!important;width:5.4cqw!important;min-width:42px!important;max-width:76px!important}\n.c1-card-notes{order:2!important;position:relative!important;flex:0 0 auto!important;width:11.5cqw!important;min-width:104px!important;max-width:190px!important;opacity:1!important;z-index:1!important;pointer-events:none!important;padding:.35cqw .7cqw!important;border-radius:.9cqw!important;background:linear-gradient(135deg,rgba(224,17,63,.20),rgba(212,175,55,.14) 55%,rgba(255,143,165,.16))!important;border:1px solid rgba(243,210,122,.45)!important;box-shadow:inset 0 0 18px rgba(224,17,63,.18)!important}\n.c1-card-notes svg{display:block!important;width:100%!important;height:auto!important}\n.tv-cherry-track-card>.c1-card-body{order:3!important;flex:1 1 auto!important;min-width:0!important;position:relative;z-index:1}\n.c1-card-label{display:block;font:800 clamp(.5rem,.62cqw,.72rem)/1.2 'Outfit',sans-serif;letter-spacing:1.6px;color:#f3d27a;text-transform:uppercase}\n@media(max-width:760px){.tv-cherry-track-card{left:5cqw!important;right:max(5cqw,calc(var(--rating-right-val,10.125cqw) + var(--rating-size-val,3.9375cqw) + 1.6cqw))!important;bottom:2.6cqw!important;gap:.8cqw!important;padding:.7cqw 1cqw .8cqw .9cqw!important}.c1-card-emblem{width:9cqw!important;min-width:38px!important;max-width:56px!important}.c1-card-notes{width:17cqw!important;min-width:68px!important;max-width:110px!important;padding:.25cqw .45cqw!important}}\n\n/* FULLSCREEN + PERF + CARD 2026-12-13c */\n.tv-master-osd-layer{transform:none!important;-webkit-transform:none!important;isolation:isolate;z-index:2147483000!important}\n.tv-screen-wrapper:fullscreen,.tv-screen-wrapper:-webkit-full-screen{transform:none!important}\n.tv-screen-wrapper:fullscreen .tv-video-deck,.tv-screen-wrapper:-webkit-full-screen .tv-video-deck{transform:translateZ(0);z-index:2!important}\n.tv-screen-wrapper:fullscreen .tv-video-deck.active,.tv-screen-wrapper:-webkit-full-screen .tv-video-deck.active{z-index:3!important}\n.tv-screen-wrapper:fullscreen .tv-news-bg-video,.tv-screen-wrapper:-webkit-full-screen .tv-news-bg-video{z-index:4!important}\n.tv-watermark-anchor{transform:scale(var(--logo-scale-val,1)) translateZ(0)!important;backface-visibility:hidden}\n.tv-age-rating-container{transform:scale(.9) translateZ(0)!important;backface-visibility:hidden}\n.tv-age-rating-container.rating-visible{transform:scale(1) translateZ(0)!important}\n.tv-cherry-track-card{backface-visibility:hidden}\n.c1-card-body{display:flex!important;align-items:center!important;gap:1.1cqw!important;flex:1 1 auto!important;min-width:0!important}\n.c1-card-field{display:flex;flex-direction:column;justify-content:center;gap:.18cqw;min-width:0}\n.c1-card-field-artist{flex:1.15 1 0}.c1-card-field-title{flex:1.5 1 0}\n.c1-card-divider{width:1px;align-self:stretch;background:linear-gradient(180deg,transparent,rgba(243,210,122,.75),transparent);flex:0 0 auto}\n.c1-card-right{display:flex;flex-direction:column;align-items:flex-end;gap:.22cqw;flex:0 0 auto;margin-left:auto}\n.c1-card-channel-name{font:900 clamp(.72rem,.95cqw,1rem)/1 'Outfit',sans-serif;letter-spacing:1.4px;color:#fff}\n.c1-card-channel-name span{color:#ff2e63}\n.c1-card-channel-sub{font:800 clamp(.48rem,.58cqw,.66rem)/1 'Outfit',sans-serif;letter-spacing:2.2px;color:#f3d27a}\n.c1-card-time{display:none}\n@media(max-width:760px){.c1-card-right{display:none!important}.c1-card-divider{display:none!important}}\nbody.c1-eco .c1-master-logo-svg,body.c1-eco .bnc-logo-box,body.c1-eco .c1-card-emblem,body.c1-eco .stinger-logo,body.c1-eco .tv-age-rating-container,body.c1-eco .tv-watermark-anchor{filter:none!important}\nbody.c1-eco .tv-cherry-track-card,body.c1-eco .tv-bottom-news-crawler,body.c1-eco .tv-hourly-news-magazine,body.c1-eco .tv-epg-guide-banner,body.c1-eco .tv-station-clock-overlay{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important}\nbody.c1-eco .stinger-logo,body.c1-eco .wm-sub-live-badge,body.c1-eco .epg-pulsing-dot{animation:none!important}\nbody.c1-eco .tv-ambient-blur-canvas{display:none!important}\nbody.c1-eco .tv-watermark-anchor,body.c1-eco .tv-age-rating-container,body.c1-eco .bnc-desc-text{will-change:auto!important}\nbody.c1-eco .tv-cherry-track-card{transition:opacity .18s linear,transform .18s ease-out!important}\n@media(prefers-reduced-motion:reduce){.stinger-logo,.wm-sub-live-badge,.epg-pulsing-dot{animation:none!important}}\n\n/* FULL SYNC 2026-12-13d: studio kapcsolok */\nbody.c1-hide-logo .tv-watermark-anchor{display:flex!important;opacity:.95!important;visibility:visible!important}\nbody.c1-hide-rating .tv-age-rating-container{display:none!important}\nbody.c1-hide-card .tv-cherry-track-card{display:none!important}\nbody.c1-hide-crawler .tv-bottom-news-crawler{display:none!important}\nbody.c1-hide-clock .tv-station-clock-overlay{display:none!important}\nbody.c1-offair .tv-watermark-anchor,body.c1-offair .tv-age-rating-container,body.c1-offair .tv-cherry-track-card{display:none!important}\nbody.c1-aspect-zoom .tv-video-deck{object-fit:cover!important}\n";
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
      if(el&&!(el.closest&&el.closest(".c1-card-main"))&&!(el.parentElement&&el.parentElement.classList&&el.parentElement.classList.contains("c1-card-title-row"))&&!(el.previousElementSibling&&el.previousElementSibling.classList&&el.previousElementSibling.classList.contains("c1-card-label"))){
        var lab=document.createElement("span");lab.className="c1-card-label";lab.textContent=pair[1];el.parentElement.insertBefore(lab,el);
      }
    });
    /* Dalkartya: studio-val azonos szerkezet, meglevo csomopontok mozgatasaval */
    var body2=card.querySelector(".c1-card-body");
    var artist=card.querySelector("#c1-card-artist"),title=card.querySelector("#c1-card-title"),tag=card.querySelector("#c1-card-tag");
    if(body2&&artist&&title&&!body2.querySelector(".c1-card-field")&&!body2.querySelector(".c1-card-main")){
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
  now=window.__c1BpNow();
  var ms=now.getMilliseconds(),sec=now.getSeconds()+ms/1000,min=now.getMinutes()+sec/60,hr=(now.getHours()%12)+min/60;
  var set=function(id,deg){var el=document.getElementById(id);if(el)el.setAttribute("transform","rotate("+deg+", 100, 100)");};
  set("analog-sec-group",sec*6);set("analog-min-hand",min*6);set("analog-hour-hand",hr*30);
  var dig=document.getElementById("clock-digital-sub");
  if(dig){var digT=now.toLocaleTimeString("hu-HU");if(dig.textContent!==digT)dig.textContent=digT;}
  var d=document.getElementById("c1-clock-date");
  if(d&&d.__c1Day!==now.getDate()){d.__c1Day=now.getDate();d.textContent=now.toLocaleDateString("hu-HU",{weekday:"long",month:"long",day:"numeric"});}
  var n=document.getElementById("c1-clock-next");
  if(n){var left=60-now.getSeconds();var nT=left<=20?"HÍREK KÖVETKEZNEK · "+left+" MP":"HÍREK KÖVETKEZNEK";if(n.textContent!==nT)n.textContent=nT;}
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
    /* Korhatarkarika: csak uj, Robi altal allitott ertek (rating_pos_custom)
       ervenyes; regi felho-ertek helyett hivatalos NMHH alap marad. */
    var rp=st.rating_pos_custom===true?st:{rating_pos_b:"3.9375",rating_pos_r:"10.125",rating_pos_s:"3.9375"};
    var clamp=function(v,lo,hi,d){var n=parseFloat(v);return Number.isFinite(n)?Math.min(hi,Math.max(lo,n)):d;};
    c.style.setProperty("--rating-bottom-val",clamp(rp.rating_pos_b,.5,15,3.9375)+"cqw");
    c.style.setProperty("--rating-right-val",clamp(rp.rating_pos_r,.5,15,10.125)+"cqw");
    c.style.setProperty("--rating-size-val",clamp(rp.rating_pos_s,2,8,3.9375)+"cqw");


  }
  if(st.logo_corner){
    var wm=document.querySelector(".tv-watermark-anchor");
    if(wm)wm.className="tv-watermark-anchor "+(st.logo_corner==="top-left"?"pos-top-left":"pos-top-right");
  }
  if(st.aspect_ratio_mode)document.body.classList.toggle("c1-aspect-zoom",st.aspect_ratio_mode==="zoom");
  var bpHour=0;bpHour=window.__c1BpNow().getHours();
  var newsOff=(bpHour===0?st.enable_midnight_news===false:(bpHour>=6&&bpHour<=23?st.enable_daytime_news===false:true)); /* 20261217l: 06-23 orankent + ejfeli napi osszefoglalo */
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
var pollInFlight=false,lastScheduleRev="",lastSettingsUpdatedAt="";
function pollSettings(){
  if(document.visibilityState==="hidden"||pollInFlight)return;
  pollInFlight=true;
  fetch(WORKER+"/api/radio/settings?_t="+Date.now(),{cache:"no-store",signal:(typeof AbortSignal!=="undefined"&&AbortSignal.timeout)?AbortSignal.timeout(4000):undefined})
    .then(function(r){return r.ok?r.json():null;})
    .then(function(st){
      if(!st)return;
      var rev=String(st.schedule_rev||"");
      if(rev&&rev!==lastScheduleRev){
        var firstRev=!lastScheduleRev;lastScheduleRev=rev;
        if(!firstRev)try{window.dispatchEvent(new CustomEvent("c1-schedule-rev",{detail:st}));}catch(e){}
      }
      if(st.updatedAt&&st.updatedAt===lastSettingsUpdatedAt)return;
      lastSettingsUpdatedAt=st.updatedAt||"";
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
    setTimeout(pollSettings,15000);
    /* Realtime szinkron: 1 mp-enkent, gyenge eszkozon 2 mp-enkent; csak
       valtozaskor rajzol ujra, rejtett fulon nem kerdez, visszatereskor azonnal. */
    setInterval(pollSettings,(window.__c1Lite||document.body.classList.contains("c1-eco"))?3000:2000);
    document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")pollSettings();});
  }
}
function boot(){bootSync();apply();buildNewClock();raiseOsd();setInterval(function(){var ov=document.getElementById("tv-station-clock-overlay");if(ov&&ov.classList.contains("active")&&document.visibilityState==="visible")tickNewClock();},1000);[300,1000,2500].forEach(function(t){setTimeout(function(){apply();raiseOsd();},t);});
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
".tv-ambient-blur-canvas{display:none!important}"+
".tv-cherry-track-card,.tv-epg-guide-banner,.tv-bottom-news-crawler,.c1-block-watermark,.c1-program-promo,.c1-block-spot{contain:layout paint}"+
"body.c1-eco .stinger-logo,body.eco-lite-mode .stinger-logo{animation:none!important}"+
"body.c1-eco .c1-spot-title,body.eco-lite-mode .c1-spot-title{text-shadow:none!important}"+
"body.c1-eco .tv-cherry-track-card,body.eco-lite-mode .tv-cherry-track-card{box-shadow:none!important}body.c1-eco *,body.eco-lite-mode *{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important}";
document.head.appendChild(perfCss);
window.CHERRY1_OVERLAY={apply:apply,applySettings:applySettings,pollSettings:pollSettings,version:"2026-12-14h-aidaily-perf"};
})();

/* ===== 2026-12-13f: kartya-azonositas, uj ora, realtime idojaras ===== */
(function(){
"use strict";
var LOGO="<defs><radialGradient id=\"c1Cherry6\" cx=\"34%\" cy=\"26%\" r=\"92%\"><stop offset=\"0%\" stop-color=\"#fff0f3\"/><stop offset=\"14%\" stop-color=\"#ff8fa5\"/><stop offset=\"38%\" stop-color=\"#f43f5e\"/><stop offset=\"68%\" stop-color=\"#dc123c\"/><stop offset=\"100%\" stop-color=\"#7f0d27\"/></radialGradient><linearGradient id=\"c1Leaf6\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#15803d\"/><stop offset=\"55%\" stop-color=\"#22c55e\"/><stop offset=\"100%\" stop-color=\"#bbf7d0\"/></linearGradient><linearGradient id=\"c1Stem6\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#166534\"/><stop offset=\"100%\" stop-color=\"#65a30d\"/></linearGradient></defs><path d=\"M50 42 C51 30 57 19 70 11\" fill=\"none\" stroke=\"url(#c1Stem6)\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M50 42 C51 30 57 19 70 11\" fill=\"none\" stroke=\"#bef264\" stroke-width=\"1.5\" stroke-linecap=\"round\" opacity=\".9\"/><path d=\"M69 12 C76 3 89 1 96 6 C94 16 82 21 69 12 Z\" fill=\"url(#c1Leaf6)\" stroke=\"#14532d\" stroke-width=\"1\"/><path d=\"M71 12 C78 8 86 6 93 6\" fill=\"none\" stroke=\"#ecfccb\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><path d=\"M80 16 C84 13 88 11 92 10\" fill=\"none\" stroke=\"#dcfce7\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M50 92 C33 92 21 80 21 64 C21 50 31 40 42 41 C46.5 41.4 48.8 43.6 50 46.5 C51.2 43.6 53.5 41.4 58 41 C69 40 79 50 79 64 C79 80 67 92 50 92 Z\" fill=\"url(#c1Cherry6)\" stroke=\"#881337\" stroke-width=\"1.3\"/><path d=\"M28 77 C34 85 42 88.5 51 88.5\" fill=\"none\" stroke=\"#fecdd3\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\".75\"/><path d=\"M42 53 L42 73 Q42 76 45 74.5 L62 65 Q65 63.5 62 61.5 L45 51.5 Q42 50 42 53 Z\" fill=\"#ffffff\" opacity=\".94\"/><ellipse cx=\"37\" cy=\"50\" rx=\"6.5\" ry=\"3.6\" fill=\"#fff\" opacity=\".9\" transform=\"rotate(-30 37 50)\"/><circle cx=\"65\" cy=\"49\" r=\"2.2\" fill=\"#fff\" opacity=\".8\"/><path d=\"M18 52 A16 16 0 0 0 18 74\" fill=\"none\" stroke=\"#fda4af\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".65\"/><path d=\"M12 47 A22 22 0 0 0 12 79\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".45\"/><path d=\"M82 52 A16 16 0 0 1 82 74\" fill=\"none\" stroke=\"#fda4af\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\".65\"/><path d=\"M88 47 A22 22 0 0 1 88 79\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".45\"/><text x=\"51\" y=\"114\" text-anchor=\"middle\" font-family=\"'Outfit',sans-serif\" font-size=\"17.5\" font-weight=\"900\" letter-spacing=\"2.1\" fill=\"#ffffff\" stroke=\"rgba(0,0,0,.55)\" stroke-width=\"2.4\" paint-order=\"stroke\" stroke-linejoin=\"round\">CHERRY<tspan fill=\"#ff2e63\">1</tspan></text>", NOTES="<svg viewBox=\"0 0 150 72\" fill=\"none\"><defs><linearGradient id=\"c1NoteGold\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#d4af37\"/><stop offset=\"100%\" stop-color=\"#ffe9a8\"/></linearGradient><linearGradient id=\"c1NotePink\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"#e0113f\"/><stop offset=\"100%\" stop-color=\"#ff8fa5\"/></linearGradient></defs><path d=\"M18 58 C45 30 82 22 132 30\" stroke=\"#f3d27a\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\".45\"/><path d=\"M14 66 C48 40 88 32 138 40\" stroke=\"#ff8fa5\" stroke-width=\"1.3\" stroke-linecap=\"round\" opacity=\".35\"/><g opacity=\".95\"><ellipse cx=\"34\" cy=\"56\" rx=\"8\" ry=\"5.6\" fill=\"url(#c1NoteGold)\" transform=\"rotate(-18 34 56)\"/><path d=\"M41.5 54 L41.5 22\" stroke=\"url(#c1NoteGold)\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M41.5 22 C50 24 55 29 54 37 C49 32 45 31 41.5 31 Z\" fill=\"url(#c1NoteGold)\"/></g><g opacity=\".9\"><ellipse cx=\"82\" cy=\"50\" rx=\"7\" ry=\"5\" fill=\"url(#c1NotePink)\" transform=\"rotate(-18 82 50)\"/><ellipse cx=\"112\" cy=\"44\" rx=\"7\" ry=\"5\" fill=\"url(#c1NotePink)\" transform=\"rotate(-18 112 44)\"/><path d=\"M88.5 48 L88.5 18 M118.5 42 L118.5 12\" stroke=\"url(#c1NotePink)\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M88.5 18 L118.5 12 L118.5 20 L88.5 26 Z\" fill=\"url(#c1NotePink)\"/></g><circle cx=\"62\" cy=\"34\" r=\"2.2\" fill=\"#ffe9a8\" opacity=\".8\"/><circle cx=\"128\" cy=\"58\" r=\"1.8\" fill=\"#ff8fa5\" opacity=\".8\"/></svg>";
var css=document.createElement("style");css.id="c1-bigdev-css";css.textContent=`
.tv-cherry-track-card{left:11cqw!important;right:max(11cqw,calc(var(--rating-right-val,10.125cqw) + var(--rating-size-val,3.9375cqw) + 2.2cqw))!important;bottom:3.1cqw!important;display:flex!important;align-items:center!important;gap:1.1cqw!important;padding:.8cqw 1.7cqw .9cqw 1.3cqw!important;border-radius:1.15cqw!important;border:.14cqw solid rgba(255,255,255,.28)!important;border-top:.16cqw solid rgba(255,255,255,.9)!important;background:linear-gradient(90deg,rgba(8,12,24,.92),rgba(30,10,24,.88))!important;overflow:hidden!important}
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
@media(max-width:760px){.tv-cherry-track-card{left:5cqw!important;right:max(5cqw,calc(var(--rating-right-val,10.125cqw) + var(--rating-size-val,3.9375cqw) + 1.6cqw))!important}.c1-card-right{display:none!important}.c1-card-divider{display:none!important}}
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
  if(card.dataset.c1Canonical==="g"&&card.querySelector(".c1-card-body .c1-card-main")&&card.querySelector(".c1-card-notes"))return;
  var artist=card.querySelector("#c1-card-artist"),title=card.querySelector("#c1-card-title"),tag=card.querySelector("#c1-card-tag");
  if(!artist||!title)return;
  var emblem=card.querySelector(".c1-card-emblem");
  if(!emblem){emblem=document.createElementNS("http://www.w3.org/2000/svg","svg");emblem.setAttribute("class","c1-card-emblem");emblem.setAttribute("viewBox","0 0 100 122");emblem.innerHTML=LOGO.replace(/c1Cherry\d+/g,"c1CherryF").replace(/c1Leaf\d+/g,"c1LeafF").replace(/c1Stem\d+/g,"c1StemF");}
  var notes=card.querySelector(".c1-card-notes");
  if(!notes){notes=mk("c1-card-notes",NOTES);notes.setAttribute("aria-hidden","true");}
  var body=card.querySelector(".c1-card-body")||mk("c1-card-body");
  /* Dalkartya: felul kisebb sorban eloado + arany evszam, alatta a dalcim
     nagyban, teljes szelessegben. Evszam nelkul pont es ures hely sem marad. */
  var main=mk("c1-card-main"),arow=mk("c1-card-artist-row");
  var oldYear=card.querySelector(".c1-card-year");
  var oldYearMatch=oldYear?(oldYear.textContent||"").match(/\d{4}/):null;
  var yspan=document.createElement("span");yspan.className="c1-card-year";
  if(oldYear&&oldYear.style.display!=="none"&&oldYearMatch){yspan.textContent="\u2022 "+oldYearMatch[0];}
  else{yspan.style.display="none";}
  arow.appendChild(artist);arow.appendChild(yspan);
  main.appendChild(arow);main.appendChild(title);
  var right=mk("c1-card-right"),meta=mk("c1-card-meta-row");
  if(tag){tag.textContent=(tag.textContent||"MOST SZÓL").trim()||"MOST SZÓL";meta.appendChild(tag);}
  right.appendChild(meta);right.appendChild(mk("c1-card-channel-name","CHERRY<span>1</span>"));right.appendChild(mk("c1-card-channel-sub","MUSIC TELEVISION"));
  body.textContent="";body.appendChild(main);
  var div=document.createElement("span");div.className="c1-card-divider";div.setAttribute("aria-hidden","true");body.appendChild(div);
  body.appendChild(right);
  card.textContent="";card.appendChild(emblem);card.appendChild(notes);card.appendChild(body);
  card.dataset.c1Canonical="g";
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
  var now=new Date();now=window.__c1BpNow();
  var sec=now.getSeconds()+now.getMilliseconds()/1000,min=now.getMinutes()+sec/60,hr=(now.getHours()%12)+min/60;
  var set=function(id,deg){var el=document.getElementById(id);if(el)el.setAttribute("transform","rotate("+deg+", 100, 100)");};
  set("analog-sec-group",sec*6);set("analog-min-hand",min*6);set("analog-hour-hand",hr*30);
  var prog=document.getElementById("c1-clock-progress");
  if(prog)prog.setAttribute("stroke-dashoffset",String(603.2*(1-sec/60)));
  var dig=document.getElementById("clock-digital-sub");if(dig){var digT2=now.toLocaleTimeString("hu-HU");if(dig.textContent!==digT2)dig.textContent=digT2;}
  var d=document.getElementById("c1-clock-date");if(d&&d.__c1Day!==now.getDate()){d.__c1Day=now.getDate();d.textContent=now.toLocaleDateString("hu-HU",{weekday:"long",year:"numeric",month:"long",day:"numeric"});}
  var n=document.getElementById("c1-clock-next");
  if(n){var left=60-now.getSeconds();var nh=(now.getHours()+1)%24;var nT2="HÍREK KÖVETKEZNEK · "+String(nh).padStart(2,"0")+":00 · "+left+" MP";if(n.textContent!==nT2)n.textContent=nT2;}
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
  /* 20261217l: hirado-zene loop-crossfade-et az oldal dual-audio motorja
     vezerli; itt tilos a hangerot klipvegnel 0-ra huzni (zene kifutasa). */
  if(newsVolSaved!==null){var vid=document.getElementById("tv-news-bg-video");
    if(vid)vid.volume=newsVolSaved;newsVolSaved=null;}
}
function bootBig(){
  normalizeCard();buildClock();tickClock();
  setInterval(function(){if(document.visibilityState!=="visible")return;tickClock();watchNewsFade();
    var clk=document.getElementById("tv-station-clock-overlay"),mag=document.getElementById("tv-hourly-news-magazine");
    var active=(clk&&clk.classList.contains("active"))||(mag&&mag.classList.contains("active"));
    if(active&&Date.now()-wxAt>120000)fetchWeather().then(renderWeather);
  },1000);
  setInterval(normalizeCard,15000);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bootBig);else bootBig();
window.CHERRY1_BIGDEV={normalizeCard:normalizeCard,fetchWeather:fetchWeather,version:"2026-12-13g"};
})();

/* ===== 2026-12-13g: negyedoras EPG kartya uj arculat + szimmetrikus logo ===== */
(function(){
"use strict";
var css=document.createElement("style");css.id="c1-epg-css";css.textContent=`
.tv-epg-guide-banner{left:7cqw!important;right:max(7cqw,calc(var(--rating-right-val,10.125cqw) + var(--rating-size-val,3.9375cqw) + 2cqw))!important;bottom:3cqw!important;background:linear-gradient(120deg,rgba(24,4,14,.94),rgba(10,10,28,.92) 60%,rgba(40,8,20,.94))!important;border:1px solid rgba(212,175,55,.55)!important;border-top:.28cqw solid #d4af37!important;border-radius:1.4cqw!important;padding:1cqw 1.6cqw 1.1cqw!important;box-shadow:0 18px 50px rgba(0,0,0,.8)!important;backdrop-filter:blur(10px)}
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
@media(max-width:760px){.tv-epg-guide-banner{left:4cqw!important;right:max(4cqw,calc(var(--rating-right-val,10.125cqw) + var(--rating-size-val,3.9375cqw) + 1.4cqw))!important}.c1-epg-notes{display:none!important}}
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
  var n=window.__c1BpNow(),p=function(x){return String(x).padStart(2,"0");};
  return p(n.getHours())+":"+p(n.getMinutes())+":"+p(n.getSeconds());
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
.tv-cherry-track-card{overflow:hidden!important;align-items:center!important;right:max(11cqw,calc(var(--rating-right-val,10.125cqw) + var(--rating-size-val,3.9375cqw) + 3.2cqw))!important}
.tv-cherry-track-card>.c1-card-notes{position:relative!important;right:auto!important;top:auto!important;transform:none!important;order:2!important;width:9cqw!important;min-width:78px!important;max-width:150px!important;opacity:1!important;overflow:hidden!important;align-self:center!important}
.tv-cherry-track-card>.c1-card-notes svg{display:block!important;width:100%!important;height:auto!important}
.c1-card-meta-row{display:flex!important;align-items:center!important;justify-content:flex-end!important;gap:.5cqw!important;position:static!important;transform:none!important;overflow:visible!important}
.c1-card-tag{position:static!important;transform:none!important;display:inline-flex!important;align-items:center!important;white-space:nowrap!important;font-size:clamp(.5rem,.65cqw,.75rem)!important;line-height:1.2!important;padding:.16cqw .6cqw!important;border-radius:999px!important}
.c1-card-time,.c1-card-clock{display:none!important}
.c1-card-right{padding-right:.4cqw!important}
.c1-card-realtime{display:block!important;font-size:clamp(.72rem,.95cqw,1rem)!important}
body.c1-theme-husvet .tv-cherry-track-card{background:linear-gradient(100deg,rgba(46,32,8,.97),rgba(16,28,20,.96))!important}
body.c1-theme-halloween .tv-cherry-track-card{background:linear-gradient(100deg,rgba(42,18,4,.97),rgba(14,10,28,.96))!important}
@media(max-width:760px){.tv-cherry-track-card{right:max(5cqw,calc(var(--rating-right-val,10.125cqw) + var(--rating-size-val,3.9375cqw) + 2.2cqw))!important}}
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
 setInterval(function(){if(document.visibilityState!=="visible")return;ensureThemes();wrapApply();injectButtons();decorateAll();},30000);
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
html body .tv-screen-wrapper .tv-cherry-track-card{left:14cqw!important;right:max(14cqw,calc(var(--rating-right-val,10.125cqw) + var(--rating-size-val,3.9375cqw) + 3.4cqw))!important;bottom:2.6cqw!important;width:auto!important;max-width:none!important;padding:.55cqw 1.1cqw .65cqw .9cqw!important;gap:.8cqw!important;border-radius:1cqw!important;overflow:hidden!important;align-items:center!important;flex-wrap:nowrap!important;background:linear-gradient(100deg,rgba(24,8,28,.94),rgba(8,12,24,.92) 55%,rgba(36,10,30,.94))!important}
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
 html body .tv-screen-wrapper .tv-cherry-track-card{left:5cqw!important;right:max(5cqw,calc(var(--rating-right-val,10.125cqw) + var(--rating-size-val,3.9375cqw) + 2.4cqw))!important;bottom:2.2cqw!important;padding:.5cqw .8cqw .6cqw .7cqw!important}
 html body .tv-screen-wrapper .tv-cherry-track-card>.c1-card-notes{display:none!important}
 html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-artist{font-size:clamp(.7rem,3cqw,.95rem)!important}
 html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-title{font-size:clamp(.64rem,2.7cqw,.88rem)!important}
}
/* NMHH eredeti korhatarkarika: atmero/also tav 7% kepmagassag,
   oldal tav 18% kepmagassag (16:9-ben cqw-ra szamolva), gyuru 12%,
   szam 38%, 60% attetszoseg, hivatalos szinek, Vogue jelleg. */
html body .tv-screen-wrapper .tv-age-rating-container{bottom:var(--rating-bottom-val,3.9375cqw)!important;right:var(--rating-right-val,10.125cqw)!important;transform:none!important;transition:opacity .4s ease!important}
html body .tv-screen-wrapper .tv-age-rating-container.rating-visible{opacity:.6!important;transform:none!important}
html body .tv-screen-wrapper .nmhh-ring{width:var(--rating-size-val,3.9375cqw)!important;height:var(--rating-size-val,3.9375cqw)!important;min-width:0!important;min-height:0!important;box-sizing:border-box!important;border-radius:50%!important;background:transparent!important;display:flex!important;align-items:center!important;justify-content:center!important}
html body .tv-screen-wrapper .nmhh-ring.ring-yellow{border:calc(var(--rating-size-val,3.9375cqw)*.14) solid #f2c200!important}
html body .tv-screen-wrapper .nmhh-ring.ring-green{border:calc(var(--rating-size-val,3.9375cqw)*.14) solid #58a618!important}
html body .tv-screen-wrapper .nmhh-ring.ring-red{border:calc(var(--rating-size-val,3.9375cqw)*.14) solid #ed1c24!important}
html body .tv-screen-wrapper .nmhh-number{font-family:'Outfit','Arial Rounded MT Bold',Arial,sans-serif!important;font-weight:800!important;font-size:calc(var(--rating-size-val,3.9375cqw)*.42)!important;line-height:1!important;color:#ffffff!important;letter-spacing:-.02em!important}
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
  var now=new Date();now=window.__c1BpNow();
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
/* [kezdo,zaro,kulcs,nev,ikon,szin,logo-dekoracio] Alap logo formaja
   valtozatlan; a dekoracio diszkret kiegeszito a logo mellett. */
var BLOCKS=[
 [0,6,"ejszaka","Cherry1 Éjszaka","🌙","#38bdf8","🌙"],
 [6,8,"reggel","Cherry1 Reggel","🌅","#fbbf24","🌅"],
 [8,9,"80as","80-asok 8-kor","📼","#f472b6","📼"],
 [9,10,"90es","90-esek 9-kor","💿","#a78bfa","💿"],
 [10,12,"mix","Cherry1 Mix","🍒","#ff2e63","✨"],
 [12,17,"delutan","Cherry1 Délután","☀️","#fb923c","☀️"],
 [17,18,"turkish","Turkish Cherry","🇹🇷","#e30a17","☪️"],
 [18,20,"hungary","Cherry1 Hungary","🇭🇺","#22c55e","🇭🇺"],
 [20,21,"80as","80-asok 8-kor","📼","#f472b6","📼"],
 [21,22,"90es","90-esek 9-kor","💿","#a78bfa","💿"],
 [22,23,"2000utan","2000 után","🪩","#22d3ee","🪩"],
 [23,24,"rock","RockCseresznye","🎸","#ef4444","🤘"]
];
function blockAtHour(h){h=((h%24)+24)%24;for(var i=0;i<BLOCKS.length;i++){if(h>=BLOCKS[i][0]&&h<BLOCKS[i][1])return{start:BLOCKS[i][0],end:BLOCKS[i][1],key:BLOCKS[i][2],name:BLOCKS[i][3],icon:BLOCKS[i][4],color:BLOCKS[i][5],decor:BLOCKS[i][6]||"",index:i};}return null;}
function nextBlocks(h,count){
  var cur=blockAtHour(h),out=[],idx=cur?cur.index:0;
  for(var n=1;n<=count;n++){var b=BLOCKS[(idx+n)%BLOCKS.length];
    out.push({start:b[0],end:b[1],key:b[2],name:b[3],icon:b[4],color:b[5],decor:b[6]||""});}
  return out;
}
function blockDecorForKey(key){for(var i=0;i<BLOCKS.length;i++)if(BLOCKS[i][2]===key)return BLOCKS[i][6]||"";return "";}
function budapestNow(){return window.__c1BpNow();}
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
.c1-program-promo.c1-promo-big{left:50%;bottom:auto;top:50%;transform:translate(-50%,-42%);max-width:82cqw;min-width:44cqw;padding:1.6cqw 2.4cqw 1.8cqw;border-radius:1.4cqw;background:rgba(8,5,20,.78);border-top:.45cqw solid var(--c1-promo-color,#ff2e63);text-align:center}
.c1-program-promo.c1-promo-big.c1-promo-on{transform:translate(-50%,-50%)}
.c1-promo-big .c1-promo-kicker{font-size:clamp(.7rem,1.1cqw,1.1rem);letter-spacing:4px}
.c1-promo-big .c1-promo-main{font-size:clamp(1.6rem,3.6cqw,3.8rem);margin:.5cqw 0}
.c1-promo-countdown{font:900 clamp(1.2rem,2.6cqw,2.8rem)/1.1 'Outfit',sans-serif;color:#f3d27a;font-variant-numeric:tabular-nums;letter-spacing:2px}
@media(max-width:760px){.c1-program-promo.c1-promo-big{min-width:78cqw;max-width:90cqw}}
/* Dalkartya: felul kisebb sorban eloado + arany evszam, alatta a dalcim
   nagyban, teljes szelessegben sajat sorban. Hosszu cimnel az oldal auto
   betumerete csokken (fit), mobilon tordel, igy semmi nem vagodik le.
   Evszam nelkul display:none, pont es ures hely sem marad. */
html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-main{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:.3cqw}
html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-artist-row{display:flex;align-items:baseline;gap:.55cqw;min-width:0}
html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-artist-row>.c1-card-artist{flex:0 1 auto;min-width:0;font-size:clamp(.72rem,1.05cqw,1.1rem)!important;line-height:1.18!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:clip!important}
html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-year{flex:0 0 auto;color:#f3d27a;font:900 clamp(.72rem,1.05cqw,1.1rem)/1.18 'Outfit',sans-serif;letter-spacing:.6px;white-space:nowrap}
html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-main>.c1-card-title{width:100%;min-width:0;font-size:clamp(.95rem,1.9cqw,2.1rem)!important;line-height:1.12!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:clip!important}
@media(max-width:760px){html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-main{gap:.5cqw}
 html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-artist-row{gap:.45cqw}
 html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-artist-row>.c1-card-artist{font-size:clamp(.7rem,3cqw,.95rem)!important}
 html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-year{font-size:clamp(.7rem,3cqw,.95rem)}
 html body .tv-screen-wrapper .tv-cherry-track-card .c1-card-main>.c1-card-title{font-size:clamp(.85rem,4.2cqw,1.05rem)!important;white-space:normal!important;overflow:visible!important;overflow-wrap:anywhere!important}}

.c1-block-spot{position:absolute;inset:0;z-index:58;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.2cqw;background:rgba(8,4,14,.62);color:#fff;font-family:'Outfit',sans-serif;text-align:center;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .45s linear,visibility 0s linear .45s;contain:layout paint}
.c1-block-spot.c1-spot-on{opacity:1;visibility:visible;transition:opacity .45s linear}
.c1-spot-logo{width:16cqw;min-width:110px;max-width:220px;transform:scale(.92);transition:transform .6s ease-out}
.c1-block-spot.c1-spot-on .c1-spot-logo{transform:scale(1)}
.c1-spot-logo{position:relative}
.c1-spot-logo svg{width:100%;height:auto;display:block}
.c1-spot-decor{position:absolute;right:-2.6cqw;bottom:.2cqw;font-size:3.1cqw;line-height:1;text-shadow:0 2px 10px rgba(0,0,0,.8);pointer-events:none}
@media(max-width:760px){.c1-spot-decor{font-size:2rem;right:-1.6rem}}
.c1-spot-kicker{font:800 clamp(.55rem,.75cqw,.85rem)/1.2 'Outfit',sans-serif;letter-spacing:3px;color:#f3d27a;text-transform:uppercase}
.c1-spot-title{font:900 clamp(1.2rem,3.2cqw,3.4rem)/1.1 'Outfit',sans-serif;text-transform:uppercase;text-shadow:0 2px 14px rgba(0,0,0,.75)}
.c1-spot-sub{font:700 clamp(.65rem,.95cqw,1.05rem)/1.3 'Outfit',sans-serif;color:rgba(255,255,255,.92)}
body.c1-offair .c1-block-spot{display:none!important}
@media(max-width:760px){.c1-spot-logo{width:34cqw}}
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


/* Adaskezdo spot: minden blokk elejen (hirek utan, az elso klip
   indulasakor) 5 mp, kozponti logo + blokkcim + mufaj-motivu m
   (WebAudio, halk, klip hangja lehalkitva). Utana a blokk cime
   bal felul vizjelkent marad. Faliora alapjan szinkron mindket
   feluleten; csak opacity/transform, habkonnyu. */
var spotEl=null,spotUntil=0,lastSpotKey="",spotDucked=null;
var SPOT_GENRE={ejszaka:"Éjszakai válogatás",reggel:"Reggeli információ és zene",
 "80as":"A nyolcvanas évek slágerei","90es":"A kilencvenes évek slágerei",
 mix:"Saját válogatás",delutan:"Délutáni saját válogatás",
 turkish:"Török romantikus dalok",hungary:"Csak magyar zene","2000utan":"Pörgős dance slágerek 2000-től máig",rock:"Csak rock"};
var SPOT_MOTIF={
 ejszaka:{type:"sine",notes:[220,261.63,329.63,261.63],step:.55,gain:.032},
 reggel:{type:"sine",notes:[523.25,659.25,783.99,1046.5],step:.32,gain:.032},
 "80as":{type:"triangle",notes:[440,554.37,659.25,880,659.25],step:.24,gain:.032},
 "90es":{type:"triangle",notes:[392,523.25,659.25,523.25,783.99],step:.24,gain:.032},
 mix:{type:"triangle",notes:[523.25,659.25,783.99,659.25],step:.34,gain:.032},
 delutan:{type:"triangle",notes:[440,523.25,659.25,880],step:.36,gain:.032},
 turkish:{type:"triangle",notes:[293.66,311.13,370,440,370,311.13,293.66],step:.34,gain:.032},
 hungary:{type:"triangle",notes:[440,523.25,587.33,659.25,587.33],step:.34,gain:.032},
 "2000utan":{type:"triangle",notes:[523.25,659.25,783.99,1046.5,783.99,659.25],step:.2,gain:.032},
 rock:{type:"triangle",notes:[110,110,164.81,110,196,220],step:.26,gain:.032}};
function ensureSpot(){
  var host=osdHost();if(!host)return false;
  if(!spotEl||!spotEl.isConnected){
    spotEl=document.createElement("div");spotEl.className="c1-block-spot";
    spotEl.setAttribute("aria-hidden","true");host.appendChild(spotEl);
  }
  return true;
}
function playSpotMotif(key){
  try{
    var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    if(!window.__c1SpotCtx)window.__c1SpotCtx=new AC();
    var ctx=window.__c1SpotCtx;
    if(ctx.state==="suspended"){ctx.resume();if(ctx.state!=="running")return;}
    if(!window.__c1SpotMasterGain){window.__c1SpotMasterGain=ctx.createGain();
      window.__c1SpotMasterGain.connect(ctx.destination);}
    window.__c1SpotMasterGain.gain.value=(window.__c1UserMuted||window.__c1AutoplayBlocked)?0:
      (typeof window.__c1MasterVolume==="number"?window.__c1MasterVolume:0.9);
    var m=SPOT_MOTIF[key]||SPOT_MOTIF.mix,t0=ctx.currentTime+.05;
    m.notes.forEach(function(freq,i){
      var osc=ctx.createOscillator(),g=ctx.createGain();
      osc.type=m.type;osc.frequency.value=freq;
      var t=t0+i*m.step;
      g.gain.setValueAtTime(0,t);
      g.gain.linearRampToValueAtTime(m.gain,t+.04);
      g.gain.exponentialRampToValueAtTime(.0001,t+m.step*1.7);
      osc.connect(g);g.connect(window.__c1SpotMasterGain);
      osc.start(t);osc.stop(t+m.step*1.8);
    });
  }catch(e){}
}
function duckForSpot(on){
  /* 20261217l: fokozatos duck (12 lepes), nincs hirtelen hangerolepes/zorges */
  try{
    var vids=document.querySelectorAll("video");
    if(on){
      spotDucked=[];
      vids.forEach(function(v){if(!v.muted&&v.volume>0.2)spotDucked.push([v,v.volume,Math.max(.02,v.volume*.22)]);});
    }else if(!spotDucked)return;
    var pairs=spotDucked; if(!on)spotDucked=null;
    var step=0,from=pairs.map(function(p){return p[0].volume;});
    var iv=setInterval(function(){step++;var k=Math.min(1,step/12);
      pairs.forEach(function(p,i){try{var tgt=on?p[2]:p[1];
        if(!on&&p[0].volume>Math.max(.03,p[1]*.3)&&step===1)return;
        p[0].volume=from[i]+(tgt-from[i])*k;}catch(e){}});
      if(k>=1)clearInterval(iv);},40);
  }catch(e){}
}
function maybeBlockSpot(now,cur,busy){
  if(!ensureSpot())return;
  var t=Date.now();
  if(spotUntil&&t>=spotUntil){
    spotEl.classList.remove("c1-spot-on");spotUntil=0;duckForSpot(false);
  }
  if(busy||spotUntil)return;
  var mins=now.getMinutes();
  /* Blok k elso 4 perceben, hirek utan: az elso klip indulasakor */
  if(now.getHours()!==cur.start||mins>=4)return;
  var key=now.getFullYear()+"-"+now.getMonth()+"-"+now.getDate()+"|"+cur.start+"|"+cur.key;
  if(key===lastSpotKey)return;
  lastSpotKey=key;
  var logo=document.querySelector(".c1-master-logo-svg")||document.querySelector(".c1-card-emblem");
  spotEl.innerHTML='<div class="c1-spot-logo">'+(logo?logo.outerHTML:"")+'<span class="c1-spot-decor">'+(cur.decor||"")+'</span></div>'+
    '<div class="c1-spot-kicker">Következik</div>'+
    '<div class="c1-spot-title">'+cur.icon+' '+esc(cur.name)+'</div>'+
    '<div class="c1-spot-sub">'+esc(SPOT_GENRE[cur.key]||"")+' · '+hhmm(cur.start)+'–'+hhmm(cur.end)+'</div>';
  spotEl.classList.add("c1-spot-on");
  spotUntil=t+5000;
  duckForSpot(true);playSpotMotif(cur.key);
}

/* 20261217l: logo melletti/sarkaban levo blokkikonok eltavolitva
   (pl. ejszakai hold). Bal felso watermark es blokkspot marad. */
function updateBlockDecor(cur){
  document.querySelectorAll(".c1-block-decor").forEach(function(el){el.remove();});
}
function tick(){
  if(document.visibilityState!=="visible")return;
  if(!ensureEls())return;
  var now=budapestNow(),h=now.getHours(),m=now.getMinutes(),s=now.getSeconds();
  var cur=blockAtHour(h),busy=busyOverlay();
  /* Vizjel: csak blokkvaltaskor / hirblokk allapotvaltaskor rajzol */
  updateBlockDecor(cur);
  var mismatch=Boolean(window.__c1CurrentClip&&window.__c1CurrentClip.genreMismatch);
  var wmKey=cur.key+"|"+cur.start+"|"+(busy||mismatch?"0":"1");
  if(wmKey!==lastWmKey){
    lastWmKey=wmKey;
    wmEl.style.setProperty("--c1-block-color",cur.color);
    wmEl.innerHTML='<span class="c1-bw-icon">'+cur.icon+'</span><span>'+esc(cur.name)+'</span>';
    wmEl.style.opacity=(busy||mismatch)?"0":".8";
  }
  /* Ajanlo: orankent egyszer (:20) es blokkvaltas elott 10 perccel (:50,
     ha a kovetkezo oraban uj blokk indul), 12 masodpercig. Hirek/adasora,
     dalkartya, hirsav es EPG alatt nem jelenik meg. */
  /* Kovetkezik: blokkhatar elott 15 mp-tol nagyban, visszaszamlaloval,
     a futo zene halkitasa NELKUL (duck csak blokkspotnal van).
     Orankent :20-kor kicsi ajanlo marad. */
  var nowSecF=h*3600+m*60+s+now.getMilliseconds()/1000;
  var toBoundary=cur.end*3600-nowSecF;
  var boundaryPromo=toBoundary>0&&toBoundary<=15&&!busy;
  var inWindow=(s<12&&m===20);
  var show=(boundaryPromo||inWindow)&&!busy&&(boundaryPromo||!cardOrBannerBusy());
  if(show){
    var nxt=nextBlocks(h,3),first=nxt[0];
    var key=(boundaryPromo?"big|":"small|")+h+"|"+first.key+"|"+first.start;
    if(key!==lastPromoKey){
      lastPromoKey=key;
      promoEl.style.setProperty("--c1-promo-color",first.color);
      promoEl.classList.toggle("c1-promo-big",boundaryPromo);
      promoEl.innerHTML='<div class="c1-promo-kicker">Következik · '+hhmm(first.start)+'</div>'+
        '<div class="c1-promo-main">'+first.icon+' '+esc(first.name)+'</div>'+
        (boundaryPromo?'<div class="c1-promo-countdown">0:15.0</div>':
        nxt.slice(1).map(function(b){
          return '<div class="c1-promo-row"><b>'+hhmm(b.start)+'</b> &nbsp;'+b.icon+' '+esc(b.name)+'</div>';
        }).join(""));
    }
    if(boundaryPromo){
      window.__c1PromoBoundaryAt=Date.now()+toBoundary*1000;
      updatePromoCountdown();
    }
    if(!promoOn){promoEl.classList.add("c1-promo-on");promoOn=true;}
  }else if(!show&&promoOn){
    promoEl.classList.remove("c1-promo-on");promoEl.classList.remove("c1-promo-big");
    promoOn=false;lastPromoKey="";window.__c1PromoBoundaryAt=0;
  }
  maybeBlockSpot(now,cur,busy);
  maybeFetchWeather(cur);
}

/* Evszam a dalkartyan, az eloado mellett a felso sorban: csak biztos
   (schedule item year) evszamnal, kitalalt evszam nincs. Evszam nelkul
   a pont es az evszam is eltunik, ures hely nem marad. */
function setCardYear(year){
  var card=document.querySelector(".tv-cherry-track-card");if(!card)return;
  var y=Number(year),valid=Number.isFinite(y)&&y>=1900&&y<=2100;
  var els=card.querySelectorAll(".c1-card-year"),el=els.length?els[0]:null;
  for(var i=1;i<els.length;i++)els[i].remove();
  if(!valid){if(el)el.style.display="none";return;}
  var artist=card.querySelector("#c1-card-artist");
  if(!artist)return;
  var row=artist.parentElement;
  if(!row||!row.classList||!row.classList.contains("c1-card-artist-row")){
    row=document.createElement("div");row.className="c1-card-artist-row";
    artist.parentElement.insertBefore(row,artist);row.appendChild(artist);
  }
  if(!el){el=document.createElement("span");el.className="c1-card-year";}
  if(el.parentElement!==row||artist.nextSibling!==el)row.insertBefore(el,artist.nextSibling);
  var txt="\u2022 "+String(Math.floor(y));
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

function updatePromoCountdown(){
  if(!promoEl||!window.__c1PromoBoundaryAt)return;
  var el=promoEl.querySelector(".c1-promo-countdown");if(!el)return;
  var left=Math.max(0,(window.__c1PromoBoundaryAt-Date.now())/1000);
  var txt="0:"+String(Math.floor(left)).padStart(2,"0")+"."+Math.floor((left%1)*10);
  if(el.textContent!==txt)el.textContent=txt;
}
function boot(){ensureEls();tick();setInterval(tick,1000);
  setInterval(function(){if(promoOn&&window.__c1PromoBoundaryAt)updatePromoCountdown();},500);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();

/* ===== AKADASVEDELEM (stall guard) — kozos studio + cherry1music =====
   Ha egy klip egymás után 2 alkalommal megakad (2. kulon akadas-epizod),
   vagy egy akadas folyamatosan 4 mp-ig tart, vagy a forras hibazik,
   a lejatszo AZONNAL kovetkezo klipre valt (fekete nelkul: a regi kep
   marad a valtasig). A musorido nem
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
  [36000,43200,"mix","Cherry1 Mix"],[43200,61200,"delutan","Cherry1 Délután"],
  [61200,64800,"turkish","Turkish Cherry"],
  [64800,72000,"hungary","Cherry1 Hungary"],[72000,75600,"80as","80-asok 8-kor"],
  [75600,79200,"90es","90-esek 9-kor"],[79200,82800,"2000utan","2000 után"],
  [82800,86400,"rock","RockCseresznye"]];
function c1StallBlockOf(clip){
  if(!clip)return C1_STALL_BLOCK_RANGES[0];
  var ss=((Number(clip.startSec)||0)%86400+86400)%86400;
  if(clip.blockKey){
    for(var q=0;q<C1_STALL_BLOCK_RANGES.length;q++)
      if(C1_STALL_BLOCK_RANGES[q][2]===clip.blockKey&&ss>=C1_STALL_BLOCK_RANGES[q][0]&&ss<C1_STALL_BLOCK_RANGES[q][1])
        return C1_STALL_BLOCK_RANGES[q];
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
var C1_ROCK_ARTISTS={};["3 doors down", "38 special", "ac/dc", "alice cooper", "asia", "bad company", "bauhaus", "billy idol", "black sabbath", "blind melon", "blink-182", "blondie", "blues traveler", "bon jovi", "bruce springsteen", "bryan adams", "chad kroeger", "counting crows", "def leppard", "dire straits", "divinyls", "don henley", "evanescence", "everclear", "extreme", "fastball", "fleetwood mac", "foo fighters", "genesis", "george thorogood", "goo goo dolls", "green day", "greg kihn", "heart", "hinder", "hole", "hoobastank", "huey lewis", "inxs", "icehouse", "iggy pop", "imagine dragons", "j. geils", "jimmy eat world", "joan jett", "joe walsh", "john parr", "judas priest", "kiss", "lifehouse", "limp bizkit", "linkin park", "lita ford", "melissa etheridge", "men at work", "meredith brooks", "metallica", "midnight oil", "motley crue", "m\u00f6tley cr\u00fce", "muse", "nazareth", "nick cave", "nickelback", "night ranger", "nirvana", "no doubt", "oasis", "panic at the disco", "panic! at the disco", "pat benatar", "puddle of mudd", "queen", "radiohead", "red hot chili peppers", "sammy hagar", "scorpions", "semisonic", "simple minds", "smash mouth", "staind", "starship", "steve miller", "suede", "sugar ray", "sum 41", "supertramp", "system of a down", "talking heads", "the cranberries", "the cure", "the sisters of mercy", "the who", "third eye blind", "tom petty", "u2", "van halen", "weezer", "whitesnake", "zz top", "aerosmith", "avril lavigne", "bad omens", "babymetal", "bush", "deftones", "disturbed", "falling in reverse", "fuel", "garbage", "godsmack", "good charlotte", "greta van fleet", "him", "incubus", "journey", "korn", "ko\u042fn", "l7", "led zeppelin", "marilyn manson", "ozzy osbourne", "pantera", "pop evil", "primus", "queens of the stone age", "rage against the machine", "rammstein", "silverchair", "silverstein", "simple plan", "skunk anansie", "slipknot", "spineshank", "survivor", "system of a down", "the church", "the police", "the smashing pumpkins", "the used", "the vines", "tool", "unwritten law", "wet leg", "white zombie", "4 non blondes", "alien ant farm", "alanis morissette", "alannah myles", "bonnie tyler", "coldplay", "crazy town", "deep blue something", "emf", "europe", "foreigner", "guns n' roses", "kovalsky", "kovalsky meg a vega", "new radicals", "republic", "robin",  "soul asylum", "spin doctors", "the calling",  "the offspring", "ismer\u0151s arcok"].forEach(function(a){C1_ROCK_ARTISTS[a]=1;});
function c1IsStrictRock(clip){
  if(!clip)return false;
  var genre=String(clip.genre||"").toLowerCase().trim();
  var title=String(clip.title||"");
  var artist=title.split(/\s*[-–—]\s*/)[0].trim().toLowerCase();
  if(/kylie minogue|maroon 5|gorillaz|roxette|the corrs|backstreet boys|britney spears|madonna|dua lipa|ed sheeran|taylor swift|selena gomez|katy perry|lady gaga|michael jackson|janet jackson|whitney houston|céline dion|celine dion|enrique iglesias|shakira|nsync|s club|steps|aqua|ace of base|abba/.test(artist))return false;
  if(/pop|dance|disco|electronic|house|edm|techno|trance|hip|rap|r&b|country|latin|reggae|soul|funk/.test(genre)&&genre!=="pop-rock")return false;
  if(/^(rock|metal|punk|alternative|indie-rock|grunge|hard rock|turkish rock)$/.test(genre))return true;
  if(genre==="pop-rock")return Boolean(C1_ROCK_ARTISTS[artist]);
  return Boolean(C1_ROCK_ARTISTS[artist]&&genre==="");
}
function c1StallBlockRuleOk(clip,blockKey){
  var year=Number(clip&&clip.year)||0;
  var genre=String((clip&&clip.genre)||"").toLowerCase();
  var lang=String((clip&&clip.lang)||"").toLowerCase();
  var ownKey=c1StallBlockOf(clip)[2];
  if(blockKey==="turkish")return lang==="tr"||ownKey==="turkish";
  if(blockKey==="hungary")return lang==="hu"||ownKey==="hungary";
  if(blockKey==="rock")return c1IsStrictRock(clip);
  if(blockKey==="2000utan")return year>=2000&&year<=new Date().getFullYear()+1&&/dance|pop|electronic|house|edm|techno|trance|disco/.test(genre);
  if(blockKey==="80as")return year>=1980&&year<=1989;
  if(blockKey==="90es")return year>=1990&&year<=1999;
  if(blockKey==="ejszaka")return /metal|punk|hip|electronic|dance|techno|trance|rock/.test(genre)&&!/pop|country|disco|latin|r&b/.test(genre);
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
  var br=Number(cand.bitrate)||0;
  /* Akadasnal a biztonsagos, alacsony bitratas valtozat az elso:
     <=1,2 Mbps eros bonus, >2,5 Mbps eros buntetes. */
  if(br>0)score+=br<=1.2?34:br<=1.8?22:br<=2.5?8:-30;
  if(cand.fallbackUrl)score+=10;
  if(/\.ia\.mp4/i.test(String(cand.url||'')))score+=6;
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
  var fitting=strict.filter(function(c){return (Number(c.duration)||180)<=remaining+1;});
  var use=fitting.length?fitting:(strict.length?strict:pool);
  if(!use.length)return null;
  var scored=use.map(function(c){
    var sc=c1StallScore(c,cur,blockKey,remaining);
    if((Number(c.duration)||180)>remaining+1)sc-=500;
    return {clip:c,score:sc,tie:c1StallHash(seed+"|"+c1StallIdentity(c))};
  });
  scored.sort(function(a,b){return (b.score-a.score)||(a.tie-b.tie);});
  var chosen=scored[0].clip;
  chosen.__c1GenreMismatch=!c1StallBlockRuleOk(chosen,blockKey);
  return chosen;
}
function c1StallMakeFiller(cand,cur,startSec,endSec,ordinal){
  var item={},k;
  for(k in cand){if(Object.prototype.hasOwnProperty.call(cand,k)&&k.charAt(0)!=="_")item[k]=cand[k];}
  var block=c1StallBlockOf(cur);
  item.id="stallfill_"+Math.floor(startSec)+"_"+ordinal;
  item.startSec=startSec;item.endSec=endSec;item.duration=Math.max(1,endSec-startSec);
  item.startTimeStr=c1StallFmtHMS(startSec);item.endTimeStr=c1StallFmtHMS(endSec);
  item.block=block[3];item.blockKey=block[2];
  item.isStallFiller=true;item.stallFor=String(cur.title||"");item.genreMismatch=Boolean(cand.__c1GenreMismatch);
  /* Tartaleknal az alacsony bitratas derivativ (.ia.mp4) indul elsokent,
     ha van; az eredeti URL marad fallbacknek. */
  if(item.fallbackUrl&&/archive\.org\//i.test(String(item.url||""))){
    var origUrl=item.url;item.url=item.fallbackUrl;item.fallbackUrl=origUrl;
  }
  item.stallRetry=0;
  delete item.isNews;delete item.isSpecialLink;delete item.isLiveStream;
  delete item.isCarryOver;delete item.isContinuation;
  return item;
}
function c1StallRecalcTail(schedule,curIdx,cursor,blockEnd){
  var tail=[],crossing=null;
  for(var i=curIdx+1;i<schedule.length;i++){
    var it=schedule[i];
    if(!it||Number(it.startSec||0)>=blockEnd||it.isNews)break;
    if(cursor>=blockEnd)break;
    var dur=Math.max(1,Number(it.duration)||(Number(it.endSec||0)-Number(it.startSec||0))||180);
    if(cursor+dur>blockEnd){if(!crossing)crossing=it;continue;}
    var copy={},k;for(k in it)if(Object.prototype.hasOwnProperty.call(it,k))copy[k]=it[k];
    copy.startSec=cursor;copy.endSec=cursor+dur;copy.duration=dur;
    copy.startTimeStr=c1StallFmtHMS(cursor);copy.endTimeStr=c1StallFmtHMS(cursor+dur);
    tail.push(copy);cursor+=dur;
  }
  /* Ha marad res a hatarig, egy dal atnyulhat es a kemeny blokkhataron
     crossfade-del zarul (ez az egyetlen engedelyezett vagas). */
  if(cursor<blockEnd&&crossing&&blockEnd-cursor>=30){
    var c2={},k2;for(k2 in crossing)if(Object.prototype.hasOwnProperty.call(crossing,k2))c2[k2]=crossing[k2];
    c2.startSec=cursor;c2.endSec=blockEnd;c2.duration=blockEnd-cursor;
    c2.startTimeStr=c1StallFmtHMS(cursor);c2.endTimeStr=c1StallFmtHMS(blockEnd);
    c2.boundaryFade=true;tail.push(c2);
  }
  return tail;
}
function c1StallPlanFill(args){
  var schedule=args.schedule||[],cur=schedule[args.curIdx];
  if(!cur)return {action:"wait",fillers:[],remaining:0};
  var nowSec=Number(args.nowSec)||0;
  var block=c1StallBlockOf(cur),blockEnd=block[1];
  for(var ni=args.curIdx+1;ni<schedule.length;ni++){var nit=schedule[ni];
    if(nit&&nit.isNews&&Number(nit.startSec||0)>nowSec){blockEnd=Math.min(blockEnd,Number(nit.startSec));break;}
    if(nit&&Number(nit.startSec||0)>=blockEnd)break;}
  var blockRemaining=blockEnd-nowSec;
  if(args.forceAdvance||blockRemaining<=20)
    return {action:"advance",fillers:[],remaining:blockRemaining,blockKey:block[2],blockEnd:blockEnd};
  var exclude={},seed=String(args.todayKey||"")+"|"+c1StallIdentity(cur)+"|"+Math.floor(Number(cur.startSec)||0);
  if(args.exclude)Object.keys(args.exclude).forEach(function(k){exclude[k]=1;});
  var cand=c1StallChooseCandidate(args.weekSchedules,args.todayKey,schedule,cur,blockRemaining,seed,exclude);
  if(!cand)return {action:"advance",fillers:[],remaining:blockRemaining,blockKey:block[2],blockEnd:blockEnd};
  var fullDur=Math.min(Number(cand.duration)||180,blockRemaining);
  var filler=c1StallMakeFiller(cand,cur,nowSec,nowSec+fullDur,0);
  filler.fullSong=true;
  var tail=c1StallRecalcTail(schedule,args.curIdx,nowSec+fullDur,blockEnd);
  return {action:"fill",fillers:[filler],tail:tail,remaining:blockRemaining,
    blockKey:block[2],blockEnd:blockEnd,genreMismatch:Boolean(filler.genreMismatch)};
}
function c1StallApplyPlan(schedule,curIdx,nowSec,plan){
  var cur=schedule[curIdx];
  if(!cur||!plan)return -1;
  var origEnd=Number(cur.endSec||0);
  cur.endSec=nowSec;cur.duration=Math.max(1,nowSec-Number(cur.startSec||0));
  cur.endTimeStr=c1StallFmtHMS(nowSec);cur.stallSkipped=true;
  if(plan.action==="fill"&&plan.fillers.length){
    var blockEnd=Number(plan.blockEnd)||c1StallBlockOf(cur)[1];
    var remove=0;
    while(curIdx+1+remove<schedule.length){
      var it=schedule[curIdx+1+remove];
      if(!it||Number(it.startSec||0)>=blockEnd||it.isNews)break;
      remove++;
    }
    var replacement=plan.fillers.concat(plan.tail||[]);
    schedule.splice.apply(schedule,[curIdx+1,remove].concat(replacement));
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
  var plan={action:record.action,blockEnd:record.blockEnd,
    tail:(record.tail||[]).map(function(f){return JSON.parse(JSON.stringify(f));}),
    fillers:(record.fillers||[]).map(function(f){return JSON.parse(JSON.stringify(f));})};
  return c1StallApplyPlan(schedule,idx,Number(record.nowSec||0),plan)>=0;
}
/* Hibas potlo helyett masik, blokkhoz illo jelolt ugyanarra az idosavra. */
function c1StallReplaceFiller(args){
  var schedule=args.schedule||[],old=schedule[args.idx];
  if(!old)return null;
  var exclude={};exclude[c1StallIdentity(old)]=1;
  if(args.exclude)Object.keys(args.exclude).forEach(function(k){exclude[k]=1;});
  var blockEnd=c1StallBlockOf(old)[1];
  var remaining=blockEnd-Number(old.startSec||0);
  var cand=c1StallChooseCandidate(args.weekSchedules,args.todayKey,schedule,old,
    remaining,String(args.todayKey||"")+"|retry|"+old.id,exclude);
  if(!cand)return null;
  var fullDur=Math.min(Number(cand.duration)||180,remaining);
  var item=c1StallMakeFiller(cand,old,Number(old.startSec||0),Number(old.startSec||0)+fullDur,0);
  item.id=old.id;item.stallRetry=(Number(old.stallRetry)||0)+1;item.fullSong=true;
  var tail=c1StallRecalcTail(schedule,args.idx,Number(old.startSec||0)+fullDur,blockEnd);
  var remove=0;
  while(args.idx+1+remove<schedule.length){
    var it=schedule[args.idx+1+remove];
    if(!it||Number(it.startSec||0)>=blockEnd||it.isNews)break;
    remove++;
  }
  schedule.splice.apply(schedule,[args.idx,1+remove,item].concat(tail));
  return item;
}
/* Akadas-samlalo: kulon epizodok szamitasa masodperces mintavetellel.
   Epizod = legalabb 1,2 mp-ig allo kep/hang lejatszas kozben, amit
   legalabb 2 mp sima lejatszas valaszt el a kovetkezotol.
   Kivalto: 2. egymás utáni epizod, vagy 4 mp folyamatos akadas
   (ez a masodik akadas idoben, ha a kep nem indul ujra), vagy hiba. */
function c1StallCreateTracker(){
  var st=null;
  function fresh(key,nowMs,currentTime){
    return {key:key,count:0,hasPlayed:false,inStall:false,counted:false,
      frozenSince:0,smoothMs:0,degradedMs:0,lastMs:nowMs||0,lastTime:currentTime||0,
      lastWaitingAt:0,seekSince:0,triggered:false,episodeAt:0};
  }
  function sample(s){
    if(!s||!s.key||s.shouldPlay===false)return null;
    if(!st||st.key!==s.key){st=fresh(s.key,s.nowMs,s.currentTime);}
    var dt=s.nowMs-st.lastMs;
    var progress=(s.currentTime||0)-st.lastTime;
    st.lastMs=s.nowMs;st.lastTime=s.currentTime||0;
    if(dt>3000||dt<0){st.frozenSince=0;st.smoothMs=0;st.degradedMs=0;st.seekSince=0;return null;}
    if(s.error&&!st.triggered){
      st.triggered=true;return {reason:"error",count:st.count,startup:!st.hasPlayed};
    }
    if(s.ended){st.frozenSince=0;st.smoothMs=0;st.degradedMs=0;st.seekSince=0;return null;}
    if(s.seeking){
      if(!st.seekSince)st.seekSince=s.nowMs;
      if(s.nowMs-st.seekSince>=1800&&!st.triggered){
        st.triggered=true;return {reason:"seek",count:st.count,startup:!st.hasPlayed};
      }
      return null;
    }
    st.seekSince=0;
    var dtSec=Math.max(dt,1)/1000;
    var ratio=progress/dtSec;
    var healthy=!s.paused&&ratio>=0.8;
    if(healthy&&(s.currentTime||0)>0.25)st.hasPlayed=true;
    if(healthy){
      st.smoothMs+=dt;st.frozenSince=0;st.counted=false;
      /* Degradalt ido csak tartos sima lejatszas utan nullazodik:
         ismetlodo rovid akadasok osszeadodnak. */
      if(st.smoothMs>=4000){st.inStall=false;st.count=0;st.degradedMs=0;}
      else st.degradedMs=Math.max(0,st.degradedMs-dt*0.5);
      return null;
    }
    st.smoothMs=0;
    /* Akadas: allo kep, paused, alacsony readyState, waiting esemeny,
       vagy lassu haladas (<50% sebesseg). Korabban a 35%-os haladas
       mar "advancing"-nek szamitott, ezert a nagy akadasok nem
       valtottak tartalekra. */
    var waitingRecent=(s.nowMs-st.lastWaitingAt<1800);
    var frozen=Boolean(s.paused||s.readyState<=2||waitingRecent||progress<0.05);
    var degraded=frozen||ratio<0.5||
      (typeof s.bufferedAhead==="number"&&s.bufferedAhead<0.5&&ratio<0.8);
    if(!degraded){st.frozenSince=0;return null;}
    st.inStall=true;
    st.degradedMs+=dt;
    if(frozen){
      if(!st.frozenSince)st.frozenSince=s.nowMs-Math.min(Math.max(dt,0),1000);
    }else st.frozenSince=0;
    var frozenFor=st.frozenSince?s.nowMs-st.frozenSince:0;
    if(frozenFor>=700&&!st.counted){
      st.counted=true;st.count++;st.episodeAt=s.nowMs;
      if(st.count>=2&&!st.triggered){
        st.triggered=true;return {reason:"count",count:st.count,startup:!st.hasPlayed};
      }
    }
    if(frozenFor>=1800&&!st.triggered){
      st.triggered=true;return {reason:"continuous",count:st.count,startup:!st.hasPlayed};
    }
    if(st.degradedMs>=2200&&!st.triggered){
      st.triggered=true;return {reason:"continuous",count:st.count,startup:!st.hasPlayed};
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
/* Kozos onjavito atmenet-guard (20261216k). Csak allapotot ertekel,
   nem rajzol es nem indit timert: a feluletek meglevo 200 ms-os
   atmeneti mintavetele es 1 mp-es health tickje hivja. */
function c1TransitionCreate(opts){
  opts=opts||{};
  var proveSec=Number(opts.proveSec)||0.3;
  var softResetMs=Number(opts.softResetMs)||1200;
  var deadlineMs=Number(opts.deadlineMs)||2800;
  var verifySec=Number(opts.verifySec)||0.7;
  var verifyDeadlineMs=Number(opts.verifyDeadlineMs)||1200;
  var st=null;
  function begin(token,nowMs,currentTime){
    st={token:token,phase:"proving",startedAt:nowMs,proofTime:null,
      proofAt:0,lastTime:Number(currentTime)||0,lastProgressAt:nowMs,
      softResetDone:false,attempts:1,committedAt:0,commitTime:0};
    return st;
  }
  function sample(s){
    if(!st||!s||s.token!==st.token)return {action:"stale"};
    var now=s.nowMs, t=Number(s.currentTime)||0;
    if(s.error)return {action:st.phase==="verifying"?"verify-fail":"recover",reason:"error"};
    if(st.phase==="proving"){
      if(!s.paused&&!s.seeking&&s.readyState>=2){
        if(st.proofTime===null){st.proofTime=t;st.proofAt=now;}
        if(t-st.proofTime>=proveSec){
          st.phase="verifying";st.committedAt=now;st.commitTime=t;
          st.lastTime=t;st.lastProgressAt=now;
          return {action:"commit",progress:t-st.proofTime};
        }
      }else{
        st.proofTime=null;st.proofAt=0;
      }
      if(now-st.startedAt>=deadlineMs)return {action:"recover",reason:"deadline"};
      if(!st.softResetDone&&now-st.startedAt>=softResetMs){
        st.softResetDone=true;st.attempts++;
        return {action:"soft-reset",reason:"no-progress"};
      }
      return {action:"wait"};
    }
    if(st.phase==="verifying"){
      if(!s.paused&&!s.seeking&&t>st.lastTime+0.03){
        st.lastTime=t;st.lastProgressAt=now;
      }
      if(t-st.commitTime>=verifySec&&!s.paused&&!s.seeking){
        st.phase="done";return {action:"verify-ok",progress:t-st.commitTime};
      }
      if(now-st.lastProgressAt>=verifyDeadlineMs||now-st.committedAt>=verifyDeadlineMs+700){
        return {action:"verify-fail",reason:"verify-stall"};
      }
      return {action:"wait"};
    }
    return {action:"wait"};
  }
  return {begin:begin,sample:sample,
    state:function(){return st;},
    cancel:function(token){if(!st||token===undefined||st.token===token)st=null;}};
}
function c1PlayDeck(deck,opts){
  opts=opts||{};
  var isCurrent=typeof opts.isCurrent==="function"?opts.isCurrent:function(){return true;};
  var onError=typeof opts.onError==="function"?opts.onError:function(){};
  var settled=false;
  function fail(err,retried){
    if(settled)return;
    var name=err&&err.name?err.name:"";
    if(!isCurrent()){
      try{deck.pause();}catch(e){}
      settled=true;return;
    }
    if(name==="NotAllowedError"&&!retried){
      try{deck.muted=true;deck.volume=0;deck.__c1AutoplayMuted=true;}catch(e){}
      attempt(true);return;
    }
    if(name==="AbortError"&&!retried){
      setTimeout(function(){if(isCurrent()&&!settled)attempt(true);},120);
      return;
    }
    settled=true;onError(err);
  }
  function attempt(retried){
    var req;
    try{req=deck.play();}catch(e){fail(e,retried);return;}
    if(req&&typeof req.then==="function"){
      req.then(function(){
        if(!isCurrent()){try{deck.pause();}catch(e){}}
        settled=true;
        if(!deck.muted)deck.__c1AutoplayMuted=false;
        if(typeof opts.onPlaying==="function")opts.onPlaying();
      },function(err){fail(err,retried);});
    }else{
      settled=true;
      if(typeof opts.onPlaying==="function")opts.onPlaying();
    }
  }
  attempt(false);
  return {pending:function(){return !settled;}};
}
function c1PreloadState(deck,eco){
  if(!deck||deck.error)return "failed";
  var need=eco?2:3;
  if(deck.readyState>=3&&c1BufferedAhead(deck)>=need)return "ready";
  if(deck.readyState>=2&&c1BufferedAhead(deck)>=need)return "ready";
  return "loading";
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
function c1PreloadPolicy(remaining,slotRemaining,bufferedAhead,eco){
  /* 20261217l: preload csak egeszseges aktiv pufferrel. Korabban a
     veg elott 20 mp-pel pufferallapottol fuggetlenul indult, es a
     szolo klippel versenyzett savszelessegert -> akadas a klip vegen.
     Most: korai preload csak >=8 mp (eco >=6) pufferrel; keson is
     csak ha legalabb ~2,5 mp puffer van, vagy mar <6 mp van hatra. */
  var windowSec=eco?45:80, needBuf=eco?6:8;
  var rem=Number(remaining)||0, buf=Number(bufferedAhead)||0;
  var until=Math.min(rem,(Number(slotRemaining)||0)+12);
  if(until>windowSec||rem<=0.8)return false;
  if(buf>=needBuf)return true;
  if(rem<=6&&buf>=2.5)return true;
  return false;
}
var CHERRY1_STALL_GUARD={
  isArchiveUrl:c1IsArchiveUrl,
  bufferedAhead:c1BufferedAhead,
  audioDecoded:c1AudioDecoded,
  preloadPolicy:c1PreloadPolicy,
  createTransitionGuard:c1TransitionCreate,
  playDeck:c1PlayDeck,
  preloadState:c1PreloadState,
  createTracker:c1StallCreateTracker,
  planFill:c1StallPlanFill,
  applyPlan:c1StallApplyPlan,
  reapply:c1StallReapply,
  replaceFiller:c1StallReplaceFiller,
  identityOf:c1StallIdentity,
  blockOf:c1StallBlockOf,
  fmtHMS:c1StallFmtHMS,
  version:"20261217l"
};
if(typeof window!=="undefined")window.CHERRY1_STALL_GUARD=CHERRY1_STALL_GUARD;

window.CHERRY1_PROGRAM={blocks:BLOCKS,blockAtHour:blockAtHour,nextBlocks:nextBlocks,blockDecorForKey:blockDecorForKey,isStrictRock:c1IsStrictRock,stallGuard:CHERRY1_STALL_GUARD,
  setCardYear:setCardYear,getWeatherStories:getWeatherStories,
  buildInfoStories:buildInfoStories,version:"2026-12-15-hirkapcsolo"};
})();

/* ===== 20261217l: kompakt Kovetkezik-30-perc panel + felirat =====
   Bal also sarokpanel a dalkartya folott: fel szelesseg, negyed
   magassag korul, logo (jobb fent), vizjel (bal fent), NMHH karika
   (jobb lent) es dalkartya (lent kozep) nem utkozik vele. */
(function(){
"use strict";
var css=document.createElement("style");css.id="c1-epg-compact-20261217l";css.textContent=`
html body .tv-screen-wrapper .tv-epg-guide-banner{left:2.2cqw!important;right:auto!important;bottom:12.5cqw!important;width:44cqw!important;max-width:44cqw!important;padding:.65cqw .9cqw .7cqw!important;border-radius:1cqw!important;gap:.5cqw!important;background:linear-gradient(120deg,rgba(24,4,14,.92),rgba(10,10,28,.90) 60%,rgba(40,8,20,.92))!important;box-shadow:0 8px 26px rgba(0,0,0,.65)!important;backdrop-filter:none!important}
html body .tv-screen-wrapper .tv-epg-guide-banner .epg-top-bar{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:.8cqw!important;padding-bottom:.45cqw!important;border-bottom:1px solid rgba(243,210,122,.35)!important}
html body .tv-screen-wrapper .tv-epg-guide-banner .epg-header-tag,
html body .tv-screen-wrapper .tv-epg-guide-banner .c1-epg-emblem,
html body .tv-screen-wrapper .tv-epg-guide-banner .c1-epg-notes{display:none!important}
html body .tv-screen-wrapper .tv-epg-guide-banner .epg-main-headline{font:900 clamp(.72rem,1.02cqw,1.05rem)/1.2 'Outfit',sans-serif!important;color:#f3d27a!important;letter-spacing:.2px!important;white-space:normal!important}
html body .tv-screen-wrapper .tv-epg-guide-banner #epg-current-clock{font:800 clamp(.6rem,.78cqw,.85rem)/1.2 'JetBrains Mono',monospace!important;color:rgba(255,255,255,.85)!important;flex:0 0 auto!important}
html body .tv-screen-wrapper .tv-epg-guide-banner .epg-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:.45cqw!important}
html body .tv-screen-wrapper .tv-epg-guide-banner .epg-item{display:flex!important;flex-direction:row!important;align-items:baseline!important;padding:.34cqw .55cqw!important;border-radius:.65cqw!important;gap:.45cqw!important;min-width:0!important;overflow:hidden!important}
html body .tv-screen-wrapper .tv-epg-guide-banner .epg-time{font-size:clamp(.56rem,.7cqw,.78rem)!important}
html body .tv-screen-wrapper .tv-epg-guide-banner .epg-artist{font-size:clamp(.58rem,.82cqw,.92rem)!important;line-height:1.2!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;flex:0 1 auto!important;min-width:0!important}
html body .tv-screen-wrapper .tv-epg-guide-banner .epg-title{font-size:clamp(.54rem,.76cqw,.85rem)!important;line-height:1.2!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;flex:1 1 auto!important;min-width:0!important}
html body .tv-screen-wrapper .tv-epg-guide-banner .epg-countdown-bar-wrap{height:3px!important;margin-top:.15cqw!important}
@media(max-width:760px){
 html body .tv-screen-wrapper .tv-epg-guide-banner{left:3cqw!important;bottom:17cqw!important;width:74cqw!important;max-width:74cqw!important;padding:.8cqw 1cqw!important}
 html body .tv-screen-wrapper .tv-epg-guide-banner .epg-main-headline{font-size:clamp(.72rem,3cqw,.95rem)!important}
 html body .tv-screen-wrapper .tv-epg-guide-banner .epg-artist{font-size:clamp(.62rem,2.6cqw,.85rem)!important}
 html body .tv-screen-wrapper .tv-epg-guide-banner .epg-title{font-size:clamp(.58rem,2.4cqw,.8rem)!important}
}`;
document.head.appendChild(css);
function fixHeadline(){
  var b=document.getElementById("tv-epg-guide-banner");if(!b)return;
  var h=b.querySelector(".epg-main-headline");
  if(h&&h.textContent!=="Következik a következő 30 percben:")h.textContent="Következik a következő 30 percben:";
  var tag=b.querySelector(".epg-header-tag");if(tag)tag.remove();
}
function boot(){fixHeadline();[400,1200,3000].forEach(function(ms){setTimeout(fixHeadline,ms);});
  var b=document.getElementById("tv-epg-guide-banner");
  if(b)new MutationObserver(fixHeadline).observe(b,{childList:true,subtree:true,characterData:true});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
window.CHERRY1_EPG_COMPACT={fixHeadline:fixHeadline,version:"20261217l"};
})();


/* ===== 20261217l: Cherry1 varakozo kepernyo technikai szunetre =====
   Csak akkor kapcsol be, ha a szolo klip bizonyitottan nem halad
   (befagyott/pause/alacsony readyState) legalabb 2,8 mp-ig, vagy az
   akadasvedelem jelzi a turelm i idot (hint). Normal klipvaltasnal
   nem villan. Amint a rendes klip ujra halad, azonnal eltunik es a
   varakozzene elhalkul. Varakozzene: 50 dal a meglevo AI Daily
   keszletbol (alacsony bitrata), kulon <audio> elem, egy deck szabaly
   a videora valtozatlan, gyenge TV-n is konnyu. Kartya 8 mp-enkent
   valt: csatornainfo, kovetkezo musorok, musorrend. */
(function(){
"use strict";
var TRACKS=[{"t": "'Til Tuesday - Voices Carry", "u": "https://archive.org/download/music-videos_202506/%27Til%20Tuesday%20-%20Voices%20Carry.mp4"}, {"t": "2 Brothers On The 4th Floor - Fairytales", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/2%20Brothers%20On%20The%204th%20Floor%20-%20Fairytales.mp4"}, {"t": "A-Ha - Analogue", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/A-Ha%20-%20Analogue.mp4"}, {"t": "ABBA - The Name Of The Game", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/ABBA%20-%20The%20Name%20Of%20The%20Game.mp4"}, {"t": "Agnes - Release Me", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/Agnes%20-%20Release%20Me.mp4"}, {"t": "Alexia - 1996 - Number One", "u": "https://archive.org/download/90s-eurodance-videoclip-compilation-part5/%D0%B2%D1%81%D0%B5%20%D0%BA%D0%BB%D0%B8%D0%BF%D1%8B%20%D1%87%D0%B0%D1%81%D1%82%D1%8C%205/Alexia%20-%201996%20-%20Number%20One.mp4"}, {"t": "Anastacia - Left Outside Alone", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/Anastacia%20-%20Left%20Outside%20Alone.mp4"}, {"t": "Army of Lovers - Crucified", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/Army%20of%20Lovers%20-%20Crucified.mp4"}, {"t": "ATB - Don't Stop", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/ATB%20-%20Don%27t%20Stop.mp4"}, {"t": "Avril Lavigne - Girlfriend", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/Avril%20Lavigne%20-%20Girlfriend.mp4"}, {"t": "Baha Men - Who Let The Dogs Out", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/Baha%20Men%20-%20Who%20Let%20The%20Dogs%20Out.mp4"}, {"t": "Beyonce feat. Jay-Z - Crazy In Love", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/Beyonce%20feat.%20Jay-Z%20-%20Crazy%20In%20Love.mp4"}, {"t": "Billy Idol - Flesh For Fantasy", "u": "https://archive.org/download/music-videos_202506/Billy%20Idol%20-%20Flesh%20For%20Fantasy.mp4"}, {"t": "Black Eyed Peas - Let's Get It Started", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/Black%20Eyed%20Peas%20-%20Let%27s%20Get%20It%20Started.mp4"}, {"t": "Blink 182 - Always", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/Blink%20182%20-%20Always.mp4"}, {"t": "Blues Traveler - Run-Around", "u": "https://archive.org/download/music-videos_202506/Blues%20Traveler%20-%20Run-Around.mp4"}, {"t": "Bon Jovi - Thank You For Loving Me", "u": "https://archive.org/download/music-videos_202506/Bon%20Jovi%20-%20Thank%20You%20For%20Loving%20Me.mp4"}, {"t": "Britney Spears - Hold It Against Me", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/Britney%20Spears%20-%20Hold%20It%20Against%20Me.mp4"}, {"t": "Bruno Mars - That’s What I Like", "u": "https://archive.org/download/bruno-mars-24-k-magic-official-music-video/Bruno%20Mars%20-%20That%E2%80%99s%20What%20I%20Like%20%5BOfficial%20Music%20Video%5D.mp4"}, {"t": "Bryan Adams - Summer Of '69", "u": "https://archive.org/download/music-videos_202506/Bryan%20Adams%20-%20Summer%20Of%20%2769.mp4"}, {"t": "Cappella - U Got 2 Let The Music", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/Cappella%20-%20U%20Got%202%20Let%20The%20Music.mp4"}, {"t": "Captain Jack - Drill Instructor", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/Captain%20Jack%20-%20Drill%20Instructor.mp4"}, {"t": "Celine Dion - My Heart Will Go On", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/Celine%20Dion%20-%20My%20Heart%20Will%20Go%20On.mp4"}, {"t": "Cher, Beavis And Butt-Head - I Got You Babe", "u": "https://archive.org/download/music-videos_202506/Cher%2C%20Beavis%20And%20Butt-Head%20-%20I%20Got%20You%20Babe.mp4"}, {"t": "Chilliwack - My Girl (Gone, Gone, Gone)", "u": "https://archive.org/download/music-videos_202506/Chilliwack%20-%20My%20Girl%20%28Gone%2C%20Gone%2C%20Gone%29.mp4"}, {"t": "Christopher Cross - Arthur's Theme (Best That You Can Do)", "u": "https://archive.org/download/music-videos_202506/Christopher%20Cross%20-%20Arthur%27s%20Theme%20%28Best%20That%20You%20Can%20Do%29.ia.mp4"}, {"t": "Coolio - Gangsta's Paradise", "u": "https://archive.org/download/music-videos_202506/Coolio%20-%20Gangsta%27s%20Paradise.mp4"}, {"t": "Crystal Waters - Gypsy Woman (La Da Dee)", "u": "https://archive.org/download/90s-eurodance-videoclip-compilation-part5/%D0%B2%D1%81%D0%B5%20%D0%BA%D0%BB%D0%B8%D0%BF%D1%8B%20%D1%87%D0%B0%D1%81%D1%82%D1%8C%205/Crystal%20Waters%20-%20Gypsy%20Woman%20%28La%20Da%20Dee%29.mp4"}, {"t": "DaBaby - Rockstar", "u": "https://archive.org/download/rockstar-da-baby-ft.-roddy-ricch-2020/Rockstar%20~%20DaBaby%20ft.%20Roddy%20Ricch%20%5B2020%5D.mp4"}, {"t": "Dead Or Alive - You Spin Me Round (Like A Record)", "u": "https://archive.org/download/music-videos_202506/Dead%20Or%20Alive%20-%20You%20Spin%20Me%20Round%20%28Like%20A%20Record%29.ia.mp4"}, {"t": "Disclosure ft. Sam Smith - Latch", "u": "https://archive.org/download/disclosure-latch-feat-sam-smith-official-video/Disclosure%20%20%20Latch%20feat%20Sam%20Smith%20%20%28Official%20Video%29.mp4"}, {"t": "Drake - Hotline Bling", "u": "https://archive.org/download/jamshasolterovideooficial1080phd/Drake%20-%20Hotline%20Bling%281080P_HD%29.ia.mp4"}, {"t": "Electronic - Getting Away With It", "u": "https://archive.org/download/music-videos_202506/Electronic%20-%20Getting%20Away%20With%20It.mp4"}, {"t": "Eminem - Not Afraid", "u": "https://archive.org/download/music-videos_202506/Eminem%20-%20Not%20Afraid.mp4"}, {"t": "Evanescence - Everybody’s Fool", "u": "https://archive.org/download/music-videos_202506/Evanescence%20-%20Everybody%E2%80%99s%20Fool.mp4"}, {"t": "Extreme - More Than Words", "u": "https://archive.org/download/music-videos_202506/Extreme%20-%20More%20Than%20Words.mp4"}, {"t": "Fatboy Slim - Weapon Of Choice", "u": "https://archive.org/download/fatboy-slim-ft.-bootsy-collins-weapon-of-choice-official-4k-video/Fatboy%20Slim%20ft.%20Bootsy%20Collins%20-%20Weapon%20Of%20Choice%20%5BOfficial%204k%20Video%5D.mp4"}, {"t": "Foo Fighters - Best Of You", "u": "https://archive.org/download/music-videos_202506/Foo%20Fighters%20-%20Best%20Of%20You.mp4"}, {"t": "Geto Boys - Mind Playing Tricks On Me", "u": "https://archive.org/download/video-clip-hip-hop-blue-dance-charm/Geto%20Boys%20-%20Mind%20Playing%20Tricks%20On%20Me%20%28Official%20Video%29%20%5BExplicit%5D.mp4"}, {"t": "Heart - Alone", "u": "https://archive.org/download/music-videos_202506/Heart%20-%20Alone.mp4"}, {"t": "Hot Chocolate - You Sexy Thing", "u": "https://archive.org/download/disco-clips/Hot%20Chocolate%20-%20You%20Sexy%20Thing.mp4"}, {"t": "Huey Lewis & The News - The Power Of Love", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/Huey%20Lewis%20%26%20The%20News%20-%20The%20Power%20Of%20Love.mp4"}, {"t": "INXS - New Sensation", "u": "https://archive.org/download/music-videos_202506/INXS%20-%20New%20Sensation.mp4"}, {"t": "Jean Michel Jarre - Oxygene", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/Jean%20Michel%20Jarre%20-%20Oxygene.mp4"}, {"t": "John Parr - St. Elmo's Fire (Man In Motion)", "u": "https://archive.org/download/music-videos_202506/John%20Parr%20-%20St.%20Elmo%27s%20Fire%20%28Man%20In%20Motion%29.mp4"}, {"t": "Kiss - Lick It Up", "u": "https://archive.org/download/music-videos_202506/Kiss%20-%20Lick%20It%20Up.mp4"}, {"t": "Lady Gaga - Applause", "u": "https://archive.org/download/lady-gaga-applause-4k-prores-music-video/LADY_GAGA_APPLAUSE_USUV71301730_MASTER_4K_FINAL_PRORES422HQ.mp4"}, {"t": "Lifehouse - You And Me", "u": "https://archive.org/download/music-videos_202506/Lifehouse%20-%20You%20And%20Me.mp4"}, {"t": "Los Lobos - La Bamba", "u": "https://archive.org/download/music-videos-collection-1970-2010-compilation/Los%20Lobos%20-%20La%20Bamba.mp4"}, {"t": "Madonna - Open Your Heart", "u": "https://archive.org/download/music-videos_202506/Madonna%20-%20Open%20Your%20Heart.mp4"}];
var css=document.createElement("style");css.id="c1-waiting-20261217l";css.textContent=`
.c1-waiting{position:absolute;inset:0;z-index:57;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.4cqw;padding:3cqw;box-sizing:border-box;text-align:center;color:#fff;font-family:'Outfit',sans-serif;background:radial-gradient(120% 90% at 50% 0%,rgba(190,18,60,.55),rgba(30,4,22,.94) 55%,rgba(6,3,18,.98));opacity:0;visibility:hidden;transition:opacity .5s linear,visibility 0s linear .5s;contain:layout paint;pointer-events:none}
.c1-waiting.c1-wait-on{opacity:1;visibility:visible;transition:opacity .5s linear}
.c1-waiting.c1-wait-instant-off{transition:none!important;opacity:0!important;visibility:hidden!important}
.c1-wait-logo{width:13cqw;min-width:90px;max-width:190px}
.c1-wait-logo svg{width:100%;height:auto;display:block}
.c1-wait-title{font:900 clamp(1.1rem,2.6cqw,2.6rem)/1.15 'Outfit',sans-serif;text-transform:uppercase;letter-spacing:1px;text-shadow:0 2px 16px rgba(0,0,0,.7)}
.c1-wait-sub{font:600 clamp(.8rem,1.15cqw,1.1rem)/1.4 'Outfit',sans-serif;color:rgba(255,255,255,.88);max-width:72cqw}
.c1-wait-card{width:min(62cqw,880px);background:linear-gradient(120deg,rgba(24,4,14,.92),rgba(10,10,28,.90) 60%,rgba(40,8,20,.92));border:1px solid rgba(243,210,122,.4);border-radius:1.1cqw;padding:1.1cqw 1.6cqw;box-shadow:0 10px 30px rgba(0,0,0,.55);transition:opacity .45s linear}
.c1-wait-card h3{margin:0 0 .6cqw;font:900 clamp(.85rem,1.25cqw,1.25rem)/1.2 'Outfit',sans-serif;color:#f3d27a;letter-spacing:1.5px;text-transform:uppercase}
.c1-wait-card p,.c1-wait-card li{font:600 clamp(.78rem,1.05cqw,1.05rem)/1.5 'Outfit',sans-serif;color:rgba(255,255,255,.94)}
.c1-wait-card ul{list-style:none;margin:0;padding:0;text-align:left}
.c1-wait-card li{display:flex;gap:1cqw;padding:.22cqw 0;border-bottom:1px solid rgba(255,255,255,.08)}
.c1-wait-card li:last-child{border-bottom:none}
.c1-wait-card .wt{color:#f3d27a;font-weight:800;flex:0 0 11cqw}
.c1-wait-dots{display:flex;gap:.55cqw}
.c1-wait-dots span{width:.62cqw;height:.62cqw;min-width:7px;min-height:7px;border-radius:50%;background:rgba(255,255,255,.3)}
.c1-wait-dots span.on{background:#ff2e63}
.c1-wait-track{font:700 clamp(.72rem,.95cqw,.95rem)/1.3 'Outfit',sans-serif;color:rgba(255,255,255,.75)}
.c1-wait-clock{font:800 clamp(.8rem,1.1cqw,1.1rem)/1 'JetBrains Mono',monospace;color:rgba(255,255,255,.85)}
body.c1-offair .c1-waiting{display:none!important}
@media(max-width:760px){.c1-wait-card{width:88cqw}.c1-wait-logo{width:30cqw}.c1-wait-sub{max-width:90cqw}}`;
document.head.appendChild(css);
var el=null,audio=null,on=false,cardIdx=0,cardTimer=null,fadeTimer=null;
var waitMasterVol=0.9,waitMuted=false; /* 20261217r */
var lastT=null,lastProgressAt=Date.now(),hintUntil=0,trackIdx=0,everPlayed=false,blackSince=0,lastNewsT=null;
var bootAt=Date.now(),suppressUntil=0; /* 20261217s: belepeskor nem villan */
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function host(){return document.querySelector(".tv-screen-wrapper");}
function deck(){return document.getElementById("tv-video-deck-a");}
function ensure(){
  var h=host();if(!h)return false;
  if(!el||!el.isConnected){
    el=document.createElement("div");el.className="c1-waiting";el.setAttribute("aria-hidden","true");
    var logo=document.querySelector(".c1-master-logo-svg")||document.querySelector(".c1-card-emblem");
    el.innerHTML='<div class="c1-wait-logo">'+(logo?logo.outerHTML:"")+'</div>'+
      '<div class="c1-wait-title">Mindjárt folytatjuk</div>'+
      '<div class="c1-wait-sub">Technikai szünet a Cherry1 Music Television adásában. '+
      'A műsor automatikusan folytatódik, amint a következő klip elindul — kérjük, maradj velünk!</div>'+
      '<div class="c1-wait-card"></div>'+
      '<div class="c1-wait-dots"><span></span><span></span><span></span><span></span></div>'+
      '<div class="c1-wait-track"></div><div class="c1-wait-clock"></div>';
    h.appendChild(el);
  }
  if(!audio){audio=document.createElement("audio");audio.preload="none";audio.setAttribute("aria-hidden","true");
    audio.addEventListener("ended",function(){if(on)playTrack(trackIdx+1);});
    audio.addEventListener("error",function(){if(on)setTimeout(function(){playTrack(trackIdx+1);},800);});
    document.body.appendChild(audio);}
  return true;
}
function hhmm(h){return String(((h%24)+24)%24).padStart(2,"0")+":00";}
function cards(){
  var P=window.CHERRY1_PROGRAM,now=new Date(),out=[];
  var cur=P&&P.blockAtHour?P.blockAtHour(now.getHours()):null;
  out.push({h:"Most a Cherry1-on",b:"<p>"+(cur?esc(cur.icon+" "+cur.name)+" · "+hhmm(cur.start)+"–"+hhmm(cur.end):"Cherry1 Music Television")+
    "<br>Nonstop zenei adás falióra szerint, stúdióval szinkronban — a szünet után pontosan ott folytatjuk, ahol a műsor tart.</p>"});
  if(P&&P.nextBlocks){
    var nb=P.nextBlocks(now.getHours(),4)||[];
    out.push({h:"Következő műsorok",b:"<ul>"+nb.map(function(b){
      return "<li><span class='wt'>"+hhmm(b.start)+"–"+hhmm(b.end)+"</span><span>"+esc(b.icon+" "+b.name)+"</span></li>";}).join("")+"</ul>"});
  }
  out.push({h:"A csatornáról",b:"<p>Éjszaka keményebb válogatás, reggel információ és zene, délelőtt 80-as és 90-es slágerek, "+
    "délután saját válogatás, 17 órakor török romantikus dalok, este csak magyar zene, 22 órakor pörgős dance 2000-től máig, "+
    "23 órakor RockCseresznye — csak igazi rock.</p>"});
  out.push({h:"Várakozózene",b:"<p>Amíg a technika helyreáll, válogatott slágerek szólnak a háttérben. "+
    "A rendes adás visszatérésekor a zene automatikusan elhalkul.</p>"});
  return out;
}
function showCard(){
  if(!el)return;var cs=cards();cardIdx=((cardIdx%cs.length)+cs.length)%cs.length;
  var card=el.querySelector(".c1-wait-card");
  card.style.opacity="0";
  setTimeout(function(){if(!on)return;
    card.innerHTML="<h3>"+esc(cs[cardIdx].h)+"</h3>"+cs[cardIdx].b;card.style.opacity="1";
    var dots=el.querySelectorAll(".c1-wait-dots span");
    dots.forEach(function(d,i){d.classList.toggle("on",i===cardIdx);});
  },220);
}
function fadeAudio(target,done){
  if(!audio)return;if(fadeTimer)clearInterval(fadeTimer);
  var from=audio.volume,step=0;
  fadeTimer=setInterval(function(){step++;var k=Math.min(1,step/12);
    try{audio.volume=Math.max(0,Math.min(1,from+(target-from)*k));}catch(e){}
    if(k>=1){clearInterval(fadeTimer);fadeTimer=null;if(done)done();}},60);
}
function playTrack(i){
  if(!audio||!TRACKS.length)return;
  trackIdx=((i%TRACKS.length)+TRACKS.length)%TRACKS.length;
  var tr=TRACKS[trackIdx];
  try{audio.src=tr.u;audio.volume=0;
    audio.muted=waitMuted;
    var p=audio.play();if(p&&p.catch)p.catch(function(){});
    fadeAudio(waitMuted?0:0.55*waitMasterVol);
    var t=el&&el.querySelector(".c1-wait-track");
    if(t)t.textContent="🎵 Várakozózene: "+tr.t;
  }catch(e){}
}
function setOn(v){
  if(v===on){if(!v&&el){el.classList.remove("c1-wait-on");el.classList.add("c1-wait-instant-off");}return;}
  on=v;
  if(!ensure())return;
  if(!on)el.classList.add("c1-wait-instant-off");else el.classList.remove("c1-wait-instant-off");
  el.classList.toggle("c1-wait-on",on);
  if(on){cardIdx=0;showCard();
    if(cardTimer)clearInterval(cardTimer);
    cardTimer=setInterval(function(){cardIdx++;showCard();},8000);
    /* determinisztikus kezdodal: mindket feluleten ugyanaz */
    var seed=Math.floor(Date.now()/3600000);
    playTrack(seed%TRACKS.length);
  }else{
    if(cardTimer){clearInterval(cardTimer);cardTimer=null;}
    fadeAudio(0,function(){try{audio.pause();audio.removeAttribute("src");audio.load();}catch(e){}});
  }
}
function tick(){
  if(document.visibilityState!=="visible")return;
  if(document.body.classList.contains("c1-offair")){setOn(false);blackSince=0;return;}
  var d=deck();if(!d)return;
  var now=Date.now(),t=d.currentTime||0;
  var progressing=!d.paused&&!d.ended&&d.readyState>=2&&d.videoWidth>0&&lastT!==null&&t-lastT>0.12;
  if(progressing){everPlayed=true;lastProgressAt=now;}
  lastT=t;
  /* Hirado alatt a hiradoklip haladasa szamit adasnak; a magazin
     grafika lathato kep, nem fekete. Ha viszont hirado alatt sincs
     kep/grafika, a varakozo kepernyo ugyanugy bejon 3 mp utan. */
  var mag=document.querySelector("#tv-hourly-news-magazine.active");
  var clock=document.querySelector("#tv-station-clock-overlay.active");
  var newsV=document.getElementById("tv-news-bg-video");
  var newsT=newsV?(newsV.currentTime||0):0;
  var newsProgressing=!!(mag&&newsV&&!newsV.paused&&!newsV.ended&&newsV.readyState>=2&&
    newsV.videoWidth>0&&lastNewsT!==null&&newsT-lastNewsT>0.12);
  lastNewsT=newsT;
  if(newsProgressing)lastProgressAt=now;
  var graphicsVisible=!!(mag||clock);
  var black=!progressing&&!newsProgressing&&!graphicsVisible&&
    (d.readyState<2||d.videoWidth===0||d.paused||d.ended||now-lastProgressAt>1200);
  if(black){if(!blackSince)blackSince=now;}else blackSince=0;
  var frozenFor=now-lastProgressAt;
  /* 20261217t: aktiv R2 szegmens halado deckje mellett a varakozo
     kepernyo nem kapcsolhat be klipvaltaskor (osszefuzott fajl, nincs
     betoltes); csak valodi, tartos leallasnal (>6 mp) jon be. */
  var r2Active=!!(window.__c1R2State&&window.__c1R2State.active);
  if(r2Active&&d&&!d.paused&&d.readyState>=2&&d.videoWidth>0&&frozenFor<=6000){
    if(on)setOn(false);
    blackSince=0;
    return;
  }
  if(on){
    if(progressing||newsProgressing||graphicsVisible)setOn(false);
  }else if(now>=suppressUntil&&now-bootAt>7000&&((blackSince&&now-blackSince>3000)||
           (everPlayed&&!graphicsVisible&&(frozenFor>3000||(now<hintUntil&&frozenFor>1400))))){
    setOn(true);
  }
  if(on&&el){var c=el.querySelector(".c1-wait-clock");
    if(c){var n=new Date();c.textContent=String(n.getHours()).padStart(2,"0")+":"+
      String(n.getMinutes()).padStart(2,"0")+":"+String(n.getSeconds()).padStart(2,"0");}}
}
setInterval(tick,1000);
window.CHERRY1_WAITING={hint:function(){hintUntil=Date.now()+4000;},
  suppress:function(ms){suppressUntil=Date.now()+(ms||4000);blackSince=0;lastProgressAt=Date.now();setOn(false);},
  isOn:function(){return on;},trackCount:TRACKS.length,version:"20261217t",
  setVolume:function(v,muted){waitMasterVol=Math.max(0,Math.min(1,Number(v)||0));waitMuted=Boolean(muted);
    if(audio){audio.muted=waitMuted;if(on)fadeAudio(waitMuted?0:0.55*waitMasterVol);}},
  _force:setOn};
})();

/* ===== 20261217l: CHERRY1 profi hirado-hatterblokk (kozos studio+viewer) =====
   A feltoltott hiradoklip zeneje/kepe fut hatterben, erre jon a TV-arculat:
   felso sav, fokartya, also feliratsav, hirsav, ora, folyamatjelzo.
   Konnyu: csak opacity/transform, masodpercenkenti ora-frissites. */
(function(){
"use strict";
var NEWS_PKG_URL="https://cherry1-now-next.androjid21-2c2.workers.dev/api/radio/news-package";
var pkgCache={}, pkgPromise={};
function fetchPackage(edition){
  edition=edition==="midnight"?"midnight":"hourly";
  var hit=pkgCache[edition];
  var bp=window.__c1BpNow?window.__c1BpNow():new Date();
  var forceFresh=bp.getMinutes()>=59||bp.getMinutes()<4;
  if(hit&&!forceFresh&&Date.now()-hit.at<2*60*1000)return Promise.resolve(hit.data);
  if(pkgPromise[edition])return pkgPromise[edition];
  pkgPromise[edition]=fetch(NEWS_PKG_URL+"?edition="+edition+"&_t="+Date.now(),{cache:"no-store"})
    .then(function(r){if(!r.ok)throw new Error("news-package HTTP "+r.status);return r.json();})
    .then(function(data){
      if(!data||!Array.isArray(data.stories)||!data.stories.length)throw new Error("ures hirpackage");
      pkgCache[edition]={at:Date.now(),data:data};
      window.__c1NewsTicker=Array.isArray(data.ticker)?data.ticker:[];
      return data;
    }).finally(function(){delete pkgPromise[edition];});
  return pkgPromise[edition];
}
var css=document.createElement("style");css.id="c1-news-20261217l";css.textContent=[
".tv-hourly-news-magazine{padding:2.6cqw 3.4cqw 6.4cqw!important;background:linear-gradient(180deg,rgba(4,8,20,.42),rgba(4,8,20,.18) 42%,rgba(4,8,20,.62))!important}",
".tv-hourly-news-magazine .magazine-top-bar{background:linear-gradient(90deg,rgba(190,10,55,.94),rgba(10,16,38,.92) 46%,rgba(8,47,86,.90));border:.14cqw solid rgba(255,255,255,.35);border-radius:.8cqw;padding:.75cqw 1.2cqw;box-shadow:0 .7cqw 2cqw rgba(0,0,0,.55)}",
".tv-hourly-news-magazine #mag-main-title-txt{font-size:clamp(1rem,1.7cqw,1.7rem)!important;letter-spacing:.04em;text-transform:uppercase}",
".tv-hourly-news-magazine .magazine-body-grid{background:linear-gradient(135deg,rgba(5,10,28,.88),rgba(12,22,52,.82));border:.14cqw solid rgba(255,255,255,.28);border-left:.45cqw solid #ff1155;border-radius:1cqw;padding:1.4cqw 1.6cqw;box-shadow:0 1cqw 3cqw rgba(0,0,0,.6);margin-top:1cqw}",
".tv-hourly-news-magazine .mag-image-wrap{border:.16cqw solid rgba(255,255,255,.55)!important;border-radius:.7cqw!important}",
".tv-hourly-news-magazine .mag-headline{font-size:clamp(1.25rem,2.15cqw,2.1rem)!important}",
".tv-hourly-news-magazine .mag-description{font-size:clamp(.92rem,1.35cqw,1.25rem)!important}",
".tv-hourly-news-magazine .mag-cat-tag{background:#ff1155;color:#fff!important;padding:.22cqw .7cqw;border-radius:.35cqw}",
".tv-hourly-news-magazine .mag-weather-dashboard{background:linear-gradient(135deg,rgba(5,10,28,.90),rgba(8,47,86,.86));border:.14cqw solid rgba(255,255,255,.28);border-radius:1cqw;padding:1.2cqw 1.4cqw!important;margin-top:1cqw}",
".c1-news-chrome{position:absolute;left:3.4cqw;right:3.4cqw;bottom:1.5cqw;z-index:5;pointer-events:none;font-family:'Outfit',sans-serif}",
".c1-news-lower{display:flex;align-items:stretch;gap:.7cqw;margin-bottom:.55cqw}",
".c1-news-live{background:#ff1155;color:#fff;font-weight:900;letter-spacing:.08em;padding:.55cqw .9cqw;border-radius:.45cqw;font-size:clamp(.72rem,1cqw,1rem);display:flex;align-items:center}",
".c1-news-clock{background:rgba(5,10,28,.92);color:#fff;font-family:'JetBrains Mono',monospace;font-weight:900;padding:.55cqw .9cqw;border-radius:.45cqw;font-size:clamp(.78rem,1.1cqw,1.1rem);display:flex;align-items:center}",
".c1-news-next{flex:1;background:rgba(5,10,28,.88);color:#e2e8f0;border-left:.35cqw solid #38bdf8;border-radius:.45cqw;padding:.5cqw .9cqw;font-size:clamp(.72rem,1cqw,1rem);font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center}",
".c1-news-ticker{background:rgba(3,6,18,.94);border-top:.22cqw solid #ff1155;color:#fff;border-radius:.45cqw;overflow:hidden;white-space:nowrap;padding:.55cqw .9cqw;font-size:clamp(.74rem,1.05cqw,1.05rem);font-weight:700;contain:layout paint}",
".c1-news-ticker span{display:inline-block;padding-left:100%;animation:c1NewsTicker 55s linear infinite;will-change:transform;backface-visibility:hidden}",
"@keyframes c1NewsTicker{from{transform:translate3d(0,0,0)}to{transform:translate3d(-100%,0,0)}}",
".tv-hourly-news-magazine:not(.active) .c1-news-ticker span{animation-play-state:paused}",
"html.c1-lite .c1-news-ticker span,body.eco-lite-mode .c1-news-ticker span,body.c1-eco .c1-news-ticker span{animation:none;padding-left:0;display:block;overflow:hidden;text-overflow:ellipsis;will-change:auto}",
".c1-news-progress{height:.32cqw;background:rgba(255,255,255,.22);border-radius:1cqw;overflow:hidden;margin-top:.5cqw}",
".c1-news-progress i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#ff1155,#f59e0b);transform:scaleX(0);transform-origin:left;transition:transform 1s linear;will-change:transform}",

"@media (max-width:700px){.tv-hourly-news-magazine{padding:3cqw 3cqw 18cqw!important}.c1-news-chrome{left:3cqw;right:3cqw}}"
].join("\n");
(document.head||document.documentElement).appendChild(css);
function ensureChrome(mag){
  var chrome=mag.querySelector(".c1-news-chrome");
  if(chrome)return chrome;
  chrome=document.createElement("div");chrome.className="c1-news-chrome";
  chrome.innerHTML='<div class="c1-news-lower"><div class="c1-news-live">● CHERRY1 HÍRADÓ</div>'+
    '<div class="c1-news-clock">--:--:--</div><div class="c1-news-next">Friss hírek, időjárás és közlekedés</div></div>'+
    '<div class="c1-news-ticker"><span></span></div><div class="c1-news-progress"><i></i></div>';
  mag.appendChild(chrome);return chrome;
}
function pad(n){return String(n).padStart(2,"0");}
function tick(){
  var mag=document.getElementById("tv-hourly-news-magazine");
  if(!mag)return;
  if(!mag.classList.contains("active"))return;
  var chrome=ensureChrome(mag);
  var now=window.__c1BpNow?window.__c1BpNow():new Date();
  var clock=chrome.querySelector(".c1-news-clock");
  if(clock)clock.textContent=pad(now.getHours())+":"+pad(now.getMinutes())+":"+pad(now.getSeconds());
  var title=document.getElementById("mag-main-title-txt");
  var midnight=now.getHours()===0;
  if(title&&/Hírek|Éjféli|Napi/.test(title.textContent||""))
    title.textContent=midnight?"Napi összefoglaló":"Hírek röviden";
  var next=chrome.querySelector(".c1-news-next");
  if(next)next.textContent=midnight?"A nap fő hírei · időjárás · sport · gazdaság · közlekedés · 00:10-től Cherry1 Éjszaka"
    :"Friss hírek · időjárás · sport · gazdaság · közlekedés";
  var ticker=chrome.querySelector(".c1-news-ticker span");
  var ecoTicker=document.body.classList.contains("eco-lite-mode")||document.body.classList.contains("c1-eco");
  if(ticker&&ecoTicker){
    var itemsE=window.__c1NewsTicker&&window.__c1NewsTicker.length?window.__c1NewsTicker:
      ["CHERRY1 HÍRADÓ","Friss magyar hírek minden egész órában 06:00 és 23:00 között","Éjfélkor napi összefoglaló, 00:10-től Cherry1 Éjszaka"];
    var idxE=Math.floor((now.getMinutes()*60+now.getSeconds())/8)%itemsE.length;
    if(ticker.textContent!==itemsE[idxE])ticker.textContent=itemsE[idxE];
  }else if(ticker&&!ticker.textContent){
    var items=window.__c1NewsTicker&&window.__c1NewsTicker.length?window.__c1NewsTicker:
      ["CHERRY1 HÍRADÓ","Friss magyar hírek minden egész órában 06:00 és 23:00 között","Éjfélkor napi összefoglaló, 00:10-től Cherry1 Éjszaka"];
    ticker.textContent=items.join("   •   ")+"   •   ";
  }
  var bar=chrome.querySelector(".c1-news-progress i");
  if(bar){
    var dur=midnight?600:240;
    var elapsed=midnight?(now.getMinutes()*60+now.getSeconds()):((now.getMinutes()%60)*60+now.getSeconds());
    if(!midnight&&now.getMinutes()>=10)elapsed=dur;
    bar.style.transform="scaleX("+Math.min(1,Math.max(0,elapsed/dur))+")";
  }
  var card=document.getElementById("cherry-track-card");
  if(card)card.classList.remove("show","active","visible");
}
setInterval(tick,1000);
/* Elotoltes az ora elott 5 perccel, hogy az egesz orakor mar kesz package legyen. */
setInterval(function(){
  var now=window.__c1BpNow?window.__c1BpNow():new Date();
  if((now.getMinutes()===55||now.getMinutes()===57||now.getMinutes()===59)&&(now.getHours()>=5&&now.getHours()<=23))
    fetchPackage(now.getHours()===23?"midnight":"hourly").catch(function(){});
},30000);
window.CHERRY1_NEWS={fetchPackage:fetchPackage,version:"20261217l",
  hourlyDurationSec:240,midnightDurationSec:600};
})();
