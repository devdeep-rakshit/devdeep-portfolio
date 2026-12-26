# Devdeep Rakshit — Singularity Portfolio

A dark, futuristic, *Interstellar*-inspired developer portfolio powered by a **zero-dependency WebGL Schwarzschild black hole raytracer**.

**Live Site:** https://devdeep-rakshit.github.io/devdeep-portfolio/

## Highlights

- **Real-Time Gravitational Lensing Shader (`blackhole.js`)** — Per-pixel midpoint integration of curved null geodesics around a Schwarzschild black hole, producing an event horizon shadow, thin photon ring, cross-faded Keplerian FBM accretion disk, relativistic Doppler beaming, and a lensed procedural starfield.
- **Dual Spectrum Modes** — Switch live between **Singularity** (neon cyan `#00E5FF` / electric purple `#8B5CF6`) and **Gargantua** (classic *Interstellar* amber / gold / ivory).
- **Interactive Orbit View** — Hide the UI to drag around the black hole and zoom in toward the photon ring.
- **General Relativity Telemetry HUD** — Live orbital radius ($r / r_s$), gravitational time dilation factor ($1 / \sqrt{1 - r_s/r}$), and mission clock driven by scroll position.
- **Mission Archive & Dossier Drawer** — Detailed specs for verified public GitHub projects (**AirBridge**, **DuplexPulse**, **UPI Studio**) and ongoing lab tracks (**Cybersecurity Lab**, **Web Experiments**).
- **Command Console (`>_` or `/`)** — Interactive terminal with commands to inspect missions, jump sections, toggle spectrum modes, launch orbit view, and toggle audio.
- **Procedural Ambient Audio (`audio.js`)** — Optional Web Audio API space-organ synthesizer (muted by default).
- **Zero Frameworks & Mobile-First** — Fast single-pass static site engineered for instant loading from an Instagram bio on GitHub Pages.

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.
