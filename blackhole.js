/**
 * GARGANTUA — Real-Time Schwarzschild Gravitational Lensing Raytracer
 * Pure zero-dependency WebGL fragment shader (with Canvas 2D fallback).
 * Optimizations:
 *  - Interleaved gradient jitter eliminates discrete raymarching banding
 *  - Aspect-aware camera distance frames the ENTIRE Einstein halo on desktop AND mobile
 *  - Dynamic resolution scaler keeps frame pacing smooth across phones & laptops
 *  - Cross-faded Keplerian FBM disk plasma + relativistic Doppler beaming
 */
(function () {
  'use strict';

  const canvas = document.getElementById('singularity-canvas');
  if (!canvas) return;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isNarrow = window.innerWidth < 768;

  const state = {
    mode: 0, // 0 = SINGULARITY (cyan/purple/ivory), 1 = GARGANTUA (Interstellar amber/gold/white)
    targetMode: 0,
    scroll: 0,
    smoothScroll: 0,
    dragYaw: 0,
    dragPitch: 0,
    targetYaw: 0,
    targetPitch: 0,
    pointerX: 0,
    pointerY: 0,
    smoothPointerX: 0,
    smoothPointerY: 0,
    isDragging: false,
    lastDragX: 0,
    lastDragY: 0,
    immersive: false,
    zoomBoost: 0,
    smoothZoomBoost: 0,
    quality: isNarrow ? 0.72 : 0.85,
    intro: 0.0,
    radiusRatio: 14.2,
  };

  window.SingularityEngine = {
    setMode(modeName) {
      state.targetMode = modeName === 'gargantua' ? 1.0 : 0.0;
    },
    getMode() {
      return state.targetMode > 0.5 ? 'gargantua' : 'singularity';
    },
    setImmersive(active) {
      state.immersive = Boolean(active);
    },
    getRadiusRatio() {
      return state.radiusRatio;
    },
    resetCamera() {
      state.targetYaw = 0;
      state.targetPitch = 0;
      state.zoomBoost = 0;
    },
  };

  const VERTEX_SHADER = `
    attribute vec2 aPosition;
    varying vec2 vUv;
    void main() {
      vUv = aPosition * 0.5 + 0.5;
      gl_Position = vec4(aPosition, 0.0, 1.0);
    }
  `;

  const FRAGMENT_SHADER = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
      precision highp float;
    #else
      precision mediump float;
    #endif

    uniform vec2 uResolution;
    uniform float uTime;
    uniform float uScroll;
    uniform vec2 uAngles;
    uniform float uZoom;
    uniform float uMode;
    uniform float uIntro;
    uniform float uImmersive;

    varying vec2 vUv;

    const float PI = 3.14159265359;
    const float RS = 1.0;
    const float DISK_IN = 2.25;
    const float DISK_OUT = 8.4;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    // Interleaved gradient noise for silky band-free raymarch jitter
    float ign(vec2 p) {
      return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
    }

    float noise2(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
        mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    // Fast 3-octave FBM keeps visual swirls rich at high framerates
    float fbm(vec2 p) {
      float v = 0.0;
      float amp = 0.52;
      mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
      for (int i = 0; i < 3; i++) {
        v += amp * noise2(p);
        p = rot * p * 2.06 + vec2(11.3, 7.1);
        amp *= 0.48;
      }
      return v;
    }

    float diskPattern(float r, float phi, float t) {
      float omega = 1.55 / pow(max(r, 1.0), 1.4);
      float period = 11.0;
      float phase0 = fract(t / period);
      float phase1 = fract(phase0 + 0.5);
      float w = abs(phase0 - 0.5) * 2.0;

      float a0 = phi - omega * (phase0 * period);
      float a1 = phi - omega * (phase1 * period);

      float s0 = fbm(vec2(r * 1.38, a0 * 2.3 + r * 0.88));
      float s1 = fbm(vec2(r * 1.38, a1 * 2.3 + r * 0.88));
      float n = mix(s0, s1, w);

      // Soft concentric spiral filaments reminiscent of Interstellar's IMAX disk
      float rings = 0.5 + 0.5 * sin(r * 5.6 + n * 3.4);
      float micro = 0.5 + 0.5 * sin(r * 13.5 - phi + n * 2.1);
      return mix(n, n * (0.64 + 0.36 * rings) * (0.80 + 0.20 * micro), 0.72);
    }

    vec3 diskPalette(float heat, float doppler, float mode) {
      // Singularity: luminous white-cyan inner photon plasma -> #00E5FF -> #8B5CF6
      vec3 cyberOuter = vec3(0.24, 0.08, 0.56);
      vec3 cyberMid   = vec3(0.54, 0.36, 0.96);
      vec3 cyberHot   = vec3(0.00, 0.90, 1.00);
      vec3 cyberCore  = vec3(0.93, 0.98, 1.00);

      float shift = clamp(doppler * 0.5 + 0.5, 0.0, 1.0);
      vec3 cCyber = mix(cyberOuter, cyberMid, smoothstep(0.0, 0.45, heat));
      cCyber = mix(cCyber, cyberHot, smoothstep(0.30, 0.78, heat) * (0.52 + 0.48 * shift));
      cCyber = mix(cCyber, cyberCore, smoothstep(0.75, 1.0, heat));
      cCyber = mix(cCyber, cCyber * vec3(1.16, 0.86, 1.22), (1.0 - shift) * 0.32);

      // Gargantua: classic Interstellar molten amber / gold / ivory
      vec3 garOuter = vec3(0.38, 0.12, 0.025);
      vec3 garMid   = vec3(0.94, 0.46, 0.09);
      vec3 garHot   = vec3(1.00, 0.82, 0.44);
      vec3 garCore  = vec3(1.00, 0.97, 0.91);

      vec3 cGar = mix(garOuter, garMid, smoothstep(0.0, 0.42, heat));
      cGar = mix(cGar, garHot, smoothstep(0.34, 0.82, heat));
      cGar = mix(cGar, garCore, smoothstep(0.78, 1.0, heat));
      cGar = mix(cGar, cGar * vec3(0.90, 0.96, 1.10), shift * 0.24);

      return mix(cCyber, cGar, mode);
    }

    vec3 starField(vec3 dir, float mode) {
      vec3 d = normalize(dir);
      vec3 col = vec3(0.004, 0.005, 0.009);

      // Subtle deep-space Milky Way dust band
      float band = exp(-pow(d.y * 2.8 + d.x * 0.5 - 0.12, 2.0) * 5.2);
      float neb = fbm(vec2(atan(d.z, d.x) * 2.4, d.y * 4.2 + 1.3));
      vec3 nebCyber = mix(vec3(0.015, 0.055, 0.095), vec3(0.058, 0.024, 0.115), neb);
      vec3 nebGar   = mix(vec3(0.048, 0.026, 0.012), vec3(0.022, 0.032, 0.058), neb);
      col += mix(nebCyber, nebGar, mode) * band * neb * 0.48;

      // Crisp procedural spherical starfield with anti-stretch radial sizing
      vec2 sp = vec2(atan(d.z, d.x) / (2.0 * PI) + 0.5, acos(clamp(d.y, -1.0, 1.0)) / PI);
      for (int layer = 0; layer < 2; layer++) {
        float scale = layer == 0 ? 110.0 : 195.0;
        vec2 g = sp * vec2(scale * 2.0, scale);
        vec2 id = floor(g);
        vec2 f = fract(g) - 0.5;
        float rnd = hash21(id + float(layer) * 73.1);
        if (rnd > 0.966) {
          vec2 jitter = (vec2(hash21(id + 3.7), hash21(id + 9.2)) - 0.5) * 0.55;
          float sinLat = max(0.32, sin(sp.y * PI));
          vec2 diff = (f - jitter) * vec2(sinLat, 1.0);
          float dist = length(diff);
          float bright = smoothstep(0.11, 0.0, dist) * (0.42 + 0.58 * hash21(id + 17.5));
          float twinkle = 0.88 + 0.12 * sin(uTime * 1.6 + rnd * 120.0);
          vec3 tint = mix(vec3(0.76, 0.92, 1.0), vec3(1.0, 0.88, 0.72), fract(rnd * 37.3));
          col += tint * bright * twinkle * (layer == 0 ? 1.15 : 0.7);
        }
      }
      return col;
    }

    mat3 rotateY(float a) {
      float s = sin(a), c = cos(a);
      return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
    }

    mat3 rotateX(float a) {
      float s = sin(a), c = cos(a);
      return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c);
    }

    void main() {
      float aspect = uResolution.x / max(uResolution.y, 1.0);
      // Normalize by screen height on desktop, balanced min-axis scaling on portrait phones
      float unit = aspect > 1.0 ? uResolution.y : uResolution.x * 1.06;
      vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / unit;

      // Clean aspect-aware framing:
      // Desktop: majestic full Gargantua framed right beside the Hero text column
      // Mobile: full Einstein halo cleanly centered in the sky with zero right-edge crop
      float desktopShift = mix(0.38, 0.06, smoothstep(0.0, 0.55, uScroll));
      float heroShiftX = aspect > 1.08 ? desktopShift * (1.0 - uImmersive) : 0.0;
      float heroShiftY = aspect > 1.08 ? 0.0 : mix(0.14, 0.02, smoothstep(0.0, 0.45, uScroll)) * (1.0 - uImmersive);
      uv -= vec2(heroShiftX, heroShiftY);

      // Camera orbit choreography
      float scrollPitch = mix(0.14, 0.36, smoothstep(0.0, 0.72, uScroll))
                        - 0.20 * smoothstep(0.68, 1.0, uScroll);
      // Extra breathing room on portrait screens so the full disk & halo fit cleanly!
      float baseDist = aspect > 1.08
        ? mix(16.2, 12.6, sin(uScroll * PI))
        : mix(19.8, 16.4, sin(uScroll * PI));
      float camDist = max(5.6, baseDist - uZoom * 2.6);

      float yaw = 0.28 + uTime * 0.04 + uAngles.x + uScroll * 1.05;
      float pitch = clamp(scrollPitch + uAngles.y, -0.62, 1.08);
      float roll = -0.15 + 0.04 * sin(uScroll * PI);

      vec3 ro = rotateY(yaw) * rotateX(pitch) * vec3(0.0, 0.0, camDist);
      vec3 forward = normalize(-ro);
      vec3 worldUp = vec3(sin(roll), cos(roll), 0.0);
      vec3 right = normalize(cross(forward, worldUp));
      vec3 up = cross(right, forward);

      float fov = aspect > 1.08 ? 1.56 : 1.38;
      vec3 rd = normalize(forward * fov + uv.x * right + uv.y * up);

      // Jitter initial position slightly along ray to eradicate discrete step banding
      float jitter = (ign(gl_FragCoord.xy) - 0.5) * 0.14;
      vec3 pos = ro + rd * jitter;
      vec3 vel = rd;
      vec3 hVec = cross(pos, vel);
      float h2 = dot(hVec, hVec);

      vec3 accum = vec3(0.0);
      float transmittance = 1.0;
      bool absorbed = false;
      float minR = 999.0;
      float diskCrossings = 0.0;

      // 64 tuned adaptive steps with jitter = crisp photon ring & smooth performance
      for (int i = 0; i < 64; i++) {
        float r2 = dot(pos, pos);
        float r = sqrt(r2);
        minR = min(minR, r);

        if (r <= RS * 1.01) {
          absorbed = true;
          break;
        }
        if (r > 32.0 && i > 10) {
          break;
        }

        float planeDist = abs(pos.y);
        float dt = clamp(0.088 * (r - 0.45), 0.042, 1.15);
        if (r < DISK_OUT * 1.18 && planeDist < 1.35) {
          dt = min(dt, max(0.045, planeDist * 0.46 + 0.032));
        }

        // Midpoint Schwarzschild geodesic integration
        vec3 acc1 = -1.5 * RS * h2 * pos / (r2 * r2 * r);
        vec3 velMid = vel + acc1 * (0.5 * dt);
        vec3 posMid = pos + vel * (0.5 * dt);
        float rm2 = dot(posMid, posMid);
        float rm = sqrt(rm2);
        vec3 acc2 = -1.5 * RS * h2 * posMid / (rm2 * rm2 * rm);

        vec3 nextPos = pos + velMid * dt;
        vec3 nextVel = normalize(vel + acc2 * dt);

        // Smooth volumetric thin-disk emission
        float slabHalf = 0.18 + 0.05 * smoothstep(DISK_IN, DISK_OUT, r);
        bool crossed = (pos.y * nextPos.y <= 0.0);
        if (crossed || abs(nextPos.y) < slabHalf) {
          vec3 samplePos = crossed
            ? mix(pos, nextPos, abs(pos.y) / max(abs(pos.y - nextPos.y), 1e-4))
            : nextPos;

          float sr = length(samplePos.xz);
          if (sr > DISK_IN * 0.88 && sr < DISK_OUT) {
            float innerFade = smoothstep(DISK_IN * 0.90, DISK_IN + 0.58, sr);
            float outerFade = 1.0 - smoothstep(DISK_OUT * 0.48, DISK_OUT, sr);
            float radial = innerFade * outerFade;
            float vertFade = crossed ? 1.0 : exp(-pow(samplePos.y / (slabHalf * 0.62), 2.0));

            float phi = atan(samplePos.z, samplePos.x);
            float turb = diskPattern(sr, phi, uTime);

            vec3 tang = normalize(vec3(-samplePos.z, 0.0, samplePos.x));
            float beta = clamp(sqrt(RS / (2.0 * max(sr, RS))) * 0.82, 0.0, 0.52);
            float doppler = dot(tang, -nextVel);
            float beaming = pow(clamp(1.0 + beta * doppler * 1.1, 0.38, 2.15), 2.05);

            float temp = pow(clamp(1.0 - (sr - DISK_IN) / (DISK_OUT - DISK_IN), 0.0, 1.0), 1.32);
            float heat = clamp(temp * 0.78 + turb * 0.38 + doppler * 0.14, 0.0, 1.0);

            vec3 emCol = diskPalette(heat, doppler, uMode);
            float density = radial * vertFade * (0.30 + 0.92 * turb);
            float stepAlpha = crossed ? 0.50 : clamp(dt * 1.05, 0.0, 0.25);
            float secondaryBoost = diskCrossings > 0.5 ? 1.24 : 1.0;

            float alpha = clamp(density * stepAlpha * secondaryBoost, 0.0, 0.90);
            accum += transmittance * emCol * beaming * alpha * (1.15 + temp * 1.35);
            transmittance *= (1.0 - alpha * 0.74);

            if (crossed) diskCrossings += 1.0;
            if (transmittance < 0.025) break;
          }
        }

        pos = nextPos;
        vel = nextVel;
      }

      if (!absorbed) {
        accum += transmittance * starField(vel, uMode);
      }

      // Smooth razor-crisp photon ring halo (jittered minR avoids discrete bands)
      float photonDist = abs(minR - 1.50 * RS);
      float photonGlow = exp(-photonDist * 13.5) * 0.70 + exp(-photonDist * 3.8) * 0.20;
      if (absorbed) photonGlow *= 0.10;
      vec3 ringCol = mix(
        mix(vec3(0.0, 0.90, 1.0), vec3(0.95, 0.98, 1.0), 0.56),
        mix(vec3(1.0, 0.86, 0.58), vec3(1.0, 0.98, 0.94), 0.56),
        uMode
      );
      accum += ringCol * photonGlow * 0.80;

      // Soft gravitational haze outside the event horizon
      float outerHalo = exp(-max(minR - 1.5 * RS, 0.0) * 1.55) * 0.14;
      vec3 haloCol = mix(vec3(0.28, 0.20, 0.72), vec3(0.62, 0.32, 0.10), uMode);
      accum += haloCol * outerHalo * (absorbed ? 0.06 : 1.0);

      // Filmic ACES rolloff
      accum *= (0.94 * uIntro);
      vec3 x = max(vec3(0.0), accum);
      vec3 mapped = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
      mapped = mix(vec3(0.0196, 0.0196, 0.023), mapped, clamp(length(mapped) * 3.0 + 0.35, 0.0, 1.0));
      mapped = pow(clamp(mapped, 0.0, 1.0), vec3(0.96));

      // Gentle film vignette
      vec2 vPos = vUv - 0.5;
      float vig = 1.0 - smoothstep(0.46, 1.08, length(vPos * vec2(1.04, 0.96)));
      mapped *= mix(0.64, 1.0, vig);

      // Dither against 8-bit color banding
      mapped += (ign(gl_FragCoord.xy + vec2(fract(uTime) * 100.0)) - 0.5) / 255.0;

      gl_FragColor = vec4(mapped, 1.0);
    }
  `;

  function createWebGLRenderer() {
    const gl =
      canvas.getContext('webgl2', { antialias: false, powerPreference: 'high-performance' }) ||
      canvas.getContext('webgl', { antialias: false, powerPreference: 'high-performance' }) ||
      canvas.getContext('experimental-webgl');
    if (!gl) return null;

    function compile(type, source) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        console.warn('Shader compile error:', gl.getShaderInfoLog(sh));
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    }

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn('Program link error:', gl.getProgramInfoLog(prog));
      return null;
    }

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(prog, 'aPosition');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      uResolution: gl.getUniformLocation(prog, 'uResolution'),
      uTime: gl.getUniformLocation(prog, 'uTime'),
      uScroll: gl.getUniformLocation(prog, 'uScroll'),
      uAngles: gl.getUniformLocation(prog, 'uAngles'),
      uZoom: gl.getUniformLocation(prog, 'uZoom'),
      uMode: gl.getUniformLocation(prog, 'uMode'),
      uIntro: gl.getUniformLocation(prog, 'uIntro'),
      uImmersive: gl.getUniformLocation(prog, 'uImmersive'),
    };

    return {
      gl,
      uniforms,
      resize() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const baseDpr = Math.min(window.devicePixelRatio || 1, 1.35);
        const scale = baseDpr * state.quality;
        const cw = Math.max(280, Math.floor(w * scale));
        const ch = Math.max(280, Math.floor(h * scale));
        if (canvas.width !== cw || canvas.height !== ch) {
          canvas.width = cw;
          canvas.height = ch;
          gl.viewport(0, 0, cw, ch);
        }
      },
      render(t) {
        gl.uniform2f(uniforms.uResolution, canvas.width, canvas.height);
        gl.uniform1f(uniforms.uTime, t);
        gl.uniform1f(uniforms.uScroll, state.smoothScroll);
        gl.uniform2f(
          uniforms.uAngles,
          state.dragYaw + state.smoothPointerX * 0.2,
          state.dragPitch + state.smoothPointerY * 0.13
        );
        gl.uniform1f(uniforms.uZoom, state.smoothZoomBoost);
        gl.uniform1f(uniforms.uMode, state.mode);
        gl.uniform1f(uniforms.uIntro, state.intro);
        gl.uniform1f(uniforms.uImmersive, state.immersive ? 1.0 : 0.0);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      },
    };
  }

  function createFallback2D() {
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const stars = Array.from({ length: 160 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.5 + Math.random() * 1.4,
      a: 0.25 + Math.random() * 0.65,
    }));

    return {
      resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      },
      render(t) {
        const w = canvas.width;
        const h = canvas.height;
        ctx.fillStyle = '#050505';
        ctx.fillRect(0, 0, w, h);
        stars.forEach((s) => {
          ctx.fillStyle = `rgba(220,240,255,${s.a * (0.7 + 0.3 * Math.sin(t + s.x * 20))})`;
          ctx.beginPath();
          ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
          ctx.fill();
        });
        const cx = w > 900 ? w * (0.72 - state.smoothScroll * 0.2) : w * 0.5;
        const cy = h * 0.45;
        const rad = Math.min(w, h) * 0.14;
        const glowColor = state.mode > 0.5 ? 'rgba(255,180,80,' : 'rgba(0,229,255,';
        const grad = ctx.createRadialGradient(cx, cy, rad * 0.85, cx, cy, rad * 2.8);
        grad.addColorStop(0, `${glowColor}0.85)`);
        grad.addColorStop(1, 'rgba(5,5,5,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.9, 0, Math.PI * 2);
        ctx.fill();
      },
    };
  }

  const renderer = createWebGLRenderer() || createFallback2D();
  if (!renderer) return;

  function updateScrollTarget() {
    const doc = document.documentElement;
    const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
    state.scroll = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
  }

  window.addEventListener('resize', () => renderer.resize(), { passive: true });
  window.addEventListener('scroll', updateScrollTarget, { passive: true });

  window.addEventListener(
    'pointermove',
    (e) => {
      if (state.isDragging) {
        const dx = e.clientX - state.lastDragX;
        const dy = e.clientY - state.lastDragY;
        state.targetYaw -= dx * 0.0045;
        state.targetPitch = Math.max(-0.55, Math.min(0.65, state.targetPitch + dy * 0.0038));
        state.lastDragX = e.clientX;
        state.lastDragY = e.clientY;
        return;
      }
      state.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      state.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true }
  );

  canvas.addEventListener('pointerdown', (e) => {
    state.isDragging = true;
    state.lastDragX = e.clientX;
    state.lastDragY = e.clientY;
  });
  window.addEventListener('pointerup', () => {
    state.isDragging = false;
  });
  window.addEventListener('pointercancel', () => {
    state.isDragging = false;
  });

  window.addEventListener(
    'wheel',
    (e) => {
      if (!state.immersive) return;
      state.zoomBoost = Math.max(-1.2, Math.min(2.2, state.zoomBoost - e.deltaY * 0.0016));
    },
    { passive: true }
  );

  renderer.resize();
  updateScrollTarget();

  let startTime = performance.now();
  let lastFrame = startTime;
  let slowFrames = 0;

  function loop(now) {
    const dt = Math.min((now - lastFrame) / 1000, 0.12);
    lastFrame = now;

    // Adaptive quality scaling if GPU struggles (>34ms frame)
    if (dt > 0.034 && state.quality > 0.45 && now - startTime > 600) {
      slowFrames++;
      if (slowFrames > 6) {
        state.quality = Math.max(0.45, state.quality - 0.14);
        renderer.resize();
        slowFrames = 0;
      }
    }

    const elapsed = (now - startTime) * 0.001;
    const lerp = Math.min(1, dt * 5.0);

    // Quick crisp optical aperture reveal (~0.55s)
    state.intro = Math.min(1.0, state.intro + dt * 2.2);
    state.mode += (state.targetMode - state.mode) * Math.min(1, dt * 3.8);
    state.smoothScroll += (state.scroll - state.smoothScroll) * lerp;
    state.smoothPointerX += (state.pointerX - state.smoothPointerX) * (lerp * 0.75);
    state.smoothPointerY += (state.pointerY - state.smoothPointerY) * (lerp * 0.75);
    state.dragYaw += (state.targetYaw - state.dragYaw) * lerp;
    state.dragPitch += (state.targetPitch - state.dragPitch) * lerp;
    state.smoothZoomBoost += (state.zoomBoost - state.smoothZoomBoost) * lerp;

    const baseDist = 16.2 + (12.6 - 16.2) * Math.sin(state.smoothScroll * Math.PI);
    state.radiusRatio = Math.max(1.85, baseDist - state.smoothZoomBoost * 2.6);

    const animTime = prefersReducedMotion ? 1.5 : elapsed;
    renderer.render(animTime);

    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
})();
