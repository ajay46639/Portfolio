/* ==========================================================================
   EASY PERSONALIZATION — EDIT YOUR DETAILS HERE
   Replace images in the `assets/` folder with the exact same filenames:
     - assets/logo.png      (your brand logo)
     - assets/favicon.png   (browser tab icon)
     - assets/profile.jpg   (your studio portrait)
     - assets/resume-ajay.pdf (your resume PDF)
     - assets/projects/...   (your project screenshots)
   ========================================================================== */
const SITE_CONFIG = {
  brandName: "APCREATIONZ",
  fullName: "Ajay Prajapati",
  eyebrow: "AJAY PRAJAPATI · FULL-STACK & MOBILE BUILDER",
  bio: "\"A static page can't hold a mind that keeps changing—this space is a snapshot of what gets built along the way.\"",
  locationLine: "Based in Indore, India · B.Tech CSE (Data Science)",
  resumeUrl: "assets/resume-ajay.pdf",
  formspreeUrl: "https://formspree.io/f/xzdwkqvg",
  socials: {
    github: "https://github.com/ajay46639",
    linkedin: "https://www.linkedin.com/in/ajay-prajapati-46639hp369",
    instagram: "https://www.instagram.com/justajayh/",
    email: "mailto:ajay259prajapati@gmail.com"
  }
};

/* ==========================================================================
   APCREATIONZ — Final Interactive Engine
   Features: Logo Reveal Preloader + Launch Sound, Light/Dark (Light default),
   Direct Mute, Live Project Search + Filters, Spotlight Hover, Magnetic Buttons,
   Jumping-Letter Musical Footer Wordmark, and Formspree AJAX Contact.
   ========================================================================== */

const PROJECTS = [
  {
    "id": "01",
    "title": "QuickDrop Bucket",
    "category": "Web",
    "year": "2026",
    "stack": "Next.js 15 \u00b7 TypeScript \u00b7 Supabase",
    "summary": "Ephemeral file-sharing and shared clipboard with QR buckets, per-bucket PINs, and daily auto-expiry.",
    "image": "assets/projects/quickdrop.svg",
    "liveUrl": "https://quickdrop-bucket.vercel.app",
    "repoUrl": "https://github.com/ajay46639/quickdrop-bucket"
  },
  {
    "id": "02",
    "title": "EngiView 3D",
    "category": "Web",
    "year": "2026",
    "stack": "React 18 \u00b7 Three.js \u00b7 TypeScript",
    "summary": "Interactive 3D & orthographic engineering graphics projection simulator following BIS SP:46 conventions.",
    "image": "assets/projects/engiview.svg",
    "liveUrl": "https://eg-simulator.vercel.app",
    "repoUrl": "https://github.com/ajay46639/EG-simulator"
  },
  {
    "id": "03",
    "title": "SyncWave",
    "category": "Systems",
    "year": "2026",
    "stack": "Python \u00b7 FastAPI \u00b7 WebSockets",
    "summary": "Local-network multi-device synchronized audio player with master controller and sub-second resync.",
    "image": "assets/projects/syncwave.svg",
    "liveUrl": "https:/syncwave",
    "repoUrl": "https://github.com/ajay46639/syncwave"
  },
  {
    "id": "04",
    "title": "Dots & Boxes LAN",
    "category": "Mobile",
    "year": "2026",
    "stack": "Kotlin \u00b7 Ktor \u00b7 FastAPI \u00b7 WebSockets",
    "summary": "Local Wi-Fi multiplayer strategy game with authoritative turn timers and standalone Android APK host.",
    "image": "assets/projects/dotsboxes.svg",
    "liveUrl": "https://github.com/ajay46639/dots-and-boxes-apk",
    "repoUrl": "https://github.com/ajay46639/dots-and-boxes-apk"
  },
  {
    "id": "05",
    "title": "PhotoVault",
    "category": "Mobile",
    "year": "2026",
    "stack": "Kotlin \u00b7 Jetpack Compose \u00b7 Drive API",
    "summary": "Android gallery and deduplicated backup manager consolidating media across multiple Google Drive accounts.",
    "image": "assets/projects/photovault.svg",
    "liveUrl": "https://github.com/ajay46639/photovault",
    "repoUrl": "https://github.com/ajay46639/photovault"
  },
  {
    "id": "06",
    "title": "Core REST Engine",
    "category": "Systems",
    "year": "2026",
    "stack": "Node.js \u00b7 Express 5 \u00b7 PostgreSQL",
    "summary": "Structured full-stack REST API with relational schema migrations, token auth, and query validation.",
    "image": "assets/projects/restapi.svg",
    "liveUrl": "https://github.com/ajay46639",
    "repoUrl": "https://github.com/ajay46639"
  }
];

const ICONS = {
  sun: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
  moon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  soundOn: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  soundOff: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
  arrow: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5"/></svg>',
  chevron: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6l4 4 4-4"/></svg>',
  github: '<svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0.5a7.5 7.5 0 0 0-2.37 14.62c.38.07.52-.16.52-.36v-1.28c-2.1.46-2.54-1.01-2.54-1.01-.34-.88-.84-1.11-.84-1.11-.69-.47.05-.46.05-.46.76.05 1.16.78 1.16.78.68 1.16 1.78.82 2.21.63.07-.49.26-.82.48-1.01-1.68-.19-3.44-.84-3.44-3.73 0-.82.3-1.5.78-2.02-.08-.19-.34-.96.07-2 0 0 .64-.2 2.09.78a7.2 7.2 0 0 1 3.8 0c1.45-.98 2.09-.78 2.09-.78.41 1.04.15 1.81.07 2 .49.52.78 1.2.78 2.02 0 2.9-1.77 3.54-3.45 3.72.27.23.51.69.51 1.39v2.06c0 .2.14.44.52.36A7.5 7.5 0 0 0 8 0.5Z"/></svg>'
};

/* ==========================================================================
   Audio Engine (Launch SFX + BGM Loop + UI Tactile Synth)
   ========================================================================== */
const LAUNCH_TIMING = {
  src: 'assets/sfx/launch-fx-3.mp3',
  revealMs: 1120,
  bgmDelayMs: 1450
};

const SoundFX = (() => {
  let ctx = null;
  // Audio always starts ON on every refresh (do not persist mute preference)
  let enabled = true;
  try { localStorage.removeItem('ap_final_sound'); } catch { }
  let siteLaunched = false;
  let bgmStarted = false;
  let bgmPrimed = false;
  let bgmShouldStart = false;

  const launchAudio = new Audio(LAUNCH_TIMING.src);
  launchAudio.preload = 'auto';
  launchAudio.volume = 0.30;

  const bgmAudio = new Audio('assets/sfx/bgm.mp3');
  bgmAudio.preload = 'auto';
  bgmAudio.loop = true;
  bgmAudio.volume = 0;

  const BGM_TARGET_VOL = 0.38;
  let bgmFadeRaf = null;
  let bgmDelayTimer = null;

  function ensure() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') return ctx.resume();
    return Promise.resolve();
  }

  function stopAudio(audio) {
    try {
      audio.pause();
      audio.currentTime = 0;
    } catch { }
  }

  function clearTimers() {
    if (bgmFadeRaf) {
      cancelAnimationFrame(bgmFadeRaf);
      bgmFadeRaf = null;
    }
    if (bgmDelayTimer) {
      clearTimeout(bgmDelayTimer);
      bgmDelayTimer = null;
    }
  }

  function fadeVolume(fromVol, toVol, durationMs = 1600) {
    if (bgmFadeRaf) {
      cancelAnimationFrame(bgmFadeRaf);
      bgmFadeRaf = null;
    }
    const start = performance.now();
    bgmAudio.volume = fromVol;
    function step(now) {
      if (!enabled || bgmAudio.paused || bgmAudio.muted) return;
      const p = Math.min((now - start) / durationMs, 1);
      bgmAudio.volume = fromVol + (toVol - fromVol) * p;
      if (p < 1) bgmFadeRaf = requestAnimationFrame(step);
      else bgmFadeRaf = null;
    }
    bgmFadeRaf = requestAnimationFrame(step);
  }

  function fadeInBgm(durationMs = 1600) {
    if (bgmFadeRaf) {
      cancelAnimationFrame(bgmFadeRaf);
      bgmFadeRaf = null;
    }
    if (!enabled) return;
    bgmAudio.muted = false;
    bgmAudio.volume = 0;
    bgmAudio.play().then(() => {
      bgmStarted = true;
      fadeVolume(0, BGM_TARGET_VOL, durationMs);
    }).catch(() => {
      // Silent safety net if browser still requires another tap after buffering
      const retryBgm = () => {
        if (!enabled || bgmStarted) return;
        bgmAudio.muted = false;
        bgmAudio.volume = 0;
        bgmAudio.play().then(() => {
          bgmStarted = true;
          fadeVolume(0, BGM_TARGET_VOL, 1200);
          window.removeEventListener('click', retryBgm, true);
          window.removeEventListener('touchend', retryBgm, true);
        }).catch(() => { });
      };
      window.addEventListener('click', retryBgm, { capture: true, passive: true });
      window.addEventListener('touchend', retryBgm, { capture: true, passive: true });
    });
  }

  function startBgmNow() {
    if (!enabled) return;
    if (bgmPrimed && !bgmAudio.paused) {
      try {
        if (bgmAudio.readyState >= 3 && bgmAudio.currentTime > 0.05) bgmAudio.currentTime = 0;
      } catch { }
      bgmAudio.muted = false;
      bgmStarted = true;
      fadeVolume(0, BGM_TARGET_VOL, 2200);
    } else {
      fadeInBgm(2200);
    }
  }

  function startBgmAfterLaunch(delayMs = LAUNCH_TIMING.bgmDelayMs) {
    if (bgmDelayTimer) clearTimeout(bgmDelayTimer);
    if (!enabled) return;
    bgmDelayTimer = setTimeout(() => {
      bgmDelayTimer = null;
      if (!enabled) return;
      bgmShouldStart = true;
      startBgmNow();
    }, delayMs);
  }

  function stopAllMedia() {
    clearTimers();
    bgmPrimed = false;
    bgmShouldStart = false;
    stopAudio(launchAudio);
    bgmAudio.pause();
  }

  // Called synchronously inside the ENTER click/keypress gesture to unlock WebAudio, launch SFX, and BGM
  function beginLaunch() {
    if (!enabled) return;
    try { ensure(); } catch { }
    stopAudio(launchAudio);
    launchAudio.play().catch(() => { });

    bgmShouldStart = false;
    bgmPrimed = false;
    bgmAudio.muted = true;
    bgmAudio.volume = 0;
    try {
      if (bgmAudio.currentTime > 0) bgmAudio.currentTime = 0;
    } catch { }
    bgmAudio.play().then(() => {
      if (!enabled) {
        bgmAudio.pause();
        return;
      }
      bgmPrimed = true;
      // If buffering took longer than the launch delay, fade BGM in as soon as ready
      if (bgmShouldStart) {
        startBgmNow();
      }
    }).catch(() => {
      bgmPrimed = false;
    });
  }

  function markSiteLaunched() {
    siteLaunched = true;
    startBgmAfterLaunch(LAUNCH_TIMING.bgmDelayMs);
  }

  function play(type = 'click', pitchIndex = 0) {
    if (!enabled) return;
    try {
      if (type === 'send') {
        ensure().then(() => {
          if (!enabled || !ctx || ctx.state !== 'running') return;
          const now = ctx.currentTime;
          // Crisp airy pop followed by a clean 4-note ascending chime
          const pop = ctx.createOscillator();
          const popGain = ctx.createGain();
          pop.type = 'sine';
          pop.frequency.setValueAtTime(420, now);
          pop.frequency.exponentialRampToValueAtTime(880, now + 0.065);
          popGain.gain.setValueAtTime(0.0001, now);
          popGain.gain.linearRampToValueAtTime(0.045, now + 0.012);
          popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
          pop.connect(popGain);
          popGain.connect(ctx.destination);
          pop.start(now);
          pop.stop(now + 0.09);

          const notes = [523.25, 659.25, 783.99, 1046.5];
          notes.forEach((freq, idx) => {
            const t = now + 0.04 + idx * 0.065;
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = 'sine';
            o.frequency.setValueAtTime(freq, t);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.linearRampToValueAtTime(idx === notes.length - 1 ? 0.048 : 0.056, t + 0.015);
            g.gain.exponentialRampToValueAtTime(0.0001, t + 0.44);
            o.connect(g);
            g.connect(ctx.destination);
            o.start(t);
            o.stop(t + 0.46);
          });
        }).catch(() => {
          // Silent safety net if browser still requires another tap after buffering
          const retryBgm = () => {
            if (!enabled || bgmStarted) return;
            bgmAudio.muted = false;
            bgmAudio.volume = 0;
            bgmAudio.play().then(() => {
              bgmStarted = true;
              fadeVolume(0, BGM_TARGET_VOL, 1200);
              window.removeEventListener('click', retryBgm, true);
              window.removeEventListener('touchend', retryBgm, true);
            }).catch(() => { });
          };
          window.addEventListener('click', retryBgm, { capture: true, passive: true });
          window.addEventListener('touchend', retryBgm, { capture: true, passive: true });
        });
        return;
      }

      ensure();
      if (!ctx || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'note') {
        const scale = [392.0, 440.0, 493.88, 523.25, 587.33, 659.25, 783.99, 880.0];
        const f = scale[pitchIndex % scale.length];
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === 'hover') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(540, now);
        osc.frequency.exponentialRampToValueAtTime(740, now + 0.04);
        gain.gain.setValueAtTime(0.024, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.055);
      } else if (type === 'drawerOpen') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(380, now);
        osc.frequency.exponentialRampToValueAtTime(620, now + 0.08);
        gain.gain.setValueAtTime(0.042, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.11);
      } else if (type === 'drawerClose') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(480, now);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.07);
        gain.gain.setValueAtTime(0.036, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
        osc.start(now);
        osc.stop(now + 0.09);
      } else if (type === 'success') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.14);
        gain.gain.setValueAtTime(0.055, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.045);
        gain.gain.setValueAtTime(0.045, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
        osc.start(now);
        osc.stop(now + 0.06);
      }
    } catch { }
  }

  return {
    play,
    beginLaunch,
    markSiteLaunched,
    isEnabled: () => enabled,
    setEnabled: (val) => {
      enabled = Boolean(val);
      if (enabled) {
        play('success');
        if (siteLaunched) fadeInBgm(900);
      } else {
        stopAllMedia();
      }
    },
    replayLaunch: () => {
      if (!enabled) return;
      stopAudio(launchAudio);
      launchAudio.play().catch(() => { });
    }
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  // Apply SITE_CONFIG automatically so editing one object updates the whole site
  const setTxt = (sel, val) => { const el = document.querySelector(sel); if (el && val) el.textContent = val; };
  const setHref = (sel, val) => { const el = document.querySelector(sel); if (el && val) el.href = val; };
  setTxt('.brand-text', SITE_CONFIG.brandName);
  setTxt('.hero-sub', SITE_CONFIG.bio);
  document.querySelectorAll('a[href="assets/resume-ajay.pdf"], a[href="assets/resume.pdf"]').forEach(a => a.href = SITE_CONFIG.resumeUrl);
  const cForm = document.getElementById('contactForm');
  if (cForm) cForm.action = SITE_CONFIG.formspreeUrl;
  setHref('a[aria-label="GitHub"]', SITE_CONFIG.socials.github);
  setHref('a[aria-label="LinkedIn"]', SITE_CONFIG.socials.linkedin);
  setHref('a[aria-label="Instagram"]', SITE_CONFIG.socials.instagram);
  setHref('a[aria-label="Email"]', SITE_CONFIG.socials.email);

  /* ------------------------------------------------------------------------
     1. Preloader Curtain (Click Anywhere or Press Any Key -> Synced SFX + BGM)
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  const enterSiteBtn = document.getElementById('enterSiteBtn');
  let launched = false;

  function triggerSiteLaunch() {
    if (launched) return;
    launched = true;
    window.removeEventListener('keydown', onAnyKeyLaunch);

    SoundFX.beginLaunch();

    if (preloader) {
      preloader.style.setProperty('--load-dur', `${LAUNCH_TIMING.revealMs}ms`);
      preloader.classList.add('is-launching');
    }

    setTimeout(() => {
      if (preloader) {
        preloader.classList.add('is-done');
        preloader.setAttribute('aria-hidden', 'true');
      }
      document.body.classList.add('site-ready');
      SoundFX.markSiteLaunched();
    }, LAUNCH_TIMING.revealMs);
  }

  enterSiteBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    triggerSiteLaunch();
  });
  preloader?.addEventListener('click', triggerSiteLaunch);

  function onAnyKeyLaunch(e) {
    if (launched) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (['Shift', 'Control', 'Alt', 'Meta', 'Tab', 'Escape'].includes(e.key)) return;
    e.preventDefault();
    triggerSiteLaunch();
  }
  window.addEventListener('keydown', onAnyKeyLaunch);

  document.getElementById('brandHome')?.addEventListener('click', () => {
    SoundFX.replayLaunch();
  });

  /* ------------------------------------------------------------------------
     2. Theme (Light Default / Dark) & Direct Mute
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('themeToggle');
  const themeIconSlot = document.getElementById('themeIconSlot');
  const soundToggle = document.getElementById('soundToggle');
  const soundIconSlot = document.getElementById('soundIconSlot');

  function applyTheme(mode) {
    const t = mode === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('ap_final_theme', t);
    themeIconSlot.innerHTML = t === 'dark' ? ICONS.sun : ICONS.moon;
  }

  function syncSoundUI() {
    const on = SoundFX.isEnabled();
    soundIconSlot.innerHTML = on ? ICONS.soundOn : ICONS.soundOff;
    soundToggle.classList.toggle('is-active', on);
    soundToggle.title = on ? 'Sound FX: On (click to mute)' : 'Sound FX: Muted (click to unmute)';
  }

  try { localStorage.removeItem('ap_final_cursor'); } catch { }
  applyTheme(localStorage.getItem('ap_final_theme') || 'light');
  syncSoundUI();

  themeToggle.addEventListener('click', () => {
    SoundFX.play('click');
    const cur = document.documentElement.getAttribute('data-theme');
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  });

  soundToggle.addEventListener('click', () => {
    SoundFX.setEnabled(!SoundFX.isEnabled());
    syncSoundUI();
  });

  /* ------------------------------------------------------------------------
     3. Hero Portrait Subtle Cursor Parallax
     ------------------------------------------------------------------------ */
  const heroImg = document.querySelector('.hero-portrait-img');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let targetPx = 0, targetPy = 0, currPx = 0, currPy = 0;

  window.addEventListener('mousemove', (e) => {
    if (heroImg && !prefersReducedMotion && window.scrollY < 700) {
      targetPx = (e.clientX / window.innerWidth - 0.5) * -14;
      targetPy = (e.clientY / window.innerHeight - 0.5) * -10;
    } else {
      targetPx = 0;
      targetPy = 0;
    }
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    targetPx = 0;
    targetPy = 0;
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY >= 700) {
      targetPx = 0;
      targetPy = 0;
    }
  }, { passive: true });

  let lastFrameTime = performance.now();
  (function tickHeroPortrait(now) {
    const dt = Math.min(Math.max((now - lastFrameTime) / 1000, 0), 0.05);
    lastFrameTime = now;

    if (heroImg && !prefersReducedMotion) {
      if (window.matchMedia('(max-width: 860px)').matches) {
        if (heroImg.style.transform) heroImg.style.transform = '';
      } else {
        const imgEase = 1 - Math.exp(-dt * 2.2);
        const dx = targetPx - currPx;
        const dy = targetPy - currPy;
        if (Math.abs(dx) > 0.005 || Math.abs(dy) > 0.005) {
          currPx += dx * imgEase;
          currPy += dy * imgEase;
          heroImg.style.transform = `scale(1.05) translate3d(${currPx.toFixed(3)}px, ${currPy.toFixed(3)}px, 0)`;
        } else if (currPx !== targetPx || currPy !== targetPy) {
          currPx = targetPx;
          currPy = targetPy;
          heroImg.style.transform = `scale(1.05) translate3d(${currPx.toFixed(3)}px, ${currPy.toFixed(3)}px, 0)`;
        }
      }
    }

    requestAnimationFrame(tickHeroPortrait);
  })(lastFrameTime);

  /* ------------------------------------------------------------------------
     3b. Hero Dot-Matrix Minimal Auto Plane Wave + Cursor Interaction
     ------------------------------------------------------------------------ */
  const dotMatrixWrap = document.querySelector('.hero-dot-matrix');
  const dotCanvas = document.getElementById('heroDotsCanvas');
  if (dotMatrixWrap && dotCanvas) {
    const dctx = dotCanvas.getContext('2d');
    const heroEl = document.querySelector('.ribbon-hero');
    if (dctx && heroEl) {
      dotMatrixWrap.classList.add('has-dot-canvas');

      let cw = 0;
      let ch = 0;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      let heroVisible = true;
      let pointerActive = false;
      let pointerStrength = 0;
      let targetMx = -999;
      let targetMy = -999;
      let currMx = -999;
      let currMy = -999;
      let avoidBoxes = [];

      const updateAvoidBoxes = (wrapRect) => {
        const padX = 24;
        const padY = 18;
        avoidBoxes = [];
        heroEl.querySelectorAll('.line-mask').forEach((maskEl) => {
          const mr = maskEl.getBoundingClientRect();
          const riseEl = maskEl.querySelector('.line-rise');
          const lr = riseEl ? riseEl.getBoundingClientRect() : mr;
          if (mr.height <= 0 || lr.width <= 0) return;
          avoidBoxes.push({
            left: mr.left - wrapRect.left - padX,
            top: mr.top - wrapRect.top - padY,
            right: mr.left + lr.width - wrapRect.left + padX,
            bottom: mr.bottom - wrapRect.top + padY
          });
        });
        heroEl.querySelectorAll('.hero-sub, .hero-actions > a').forEach((el) => {
          const er = el.getBoundingClientRect();
          if (er.width <= 0 || er.height <= 0) return;
          avoidBoxes.push({
            left: er.left - wrapRect.left - padX,
            top: er.top - wrapRect.top - padY,
            right: er.right - wrapRect.left + padX,
            bottom: er.bottom - wrapRect.top + padY
          });
        });
      };

      const sizeDotCanvas = () => {
        const rect = dotMatrixWrap.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cw = Math.max(1, rect.width);
        ch = Math.max(1, rect.height);
        dotCanvas.width = Math.round(cw * dpr);
        dotCanvas.height = Math.round(ch * dpr);
        updateAvoidBoxes(rect);
      };

      sizeDotCanvas();
      window.addEventListener('resize', sizeDotCanvas, { passive: true });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(sizeDotCanvas);
      }
      if (typeof ResizeObserver === 'function') {
        new ResizeObserver(sizeDotCanvas).observe(dotMatrixWrap);
        const heroCopyEl = heroEl.querySelector('.hero-copy');
        if (heroCopyEl) new ResizeObserver(sizeDotCanvas).observe(heroCopyEl);
      }

      const updatePointer = (clientX, clientY) => {
        const r = dotMatrixWrap.getBoundingClientRect();
        const lx = clientX - r.left;
        const ly = clientY - r.top;
        if (lx >= -100 && lx <= r.width + 120 && ly >= -90 && ly <= r.height + 90) {
          if (!pointerActive) {
            currMx = lx;
            currMy = ly;
          }
          targetMx = lx;
          targetMy = ly;
          pointerActive = true;
        } else {
          pointerActive = false;
        }
      };

      heroEl.addEventListener('mousemove', (e) => updatePointer(e.clientX, e.clientY), { passive: true });
      heroEl.addEventListener('mouseleave', () => { pointerActive = false; }, { passive: true });
      heroEl.addEventListener('touchmove', (e) => {
        if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      heroEl.addEventListener('touchend', () => { pointerActive = false; }, { passive: true });

      const heroVisObs = new IntersectionObserver((entries) => {
        heroVisible = entries[0] ? entries[0].isIntersecting : true;
      }, { threshold: 0.02 });
      heroVisObs.observe(heroEl);

      const spacing = 18;
      const influenceRadius = 115;
      const feather = 44;
      const startTime = performance.now();

      (function renderDotWave(now) {
        if (heroVisible && !document.hidden) {
          const t = (now - startTime) * 0.001;
          pointerStrength += ((pointerActive ? 1 : 0) - pointerStrength) * 0.1;
          currMx += (targetMx - currMx) * 0.16;
          currMy += (targetMy - currMy) * 0.16;

          const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
          const baseInk = isDark ? [244, 245, 248] : [17, 17, 20];
          const accentRgb = isDark ? [46, 139, 255] : [0, 102, 255];
          const isMobileHero = window.innerWidth <= 860;

          dctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          dctx.clearRect(0, 0, cw, ch);

          const cols = Math.floor((cw - 8) / spacing) + 1;
          const rows = Math.floor((ch - 8) / spacing) + 1;

          for (let r = 0; r < rows; r++) {
            const by = 10 + r * spacing;
            for (let c = 0; c < cols; c++) {
              const bx = 10 + c * spacing;

              let clearMask = 1;
              for (let b = 0; b < avoidBoxes.length; b++) {
                const box = avoidBoxes[b];
                const dxB = bx < box.left ? box.left - bx : (bx > box.right ? bx - box.right : 0);
                const dyB = by < box.top ? box.top - by : (by > box.bottom ? by - box.bottom : 0);
                const distB = Math.hypot(dxB, dyB);
                if (distB < feather) {
                  const u = distB / feather;
                  const f = u * u * (3 - 2 * u);
                  if (f < clearMask) clearMask = f;
                }
                if (clearMask <= 0.01) break;
              }
              if (clearMask <= 0.01) continue;

              if (isMobileHero) {
                const yRatio = by / ch;
                const edgeFade = Math.min(1, yRatio / 0.16) * Math.min(1, (1 - yRatio) / 0.24);
                clearMask *= Math.max(0, edgeFade);
                if (clearMask <= 0.01) continue;
              }

              const primary = Math.sin(c * 0.42 + r * 0.28 - t * 2.0);
              const secondary = Math.cos(c * 0.22 - r * 0.36 - t * 1.3);
              const wave = primary * 0.72 + secondary * 0.28;

              let dx = wave * 1.35;
              let dy = wave * 2.15;
              let hoverBoost = 0;

              if (pointerStrength > 0.01) {
                const vx = bx - currMx;
                const vy = by - currMy;
                const dist = Math.hypot(vx, vy);
                if (dist < influenceRadius && dist > 0.001) {
                  const falloff = Math.pow(1 - dist / influenceRadius, 2) * pointerStrength;
                  const ripple = Math.sin(dist * 0.12 - t * 5.2) * 0.35 + 1;
                  dx += (vx / dist) * falloff * 6.2 * ripple;
                  dy += (vy / dist) * falloff * 6.2 * ripple;
                  hoverBoost = falloff;
                }
              }

              const crest = (wave + 1) * 0.5;
              const radius = 1.2 + crest * 0.5 + hoverBoost * 1.05;
              const alpha = ((isDark ? 0.11 : 0.09) + crest * 0.11 + hoverBoost * 0.48) * clearMask;
              const mix = Math.min(1, crest * 0.28 + hoverBoost * 0.92);

              const red = Math.round(baseInk[0] + (accentRgb[0] - baseInk[0]) * mix);
              const green = Math.round(baseInk[1] + (accentRgb[1] - baseInk[1]) * mix);
              const blue = Math.round(baseInk[2] + (accentRgb[2] - baseInk[2]) * mix);

              dctx.beginPath();
              dctx.arc(bx + dx, by + dy, radius, 0, Math.PI * 2);
              dctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha.toFixed(3)})`;
              dctx.fill();
            }
          }
        }
        requestAnimationFrame(renderDotWave);
      })(startTime);
    }
  }

  /* ------------------------------------------------------------------------
     4. Magnetic Hover Effect on Buttons & Social Tiles
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 860) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
    el.addEventListener('mouseenter', () => SoundFX.play('hover'));
  });

  /* ------------------------------------------------------------------------
     5. Projects Showcase: Live Keyword Search + Limit/More + Mobile Drawers
     ------------------------------------------------------------------------ */
  const grid = document.getElementById('projectsGrid');
  const moreWrap = document.getElementById('projectsMoreWrap');
  const searchInput = document.getElementById('projectSearch');
  const clearBtn = document.getElementById('clearSearch');
  const searchMeta = document.getElementById('searchMeta');
  const mobileProjectsMQ = window.matchMedia('(max-width: 640px)');

  let activeProjects = PROJECTS.slice();
  let showAllProjects = false;
  let openProjectKey = null;
  let lastDrawerOpenAt = 0;

  function escapeProjectHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderMoreButton(totalCount, limit) {
    if (!moreWrap) return;
    moreWrap.innerHTML = '';
    if (totalCount <= limit) return;

    const remaining = totalCount - limit;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'projectsMoreBtn';
    btn.className = `projects-more-btn${showAllProjects ? ' is-expanded' : ''}`;
    btn.innerHTML = `
      <span>${showAllProjects ? 'Show Less' : `More Projects (${remaining})`}</span>
      ${ICONS.chevron}
    `;
    btn.addEventListener('click', () => {
      SoundFX.play('click');
      showAllProjects = !showAllProjects;
      renderProjects();
    });
    moreWrap.appendChild(btn);
  }

  function renderProjects() {
    const q = searchInput.value.trim().toLowerCase();
    clearBtn.classList.toggle('show', q.length > 0);

    const filtered = activeProjects.filter(p => {
      return !q || `${p.title} ${p.category} ${p.stack} ${p.summary} ${p.year}`.toLowerCase().includes(q);
    });

    const isMobile = mobileProjectsMQ.matches;
    const limit = isMobile ? 4 : 6;
    const visible = (q || showAllProjects) ? filtered : filtered.slice(0, limit);

    if (q) {
      searchMeta.textContent = `Showing ${filtered.length} of ${activeProjects.length} matching "${searchInput.value.trim()}"`;
    } else if (filtered.length > limit && !showAllProjects) {
      searchMeta.textContent = `Showing ${visible.length} of ${filtered.length} projects`;
    } else {
      searchMeta.textContent = `Showing ${filtered.length} project${filtered.length === 1 ? '' : 's'}`;
    }

    grid.innerHTML = '';
    if (!filtered.length) {
      grid.innerHTML = '<div class="empty-state">No projects matched your search. Try keywords like <strong>React</strong>, <strong>Kotlin</strong>, <strong>FastAPI</strong>, or clear the search.</div>';
      if (moreWrap) moreWrap.innerHTML = '';
      return;
    }

    visible.forEach((p, idx) => {
      const displayId = p.id || String(idx + 1).padStart(2, '0');
      const projectKey = `${displayId}-${p.title}`;
      const isOpen = isMobile && openProjectKey === projectKey;

      const card = document.createElement('article');
      card.className = `spot-card${isOpen ? ' is-open' : ''}`;
      card.style.animationDelay = `${Math.min(idx, 6) * 55}ms`;
      card.innerHTML = `
        <div class="spot-drawer-head" role="button" tabindex="0" aria-expanded="${isOpen ? 'true' : 'false'}">
          <div class="spot-drawer-top">
            <span class="spot-drawer-title-badge">
              <span class="spot-drawer-id">${escapeProjectHtml(displayId)}</span>
              <h3>${escapeProjectHtml(p.title)}</h3>
            </span>
            <span class="spot-drawer-chevron" aria-hidden="true">${ICONS.chevron}</span>
          </div>
          <p class="spot-drawer-preview">${escapeProjectHtml(p.summary)}</p>
        </div>
        <div class="spot-drawer-panel">
          <div class="spot-drawer-inner">
            <div class="spot-img">
              <img src="${escapeProjectHtml(p.image || 'assets/projects/quickdrop.svg')}" alt="${escapeProjectHtml(p.title)}" loading="lazy" />
            </div>
            <div class="spot-body">
              <div>
                <h3 class="spot-desktop-title">${escapeProjectHtml(p.title)}</h3>
                <p>${escapeProjectHtml(p.summary)}</p>
                <div class="spot-stack">${escapeProjectHtml(p.stack)}</div>
              </div>
              <div class="spot-links">
                ${p.liveUrl ? `<a class="live" href="${escapeProjectHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Live ${ICONS.arrow}</a>` : ''}
                ${p.repoUrl ? `<a href="${escapeProjectHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.github} GitHub</a>` : ''}
              </div>
            </div>
          </div>
        </div>
      `;

      const drawerHead = card.querySelector('.spot-drawer-head');
      const toggleDrawer = () => {
        if (!mobileProjectsMQ.matches) return;
        const willOpen = !card.classList.contains('is-open');
        grid.querySelectorAll('.spot-card.is-open').forEach(other => {
          if (other !== card) {
            other.classList.remove('is-open');
            other.querySelector('.spot-drawer-head')?.setAttribute('aria-expanded', 'false');
          }
        });
        card.classList.toggle('is-open', willOpen);
        drawerHead?.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        openProjectKey = willOpen ? projectKey : null;
        SoundFX.play(willOpen ? 'drawerOpen' : 'drawerClose');
        if (willOpen) {
          lastDrawerOpenAt = performance.now();
          setTimeout(() => {
            const top = card.getBoundingClientRect().top;
            if (top < 74 || top > window.innerHeight * 0.65) {
              smoothScrollTo(card.getBoundingClientRect().top + window.scrollY - 80);
            }
          }, 180);
        }
      };

      drawerHead?.addEventListener('click', toggleDrawer);
      drawerHead?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleDrawer();
        }
      });

      card.querySelectorAll('.spot-links a').forEach(a => {
        a.addEventListener('click', () => SoundFX.play('click'));
      });

      card.addEventListener('animationend', () => {
        card.classList.add('is-revealed');
      }, { once: true });

      card.addEventListener('mousemove', (e) => {
        if (mobileProjectsMQ.matches) return;
        const r = card.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        const nx = (px / r.width) - 0.5;
        const ny = (py / r.height) - 0.5;
        card.style.setProperty('--mx', `${px}px`);
        card.style.setProperty('--my', `${py}px`);
        card.style.setProperty('--rx', `${(-ny * 5.5).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(nx * 6.5).toFixed(2)}deg`);
      });
      card.addEventListener('mouseenter', () => {
        if (!mobileProjectsMQ.matches) SoundFX.play('hover');
      });
      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
      grid.appendChild(card);
    });

    if (q) {
      if (moreWrap) moreWrap.innerHTML = '';
    } else {
      renderMoreButton(filtered.length, limit);
    }
  }

  window.__AP_SET_PROJECTS__ = (list) => {
    if (!Array.isArray(list)) return;
    activeProjects = list;
    renderProjects();
  };

  mobileProjectsMQ.addEventListener('change', () => {
    if (!mobileProjectsMQ.matches) openProjectKey = null;
    renderProjects();
  });

  window.addEventListener('scroll', () => {
    if (!mobileProjectsMQ.matches || !openProjectKey) return;
    if (performance.now() - lastDrawerOpenAt < 600) return;
    const openCard = grid.querySelector('.spot-card.is-open');
    if (!openCard) return;
    const r = openCard.getBoundingClientRect();
    if (r.bottom < 74 || r.top > window.innerHeight - 16) {
      openCard.classList.remove('is-open');
      openCard.querySelector('.spot-drawer-head')?.setAttribute('aria-expanded', 'false');
      openProjectKey = null;
    }
  }, { passive: true });

  searchInput.addEventListener('input', renderProjects);
  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    SoundFX.play('click');
    renderProjects();
    searchInput.focus();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      e.preventDefault();
      searchInput.focus();
      SoundFX.play('click');
    }
  });

  renderProjects();

  /* ------------------------------------------------------------------------
     6. Deckerj-Style Jumping Letter Footer Wordmark (Musical Spring Physics)
     ------------------------------------------------------------------------ */
  const wordmark = document.getElementById('jumpWordmark');
  const displayName = SITE_CONFIG.fullName;
  const popColors = ['#B8FF2C', '#FFE600', '#70F3FF', '#FF9CEE', '#B8FF2C', '#FFD166'];
  let noteIdx = 0;

  [...displayName].forEach((ch, idx) => {
    const span = document.createElement('span');
    if (ch === ' ') {
      span.className = 'jump-char is-space';
      span.innerHTML = '&nbsp;';
    } else {
      span.className = 'jump-char';
      span.textContent = ch;
      const rot = (idx % 2 === 0 ? -7 : 7);
      span.style.setProperty('--rot', `${rot}deg`);
      span.style.setProperty('--pop', popColors[idx % popColors.length]);

      const triggerJump = () => {
        span.classList.add('is-jumping');
        SoundFX.play('note', noteIdx++);
        clearTimeout(span._t);
        span._t = setTimeout(() => span.classList.remove('is-jumping'), 460);
      };
      span.addEventListener('mouseenter', triggerJump);
      span.addEventListener('touchstart', triggerJump, { passive: true });
    }
    wordmark.appendChild(span);
  });

  // Mobile-only: play automatic jumping wave when footer scrolls into view
  if (wordmark && 'IntersectionObserver' in window) {
    let lastWaveAt = 0;
    const playWordmarkWave = () => {
      if (!mobileProjectsMQ.matches) return;
      const now = performance.now();
      if (now - lastWaveAt < 2800) return;
      lastWaveAt = now;
      const letters = wordmark.querySelectorAll('.jump-char:not(.is-space)');
      letters.forEach((span, idx) => {
        setTimeout(() => {
          span.classList.add('is-jumping');
          clearTimeout(span._t);
          span._t = setTimeout(() => span.classList.remove('is-jumping'), 460);
        }, idx * 70);
      });
    };
    const wordmarkObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) playWordmarkWave();
      });
    }, { threshold: 0.35 });
    wordmarkObs.observe(wordmark);
  }

  /* ------------------------------------------------------------------------
     7. Smooth Anchor Scroll, Scroll Progress, Back-to-Top & Formspree Submit
     ------------------------------------------------------------------------ */
  let scrollRaf = null;
  function cancelSmoothScroll() {
    if (scrollRaf) {
      cancelAnimationFrame(scrollRaf);
      scrollRaf = null;
    }
  }
  window.addEventListener('wheel', cancelSmoothScroll, { passive: true });
  window.addEventListener('touchstart', cancelSmoothScroll, { passive: true });

  function smoothScrollTo(targetY) {
    cancelSmoothScroll();
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const dest = Math.max(0, Math.min(targetY, maxScroll));
    const start = window.scrollY;
    const dist = dest - start;
    if (Math.abs(dist) < 2) return;
    if (prefersReducedMotion) {
      window.scrollTo({ top: dest, behavior: 'instant' });
      return;
    }

    const dur = Math.min(1100, Math.max(620, Math.abs(dist) * 0.42));
    const t0 = performance.now();
    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    function step(now) {
      const p = Math.min((now - t0) / dur, 1);
      window.scrollTo({ top: start + dist * easeInOutCubic(p), behavior: 'instant' });
      if (p < 1) scrollRaf = requestAnimationFrame(step);
      else scrollRaf = null;
    }
    scrollRaf = requestAnimationFrame(step);
  }

  function go404(attempted) {
    const param = encodeURIComponent(attempted || window.location.pathname || '/not-found');
    window.location.href = `404.html?from=${param}`;
  }

  function checkSameOriginLinks() {
    if (!/^https?:$/i.test(window.location.protocol)) return;
    document.querySelectorAll('a[href]').forEach(a => {
      const raw = (a.getAttribute('href') || '').trim();
      if (!raw || raw.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(raw)) return;
      let url;
      try { url = new URL(raw, window.location.href); } catch { return; }
      if (url.origin !== window.location.origin || url.pathname.endsWith('/404.html')) return;
      if (a.dataset.checked404) return;
      a.dataset.checked404 = '1';
      fetch(url.href, { method: 'HEAD' }).then(res => {
        if (res.status === 404) a.dataset.missing404 = '1';
      }).catch(() => { });
    });
  }
  setTimeout(checkSameOriginLinks, 400);

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    const raw = (link.getAttribute('href') || '').trim();

    // Unsupported / empty / broken-hash links -> custom 404 page
    if (!raw || raw === '#' || /^javascript:/i.test(raw)) {
      e.preventDefault();
      go404(raw || link.textContent.trim());
      return;
    }

    if (raw.startsWith('#')) {
      const target = document.querySelector(raw);
      if (!target) {
        e.preventDefault();
        go404(raw);
        return;
      }
      e.preventDefault();
      if (link.classList.contains('nav-link')) SoundFX.play('click');
      const offset = raw === '#top' ? 0 : 72;
      const top = raw === '#top' ? 0 : target.getBoundingClientRect().top + window.scrollY - offset;
      smoothScrollTo(top);
      return;
    }

    if (link.dataset.missing404 === '1') {
      e.preventDefault();
      go404(raw);
    }
  });

  const progressBar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    progressBar.style.width = total > 0 ? `${(window.scrollY / total) * 100}%` : '0%';
  }, { passive: true });

  document.getElementById('backToTop')?.addEventListener('click', () => {
    SoundFX.play('click');
    smoothScrollTo(0);
  });

  const revObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.sr').forEach(el => revObs.observe(el));

  const socialGrid = document.querySelector('.social-icon-grid');
  if (socialGrid) {
    const socialObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        socialGrid.classList.toggle('icons-in-view', entry.isIntersecting);
      });
    }, { threshold: 0.25 });
    socialObs.observe(socialGrid);
  }

  function celebrateSend(btn, card) {
    if (btn) {
      btn.classList.add('is-sent');
      clearTimeout(btn._sentTimer);
      btn._sentTimer = setTimeout(() => {
        btn.classList.remove('is-sent');
      }, 2400);
    }
    if (card) {
      card.classList.add('is-celebrating');
      clearTimeout(card._celTimer);
      card._celTimer = setTimeout(() => card.classList.remove('is-celebrating'), 1400);
    }
    if (!card) return;

    card.querySelector('.contact-celebration')?.remove();
    const layer = document.createElement('div');
    layer.className = 'contact-celebration';
    layer.setAttribute('aria-hidden', 'true');

    // Falling colorful wrappers across the Get in Touch card
    const fallDist = Math.max(420, card.offsetHeight + 36);
    const colors = ['#0066FF', '#7C3AED', '#16A34A', '#38BDF8', '#FFD166', '#F43F5E'];
    for (let i = 0; i < 28; i++) {
      const wrap = document.createElement('span');
      wrap.className = 'confetti-wrapper';
      wrap.style.setProperty('--x', `${4 + Math.random() * 92}%`);
      wrap.style.setProperty('--w', `${7 + Math.round(Math.random() * 5)}px`);
      wrap.style.setProperty('--h', `${11 + Math.round(Math.random() * 7)}px`);
      wrap.style.setProperty('--c', colors[i % colors.length]);
      wrap.style.setProperty('--sway', `${Math.round((Math.random() - 0.5) * 60)}px`);
      wrap.style.setProperty('--fall', `${fallDist}px`);
      wrap.style.setProperty('--rot1', `${Math.round((Math.random() - 0.5) * 320)}deg`);
      wrap.style.setProperty('--rot2', `${Math.round((Math.random() - 0.5) * 620)}deg`);
      wrap.style.setProperty('--dur', `${1450 + Math.round(Math.random() * 750)}ms`);
      wrap.style.setProperty('--delay', `${Math.round(Math.random() * 380)}ms`);
      layer.appendChild(wrap);
    }

    // Popping celebration emojis inside the Get in Touch section
    const emojis = ['🎉', '🎊', '🥳', '🎉', '🥳', '🎊', '✨', '🎉', '🎊', '🥳'];
    const cardRect = card.getBoundingClientRect();
    const btnRect = btn ? btn.getBoundingClientRect() : null;
    const basePctX = btnRect && cardRect.width > 0
      ? ((btnRect.left + btnRect.width / 2 - cardRect.left) / cardRect.width) * 100
      : 66;
    const basePctY = btnRect && cardRect.height > 0
      ? ((btnRect.top + btnRect.height / 2 - cardRect.top) / cardRect.height) * 100
      : 78;

    emojis.forEach((em, idx) => {
      const el = document.createElement('span');
      el.className = 'pop-emoji';
      el.textContent = em;
      el.style.setProperty('--x', `${Math.min(92, Math.max(10, basePctX + (Math.random() - 0.5) * 36)).toFixed(1)}%`);
      el.style.setProperty('--y', `${Math.min(88, Math.max(25, basePctY + (Math.random() - 0.5) * 18)).toFixed(1)}%`);
      el.style.setProperty('--dx', `${Math.round((Math.random() - 0.5) * 90)}px`);
      el.style.setProperty('--tilt', `${Math.round((Math.random() - 0.5) * 28)}deg`);
      el.style.setProperty('--size', `${19 + Math.round(Math.random() * 9)}px`);
      el.style.setProperty('--dur', `${1250 + Math.round(Math.random() * 450)}ms`);
      el.style.setProperty('--delay', `${idx * 65}ms`);
      layer.appendChild(el);
    });

    card.appendChild(layer);
    setTimeout(() => layer.remove(), 2600);
  }

  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (form && formStatus) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      SoundFX.play('click');
      const btn = form.querySelector('button[type="submit"]');
      const label = btn.querySelector('span');
      const prev = label.textContent;
      let sentOk = false;
      btn.disabled = true;
      label.textContent = 'Sending...';
      formStatus.textContent = '';
      formStatus.className = 'form-status';

      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: new FormData(form)
        });
        if (res.ok) {
          sentOk = true;
          SoundFX.play('send');
          celebrateSend(btn, form.closest('.contact-card'));
          label.textContent = 'Sent!';
          formStatus.textContent = '✓ Message sent! Thanks for reaching out.';
          formStatus.classList.add('success');
          form.reset();
          clearTimeout(btn._labelTimer);
          btn._labelTimer = setTimeout(() => {
            label.textContent = prev;
          }, 2400);
        } else {
          formStatus.textContent = 'Could not send right now. Please try emailing directly.';
          formStatus.classList.add('error');
        }
      } catch {
        formStatus.textContent = 'Network error. Please use the Email button instead.';
        formStatus.classList.add('error');
      } finally {
        btn.disabled = false;
        if (!sentOk) label.textContent = prev;
      }
    });
  }
});
