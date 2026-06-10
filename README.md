# Dopamine Drift

An interactive web poster drifting through dopamine, stimulus loops, and receptor noise.

도파민, 자극 루프, 수용체 노이즈를 떠도는 인터랙티브 웹 포스터.

![Dopamine Drift preview](public/preview.png)

## Live

https://dopamine-drift-weld.vercel.app

## Overview

`Dopamine Drift` is a monochrome frontend poster study about reward circuitry, overstimulation, craving, tolerance, and crash loops. It translates the visual language of xeroxed drug-warning ephemera, Y2K underground magazine layouts, neuroscience diagrams, halftone scans, and compressed typography into a modern Next.js interface.

This is intentionally not a clean SaaS landing page. The interface is dense, noisy, anxious, and poster-like.

## Highlights

- Massive compressed typography and high-contrast black-and-white composition
- Realistic degraded eye hero image with halftone and scan-noise treatment
- Stimulus specimen grid with hover inversion, border flicker, and procedural SVG visuals
- Nonlinear reward-loop section with pressure meters, signal-loss field, and receptor-noise artifacts
- Scroll motion, subtle glitch behavior, moving texture overlays, and responsive poster layouts

## Stack

- Next.js App Router
- TypeScript
- React components
- Tailwind CSS
- Framer Motion
- SVG, CSS noise, halftone, blend-mode, and procedural texture systems

## Visual Reference

This project was built as a design reinterpretation study inspired by a `DOPAMINE` poster reference found on Pinterest:

https://kr.pinterest.com/pin/734509020513683493/

The reference is credited for visual inspiration only. The implementation, layout system, generated eye asset, procedural graphics, interactions, and code are original project work.

## Local Development

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000`.

## Production Build

```bash
npm run typecheck
npm run build
```

## Credits

Designed and built by `alias675`.
