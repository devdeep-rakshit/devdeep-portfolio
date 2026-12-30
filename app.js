/**
 * Mission Control UI Controller
 */
(function () {
  'use strict';

  const MISSIONS = {
    airbridge: {
      code: 'MSN-01',
      classification: 'LOCAL ECOSYSTEM',
      title: 'AirBridge',
      subtitle: 'Zero-account local Wi-Fi PC + Android bridge',
      status: 'PUBLIC REPO',
      summary:
        'Connects a Windows PC and Android phone directly over local Wi-Fi with instant QR code pairing — no cloud relay, no accounts, and no subscriptions required.',
      capabilities: [
        'Instant QR code pairing across the same local Wi-Fi network',
        'High-speed LAN file & photo transfer saved neatly into Downloads/AirBridge',
        'Real-time bidirectional clipboard sync between PC and phone',
        'Wireless remote trackpad & desktop control straight from your screen',
        'Phone camera streamed to Windows PC as a virtual webcam',
        'Notification mirroring, live transfer speed graph, and built-in backup manager',
      ],
      stack: ['Local Wi-Fi / LAN', 'QR Pairing', 'Windows + Android', 'VBScript', 'Batch'],
      repoUrl: 'https://github.com/devdeep-rakshit/airbridge',
      liveUrl: null,
    },
    duplexpulse: {
      code: 'MSN-02',
      classification: 'NETWORK TELEMETRY',
      title: 'DuplexPulse',
      subtitle: 'Simultaneous full-duplex internet speed & bufferbloat analyzer',
      status: 'LIVE DEPLOYMENT',
      summary:
        'Browser-based full-duplex internet speed test that saturates download and upload channels simultaneously against Cloudflare global edge endpoints while continuously probing loaded latency.',
      capabilities: [
        'True full-duplex mode running parallel fetch download & XHR upload streams',
        'Half-duplex sequential comparison toggle to measure duplex efficiency',
        'Baseline ping/jitter measurement + continuous loaded latency & Bufferbloat grading (A+ to F)',
        'Dual SVG speed gauges, combined throughput readout, and live HTML5 Canvas chart',
        'Configurable durations (10s, 15s, 30s) and stream concurrency (2, 4, 6)',
        'Persistent localStorage test history with one-click JSON export',
      ],
      stack: ['HTML5', 'Canvas API', 'Fetch Streams', 'XHR Progress', 'Networking'],
      repoUrl: 'https://github.com/devdeep-rakshit/full-duplex-speed-test',
      liveUrl: 'https://devdeep-rakshit.github.io/full-duplex-speed-test/',
    },
    upistudio: {
      code: 'MSN-03',
      classification: 'FINTECH UTILITY',
      title: 'UPI Studio',
      subtitle: 'Responsive client-side UPI payment QR generator',
      status: 'LIVE DEPLOYMENT',
      summary:
        'Clean single-page web utility for generating custom UPI payment QR codes with editable UPI ID, payee name, transaction amount, and optional payment note — with zero build step and zero data stored.',
      capabilities: [
        'Dynamic QR generation for any valid UPI ID, payee name, and amount',
        'Editable transaction note field for clear payment context',
        'Privacy-first design — stores no user data and processes zero payments',
        'Instant single-page responsive layout built for fast mobile sharing',
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'UPI Protocol', 'QRServer API'],
      repoUrl: 'https://github.com/devdeep-rakshit/upi-qr-maker',
      liveUrl: 'https://devdeep-rakshit.github.io/upi-qr-maker/',
    },
    soundbridge: {
      code: 'MSN-04',
      classification: 'AUDIO STREAMING',
      title: 'SoundBridge',
      subtitle: 'Lossless low-latency TV-to-Phone Wi-Fi audio bridge',
      status: 'PUBLIC REPO',
      summary:
        'Streams audio from an Amazon Fire Stick or Jio Set-Top Box over local Wi-Fi to your Android phone so you can listen through wired headphones — with zero compression delay.',
      capabilities: [
        'Lossless 16-bit / 48 kHz stereo PCM over UDP (~1.5 Mbps, zero compression lag)',
        'Optional Mono / Low-Bandwidth mode on the TV sender',
        'Automatic local Wi-Fi discovery with manual IP fallback & auto-reconnect',
        'Background playback with screen off and configurable latency/buffer slider',
        'Mute toggle & software volume boost slider (1.0x–2.5x gain)',
        'Universal APK works as both TV Sender (API 29+) and Phone Receiver (API 26+)',
      ],
      stack: ['Kotlin', 'Android', 'UDP / PCM', 'AudioPlaybackCapture', 'Local Wi-Fi'],
      repoUrl: 'https://github.com/devdeep-rakshit/soundbridge',
      liveUrl: null,
    },
    appgate: {
      code: 'MSN-05',
      classification: 'FOCUS & PRIVACY',
      title: 'AppGate',
      subtitle: 'Offline-first Android app & website blocker',
      status: 'PUBLIC REPO',
      summary:
        'Lightweight, privacy-first Android app and website blocker built in Kotlin to beat social media distractions during Board exam prep — zero ads, zero tracking, zero cloud.',
      capabilities: [
        'Blocks apps launched from home screen, notifications, deep links, and Recents via AccessibilityService',
        'Built-in local DNS VPN website blocker returning NXDOMAIN on-device with no browsing history stored',
        'Focus Modes: Study (whitelist/blacklist), Bedtime (overnight schedules), Social Media, and Custom',
        'Per-app time schedules with day-of-week chips and a live 5-second foreground watchdog',
        'Tamper-resistant Lockdown Mode with SHA-256 PIN or clock-change-proof monotonic timer',
        '100% local and offline-first using SharedPreferences with zero analytics or servers',
      ],
      stack: ['Kotlin', 'AccessibilityService', 'Local DNS VPN', 'SharedPreferences', 'Android'],
      repoUrl: 'https://github.com/devdeep-rakshit/appgate-android-blocker',
      liveUrl: null,
    },
    tvadb: {
      code: 'MSN-06',
      classification: 'ANDROID TV UTILITY',
      title: 'TV ADB Installer',
      subtitle: 'Wi-Fi ADB APK sideloader & app manager for Android TV',
      status: 'PUBLIC REPO',
      summary:
        'Native Android (Kotlin + Jetpack Compose) app that connects from your phone to Android TV, Google TV, or Fire TV over Wi-Fi ADB to sideload APKs directly and manage apps remotely.',
      capabilities: [
        'Connect over Wi-Fi ADB on TCP port 5555 or Wireless Debugging connect port',
        'Local subnet scanning and mDNS discovery (_adb-tls-connect._tcp / _adb-tls-pairing._tcp)',
        'Connection history remembering model, IP, and port for one-tap reconnect',
        'Direct APK sideloading via ADB sync: protocol with live progress and pm install -r -d',
        'Remote TV app manager to list, filter, launch, or uninstall user/system packages',
      ],
      stack: ['Kotlin', 'Jetpack Compose', 'Wi-Fi ADB', 'mDNS', 'Android TV'],
      repoUrl: 'https://github.com/devdeep-rakshit/tv-adb-installer',
      liveUrl: null,
    },
    cyberlab: {
      code: 'MSN-07',
      classification: 'RESEARCH TRACK',
      title: 'Cybersecurity Lab',
      subtitle: 'Python networking, secure sockets & ethical defense',
      status: 'ACTIVE LAB',
      summary:
        'Ongoing self-directed study into how packets, protocols, and client-server architectures behave under real-world conditions — focusing on defensive literacy and ethical cybersecurity fundamentals.',
      capabilities: [
        'Low-level socket programming & client-server architecture in Python',
        'Exploring secure communication patterns and transport fundamentals',
        'Analyzing network behavior, latency characteristics, and protocol design',
        'Building small educational experiments to reinforce theory from first principles',
      ],
      stack: ['Python', 'TCP / UDP', 'Sockets', 'Client-Server', 'Ethical Security'],
      repoUrl: 'https://github.com/devdeep-rakshit',
      liveUrl: null,
    },
    webexp: {
      code: 'MSN-08',
      classification: 'CREATIVE R&D',
      title: 'Web Experiments',
      subtitle: 'Interactive interfaces, shaders & AI-assisted prototypes',
      status: 'ACTIVE LAB',
      summary:
        'Rapid creative engineering playground for testing modern browser APIs, interactive visual micro-apps, WebGL physics, and AI-accelerated product prototyping.',
      capabilities: [
        'Procedural WebGL shaders and interactive space/physics simulations',
        'Mobile-first micro-apps crafted for instant sharing and high frame rates',
        'Exploring modern front-end architectures with minimal zero-bloat dependencies',
        'Combining creative direction with AI tools to turn concepts into live products faster',
      ],
      stack: ['WebGL / GLSL', 'JavaScript', 'Modern CSS', 'UI Systems', 'AI Workflows'],
      repoUrl: 'https://github.com/devdeep-rakshit?tab=repositories',
      liveUrl: null,
    },
  };

  // ---------- Toast ----------
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  // ---------- Copy Buttons ----------
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const text = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
        window.SpaceAudio?.ping(740, 0.06);
      } catch {
        showToast(text);
      }
    });
  });

  // ---------- Spectrum Mode Toggle ----------
  const modeBtn = document.getElementById('mode-toggle');
  function applyMode(mode) {
    const isGar = mode === 'gargantua';
    document.body.classList.toggle('theme-gargantua', isGar);
    window.SingularityEngine?.setMode(mode);
    if (modeBtn) {
      const label = modeBtn.querySelector('[data-mode-label]');
      if (label) label.textContent = isGar ? 'GARGANTUA' : 'SINGULARITY';
      modeBtn.setAttribute('aria-pressed', String(isGar));
    }
    window.SpaceAudio?.ping(isGar ? 390 : 580, 0.07);
    showToast(isGar ? 'Spectrum: Gargantua (Amber / Gold)' : 'Spectrum: Singularity (Cyan / Violet)');
  }

  modeBtn?.addEventListener('click', () => {
    const next = window.SingularityEngine?.getMode() === 'gargantua' ? 'singularity' : 'gargantua';
    applyMode(next);
  });

  // ---------- Audio Toggle ----------
  const audioBtn = document.getElementById('audio-toggle');
  function toggleAudio() {
    const on = window.SpaceAudio?.toggle();
    if (audioBtn) {
      audioBtn.setAttribute('aria-pressed', String(Boolean(on)));
      const label = audioBtn.querySelector('[data-audio-label]');
      if (label) label.textContent = on ? 'AUDIO ON' : 'AUDIO';
      audioBtn.classList.toggle('active', Boolean(on));
    }
    showToast(on ? 'Space ambient synthesizer engaged' : 'Audio muted');
    return on;
  }
  audioBtn?.addEventListener('click', toggleAudio);

  // ---------- Immersive Orbit Mode ----------
  const orbitBtn = document.getElementById('orbit-toggle');
  const exitOrbitBtn = document.getElementById('exit-orbit');
  function setImmersive(active) {
    document.body.classList.toggle('immersive-mode', active);
    window.SingularityEngine?.setImmersive(active);
    if (orbitBtn) orbitBtn.setAttribute('aria-pressed', String(active));
    if (active) {
      window.SpaceAudio?.ping(480, 0.09);
      showToast('Drag to orbit Gargantua · Scroll to zoom');
    } else {
      window.SingularityEngine?.resetCamera();
    }
  }
  orbitBtn?.addEventListener('click', () => setImmersive(!document.body.classList.contains('immersive-mode')));
  exitOrbitBtn?.addEventListener('click', () => setImmersive(false));

  // Quick action buttons inside Console modal (handy on mobile!)
  document.getElementById('term-quick-orbit')?.addEventListener('click', () => {
    closeTerminal();
    setImmersive(true);
  });
  document.getElementById('term-quick-audio')?.addEventListener('click', () => {
    toggleAudio();
  });

  // ---------- Live General Relativity Telemetry HUD ----------
  const radiusEl = document.getElementById('hud-radius');
  const dilationEl = document.getElementById('hud-dilation');
  const clockEl = document.getElementById('hud-clock');
  const progressBar = document.getElementById('scroll-progress');

  const missionStart = Date.now();
  function updateTelemetry() {
    const r = window.SingularityEngine ? window.SingularityEngine.getRadiusRatio() : 16.2;
    const factor = 1 / Math.sqrt(Math.max(0.08, 1 - 1 / Math.max(r, 1.15)));
    if (radiusEl) radiusEl.textContent = `${r.toFixed(2)} rₛ`;
    if (dilationEl) dilationEl.textContent = `${factor.toFixed(3)}×`;

    if (clockEl) {
      const elapsedSec = Math.floor((Date.now() - missionStart) / 1000);
      const mm = String(Math.floor(elapsedSec / 60)).padStart(2, '0');
      const ss = String(elapsedSec % 60).padStart(2, '0');
      clockEl.textContent = `T+${mm}:${ss}`;
    }

    if (progressBar) {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      progressBar.style.transform = `scaleX(${pct})`;
    }
  }
  setInterval(updateTelemetry, 250);
  updateTelemetry();

  // ---------- Time-Driven Cipher-Decode & Bulletproof Reveal ----------
  const GLYPHS = '01ABCDEF#%*/<>_+';
  function scrambleDecode(el) {
    if (!el || el.dataset.decoded === '1') return;
    el.dataset.decoded = '1';
    const finalText = el.dataset.text || el.textContent;
    el.dataset.text = finalText;
    const t0 = performance.now();
    const duration = 380;

    function step(now) {
      const progress = Math.min(1, (now - t0) / duration);
      if (progress >= 1) {
        el.textContent = finalText;
        return;
      }
      const revealCount = Math.floor(progress * finalText.length);
      let out = '';
      for (let i = 0; i < finalText.length; i++) {
        const ch = finalText[i];
        if (ch === ' ' || ch === '/' || ch === '·' || ch === '°') {
          out += ch;
        } else if (i < revealCount) {
          out += ch;
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      el.textContent = out;
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const revealTargets = Array.from(document.querySelectorAll('.reveal'));
  function revealElement(el) {
    if (!el.classList.contains('visible')) {
      el.classList.add('visible');
      el.querySelectorAll('[data-scramble]').forEach(scrambleDecode);
    }
  }

  function revealPassedSections() {
    const triggerY = window.innerHeight + 60;
    revealTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      // Reveals both visible sections AND sections skipped over during fast jumps!
      if (rect.top < triggerY) revealElement(el);
    });
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealTargets.forEach((t) => io.observe(t));
  }
  window.addEventListener('scroll', revealPassedSections, { passive: true });
  setTimeout(revealPassedSections, 180);

  // ---------- Spotlight Mouse Sheen ----------
  document.querySelectorAll('.mission-plate').forEach((plate) => {
    plate.addEventListener('pointermove', (e) => {
      const rect = plate.getBoundingClientRect();
      plate.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      plate.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // ---------- Active Nav Highlight ----------
  const navLinks = Array.from(document.querySelectorAll('.nav-links a, .mobile-dock a[href^="#"]'));
  const sections = ['top', 'about', 'missions', 'focus', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function syncActiveNav() {
    const y = window.scrollY + window.innerHeight * 0.35;
    let current = 'top';
    for (const s of sections) {
      if (s.offsetTop <= y) current = s.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
    document.body.classList.toggle('scrolled', window.scrollY > window.innerHeight * 0.45);
  }
  window.addEventListener('scroll', syncActiveNav, { passive: true });
  syncActiveNav();

  // ---------- Mission Dossier Slide-Over Drawer ----------
  const drawer = document.getElementById('mission-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerBody = document.getElementById('drawer-content');
  const drawerClose = document.getElementById('drawer-close');
  const drawerMetaLabel = document.getElementById('drawer-meta-label');

  function openMission(key) {
    const m = MISSIONS[key];
    if (!m || !drawer || !drawerBody) return;

    if (drawerMetaLabel) {
      drawerMetaLabel.textContent = `${m.code} // ${m.classification}`;
    }

    const liveBtn = m.liveUrl
      ? `<a href="${m.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
           <span>Launch Live App</span>
           <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
         </a>`
      : '';

    drawerBody.innerHTML = `
      <div class="drawer-status-row mono">
        <span class="drawer-status">${m.status}</span>
      </div>
      <h2 class="drawer-title">${m.title}</h2>
      <p class="drawer-sub">${m.subtitle}</p>
      <p class="drawer-summary">${m.summary}</p>
      <div class="drawer-section">
        <h3 class="mono drawer-label">VERIFIED CAPABILITIES</h3>
        <ul class="drawer-list">
          ${m.capabilities.map((c) => `<li>${c}</li>`).join('')}
        </ul>
      </div>
      <div class="drawer-section">
        <h3 class="mono drawer-label">TECH &amp; ARCHITECTURE</h3>
        <div class="tag-row">
          ${m.stack.map((s) => `<span class="tag mono">${s}</span>`).join('')}
        </div>
      </div>
      <div class="drawer-actions">
        ${liveBtn}
        <a href="${m.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-glass">
          <span>${m.liveUrl ? 'Inspect Source' : 'Open on GitHub'}</span>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
        </a>
      </div>
    `;

    drawer.classList.add('open');
    drawerBackdrop?.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    window.SpaceAudio?.ping(620, 0.06);
  }

  function closeMission() {
    if (!drawer) return;
    drawer.classList.remove('open');
    drawerBackdrop?.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Click card surface or dedicated DOSSIER trigger buttons (valid non-nested HTML!)
  document.querySelectorAll('[data-mission]').forEach((plate) => {
    plate.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      openMission(plate.getAttribute('data-mission'));
    });
  });

  drawerClose?.addEventListener('click', closeMission);
  drawerBackdrop?.addEventListener('click', closeMission);

  // ---------- Interactive Command Console ----------
  const termModal = document.getElementById('terminal-modal');
  const termOut = document.getElementById('terminal-output');
  const termInput = document.getElementById('terminal-input');
  const termOpenBtn = document.getElementById('terminal-toggle');
  const termCloseBtn = document.getElementById('terminal-close');

  function openTerminal() {
    if (!termModal) return;
    termModal.classList.add('open');
    termModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => termInput?.focus(), 60);
    window.SpaceAudio?.ping(700, 0.05);
  }

  function closeTerminal() {
    if (!termModal) return;
    termModal.classList.remove('open');
    termModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function printLine(text, cls = '') {
    if (!termOut) return;
    const p = document.createElement('div');
    p.className = `term-line ${cls}`;
    p.textContent = text;
    termOut.appendChild(p);
    termOut.scrollTop = termOut.scrollHeight;
  }

  function runCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    printLine(`devdeep@endurance:~$ ${cmd}`, 'cmd');
    const lower = cmd.toLowerCase();

    if (lower === 'help') {
      printLine('  whoami            Mission profile');
      printLine('  missions          List public builds & labs');
      printLine('  links             GitHub, Instagram, Email');
      printLine('  mode singularity  Cyan / violet gravitational lensing');
      printLine('  mode gargantua    Interstellar amber / gold lensing');
      printLine('  orbit             Full-screen black hole orbit view');
      printLine('  audio             Toggle space ambient synth');
      printLine('  open <id>         airbridge | duplexpulse | upistudio');
      printLine('                    cyberlab | webexp');
      printLine('  goto <section>    about | missions | focus | contact');
      printLine('  clear             Clear console');
    } else if (lower === 'whoami') {
      printLine('Devdeep Rakshit — Class 12 PCM Student');
      printLine('Focus: Cybersecurity, Web Engineering, Networking & AI Tools.');
    } else if (lower === 'missions' || lower === 'projects' || lower === 'ls') {
      Object.entries(MISSIONS).forEach(([k, m]) => {
        printLine(`  ${m.code}  ${k.padEnd(13)} ${m.status}`, 'accent');
      });
    } else if (lower === 'links') {
      printLine('  GitHub    : https://github.com/devdeep-rakshit');
      printLine('  Instagram : https://instagram.com/devdeep_rakshit');
      printLine('  Portfolio : https://devdeep-rakshit.github.io/');
      printLine('  Email     : devdeeprakshit1@gmail.com');
    } else if (lower === 'mode gargantua') {
      applyMode('gargantua');
      printLine('Spectrum switched -> GARGANTUA (Amber / Gold).', 'accent');
    } else if (lower === 'mode singularity' || lower === 'mode cyber') {
      applyMode('singularity');
      printLine('Spectrum switched -> SINGULARITY (Cyan / Violet).', 'accent');
    } else if (lower === 'orbit' || lower === 'warp') {
      closeTerminal();
      setImmersive(true);
    } else if (lower === 'audio') {
      toggleAudio();
      printLine('Toggled ambient deep-space synth.', 'accent');
    } else if (lower.startsWith('open ')) {
      const key = lower.slice(5).trim();
      if (MISSIONS[key]) {
        closeTerminal();
        openMission(key);
      } else {
        printLine(`Unknown mission "${key}". Type "missions" to list IDs.`, 'err');
      }
    } else if (lower.startsWith('goto ')) {
      const id = lower.slice(5).trim();
      const target = document.getElementById(id);
      if (target) {
        closeTerminal();
        target.scrollIntoView({ behavior: 'smooth' });
      } else {
        printLine(`Section "${id}" not found.`, 'err');
      }
    } else if (lower === 'clear') {
      if (termOut) termOut.innerHTML = '';
    } else {
      printLine(`Unknown command "${cmd}". Type "help" for list.`, 'err');
    }
  }

  termOpenBtn?.addEventListener('click', openTerminal);
  termCloseBtn?.addEventListener('click', closeTerminal);
  termModal?.addEventListener('click', (e) => {
    if (e.target === termModal) closeTerminal();
  });

  termInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      runCommand(termInput.value);
      termInput.value = '';
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMission();
      closeTerminal();
      if (document.body.classList.contains('immersive-mode')) setImmersive(false);
    } else if (
      e.key === '/' &&
      document.activeElement?.tagName !== 'INPUT' &&
      document.activeElement?.tagName !== 'TEXTAREA'
    ) {
      e.preventDefault();
      openTerminal();
    }
  });

  // ---------- Subtle Precision Crosshair Reticle ----------
  const reticle = document.getElementById('reticle');
  if (reticle && window.matchMedia('(pointer: fine)').matches) {
    let rx = -100, ry = -100, tx = -100, ty = -100;
    window.addEventListener(
      'pointermove',
      (e) => {
        tx = e.clientX;
        ty = e.clientY;
        reticle.classList.add('visible');
      },
      { passive: true }
    );
    document.addEventListener('pointerover', (e) => {
      const interactive = e.target.closest('a, button, .mission-plate, input');
      reticle.classList.toggle('engaged', Boolean(interactive));
    });
    function animReticle() {
      rx += (tx - rx) * 0.22;
      ry += (ty - ry) * 0.22;
      reticle.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(animReticle);
    }
    requestAnimationFrame(animReticle);
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
