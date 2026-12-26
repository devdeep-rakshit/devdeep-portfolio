/**
 * Interstellar Ambient Sound Engine (Pure Web Audio API, ZERO assets)
 * Muted by default until the visitor explicitly clicks AUDIO ON.
 * Generates a subtle Hans-Zimmer-inspired deep space organ drone + UI telemetry ticks.
 */
(function () {
  'use strict';

  let ctx = null;
  let master = null;
  let active = false;
  let nodes = [];

  function initAudio() {
    if (ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    ctx = new AudioCtx();
    master = ctx.createGain();
    master.gain.value = 0.0;

    // Gentle lowpass filter for cinematic deep-space warmth
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 340;
    filter.Q.value = 1.8;

    master.connect(filter);
    filter.connect(ctx.destination);

    // Organ fifth + octave harmonic chord (A1, E2, A2, C#3 very soft)
    const freqs = [55.0, 82.41, 110.0, 164.81];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sawtooth' : idx === 1 ? 'triangle' : 'sine';
      osc.frequency.value = f;
      osc.detune.value = (idx % 2 === 0 ? 1 : -1) * 3.5;

      gain.gain.value = idx === 0 ? 0.08 : idx === 1 ? 0.06 : 0.03;

      osc.connect(gain);
      gain.connect(master);
      osc.start();
      nodes.push(osc, gain);
    });

    // Ultra-slow breathing LFO modulating filter cutoff
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.085;
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    nodes.push(lfo, lfoGain);
  }

  function toggle() {
    if (!active) {
      initAudio();
      if (!ctx) return false;
      if (ctx.state === 'suspended') ctx.resume();
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0.32, now + 1.4);
      active = true;
      ping(660, 0.09);
      return true;
    } else {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0.0, now + 0.6);
      active = false;
      return false;
    }
  }

  function ping(freq = 520, dur = 0.055) {
    if (!active || !ctx || ctx.state !== 'running') return;
    try {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.18, ctx.currentTime + dur);
      g.gain.setValueAtTime(0.04, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur + 0.02);
    } catch {
      // ignore if audio context restricted
    }
  }

  window.SpaceAudio = {
    toggle,
    ping,
    isActive: () => active,
  };
})();
