// Use media elements so the same files play from GitHub Pages and file://.
// On HTTP, a Web Audio bus limits transients and smooths the gain changes.
export function makeAudio(resumeFlight) {
  const toggle = document.getElementById('sound');
  const mix=document.getElementById('mix');
  // The montage has its own clock. Muting must leave playback running.
  let reel=null, failed;
  const status=document.getElementById('reelStatus');
  function showMix(on){
    mix.setAttribute('aria-pressed',String(on));
    mix.textContent=on?'关闭声音':'开启声音';
  }
  mix.addEventListener('click',()=>{
    if(!reel)return toggle.click();
    reel.muted=!reel.muted;
    showMix(!reel.muted);
  });
  const tracks = new Map();
  let enabled = false, moving = false, context;
  let lastStage = '', lastLeg = -1, pass = -1, rising = false;
  let music = .25, wind = 0;

  function init() {
    let master;
    if (location.protocol !== 'file:' && window.AudioContext) {
      context = new AudioContext();
      master = context.createDynamicsCompressor();
      master.threshold.value = -9;
      master.ratio.value = 6;
      master.connect(context.destination);
    }
    for (const key of ['orbit','wind','pass','rise','impact','arrival','charge','crossing','breakout']) {
      const clip = new Audio('assets/audio/' + key + '.mp3?v=3');
      clip.preload = 'auto';
      clip.loop = key === 'orbit' || key === 'wind';
      const gain = context?.createGain();
      if (gain) context.createMediaElementSource(clip).connect(gain).connect(master);
      const track = { clip, live:clip.loop, level(value) {
        if (gain) gain.gain.setTargetAtTime(value, context.currentTime, .04);
        else clip.volume = value;
      }};
      track.level(key === 'orbit' ? music : 0);
      clip.onended = () => { track.live = false; };
      tracks.set(key,track);
    }
  }
  function start(track) {
    track.clip.play().catch(err => {
      if (err.name === 'AbortError') return;
      if (track === tracks.get('orbit')) {
        enabled = false;
        sync();
        toggle.querySelector('span').textContent = '声音加载失败，重试';
      }
      console.warn('Audio playback:',err.message);
    });
  }
  function sync() {
    if(reel){
      if(moving) reel.play().catch(failed);
      else reel.pause();
      return;
    }
    for (const track of tracks.values()) {
      if (enabled && moving && track.live) start(track);
      else track.clip.pause();
    }
    toggle.setAttribute('aria-pressed',String(enabled));
    showMix(enabled);
    toggle.querySelector('span').textContent = enabled ? '关闭声音' : '开启声音';
  }
  function stopCue(key) {
    const track=tracks.get(key);
    track.clip.pause();
    track.live=false;
  }
  function cue(key, volume, offset = 0, rate = 1) {
    const track = tracks.get(key);
    track.level(volume);
    track.live = true;
    track.clip.currentTime = offset;
    track.clip.playbackRate = rate;
    start(track);
  }
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    if (!tracks.size) init();
    enabled = !enabled;
    document.querySelector('#skip span').textContent='穿越虫洞';
    if (enabled) {
      context?.resume();
      resumeFlight();
      lastStage = '';
    } else {
      for (const track of tracks.values()) track.live = track.clip.loop;
      rising = false;
    }
    sync();
  });

  return {
    startReel(finish) {
      for(const track of tracks.values()) track.clip.pause();
      const clip=reel=new Audio('assets/audio/overdrive.mp3?v=1');
      failed=err=>{
        if(reel!==clip || err?.name==='AbortError')return;
        finish();
        status.textContent='《起源》音轨加载失败，请重试';
      };
      clip.onended=finish;
      clip.onerror=failed;
      clip.onwaiting=()=>{status.textContent='正在缓冲《起源》…';};
      clip.onplaying=()=>{status.textContent='';};
      status.textContent='正在加载《起源》…';
      showMix(true);
      sync();
    },
    endReel() {
      reel.onended=reel.onerror=reel.onwaiting=reel.onplaying=null;
      reel.pause();
      reel=failed=null;
      status.textContent='';
      sync();
    },
    // Follow the display clock between media samples. Some browsers report
    // the same audio timestamp for multiple frames, then jump ahead in a lump.
    reelTime(previous,dt) {
      const now=reel.currentTime;
      if(!dt || reel.seeking || !now)return now;
      if(reel.paused || reel.readyState<3)return Math.max(previous,now);
      const ahead=previous+dt;
      const error=now-ahead;
      if(Math.abs(error)>.12)return now;
      return ahead+Math.max(-dt*.08,Math.min(dt*.08,error*(1-Math.exp(-dt*6))));
    },
    preview() {
      status.textContent='';
      if (!tracks.size) toggle.click();
      for (const track of tracks.values()) {
        if (!track.clip.loop) { track.clip.pause(); track.live=false; }
      }
      lastStage='';
      rising=false;
    },
    run(on) { moving = on; sync(); },
    frame(dt,leg,lab,remaining,speed,height,forced,k,phase,manual) {
      if (!moving || !enabled) return;
      if (lastLeg !== leg.k) {
        if (lastStage === 'WARP') {
          cue(manual ? 'arrival' : 'breakout',manual ? .49 : .75);
          stopCue('crossing');
        }
        lastLeg = leg.k;
        pass = -1;
        rising = false;
      }
      if (lab !== lastStage) {
        if (lab === 'WARP' || lab === 'MAP') {
          stopCue('rise');
          stopCue('charge');
          if (lab==='MAP') cue('arrival',.36);
          else if (manual) cue('impact',.66);
          else cue('crossing',.83,phase*5.6);
        } else if (['ASTEROIDS','MOON','LOW'].includes(lab)) cue('pass',.41,0,.85);
        lastStage = lab;
      }
      // Intercept distances are measured along the same track as the camera.
      if (lab === 'RING' && pass < 0 && height < 55 && height > 0) {
        cue('pass',.63);
        pass = 0;
      }
      if (lab === 'STATION' && pass < 2 && remaining < leg.stationPasses[pass+1]+110) {
        pass++;
        cue('pass',.44,0,1.14-.09*pass);
      }
      const diving=lab==='VORTEX' && !forced;
      if (!rising && diving) {
        // Integral of 1/v(s) for the quadratic dive speed in scene.js.
        const seconds=10.2/Math.sqrt(6)*(Math.atan(Math.sqrt(6))-Math.atan(Math.sqrt(6)*(1-remaining/1020)));
        if (seconds<3.58) {
          rising=true;
          if(seconds>.24) cue('charge',.59,Math.max(0,3.57-seconds));
        }
      }
      if (!rising && (forced || (remaining<615 && (lab==='HOLE'||lab==='JUMP')))) {
        rising=true;
        cue('rise',.53,forced?2.6:0);
      }
      const dip=lab!=='WARP' && lab!=='MAP' && k>.28 && rising;
      // Let the background fall away as the lens images invert.
      const fold = lab==='WARP' && !manual && phase>.409 && phase<.516;
      const target = fold ? 0 : dip ? .012 : lab==='MAP' ? .16 : lab==='WARP' ? .13 : .255+Math.min(.1,speed*.00047);
      music+=(target-music)*Math.min(1,dt*((fold||dip)?18:2));
      wind+=(((fold||dip)?0:Math.min(.28,speed*.00056))-wind)*Math.min(1,dt*((fold||dip)?19:5));
      tracks.get('orbit').level(music);
      tracks.get('wind').level(wind);
    }
  };
}
