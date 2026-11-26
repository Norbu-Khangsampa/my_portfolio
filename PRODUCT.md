# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Plain static HTML, CSS and JavaScript with no build step, hosted on GitHub Pages. Fonts load from Google Fonts; everything else is local (`index.html`, `css/tokens.css`, `css/style.css`, `js/main.js`, `assets/`).

## Users

**Primary: recruiters and university/industry hiring screeners** filling summer 2027 internships and co-ops in automation, embedded systems and controls. They are often non-specialists, skimming quickly, and need to answer "who is this, what can he do, is he available, how do I reach him" within seconds.

**Secondary: hiring engineers and technical leads** who follow a recruiter's referral and read the project detail to judge real depth (firmware, state machines, fail-safe design, gateway architecture).

## Product Purpose

A single-page personal portfolio for Tenzin Norbu Gurung ("Tenzo"), a Mechatronics Engineering undergraduate at Kent State University (class of 2028). It exists to win summer 2027 internship and co-op conversations. Success is a recruiter reaching out by email or LinkedIn, or forwarding the page to an engineer.

## Positioning

Embedded motion control with safety owned at the edge: firmware at the motor, a gateway above it, and a fail-safe in between. IoT is the supervision layer, not the headline. The evidence is a working, solo-built motor-control testbed with a documented 2,000 ms heartbeat fail-safe and concrete problems solved, presented with exact, unembellished status labels.

## Operating Context

- Visitors arrive from a résumé link, LinkedIn, GitHub, email signatures or career-fair follow-ups, on laptop and phone.
- The page is evaluated alongside a résumé (PDF not yet published; the button reads "Résumé · soon").
- Contact paths: email (primary), LinkedIn, GitHub.

## Capabilities and Constraints

- One page with sections: hero, Projects (Motor Testbed, Project Sentinel), Research (SURE), Skills & coursework, About, Contact.
- Light/dark theme toggle that follows the system until the visitor chooses; choice stored in `localStorage`.
- Must stay deployable to GitHub Pages as static files with no build step.
- Existing section naming uses a record metaphor ("Side A" for projects, "Side B" for research, "Liner notes" for skills, "Last pressed" in the footer). This is incumbent copy, not a confirmed binding commitment.
- Open: résumé PDF, project media, GitHub repo links and stop-time test data do not exist yet (marked "coming soon").

## Brand Commitments

- Name: Tenzin Norbu Gurung; goes by "Tenzo". Initials TG (used in the site's seal mark).
- Voice: first person, plain and specific, short sentences, concrete numbers and part names over adjectives.
- No AI-template copy: no buzzwords ("passionate", "leveraging", "cutting-edge"), no emoji bullets, no vague claims. Every project line says what was built, with what, and what it does.
- **Honesty is binding.** Never overstate status, results, scope or ownership. Keep explicit labels such as "not built yet", "proposal stage, no experimental results", "early learning build", "built solo" and "coming soon".

## Evidence on Hand

- Motor control & telemetry testbed (fall 2026, working, solo): architecture (browser dashboard → Raspberry Pi 5 gateway with Flask + Mosquitto MQTT → Arduino Uno R3 firmware over USB serial), 2,000 ms heartbeat fail-safe, four documented problems solved, hardware list.
- Project Sentinel: early computer-vision tracking prototype (Pi 5, OpenCV, SG90 servo), completed learning build.
- SURE research, summer 2026: jitter-aware perceptual deadband adaptation for haptic teleoperation over wireless networks; outcome was a proposal, methodology write-up and 8-week roadmap. **No experimental results exist.**
- Skills and coursework lists through spring 2027.
- Absent, must not be fabricated: résumé PDF, demo video, photos, repo links, test data, testimonials, employer names, metrics beyond those stated.

## Product Principles

1. **Recruiter in seconds, engineer in minutes.** The top of the page must answer identity, focus, availability and contact at a glance; depth sits below for whoever keeps reading.
2. **Exact over impressive.** Status, scope and results are stated precisely; a modest true claim beats a strong vague one.
3. **Show the mechanism.** Prefer concrete architecture, numbers and problems solved over skill adjectives.
4. **Contact is always close.** Email is the primary action and is reachable from the hero and the end of the page.
5. **Static and durable.** Nothing should require a build step, server or framework to keep the site live on GitHub Pages.

## Accessibility & Inclusion

Target WCAG 2.1 AA (inferred from the existing implementation, not separately confirmed): skip link, keyboard-reachable navigation and theme toggle, sufficient contrast in both themes, decorative SVG hidden from assistive tech, and respect for `prefers-reduced-motion`.
