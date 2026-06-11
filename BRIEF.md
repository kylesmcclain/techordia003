# Techordia 003 — Build Brief

Staging rebuild of techordia.com. Deploys to `https://kylesmcclain.github.io/techordia003/`.
Every page agent reads this whole file before writing a line.

---

## 1. Hard facts (never invent, never alter)

| Fact | Value |
|---|---|
| Company | Techordia (Techordia, LLC) |
| Phone | 877-925-4785 — display as `877·925·4785`, link `tel:8779254785` |
| Founded | 2014 |
| Email | none published. Do not invent one. |
| Location wording | Do NOT use location-limited wording ("Bay Area businesses", "local clients only"). No street address. |
| Reviews | 5.0 stars, 8 reviews on Yelp. Link: `https://www.yelp.com/search?find_desc=Techordia` |
| LinkedIn | `https://www.linkedin.com/company/techordia-llc` |
| Form | POST `https://api.web3forms.com/submit`, access_key `2966d2b3-a102-4efe-82bd-7355a2a27027`, redirect `https://kylesmcclain.github.io/techordia003/contact.html?sent=1` |
| Named vendor tech | Microsoft 365 only. No certifications, no partner logos (we don't have permission), no pricing figures. |
| Founders | Two co-owners. One civilian career making complicated systems simple; one military-trained, finishes the mission. Do NOT name them in site copy. |
| Values (TAPCQI) | Thorough · Accountable · Pride in your work · Commitment · Quality · Integrity |
| Engagement model | Assess → Stabilize → Operate → Improve |
| Tagline thread | "Connected and protected" |

**Claims we may make because the company already makes them:** flat monthly bill, no surprise charges when things break; a person answers the phone (no phone tree, no chatbot); we test our backup restores; security paperwork your insurer asks for; response times put in writing (never state a number); free consultation, zero obligation; "if we're not the right fit, we'll say that too"; some clients have been with us most of a decade; new hires set up before their first morning; license reviews that often pay for part of the service; a rollback plan stays on standby during projects.

**Claims we may NOT make:** any uptime %, response-time number, client count, device count, certification, guarantee with a dollar figure, location-limited service area, named clients outside the Yelp quotes below.

### Testimonials (verbatim, with attribution — do not edit the words)
1. "If there were 10 stars I'd give them all. I was locked out of my email for days, and as an attorney that was hugely disruptive. Techordia were immediately available, knowledgeable, and calm under pressure." — **Marlene G., Yelp · Jun 2025**
2. "Ben, Wilson and the team have provided outstanding IT services across the 9 years I've worked with them. Anybody looking for a new IT MSP, look no further." — **Andy B., Yelp · Jun 2024**
3. "We've worked with Techordia for over 5 years. They manage our IT daily and have run multiple large-scale projects. Professional, knowledgeable, and highly recommended." — **Kristin K., Yelp · Jul 2023**
4. "Best IT company to work with. Very efficient and knowledgeable, quick to respond, and very friendly. Would highly recommend them." — **Darcy R., Yelp · Jul 2023**

Placement: home = 1, 2, 3, 4 (carousel/grid). managed-it = Andy B. it-projects = Kristin K. cybersecurity = Marlene G. co-managed-it = Darcy R. techordia-way = Andy B. contact = Darcy R. (short, beside the form). A page shows ONE quote inline (home is the exception).

---

## 2. Voice — how Techordia talks

The reader is a business owner or office manager whose week is already full. Not an engineer.

- Write like one of the two owners talking across a desk. First person plural. Contractions always.
- Short declaratives. Then a fragment when it earns it. Vary sentence length hard — follow a long sentence with a four-word one.
- Sentence case headlines. 3–8 words. No colons in headlines. No "solutions", no "services" standing alone as a headline.
- Explain every technical idea in the same breath, in plain words ("MFA — the second check on top of your password").
- Honesty is the brand: admit what's hard, say what we won't do, name the unsexy work. "Sometimes the right answer is to buy nothing, and we'll say so."
- Concrete beats abstract every time: name the printer, the Monday morning, the invoice, the locked email account. Use the real things from the testimonials.
- Opinions allowed. "Annual security training nobody remembers is a waste of everyone's time. Little and often works."
- One metaphor per page maximum. We are not building a fortress, a journey, and a tapestry on the same screen.
- CTAs name the next step: "Book a free consultation", "Call 877·925·4785", "Scope a project". Primary CTA label sitewide: **Book a free consultation**.

### Banned (full guide in `_research/research_antiAiCopy.md` — read it)
- Words: seamless, robust, elevate, unlock, empower, leverage, streamline, harness, delve, comprehensive, holistic, end-to-end, cutting-edge, innovative, world-class, transform, optimize, enhance, solutions (as filler), ecosystem, landscape, journey, game-changer, stakeholders, "peace of mind" (allowed ONCE sitewide, only next to a specific promise).
- Openers: "In today's …", "Whether you're … or …", "Look no further", "We understand that…", "That's where we come in", rhetorical-question section openers (one per SITE max).
- Structures: "not just X, it's Y" negative parallelism (zero uses); rule-of-three ("Fast. Reliable. Secure.") — max one triad per page; em dashes — max 3 per page; colon headlines ("X: Y"); identical-shaped card copy in a grid (vary lengths and grammar).
- Formatting: no emoji anywhere, no Title Case Headlines, no bold-keyword-colon bullet walls, no "…and more!".

### Self-check before returning a page
1. Search your HTML for every banned word. Zero hits or justify.
2. Count em dashes (`—`): ≤3. Count triads: ≤1.
3. Read the hero aloud: could a competitor paste it unchanged? Rewrite until no.
4. Are paragraph blocks varied in shape, or uniform rectangles? Vary.

---

## 3. Design system

Total visual departure from the current site (dark navy + blue/teal gradient + Space Grotesk). New direction: warm editorial paper, midnight ink, the logo's blue and teal as sharp accents only, one amber geometric accent. Feels like a well-set print brochure that happens to be a website. Quiet confidence, generous whitespace, hairline borders, small radii. No glassmorphism, no purple, no bento grids, no big soft shadows, no gradient washes.

All tokens live in `assets/css/app.css` (already written — READ IT and use existing classes; do not invent new CSS unless a page truly needs a small page-specific block, which goes at the END of app.css under a `/* page: X */` comment).

- Type: Fraunces (display, serif, warm) / Source Sans 3 (body) / IBM Plex Mono (eyebrows, numbers, phone, small labels).
- Color: `--paper #f7f5f0`, `--ink #16213a`, `--midnight #0e1830` (dark bands), `--blue #1c63d6`, `--teal #149f99`, `--amber #f2a91f` (tiny accents only).
- Motif: the "flag" — a small parallelogram clipped like the logo's T. Used as eyebrow tick, list marker, section accent. Already in CSS as `.flag`.
- Light page, light header; dark midnight CTA bands and selected dark sections; footer is light paper-2 (the logo doesn't sit well on dark).
- Motion: `.reveal` fade-up via IntersectionObserver (already in site.js), staggered with `data-d="1|2|3"`. Hero has a CSS-only load stagger. Nothing else moves.

## 4. Shared markup

`_templates/page-shell.html` contains the EXACT header, footer, head block, and script tags every page must use. Copy it verbatim; change only: `<title>`, meta description, canonical/og URLs, the `is-active` nav link, and `<main>` contents. Asset paths are relative (`assets/...`), never absolute.

Head pattern per page:
- title: `<Page-specific, sentence case> | Techordia` (home: `Techordia — IT support from people who pick up the phone`)
- meta description: 140–160 chars, plain voice, page-specific.
- canonical + og:url: `https://kylesmcclain.github.io/techordia003/<page>.html`
- og:image: `https://kylesmcclain.github.io/techordia003/assets/img/logo.png`

## 5. Page blueprints

Common rules: every page ends CTA band → footer. Every service page carries exactly one testimonial and a 3-question FAQ (`<details>`). Breadcrumb on subpages. H1s below are FINAL copy. Ledes are direction — refine within voice rules.

### index.html
1. Hero (paper, light): eyebrow `Managed IT support · since 2014`; **H1: "IT support from people who pick up the phone"**; lede: we run the day-to-day technology a business sits on — computers, Microsoft 365, network, security, backups — connected and protected, and when something breaks a person answers. CTA: Book a free consultation + phone link. Trust strip under hero: Yelp 5.0 / 8 reviews (linked), "Since 2014", "Owner-run".
2. The bad week (problem section, prose not cards): the ticket sent twice, the three-day-old "we'll escalate it" email, the printer that won't talk to the new laptop while payroll is due. "That's usually the week people call us." Short.
3. Two ways to work with us: Managed IT (we run all of it) / Co-Managed IT (we back up your IT person). Two cards, different lengths. Links.
4. Connected and protected (services overview): two groups — Connection (Managed IT, Co-Managed IT, Microsoft 365 & cloud, hardware & network, support desk, IT projects) and Protection (cybersecurity, backup & recovery, continuity, security awareness, compliance & risk). Each item links to services.html anchor or its page.
5. Why people stay (4 points, real claims): the bill stays flat / a person answers / we test our restores / paperwork your insurer asks for. Vary the card copy shapes.
6. Reviews: all 4 quotes, names + Yelp + dates, linked Yelp summary (5.0, 8 reviews).
7. The two of us (story teaser, midnight band or split): one owner from a civilian career making complicated systems simple, one from the military where the mission gets finished. Link → techordia-way.html.
8. CTA band: "Tell us what's not working." Free consultation, zero obligation, "If we're not the right fit, we'll say that too."

### services.html
Breadcrumb. **H1: "Everything we do, on one page"** — lede: no maze of service pages; Connection keeps work moving, Protection keeps trouble out.
1. Two anchor cards: Connection / Protection.
2. "Comes standard" strip (4 short items: proactive maintenance, security built in, one place to call, plain reporting).
3. Connection section (#connection): 6 entries — Managed IT*, Co-Managed IT*, Microsoft 365 & Cloud (#cloud), Hardware & Network (#hardware-network), Support Desk (#support-desk), IT Projects*. (* = link to its page.) Write each at different lengths; concrete inclusions.
4. Protection section (#protection): 5 entries — Cybersecurity*, Backup & Recovery (#backup-dr), Continuity Planning (#continuity), Security Awareness (#awareness), Compliance & Risk (#compliance).
5. "Which one do you need?" — 4 plain scenarios mapping needs to offerings (daily ownership → Managed IT; have IT staff → Co-Managed; worried about risk → Cybersecurity; office move/migration → Projects).
6. FAQ ×3: Do we have to take everything? / What does it cost? (flat monthly bill, free consultation gives a real number — no figures) / Can you work with our existing IT person? CTA band.

### managed-it.html
Breadcrumb. Eyebrow `Managed IT`. **H1: "We run your IT so you don't have to"**. Lede: one accountable team for users, devices, Microsoft 365, security, backups, vendors. Flat monthly bill. Problems stay ours to fix.
1. Who this is for (short prose): no IT staff, or IT is a side job of whoever's most technical.
2. What's inside — six blocks, generous detail, concrete: Help desk & support (a person answers; no phone tree; issue owned to resolution) / Cybersecurity & compliance (sign-ins, devices, email; insurer paperwork) / Microsoft 365 & cloud (licenses reviewed — often pays for part of the service) / Backup & disaster recovery (restores proven by running them; written plan for what comes back first) / Hardware, network & vendors (we deal with the internet provider so you don't hold the line) / IT strategy (quarterly, real numbers for the year ahead; no commission on what you buy).
3. The rhythm: Daily (answer & fix) / Ongoing (maintain & improve) / Quarterly (review & plan). Mono numbers.
4. Testimonial: Andy B.
5. FAQ ×3: How fast do you respond? (response expectations in writing during onboarding — no number) / What's onboarding like? (Assess → Stabilize first weeks, riskiest things first) / Do we sign a long contract? (answer honestly-generic: the consultation covers terms; month-to-month emphasis NOT claimable — do not invent. Frame: "we earn the renewal" without stating contract length).
6. CTA band: "Ready to stop thinking about IT?"

### co-managed-it.html
Breadcrumb. Eyebrow `Co-Managed IT`. **H1: "Backup for the IT team you already have"**. Lede: your IT person knows the business better than we ever will; what they're missing is depth — escalation, tooling, coverage, another pair of hands.
1. The honest framing: we don't replace internal IT. Plenty of MSPs quietly pitch the owner to take the whole thing over. We won't.
2. What we add (varied list): enterprise tooling without the licenses headache; escalation depth for the weird stuff; coverage for vacations and sick days; documentation that survives turnover; project muscle; security operations.
3. How ownership splits: your team owns the relationships and context / shared ticket queue and reporting / we own the heavy lift and the 2 a.m. stuff (careful: don't claim 24/7 staffing — phrase as "the work your team shouldn't have to carry alone").
4. Testimonial: Darcy R.
5. FAQ ×3: Will you try to replace our IT manager? (No. Next question.) / Who do employees call? / Can we start small?
6. CTA band.

### cybersecurity.html
Breadcrumb. Eyebrow `Cybersecurity`. **H1: "Security that holds up on a bad day"**. Lede: most breaches aren't clever hacking, they're a guessed password and a convincing email. Layers, kept current, with proof for your insurer.
1. No fear tactics, stated outright: we won't show you a hoodie-and-padlock slideshow. Opinionated, calm.
2. The layers (6, concrete): sign-in protection (MFA explained plainly) / device protection (patching, disk encryption) / email defense (filtering, impersonation) / access control (people can reach what they need, nothing else) / backup & recovery (the layer that saves you) / awareness (little and often beats annual training nobody remembers).
3. Insurance & compliance angle: the questionnaire your insurer sends, answered with evidence, not guesses.
4. Testimonial: Marlene G. (the locked-out attorney — real stakes, real response).
5. FAQ ×3: We're small, are we really a target? (yes — automated attacks don't check company size) / Do we need all six layers? / What about cyber insurance?
6. CTA band: "Find out where you stand." Free consultation framing.

### it-projects.html
Breadcrumb. Eyebrow `IT Projects`. **H1: "Big changes without the bad Monday"**. Lede: office moves, migrations, hardware refreshes, security rollouts — planned, rehearsed, and reversible.
1. Five steps with mono numbers: Scope (agree on the goal) / Prepare (find problems early) / Cutover (make the switch) / Test (real people try it before we call it done) / Handoff (documented, nothing left to chase). The rollback line: a way to undo it stays on standby the whole time.
2. Typical projects (4, concrete): Microsoft 365 moves (nobody loses their mail) / office moves (internet, Wi-Fi, cabling, the move itself) / security rollouts / hardware refresh (swapped in without drama).
3. Project, then managed: most projects roll into Managed IT, so what we build keeps getting looked after.
4. Testimonial: Kristin K. ("multiple large-scale projects").
5. FAQ ×3: How long does a migration take? (depends on size — scoping call gives a real timeline, not a guess) / What if something breaks mid-cutover? (rollback) / Do you do one-off projects without a contract? (yes).
6. CTA band: "Have a move or migration coming up?" CTA: Scope a project.

### techordia-way.html
Breadcrumb. Eyebrow `Who we are`. **H1: "The Techordia Way"**. Lede: take the qualities you'd want in a person and run a business on them.
1. Our story (prose, 3 paragraphs, no cards): two owners — civilian systems background + military discipline; started 2014; when something breaks we own it from first alert to final fix; no stalling, no jargon-hiding.
2. The six qualities (TAPCQI grid, keep glosses tight and human — they may be lightly rewritten but stay one line each).
3. Vision & Mission, rewritten human: vision = the team companies call first; mission = take the weight of technology off the businesses we serve, and translate tech decisions into plain operational and money terms.
4. How an engagement runs: Assess / Stabilize / Operate / Improve with one honest line each.
5. Testimonial: Andy B. + linked Yelp 5.0/8 line.
6. CTA band: "Want this standard running your IT?"

### contact.html
Breadcrumb. Eyebrow `Contact`. **H1: "Talk to a real person"**. Lede: tell us what's going on; we'll give you an honest read on where things stand. Nobody here works from a script.
1. Form (left) — fields exactly: name, company, work email, phone, company size select (1–19, 20–50, 51–100, 101–200, 200+), interest select (Managed IT, Co-Managed IT, Cybersecurity, IT project or migration, Backup or recovery, Not sure yet), message ("What's prompting your interest?"). Submit: "Send my request". Hidden web3forms fields per §1. JS handles success message via `?sent=1` param + fetch fallback (already in site.js — use `id="contact-form"` and `#form-status`).
2. Right rail: what you get from the consultation (honest read on where your IT stands / shortlist of what's worth fixing first / what good support should cost for your size / zero obligation); call 877·925·4785; LinkedIn; Yelp badge 5.0 · 8 reviews; short Darcy R. quote.
3. No CTA band on this page (the page is the CTA). Footer directly.

### 404.html
Tiny. **H1: "That page isn't here"**. One human line ("It may have moved when we rebuilt the site. The things people usually want:") + links: home, services, managed IT, contact, phone. No CTA band. Mark nav `is-active` none.

## 6. Files & conventions
- Pages at repo root. Assets under `assets/css|js|img`. `.nojekyll` present.
- Cache-bust query `?v=003` on css/js/logo references.
- Semantic HTML, one `<h1>` per page, alt text on images, labels on inputs, `aria-expanded` handled by site.js for nav.
- Internal links relative. External links `target="_blank" rel="noopener"`.
- Footer year span `id="yr"`.
