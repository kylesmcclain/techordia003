# Techordia Staging Site — Facts and Content Inventory

Source: 9 HTML files in `F:/Users/kyle.mcclain/OneDrive - Techordia/techordia_branding` (branch `staging-deploy-review`).

---

## 1. HARD FACTS (must stay accurate in any rebuild)

| Fact | Value | Where |
|---|---|---|
| Company name | **Techordia** (LinkedIn slug suggests legal name "Techordia, LLC") | All pages |
| Phone | **877-925-4785** — displayed as `877·925·4785`, link `tel:8779254785` | Header, footer, CTA bands, contact page (every page) |
| Email address | **None published anywhere.** No mailto links on the site. | — |
| Physical address / location | **None published.** Location-specific wording was intentionally removed (recent commits: "Remove location-specific review URLs", "Remove location-limited client wording"). | — |
| Founding year | Not stated explicitly. Implied longevity from reviews: client "partnered with Techordia since **2010**" (Vicki W.) and "across the **9 years** I've worked with them" (Andy B., Jun 2024). | index.html reviews |
| Certifications | None named anywhere. | — |
| Partner/vendor product names mentioned | **Microsoft 365** (only named vendor platform). Yelp and LinkedIn as third-party profiles. Google Fonts, Web3Forms as infrastructure. | Multiple pages |
| Review score / count | **5.0 stars, 8 Yelp reviews** ("(8 Yelp reviews)" on home; "8 reviews on Yelp" on contact). 5 reviews quoted on-site. | index.html, contact.html |
| Yelp URL | `https://www.yelp.com/search?find_desc=Techordia` (generic search URL, used for summary bar, every "Read more" link, and contact badge) | index.html, contact.html |
| LinkedIn URL | `https://www.linkedin.com/company/techordia-llc` | Footer (all pages), contact.html |
| Form endpoint | **Web3Forms**: `action="https://api.web3forms.com/submit"` method POST | contact.html |
| Web3Forms access_key | `2966d2b3-a102-4efe-82bd-7355a2a27027` | contact.html hidden input |
| Form hidden fields | `subject = "New consultation request from techordia.com"`; `from_name = "Techordia website"`; `redirect = "https://kylesmcclain.github.io/techordia-site-staging/contact.html"`; honeypot checkbox `name="botcheck"` class `hp` | contact.html |
| Form id | `id="review-form"` with `#form-status` live-region status element | contact.html |
| Canonical/OG base URL (staging) | `https://kylesmcclain.github.io/techordia-site-staging/` (per-page canonicals + og:url; og:image = `.../assets/img/logo.png`). Note: hidden subject references **techordia.com** as the real domain. | All pages |
| Legal text | `© 2026 Techordia. All rights reserved.` (year in `<span id="yr">`, JS-updated) paired with tagline "Connected and protected IT for businesses and organizations." No privacy policy or terms pages exist. | Footer, all pages |
| Brand tagline | "Connected and protected IT for businesses and organizations." | Footer (all pages) |
| Core brand promise lines | "No jargon. No robot runaround." / "Human IT support that keeps business connected and protected" | index.html, meta descriptions |

---

## 2. FULL SERVICE CATALOG

The site organizes everything under two pillars: **Connection** (keeps work moving) and **Protection** (reduces risk). Nav/footer list 5 items per pillar. IT Projects has a page but is not in the nav dropdowns.

### CONNECTION pillar

1. **Managed IT (Managed IT Support / Managed IT Services)** — dedicated page `managed-it.html`, anchor `services.html#managed`. "One accountable IT team" running day-to-day IT end to end: users/onboarding (joiners-movers-leavers), devices and hardware, Microsoft 365 and cloud, security operations, backups and recovery, vendor coordination. Operating rhythm: Daily (answer & fix), Ongoing (maintain & improve), Quarterly (review & plan).
2. **Co-Managed IT** — dedicated page `co-managed-it.html`, anchor `services.html#co-managed`. Adds capacity, tools, monitoring, documentation, escalation, security operations, cloud administration, vendor follow-up, and project help to an existing internal IT team; explicitly does not replace it. Built on a defined shared-ownership model (your team owns context / shared layer of tickets-tools-reporting / Techordia owns the heavy lift).
3. **Microsoft 365 & Cloud** — anchor `services.html#cloud` (no standalone page). Email, files, collaboration, sign-ins, file sharing, licensing, and cloud platforms "configured securely and managed carefully" / kept "secure and tidy."
4. **Hardware & Network** — anchor `services.html#hardware-network`. Computers/devices, network gear, cabling, Wi-Fi, hardware refreshes, and office technology "scoped, installed, tested, and documented"; cross-links to IT Projects.
5. **Support Desk** — anchor `services.html#support-desk`. Human help desk: "Responsive help from engineers who know your environment and stay with the issue until it is resolved."
6. **IT Projects** — dedicated page `it-projects.html` (anchor `services.html#hardware-network` links to it; also appears on home as "IT Projects" and on managed-it as "Projects & Rollouts"). Moves, migrations, rollouts, cabling, cutovers, hardware refreshes via a 5-step process (Scope → Design → Prepare → Cutover → Handoff). Typical projects: Microsoft 365 (email moves, account cleanup, licensing, security hardening), Network & cabling, Security rollouts, Hardware refresh.

### PROTECTION pillar

7. **Cybersecurity (Cybersecurity Operations)** — dedicated page `cybersecurity.html`, anchor `services.html#cyber`. Layered defense: sign-in protection (MFA-style stronger logins, least privilege), device protection (patching, disk encryption), email defense (filtering, phishing/impersonation protection), access control, backup and recovery, security awareness, monitoring, and incident response readiness. Anti-fear-tactics positioning.
8. **Backup & Recovery** — anchor `services.html#backup-dr`. Verified/checked backups, restore planning, recovery paths for ransomware, hardware failure, deletion, and service disruption.
9. **Continuity Planning** — anchor `services.html#continuity`. Roles, recovery priorities, vendor dependencies, and response steps documented "before a disruption forces the issue."
10. **Security Awareness** — anchor `services.html#awareness`. Practical employee training and reporting habits to spot phishing, unsafe requests, and data-handling issues early.
11. **Compliance & Risk** — anchor `services.html#compliance`. Controls, evidence, and risk documentation aligned to insurer, client, vendor, and audit expectations.

### "Every engagement" standard inclusions (services.html)
Proactive maintenance; Security-first delivery; Clear support paths; Plain reporting.

---

## 3. PER-PAGE INVENTORY

### index.html
- **Title:** `Techordia — human IT support that keeps business connected and protected`
- **Meta description:** "Techordia keeps businesses and organizations connected and protected with managed IT, cybersecurity, cloud, backup, projects, and human support. No jargon. No robot runaround."
- **H1:** "Human IT support that keeps business connected and protected"
- **Sections:**
  1. **Hero** — eyebrow "Managed IT · Connected and protected"; CTA "Book a consultation"; FX globe animation with caption "We keep clients running with practical technology and real human support across the people, offices, cloud systems, and devices they rely on." Stat-line trio: **Connected / Protected / Human** with one-line descriptors.
  2. **Why Techordia** — h2 "Technology handled with ownership and plain answers". Four cards: "We prevent problems", "Security is part of the service", "Everything is explainable", "No robot runaround" ("Support is handled by people who know your environment and stay with the issue until it is resolved.").
  3. **Built for real businesses** — h2 "Built for every part of the business". Four audience cards: Owners & executives, Operations leaders, Finance & admin, Internal IT teams. Lede: "Owners need less risk. Finance needs predictable spend. Operations needs fewer interruptions. Internal IT needs capacity. Employees need help that moves."
  4. **Yelp reviews carousel** (`#reviews`) — h2 "What our clients say"; "5-star reviews from clients on Yelp."; summary bar 5.0 / 8 reviews; 5 review cards (see §4).
  5. **Services teaser** (`#services`, dark) — h2 "One side keeps work moving. The other keeps it protected." Two model cards: CONNECTION "Keep the business running" and PROTECTION "Reduce risk before it becomes disruption", each with 3 tick bullets.
  6. **Capabilities grid** (`#capabilities`) — h2 "Support, cloud, hardware, security, backup, and planning in one place". 10 service cards (5 CONNECTION: Managed IT Support, Microsoft 365 & Cloud, Hardware & Network, Support Desk, IT Projects; 5 PROTECTION: Cybersecurity, Backup & Recovery, Continuity Planning, Security Awareness, Compliance & Risk). Lede: "We do not just fix things when they break. We keep the daily experience cleaner: clearer support, stronger protection, better documentation, cleaner vendors, and fewer surprises."
  7. **CTA band** — h2 "Need your IT better connected and better protected?" Copy: "Start with a straightforward consultation. We will look at your current setup, identify the obvious risks and quick wins, and explain a practical next step in plain English. No pressure."
- **Strongest verbatim lines:** "Simple promise, serious execution: Techordia keeps your people productive, your systems reliable, and your data protected. No jargon. No robot runaround. Just humans who know what to do next." / "Good IT should feel calm."

### services.html
- **Title:** `Services — Techordia | Connected and protected IT services`
- **Meta description:** "Managed IT, Co-Managed IT, cybersecurity, cloud, backup, projects, cabling, hardware, and support desk services for businesses and organizations."
- **H1:** "Business IT kept connected and protected"
- **Sections:**
  1. **Selector hero** — breadcrumb Home / Services; eyebrow "Connection and Protection"; two selector cards linking `#connection` and `#protection`; FX "selector" graphic. Lede: "Start with the side that needs attention. Connection keeps people, devices, cloud, networks, and support moving. Protection reduces risk around security, backup, continuity, awareness, and evidence."
  2. **Every engagement** — h2 "The fundamentals come standard". Cards: Proactive maintenance, Security-first delivery, Clear support paths, Plain reporting ("We turn risk, tickets, spending, and roadmap items into decisions you can act on."). Lede: "Whichever model you choose, the basics are not optional: clear ownership, proactive maintenance, security awareness, and practical reporting."
  3. **#connection** (dark) — h2 "The IT that keeps people, devices, cloud, and offices working". 5 cards with anchor ids: `#managed` (Managed IT Services → managed-it.html), `#co-managed` (→ co-managed-it.html), `#cloud`, `#hardware-network` (→ it-projects.html), `#support-desk`.
  4. **#protection** (dark) — h2 "The safeguards that reduce disruption, data loss, and avoidable risk". 5 cards: `#cyber` (→ cybersecurity.html), `#backup-dr`, `#continuity`, `#awareness`, `#compliance`. Lede: "Protection is not one tool. It is maintained controls, recoverable data, prepared people, and a clear plan for security and continuity."
  5. **Choosing the right fit** — h2 "Start with the business problem, not the service label". Four cards: "Need daily ownership?" (Managed IT), "Already have IT staff?" (Co-Managed), "Worried about risk?" (Cybersecurity), "Facing a change?" (IT Projects).
  6. **CTA band** — h2 "We'll recommend a model in one call". "We will tell you, plainly, whether Managed IT, Co-Managed IT, Cybersecurity, or a project makes the most sense."

### managed-it.html
- **Title:** `Managed IT — daily IT support without the runaround | Techordia`
- **Meta description:** "Techordia manages daily IT support, computers, Microsoft 365, networks, security, backups, vendors, hardware, and follow-through for businesses and organizations."
- **H1:** "Daily IT support without the runaround"
- **Sections:**
  1. **Hero** — lede: "Techordia gives you one accountable IT team: real people who answer, fix, explain, protect, and keep improving the systems your business relies on."
  2. **What we own** — h2 "Support, systems, security, and strategy in one place". Six cards: Users & onboarding; Devices & hardware; Microsoft 365 & cloud; Security operations; Backups & recovery; Vendors & support ("One team to coordinate technology vendors, explain options, and keep the work moving until it is actually done."). Lede: "Managed IT is more than a help desk."
  3. **FX band** — "lanes" graphic, variant "managed"; caption "One accountable owner for every layer of your business IT."
  4. **Operating rhythm** (dark) — h2 "Proactive care you can see". DAILY Answer & fix / ONGOING Maintain & improve / QUARTERLY Review & plan ("Plain reporting turns tickets, risk, spend, and roadmap items into clear business decisions.").
  5. **Connected and protected catalog** — h2 "Managed clients get connection and protection together". 10 tagged cards (5 CONNECTION incl. "Projects & Rollouts", 5 PROTECTION). Lede: "The best managed IT is not just maintenance."
  6. **FAQ** — h2 "Managed IT questions we hear often". Q: "What happens when we switch providers?" (discovery, access cleanup, documentation, backup review, monitoring setup, transition plan — "controlled instead of disruptive"); "Do users get real human support?" (Yes — people who "stay with the issue until it is resolved"); "Is cybersecurity included in managed IT?" ("Security is built into the operating rhythm.").
- Note: no closing CTA band; ends after FAQ.

### co-managed-it.html
- **Title:** `Co-Managed IT — extra help when your IT team is stretched | Techordia`
- **Meta description:** "Techordia supports internal IT teams with practical help, monitoring, cybersecurity, cloud support, projects, and clear shared ownership."
- **H1:** "Extra help when your IT team is stretched"
- **Sections:**
  1. **Hero** — CTA button "Map the ownership". Lede: "If your internal IT team is strong but stretched, Techordia adds the people, tools, monitoring, cybersecurity, cloud help, and project support that keep work moving."
  2. **Shared ownership** — h2 "Clear ownership so nothing gets dropped". Three cards: YOUR TEAM "Owns the context"; SHARED LAYER "Tickets, tools, and reporting"; TECHORDIA "Owns the heavy lift" ("Harder troubleshooting, cybersecurity operations, backup, cloud support, vendor follow-up, and project delivery.").
  3. **FX band** — "lanes" graphic; caption "Your team keeps the context. Techordia adds depth, tools, and follow-through."
  4. **Where it helps** (dark) — h2 "Your IT people should not have to carry everything". Six cards: Support overflow, Security operations, Project delivery, Cloud administration, Monitoring and patching, Vendor follow-up.
  5. **FAQ** — "Does Techordia replace our internal IT team?" (No); "How do we avoid confusion over who owns what?" ("everyone can see what is open, who owns it, and what happens next"); "Can you help during projects without taking over daily IT?" (Yes).
  6. **CTA band** — h2 "Let's map the ownership together". "...without stepping on the work your team already does well."

### cybersecurity.html
- **Title:** `Cybersecurity — practical protection that keeps business working | Techordia`
- **Meta description:** "Techordia delivers practical cybersecurity across sign-ins, computers, email, access, backup, awareness training, continuity, and incident response planning."
- **H1:** "Protection that helps your business keep working"
- **Sections:**
  1. **Hero** — CTA "Review our risks". Lede: "Security is not just software. It is people, process, monitoring, backup, training, and a plan for what happens when something looks wrong. No scare tactics, just practical protection that gets maintained."
  2. **Layered defense** — h2 "Block the threats, protect the data, and help your people spot trouble early". Six cards: Sign-in protection (stronger logins, access rules, password policy, least privilege — "make stolen credentials less dangerous"); Device protection (managed protection, patching, disk encryption, device standards); Email defense (filtering, phishing/impersonation protection, suspicious-message reporting); Access control; Backup and recovery; Security awareness.
  3. **FX band** — "layers" graphic; caption "A practical security program protects the work without burying the business in complexity."
  4. **Benefits** (dark) — h2 "Secure the basics before pressure hits". Six cards: Protect your reputation, Keep work moving, Meet expectations (insurer/vendor/client/audit), Train the first line, Prepare before disruption, Keep tools usable.
  5. **FAQ** — 4 items: biggest SMB risks ("Phishing, stolen credentials, unpatched devices, weak backups, risky access, and unclear incident response plans."); need awareness training? (Yes); "Will this be a fear-based sales pitch?" ("No. We focus on practical gaps, realistic risk, and the next useful step."); what to do if something suspicious happens (report, isolate, preserve evidence, follow plan).
  6. **CTA band** — h2 "Secure sign-ins, devices, email, backups, and response steps".

### it-projects.html
- **Title:** `IT Projects — moves, migrations, cabling, and rollouts with control | Techordia`
- **Meta description:** "Techordia delivers email migrations, security rollouts, office moves, cabling, hardware refreshes, and cutovers with clear scope and testing."
- **H1:** "Moves, migrations, and rollouts with control"
- **Sections:**
  1. **Hero** — eyebrow "Controlled delivery"; CTAs "Scope a project" + "See the process" (#process). Lede: "When a move, migration, new system, security requirement, or hardware refresh has to land cleanly, Techordia turns the work into a managed process with progress you can see."
  2. **FX band #process** — "timeline" graphic; caption "A staged delivery plan keeps surprises out of cutover day."
  3. **Delivery process** — h2 "Planned, staged, tested, then handed off". Steps: 01 SCOPE Define the job; 02 DESIGN Build the plan (incl. rollback approach); 03 PREPARE Stage before impact ("We pilot, preconfigure, document, and fix the obvious issues before production is touched."); 04 CUTOVER Move with control; 05 HANDOFF Make it operational; plus gradient card "Project, then managed" ("Project work is only successful when it can be supported cleanly afterward.").
  4. **Typical projects** (dark) — h2 "What we are usually brought in for". Four cards: Microsoft 365; Network & cabling; Security rollouts; Hardware refresh.
  5. **FAQ** — "Why do IT projects go sideways?" ("unclear scope, missed dependencies, rushed cutovers, weak communication, or poor handoff. We slow down early so the actual change window is calmer."); "Will there be downtime?"; "What happens after the project is done?".
  6. **CTA band** — h2 "Have a move, rollout, or migration coming up?" "Tell us the deadline and the goal."

### techordia-way.html
- **Title:** `The Techordia Way — how we run your IT | Techordia`
- **Meta description:** "The Techordia Way is how Techordia runs IT for businesses and organizations: the story behind the name and the standards we hold to on every ticket, project, and relationship."
- **H1:** "The Techordia Way"
- **Sections:**
  1. **Hero (centered)** — lede: "Techordia was built on a simple idea: bring the qualities of a great person into how a business runs."
  2. **Our story** — h2 "Why we built Techordia". Two key founder-story paragraphs (verbatim, preserve): "Techordia was built around a clear idea: blend a deep passion for technology and caring for people with a disciplined, mission-driven mindset. One co-owner comes from a civilian background, focused on making complex systems simple, keeping environments stable, and relentlessly looking after clients and their members when problems hit. The other is a military-trained partner whose experience brings discipline, resilience, and a 'finish the mission' mentality into how we operate every day." — and — "That combination is what makes Techordia who we are today: a team that teaches, trains, fights for our clients when things go wrong, and fully owns the work we do from first alert to final resolution. When something breaks or the stakes are high, we don't stall, point fingers, or hide in jargon. We move fast, communicate clearly, and take full ownership from start to finish. Our can-do attitude isn't a slogan; it's the standard for every ticket, every project, and every relationship. That is what we call, The Techordia Way!" (Establishes **two co-owners**: one civilian-background, one military-trained.)
  3. **Qualities graphic** — title "The Techordia Way", subtitle "The qualities of a great person, embodied in a business". Six qualities (acronym order spells brand-ish TAP-CQI): **Thorough** "See every task through completely, with no loose ends"; **Accountable** "Own your actions and their outcomes"; **Pride in your work** "Bring your best to everything you do"; **Commitment** "Follow through on every promise, every time"; **Quality** "Deliver work that meets the highest standard"; **Integrity** "Do what's right, even when no one is watching".
  4. **Vision / Mission** (HTML comment notes "real, from company overview" — treat as canonical). **Vision:** "A trusted technology partner for businesses and organizations" — "To be a team companies turn to first: the partner that reduces technology distractions and uncertainty so leaders can focus on their customers, their people, and the opportunities ahead with a clear IT owner beside them." **Mission:** "To reduce the weight of technology for the organizations we serve" — full verbatim: "We run, protect, and continuously improve the layers of IT, from the help desk to the cloud and from cybersecurity to risk planning, as one accountable system, translating complex technology decisions into clear operational and financial outcomes. We hold ourselves to uptime earned, risk managed, budgets spent wisely, and long-term partnerships built on responsiveness, clear communication, and results our clients can point to. When technology simply works, our clients are free to do their best work, and that is the standard we answer to, every single day."
  5. **Approach** (dark; comment "real four-phase model") — h2 "Assess. Stabilize. Operate. Improve". 01 Assess (structured review: security, reliability, support gaps); 02 Stabilize (fix critical risks first, set standards); 03 Operate ("Your day-to-day IT team, with clear response expectations and predictable monthly billing."); 04 Improve ("Quarterly reviews turn IT metrics into business decisions and budget.").
  6. **CTA band** — h2 "Want this standard running your IT?"

### contact.html
- **Title:** `Contact — talk to Techordia about your IT`
- **Meta description:** "Talk to Techordia about managed IT, cybersecurity, cloud, backup, cabling, projects, and support for your business."
- **H1:** "Tell us what your IT needs to do better"
- **Sections:**
  1. **Hero** — eyebrow "Start with a real person". Lede ends: "Start with a real person, not a call tree."
  2. **Form card** — h3 "Start the conversation". Web3Forms POST (see §1). Visible fields: Name (required), Company, Work email (required), Phone, Company size select (`1–19 / 20–50 / 51–100 / 101–200 / 200+ employees`), "What do you need help with?" select (`Managed IT / Co-Managed IT / Cybersecurity / IT project or migration / Backup, continuity, or recovery / Not sure yet`), "What's prompting your interest?" textarea. Submit: "Send my request". Note: "Prefer to talk now? Call 877·925·4785."
  3. **Contact meta column** — tick list of what you get ("A plain-English conversation…", "A clear recommendation for Managed IT, Co-Managed IT, Cybersecurity, or a Project", "A clear next step with no pressure to buy what you do not need"). Info rows: **Call us** 877·925·4785; **Who we help** "Businesses that need reliable IT ownership"; **Connect** "Techordia on LinkedIn". Yelp badge: 5.0 stars, "8 reviews on Yelp".

### 404.html
- **Title:** `Page not found | Techordia`; `meta robots noindex`; no canonical/OG.
- **H1:** "That page is not connected" (on-brand pun) under a giant gradient "404".
- Copy: "The link may be old or mistyped. We can get you back to Techordia's services or connect you with a person." Buttons: View services / Contact us / Back to home. Inline `<style>` block for the `.nf` layout; loads only `site.js` (no effects.js).

---

## 4. TESTIMONIALS / REVIEWS (verbatim, index.html carousel — all 5-star, Yelp)

1. **Marlene G.** (Yelp · Jun 2025): "If there were 10 stars I'd give them all. I was locked out of my email for days, and as an attorney that was hugely disruptive. Techordia were immediately available, knowledgeable, and calm under pressure."
2. **Andy B.** (Yelp · Jun 2024): "Ben, Wilson and the team have provided outstanding IT services across the 9 years I've worked with them. Anybody looking for a new IT MSP, look no further." — **names team members Ben and Wilson; uses the term "IT MSP".**
3. **Kristin K.** (Yelp · Jul 2023): "We've worked with Techordia for over 5 years. They manage our IT daily and have run multiple large-scale projects. Professional, knowledgeable, and highly recommended."
4. **Darcy R.** (Yelp · Jul 2023): "Best IT company to work with. Very efficient and knowledgeable, quick to respond, and very friendly. Would highly recommend them."
5. **Vicki W.** (Yelp · Oct 2013): "The highest rating for service, professionalism, technical knowledge, and integrity. We've partnered with Techordia since 2010 and have never been disappointed."

Avatar initials/colors: MG pink, AB orange, KK purple, DR green, VW blue. All "Read more" links → `https://www.yelp.com/search?find_desc=Techordia`.

---

## 5. ASSETS

**Images** (all relative `assets/img/`):
- `assets/img/logo.png` (header + footer on every page, cache-busted `?v=20260604-25`; also OG/Twitter image at absolute staging URL)
- `assets/img/favicon.svg` (type image/svg+xml)
- `assets/img/favicon.ico` (sizes 32x32)
- `assets/img/apple-touch-icon.png`
- No other images — all icons are inline SVG; hero/section graphics are JS canvas FX (`data-fx`: `globe`, `selector`, `lanes` [variant `managed`], `layers`, `timeline`).

**CSS:**
- `assets/css/app.css?v=20260604-25` (all pages)
- `assets/css/effects.css?v=20260604-25` (all pages except 404.html)
- 404.html has a small inline `<style>` block.

**JS (deferred):**
- `assets/js/effects.js?v=20260604-25` (all pages except 404.html)
- `assets/js/site.js?v=20260604-25` (all pages)

**Fonts (Google Fonts):**
- `https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Manrope:wght@400;500;600;700&display=swap`
- Preconnects to `fonts.googleapis.com` and `fonts.gstatic.com` (crossorigin).
- Display font = Space Grotesk (`--font-display` referenced in 404 inline CSS); body = Manrope. CSS custom props used: `--grad`, `--slate-mute`, `--font-display`.

**Cache-bust token used site-wide:** `?v=20260604-25`.

---

## 6. NAV + FOOTER (exact structure, identical on all 9 pages)

### Header (`header.masthead > .wrap.masthead__row`)
1. Brand link: `index.html`, `aria-label="Techordia — home"`, logo img.
2. `nav.mainnav` (aria-label "Primary"):
   - **Home** → `index.html`
   - **Connection** (dropdown button, `aria-controls="connection-menu"`, `.dropdown.dropdown--simple`):
     - Managed IT — "Daily support and ownership" → `managed-it.html`
     - Co-Managed IT — "Extra help for internal IT" → `co-managed-it.html`
     - Microsoft 365 & Cloud — "Email, files, sign-ins" → `services.html#cloud`
     - Hardware & Network — "Devices, cabling, readiness" → `services.html#hardware-network`
     - Support Desk — "Help desk and user support" → `services.html#support-desk`
   - **Protection** (dropdown, `aria-controls="protection-menu"`):
     - Cybersecurity — "Practical protection" → `cybersecurity.html`
     - Backup & Recovery — "Recoverable data and systems" → `services.html#backup-dr`
     - Continuity Planning — "Prepare before disruption" → `services.html#continuity`
     - Security Awareness — "Help people spot trouble" → `services.html#awareness`
     - Compliance & Risk — "Controls, evidence, reviews" → `services.html#compliance`
   - **Techordia Way** → `techordia-way.html`
   - **Contact** → `contact.html`
3. `.header-cta`: phone textlink `877·925·4785` (`tel:8779254785`) + primary button "Book a consultation" → `contact.html`.
4. Mobile `button.navtoggle` (aria-label "Menu").

Active-state convention: `class="is-active"` on the current top-level link/button (Home on index; Connection button on managed-it/co-managed-it/it-projects; Protection button on cybersecurity; Techordia Way / Contact links on their pages; nothing active on services.html or 404.html).

**Nav gaps to note:** `it-projects.html` and `services.html` itself are NOT directly in the nav; services.html is reached via breadcrumbs/footer/anchor links, it-projects via services.html#hardware-network card and home capabilities.

### Footer (`footer.foot > .wrap`)
- `.foot__top` — 4 columns:
  1. Logo img + tagline: "Connected and protected IT for businesses and organizations."
  2. **Connection**: Managed IT / Co-Managed IT / Microsoft 365 & Cloud (`services.html#cloud`) / Hardware & Network (`services.html#hardware-network`) / Support Desk (`services.html#support-desk`)
  3. **Protection**: Cybersecurity / Backup & Recovery (`#backup-dr`) / Continuity Planning (`#continuity`) / Security Awareness (`#awareness`) / Compliance & Risk (`#compliance`)
  4. **Talk to us**: `877·925·4785` (tel) / Book a consultation (`contact.html`) / The Techordia Way (`techordia-way.html`) / LinkedIn (`https://www.linkedin.com/company/techordia-llc`, target _blank, rel noopener)
- `.foot__bottom`: `© <span id="yr">2026</span> Techordia. All rights reserved.` + repeated tagline "Connected and protected IT for businesses and organizations."
