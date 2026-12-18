/* CHERRY1 Studio Player Engine v2
   Egyetlen media elem, egy atmenetgazda, egy utemezesi dontesi pont.
   Nincs ket-deck crossfade, parhuzamos skip timer vagy elavult play Promise-bol pause(). */
(function(global){
  "use strict";

  function createPlayerEngine(options){
    const o=options||{};
    const video=o.video;
    if(!video) throw new Error("PlayerEngine: video element missing");

    const state={
      phase:"idle", generation:0, activeIndex:-1, pendingIndex:-1, failedIndex:-1,
      activeKey:"", pendingKey:"", source:"", fallbackSource:"",
      reason:"", startedAt:0, lastProgressAt:0, lastProgressTime:0,
      lastTickAt:0, playAttempts:0, playRequestId:0, loadAttempts:0, resumeAttempts:0,
      stallReloads:0, expectedPauseUntil:0, ended:false, externalReason:"",
      error:"", isMutedFallback:false
    };
    let startTimer=null, retryTimer=null, recoveryTimer=null;
    let destroyed=false;

    function now(){return Date.now();}
    function call(name){try{if(typeof o[name]==="function")return o[name].apply(null,Array.prototype.slice.call(arguments,1));}catch(e){try{log("callback "+name+": "+(e.message||e));}catch(_){}}}
    function log(msg,level){call("onLog",String(msg),level||"info");}
    function diag(name,data,level){call("onDiagnostic",name,data||{},level||"info");}
    function getSchedule(){const s=call("getSchedule");return Array.isArray(s)?s:[];}
    function getNowSec(){const n=Number(call("getNowSec"));return Number.isFinite(n)?n:0;}
    function clipKey(clip){
      if(!clip)return "";
      return String(clip.id||clip.filename||clip.url||clip.title||"clip")+
        "|"+String(clip.url||clip.filename||"");
    }
    function getSource(clip,useFallback){
      if(!clip)return "";
      if(useFallback&&clip.fallbackUrl)return String(clip.fallbackUrl);
      const src=call("getSource",clip);
      return String(src||clip.url||clip.filename||"");
    }
    function setPhase(phase,reason){
      state.phase=phase;
      if(reason!==undefined)state.reason=String(reason||"");
      call("onState",snapshot());
    }
    function snapshot(){
      return {
        phase:state.phase,generation:state.generation,activeIndex:state.activeIndex,
        pendingIndex:state.pendingIndex,failedIndex:state.failedIndex,activeKey:state.activeKey,pendingKey:state.pendingKey,
        source:state.source,reason:state.reason,playAttempts:state.playAttempts,
        loadAttempts:state.loadAttempts,resumeAttempts:state.resumeAttempts,
        lastProgressAt:state.lastProgressAt,ended:state.ended,externalReason:state.externalReason,
        paused:Boolean(video.paused),currentTime:Number(video.currentTime||0),
        readyState:Number(video.readyState||0),networkState:Number(video.networkState||0),
        error:state.error
      };
    }
    function clearTimer(name){
      if(name==="start"&&startTimer){clearTimeout(startTimer);startTimer=null;}
      if(name==="retry"&&retryTimer){clearTimeout(retryTimer);retryTimer=null;}
      if(name==="recovery"&&recoveryTimer){clearTimeout(recoveryTimer);recoveryTimer=null;}
    }
    function clearTimers(){clearTimer("start");clearTimer("retry");clearTimer("recovery");}
    function intentionalPause(ms){
      state.expectedPauseUntil=now()+(Number(ms)||1200);
      try{video.pause();}catch(e){}
    }
    function currentGeneration(gen){return !destroyed&&gen===state.generation;}
    function getOffset(clip,requested){
      if(clip&&clip.isLiveStream)return 0;
      if(Number.isFinite(Number(requested)))return Math.max(0,Number(requested));
      return Math.max(0,getNowSec()-Number(clip&&clip.startSec||0));
    }
    function sameActive(index,key){
      return state.activeIndex===index&&state.activeKey===key&&
        state.phase!=="idle"&&state.phase!=="error"&&state.phase!=="stopped"&&
        state.phase!=="external"&&state.phase!=="paused-error"&&state.phase!=="buffer-error";
    }
    function setMediaAudio(){
      let muted=Boolean(call("getMuted",video));
      let volume=Number(call("getVolume",video));
      if(!Number.isFinite(volume))volume=0.9;
      video.muted=muted;
      video.volume=Math.max(0,Math.min(1,volume));
    }
    function cleanupPending(){
      clearTimer("start");clearTimer("retry");
    }
    function beginLoad(index,offset,reason,sourceOverride){
      const schedule=getSchedule();
      const clip=schedule[index];
      if(!clip){log("Nincs ervenyes klip a kert adasmenet-indexen.","warn");return false;}
      if(clip.isNews){
        const hour=Math.floor(Number(clip.startSec||0)/3600);
        const until=Number(clip.startSec||0)-getNowSec();
        if(Boolean(call("isNewsEnabled",hour))&&until>=0&&until<=20){
          if(Boolean(call("onNewsDue",hour)))return true;
        }
        const next=findNextMusicIndex(schedule,index);
        if(next<0){log("A kovetkezo adaselem hirdeto-blokk; varakozas a megfelelo idopontig.","info");return false;}
        index=next;return beginLoad(index,0,reason,sourceOverride);
      }
      const key=clipKey(clip);
      if(sameActive(index,key)&&!video.error){
        if(state.ended||state.phase==="holding")return true;
        const target=getOffset(clip,offset);
        const drift=Math.abs((Number(video.currentTime)||0)-target);
        const tolerance=/archive\.org\//i.test(state.source)?12:2.5;
        if(drift>tolerance&&!video.seeking&&video.readyState>=1){
          try{video.currentTime=Math.max(0,Math.min(target,Number.isFinite(video.duration)?Math.max(0,video.duration-0.5):target));}catch(e){}
          diag("player.sync.seek",{index:index,drift:Math.round(drift*100)/100,target:Math.round(target*100)/100});
        }
        if(video.paused&&state.phase==="playing")recoverPause(state.generation,"sync-paused");
        return true;
      }
      if(state.phase==="loading"||state.phase==="seeking"||state.phase==="starting"||state.phase==="verifying"){
        if(state.pendingIndex===index&&state.pendingKey===key)return true;
        if(reason!=="wall-clock"&&!String(reason||"").startsWith("manual")&&reason!=="next")return false;
      }
      cleanupPending();
      clearTimer("recovery");
      state.generation++;
      const gen=state.generation;
      state.pendingIndex=index;state.pendingKey=key;state.failedIndex=-1;state.source=sourceOverride||getSource(clip,false);
      state.fallbackSource=clip.fallbackUrl?String(clip.fallbackUrl):"";
      state.reason=String(reason||"schedule");
      state.startedAt=now();state.lastProgressAt=now();
      state.lastProgressTime=0;state.playAttempts=0;state.loadAttempts=0;
      state.resumeAttempts=0;state.stallReloads=0;state.ended=false;state.error="";
      state.externalReason="";
      state.isMutedFallback=false;
      call("onTransitionStart",index,clip,state.reason);
      setPhase("loading",state.reason);
      if(!state.source){
        failCurrent("missing-source");
        return false;
      }
      loadSource(gen,clip,getOffset(clip,offset),state.source,false);
      return true;
    }
    function loadSource(gen,clip,offset,source,isFallback){
      if(!currentGeneration(gen))return;
      clearTimer("start");
      state.loadAttempts++;
      state.source=source;
      state.reason=isFallback?"fallback-source":state.reason;
      intentionalPause(1800);
      try{
        video.preload="auto";
        video.playsInline=true;
        video.autoplay=false;
        video.playbackRate=1;
        const prepared=typeof o.prepareSource==="function"
          ? call("prepareSource",video,source,clip,{attempt:state.loadAttempts,fallback:Boolean(isFallback)})
          : false;
        if(prepared!==true){
          video.src=source;
          video.load();
        }
      }catch(e){failCurrent("source-load:"+String(e&&e.message||e));return;}
      diag("player.source.load",{index:state.pendingIndex,title:String(clip.title||"").slice(0,130),source:safeUrl(source),offset:Math.round(offset*100)/100,attempt:state.loadAttempts,fallback:Boolean(isFallback)});
      setPhase("loading",isFallback?"fallback-source":"source-load");
      state.pendingOffset=offset;
      startTimer=setTimeout(function(){
        if(!currentGeneration(gen)||state.phase==="playing"||state.phase==="holding"||state.phase==="external")return;
        retrySameSource(gen,"metadata-timeout");
      },22000);
    }
    function safeUrl(value){
      try{const u=new URL(String(value||""),global.location&&global.location.href||"https://localhost/");return u.origin+u.pathname;}catch(e){return String(value||"").slice(0,180);}
    }
    function mediaReady(gen){
      if(!currentGeneration(gen)||state.phase==="external")return;
      if(video.error){handleMediaError(gen,"media-error");return;}
      if(video.readyState<1)return;
      clearTimer("start");
      const target=Number(state.pendingOffset)||0;
      const duration=Number(video.duration);
      const clamped=Number.isFinite(duration)&&duration>1?Math.max(0,Math.min(target,duration-0.5)):target;
      if(Math.abs((Number(video.currentTime)||0)-clamped)>0.8&&!video.seeking){
        setPhase("seeking","wall-clock-offset");
        try{video.currentTime=clamped;}catch(e){startPlayback(gen);return;}
        clearTimer("retry");
        retryTimer=setTimeout(function(){
          if(!currentGeneration(gen)||state.phase==="playing")return;
          if(!video.seeking&&video.readyState>=2)startPlayback(gen);
        },3500);
      }else if(video.readyState>=2){
        startPlayback(gen);
      }else{
        setPhase("loading","waiting-canplay");
        clearTimer("start");
        startTimer=setTimeout(function(){if(currentGeneration(gen)&&state.phase!=="playing")retrySameSource(gen,"canplay-timeout");},22000);
      }
    }
    function startPlayback(gen,mutedRetry){
      if(!currentGeneration(gen)||state.phase==="external")return;
      if(state.phase==="starting"&&!mutedRetry)return;
      if(video.error){handleMediaError(gen,"media-error-before-play");return;}
      if(video.readyState<2){
        setPhase("loading","waiting-canplay");
        return;
      }
      clearTimer("retry");clearTimer("start");
      state.playAttempts++;
      const requestId=++state.playRequestId;
      const requestIsCurrent=()=>currentGeneration(gen)&&requestId===state.playRequestId;
      setPhase("starting",mutedRetry?"muted-autoplay-retry":"play-request");
      try{
        if(mutedRetry){
          video.muted=true;video.volume=0;
          video.__c1AutoplayMuted=true;state.isMutedFallback=true;
          call("onAutoplayBlocked");
        }else setMediaAudio();
        const promise=video.play();
        if(promise&&typeof promise.then==="function"){
          promise.then(function(){
            if(!requestIsCurrent())return;
            diag("player.play.promise-resolved",{index:state.pendingIndex,paused:Boolean(video.paused),currentTime:Number(video.currentTime||0)});
            if(!video.paused&&state.phase!=="playing")commitPlaying(gen);
          }).catch(function(err){
            if(!requestIsCurrent())return;
            const name=String(err&&err.name||"");
            if(name==="NotAllowedError"&&!mutedRetry){
              startPlayback(gen,true);return;
            }
            if(name==="AbortError"){
              clearTimer("retry");
              retryTimer=setTimeout(function(){
                if(currentGeneration(gen)&&state.phase!=="playing"){
                  setPhase("loading","play-abort-retry");
                  startPlayback(gen,mutedRetry);
                }
              },300);
              return;
            }
            failCurrent("play-rejected:"+name+":"+String(err&&err.message||"").slice(0,120));
          });
        }else if(!video.paused){
          commitPlaying(gen);
        }
        clearTimer("start");
        startTimer=setTimeout(function(){
          if(!currentGeneration(gen)||state.phase==="playing"||state.phase==="holding")return;
          if(video.error)handleMediaError(gen,"start-timeout-error");
          else retrySameSource(gen,"playing-timeout");
        },10000);
      }catch(e){
        if(!mutedRetry&&String(e&&e.name||"")==="NotAllowedError")startPlayback(gen,true);
        else failCurrent("play-threw:"+String(e&&e.message||e));
      }
    }
    function commitPlaying(gen){
      if(!currentGeneration(gen)||state.phase==="external"||video.paused)return;
      clearTimers();
      const index=state.pendingIndex;
      const clip=getSchedule()[index];
      if(!clip){failCurrent("schedule-changed-during-start");return;}
      const firstCommit=state.activeIndex!==index||state.activeKey!==state.pendingKey;
      state.activeIndex=index;state.activeKey=state.pendingKey;
      state.pendingIndex=-1;state.pendingKey="";
      state.ended=false;state.resumeAttempts=0;state.lastProgressAt=now();
      state.lastProgressTime=Number(video.currentTime)||0;
      if(firstCommit)state.stallReloads=0;
      state.expectedPauseUntil=0;
      setPhase("playing","verified-playing-event");
      if(firstCommit)call("onClipActivated",index,clip,state.reason,snapshot());
      call("onPlaying",clip,index);
      diag("player.clip.active",{index:index,title:String(clip.title||"").slice(0,140),currentTime:Number(video.currentTime||0),duration:Number.isFinite(video.duration)?Math.round(video.duration*10)/10:null});
    }
    function retrySameSource(gen,reason){
      if(!currentGeneration(gen)||state.phase==="external")return;
      if(state.pendingIndex<0&&state.activeIndex>=0){
        state.pendingIndex=state.activeIndex;
        state.pendingKey=state.activeKey;
        state.pendingOffset=currentOffset(getSchedule()[state.activeIndex]);
      }
      if(state.loadAttempts<2){
        const clip=getSchedule()[state.pendingIndex>=0?state.pendingIndex:state.activeIndex];
        if(!clip){failCurrent(reason);return;}
        const target=currentOffset(clip);
        log("A lejatszas nem indult stabilan; ugyanazt a klipet probalom ujra ("+reason+").","warn");
        loadSource(gen,clip,target,state.source,false);
        return;
      }
      if(state.fallbackSource&&state.source!==state.fallbackSource){
        const clip=getSchedule()[state.pendingIndex>=0?state.pendingIndex:state.activeIndex];
        if(clip){log("Az eredeti forras nem indult; ugyanennek a klipnek a tartalek forrasa jon.","warn");loadSource(gen,clip,currentOffset(clip),state.fallbackSource,true);return;}
      }
      failCurrent(reason);
    }
    function currentOffset(clip){
      if(!clip||clip.isLiveStream)return 0;
      if(state.phase==="playing"||state.phase==="holding"||state.phase==="buffering"){
        return Math.max(0,Number(video.currentTime)||0);
      }
      return Math.max(0,Number(state.pendingOffset)||0);
    }
    function handleMediaError(gen,reason){
      if(!currentGeneration(gen))return;
      retrySameSource(gen,reason||"media-error");
    }
    function sourceError(reason){
      handleMediaError(state.generation,reason||"external-source-error");
    }
    function failCurrent(reason){
      clearTimers();
      const index=state.pendingIndex>=0?state.pendingIndex:state.activeIndex;
      const clip=getSchedule()[index];
      state.error=String(reason||"playback-failed");
      state.failedIndex=index;
      state.pendingIndex=-1;state.pendingKey="";
      state.expectedPauseUntil=now()+1800;
      state.phase="error";
      state.externalReason="";
      call("onTransitionFailed",index,clip,state.error,snapshot());
      diag("player.clip.failed",{index:index,title:String(clip&&clip.title||"").slice(0,130),reason:state.error,loadAttempts:state.loadAttempts,playAttempts:state.playAttempts},"error");
    }
    function recoverPause(gen,reason){
      if(!currentGeneration(gen)||state.phase==="external"||!call("isBroadcasting"))return;
      if(!video.paused||state.resumeAttempts>=4)return;
      clearTimer("recovery");
      state.resumeAttempts++;
      setPhase("recovering",reason||"unexpected-pause");
      const delay=[300,700,1400,2600][Math.min(state.resumeAttempts-1,3)];
      recoveryTimer=setTimeout(function(){
        if(!currentGeneration(gen)||state.phase==="external"||!call("isBroadcasting"))return;
        if(!video.paused){
        clearTimer("recovery");
        state.error="";state.resumeAttempts=0;state.lastProgressAt=now();
        setPhase("playing","pause-recovered");
        call("onResume",snapshot());
        return;
      }
        try{
          setMediaAudio();
          const p=video.play();
          if(p&&typeof p.catch==="function")p.catch(function(err){
            if(!currentGeneration(gen))return;
            if(String(err&&err.name||"")==="NotAllowedError"&&!video.muted){video.muted=true;video.volume=0;video.__c1AutoplayMuted=true;call("onAutoplayBlocked");recoverPause(gen,"muted-resume");}
            else if(state.resumeAttempts<4)recoverPause(gen,"resume-rejected");
            else failPause(reason);
          });
        }catch(e){
          if(state.resumeAttempts<4)recoverPause(gen,"resume-threw");
          else failPause(reason);
        }
        clearTimer("recovery");
        recoveryTimer=setTimeout(function(){
          if(!currentGeneration(gen)||state.phase==="external")return;
          if(!video.paused){
            state.error="";state.resumeAttempts=0;state.lastProgressAt=now();
            setPhase("playing","pause-recovered");
            call("onResume",snapshot());
          }else if(state.resumeAttempts<4)recoverPause(gen,"pause-persists");
          else failPause(reason);
        },1800);
      },delay);
    }
    function failPause(reason){
      clearTimer("recovery");
      state.error="unexpected-pause:"+String(reason||"unknown");
      setPhase("paused-error",state.error);
      log("A lejatszas megallt, de a Studio nem lep at masik klipre. A jelenlegi dal helyreallitasa sikertelen; hibauzenet rogzitve.","error");
      diag("player.unexpected-pause.give-up",{index:state.activeIndex,source:safeUrl(state.source),time:Number(video.currentTime||0),resumeAttempts:state.resumeAttempts},"error");
      call("onPauseFailure",state.error,snapshot());
    }
    function onPause(){
      if(destroyed||now()<state.expectedPauseUntil||state.phase==="external"||state.phase==="loading"||state.phase==="seeking"||state.phase==="starting")return;
      if(state.phase==="playing"||state.phase==="buffering"||state.phase==="recovering"){
        diag("player.unexpected-pause",{index:state.activeIndex,time:Number(video.currentTime||0),source:safeUrl(state.source)},"warn");
        if(state.resumeAttempts<4)recoverPause(state.generation,"media-pause-event");
        else failPause("media-pause-event");
      }
    }
    function onWaiting(){
      if(state.phase==="playing"){
        state.lastProgressAt=now();
        setPhase("buffering","media-waiting");
      }
    }
    function onStalled(){
      if(state.phase==="playing"||state.phase==="buffering"){
        setPhase("buffering","media-stalled");
        if(!state.lastProgressAt)state.lastProgressAt=now();
      }
    }
    function onPlaying(){
      if(state.phase==="external"||state.phase==="idle"||state.phase==="stopped")return;
      if(state.pendingIndex>=0)commitPlaying(state.generation);
      else if(state.phase==="recovering"||state.phase==="buffering"||state.phase==="paused-error"){ 
        clearTimer("recovery");
        state.error="";
        state.resumeAttempts=0;
        state.lastProgressAt=now();
        state.lastProgressTime=Number(video.currentTime)||0;
        setPhase("playing","playback-resumed");
        call("onResume",snapshot());
      }
    }
    function onLoadedMetadata(){
      if(state.pendingIndex<0||state.phase==="external")return;
      mediaReady(state.generation);
    }
    function onCanPlay(){
      if(state.pendingIndex>=0&&state.phase==="loading")mediaReady(state.generation);
    }
    function onSeeked(){
      if(state.pendingIndex>=0&&(state.phase==="seeking"||state.phase==="loading"))startPlayback(state.generation);
    }
    function onError(){
      if(state.pendingIndex>=0||state.phase==="playing"||state.phase==="buffering"){
        handleMediaError(state.generation,"media-element-error-"+String(video.error&&video.error.code||0));
      }
    }
    function onEnded(){
      if(state.ended||state.phase==="external"||state.phase==="idle"||state.phase==="stopped"||state.phase==="error")return;
      state.ended=true;
      state.lastProgressAt=now();
      setPhase("holding","media-ended-waiting-for-schedule");
      diag("player.media.ended",{index:state.activeIndex,nowSec:Math.round(getNowSec()),slotEnd:Number((getSchedule()[state.activeIndex]||{}).endSec||0)});
      tick("ended");
    }
    function onTimeUpdate(){
      if(state.phase!=="playing"&&state.phase!=="buffering"&&state.phase!=="recovering")return;
      const t=Number(video.currentTime)||0;
      if(t>state.lastProgressTime+0.12){
        state.lastProgressTime=t;state.lastProgressAt=now();
        if(state.phase==="buffering")setPhase("playing","buffer-recovered");
      }
    }
    function pauseForExternal(reason){
      clearTimers();
      state.generation++;
      state.pendingIndex=-1;state.pendingKey="";
      state.externalReason=String(reason||"external-content");
      intentionalPause(1800);
      setPhase("external",state.externalReason);
      diag("player.external.pause",{reason:state.externalReason,index:state.activeIndex});
    }
    function stop(reason){
      clearTimers();
      state.generation++;
      state.pendingIndex=-1;state.pendingKey="";
      state.externalReason="";
      intentionalPause(1800);
      state.activeIndex=-1;state.activeKey="";
      state.ended=false;state.error="";
      setPhase("stopped",reason||"stopped");
      try{video.removeAttribute("src");video.load();}catch(e){}
    }
    function startAt(index,offset,reason){
      if(!call("isBroadcasting"))return false;
      return beginLoad(index,offset,reason||"manual");
    }
    function findNextMusicIndex(schedule,from){
      if(!schedule.length)return -1;
      for(let step=1;step<=schedule.length;step++){
        const i=(from+step)%schedule.length;
        if(schedule[i]&&!schedule[i].isNews)return i;
      }
      return -1;
    }
    function goToIndex(index,opts){
      opts=opts||{};
      const schedule=getSchedule();
      if(index===undefined||index===null||Number(index)<0)index=state.activeIndex>=0?(state.activeIndex+1)%schedule.length:findCurrentIndex(schedule);
      index=Number(index);
      if(!Number.isInteger(index)||index<0||index>=schedule.length)return false;
      const offset=opts.fromSync?opts.joinOffsetSec:(Number.isFinite(Number(opts.joinOffsetSec))?Number(opts.joinOffsetSec):0);
      return beginLoad(index,offset,opts.fromSync?"wall-clock":opts.reason||"manual");
    }
    function goNext(reason){
      const schedule=getSchedule();
      if(!schedule.length)return false;
      const from=state.pendingIndex>=0?state.pendingIndex:
        (state.phase==="error"&&state.failedIndex>=0?state.failedIndex:state.activeIndex);
      const start=from>=0?from:findCurrentIndex(schedule);
      const idx=findNextMusicIndex(schedule,start>=0?start:-1);
      if(idx<0)return false;
      return beginLoad(idx,0,reason||"next");
    }
    function findCurrentIndex(schedule){
      const sec=getNowSec();
      return schedule.findIndex(item=>sec>=Number(item.startSec||0)&&sec<Number(item.endSec||0));
    }
    function syncToWallClock(){
      if(destroyed||!call("isBroadcasting")||call("isExternalMode"))return false;
      const schedule=getSchedule();
      if(!schedule.length)return false;
      const sec=getNowSec();
      let index=findCurrentIndex(schedule);
      if(index<0){
        pauseForExternal("no-current-schedule-slot");
        call("onNoScheduleSlot",sec);
        return false;
      }
      const clip=schedule[index];
      if(clip.isNews){
        const hour=Math.floor(Number(clip.startSec||0)/3600);
        if(call("isNewsEnabled",hour)){
          if(Boolean(call("onNewsDue",hour)))return true;
        }
        const alt=schedule.findIndex(item=>!item.isNews&&Number(item.startSec||0)>=Math.floor(sec/3600)*3600&&Number(item.startSec||0)<Math.floor(sec/3600)*3600+3600);
        if(alt>=0)index=alt;
        else return false;
      }
      const target=schedule[index];
      const offset=target.isLiveStream?0:Math.max(0,sec-Number(target.startSec||0));
      diag("player.wallclock.sync",{index:index,title:String(target.title||"").slice(0,120),offset:Math.round(offset*100)/100});
      return beginLoad(index,offset,"wall-clock");
    }
    function tick(reason){
      if(destroyed||state.phase==="idle"||state.phase==="stopped"||state.phase==="error"||state.phase==="paused-error"||state.phase==="external")return;
      if(!call("isBroadcasting")||call("isExternalMode"))return;
      const n=now();
      if(n-state.lastTickAt<500)return;
      state.lastTickAt=n;
      if(state.phase==="buffering"){
        if(n-state.lastProgressAt>18000){
          if(state.stallReloads<1){
            state.stallReloads++;
            state.lastProgressAt=n;
            const clip=getSchedule()[state.activeIndex];
            const offset=currentOffset(clip);
            state.pendingIndex=state.activeIndex;state.pendingKey=state.activeKey;
            state.pendingOffset=offset;
            state.loadAttempts=0;state.startedAt=n;
            log("Hosszu pufferelest eszleltem; ugyanazt a klipet toltom ujra a jelenlegi poziciotol.","warn");
            loadSource(state.generation,clip,offset,state.source,false);
          }else{
            setPhase("buffer-error","buffer-timeout");
            call("onPauseFailure","buffer-timeout",snapshot());
          }
        }
        return;
      }
      if(state.phase!=="playing"&&state.phase!=="holding")return;
      const schedule=getSchedule();
      const cur=schedule[state.activeIndex];
      if(!cur)return;
      const next=schedule[(state.activeIndex+1)%schedule.length];
      if(!next)return;
      const wall=getNowSec();
      if(next.isNews){
        const hour=Math.floor(Number(next.startSec||0)/3600);
        const until=Number(next.startSec||0)-wall;
        if(Boolean(call("isNewsEnabled",hour))&&until>=0&&until<=20){
          if(Boolean(call("onNewsDue",hour)))return;
        }
      }
      const end=Number(cur.endSec||0);
      const duration=Number.isFinite(video.duration)&&video.duration>5?video.duration:Number(cur.duration||0);
      const remaining=duration>0?duration-(Number(video.currentTime)||0):Infinity;
      const boundary=Boolean(call("isBoundaryNext",cur,next));
      let due=false;
      if(cur.isSpecialLink||cur.isLiveStream){
        due=wall>=end-0.05;
      }else if(boundary){
        due=wall>=end-0.05;
      }else{
        const lead=Number(call("getSegueLead",duration))||0;
        due=remaining<=lead+0.1&&remaining>=-0.5&&!video.paused;
        if(state.ended&&wall>=end-0.05)due=true;
      }
      if(due&&!state.ended&&video.paused&&state.phase==="playing")return;
      if(due){
        diag("player.scheduler.advance",{from:state.activeIndex,to:(state.activeIndex+1)%schedule.length,reason:reason||"schedule",remaining:Math.round(remaining*100)/100,wall:Math.round(wall)});
        const nextIdx=(state.activeIndex+1)%schedule.length;
        if(next.isNews){
          const hour=Math.floor(Number(next.startSec||0)/3600);
          const until=Number(next.startSec||0)-wall;
          const newsEnabled=Boolean(call("isNewsEnabled",hour));
          const newsStarted=newsEnabled&&Boolean(call("onNewsDue",hour));
          if(newsStarted)return;
          const afterNews=findNextMusicIndex(schedule,nextIdx);
          if(afterNews>=0){beginLoad(afterNews,0,newsEnabled?"news-start-blocked":"news-disabled");return;}
          return;
        }
        beginLoad(nextIdx,0,"schedule");
      }
    }
    function owns(element){return element===video;}
    function destroy(){
      destroyed=true;clearTimers();
      video.removeEventListener("loadedmetadata",onLoadedMetadata);
      video.removeEventListener("canplay",onCanPlay);
      video.removeEventListener("seeked",onSeeked);
      video.removeEventListener("playing",onPlaying);
      video.removeEventListener("pause",onPause);
      video.removeEventListener("waiting",onWaiting);
      video.removeEventListener("stalled",onStalled);
      video.removeEventListener("error",onError);
      video.removeEventListener("ended",onEnded);
      video.removeEventListener("timeupdate",onTimeUpdate);
    }

    video.addEventListener("loadedmetadata",onLoadedMetadata);
    video.addEventListener("canplay",onCanPlay);
    video.addEventListener("seeked",onSeeked);
    video.addEventListener("playing",onPlaying);
    video.addEventListener("pause",onPause);
    video.addEventListener("waiting",onWaiting);
    video.addEventListener("stalled",onStalled);
    video.addEventListener("error",onError);
    video.addEventListener("ended",onEnded);
    video.addEventListener("timeupdate",onTimeUpdate);

    return {
      startAt:startAt,goToIndex:goToIndex,goNext:goNext,syncToWallClock:syncToWallClock,
      tick:tick,onTimeUpdate:onTimeUpdate,onEnded:onEnded,onSourceError:sourceError,pauseForExternal:pauseForExternal,
      stop:stop,owns:owns,destroy:destroy,snapshot:snapshot,getState:function(){return state;}
    };
  }

  global.CHERRY1PlayerEngineV2={create:createPlayerEngine,version:"2.0.0-single-owner"};
})(window);
