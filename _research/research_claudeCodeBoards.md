# Community Recommendations: Building Static Marketing Websites with Claude Code (2025–2026)

*Research note: 9 searches were run. Reddit threads could not be fetched or surfaced directly — reddit.com blocks Anthropic's crawler (confirmed via API error), so Reddit-origin advice below is secondhand via blogs/HN that cite those communities. Hacker News threads and practitioner blogs were fetched directly.*

## 1. Stack choice: keep it simple — plain HTML/CSS or a zero-JS static generator

- **Plain/single-file HTML is unreasonably effective with Claude Code.** An HN thread on "The unreasonable effectiveness of HTML" converged on single-file HTML documents with inline CSS/JS for fast iteration and easy sharing, with lightweight helpers (Tailwind via CDN, Alpine.js) only when needed. Counterpoints raised: HTML is token-heavy for Claude to rewrite, and LLM-generated pages "all look the same" without design constraints. ([news.ycombinator.com/item?id=48071940](https://news.ycombinator.com/item?id=48071940))
- **If you outgrow plain HTML, use a zero-JS-by-default generator (Astro), not React.** Leon Furze builds content sites with Astro 5, scoped CSS with custom properties, *no Tailwind or frameworks*, typed data files instead of a CMS — "fast, zero-JS by default." ([leonfurze.com](https://leonfurze.com/2026/02/14/building-websites-with-claude-code/))
- **Don't start from an empty folder.** Blair John Lee recommends starting from HTML5 Boilerplate (security headers, meta tags, cross-browser fixes baked in) and using a small semantic component library (e.g. FlyonUI's `btn btn-primary`) instead of raw Tailwind utility soup — cleaner code that Claude edits more reliably. ([outofthinblair.com](https://www.outofthinblair.com/p/how-i-built-a-static-website-in-8-hours-with-claude-code))
- Heavier stacks (React + Vercel + DB) were recommended on HN only for *app-like* sites, not brochure sites. ([news.ycombinator.com/item?id=45430535](https://news.ycombinator.com/item?id=45430535))

## 2. Design-system-first prompting (the #1 anti-slop fix)

- **Supply a design system document *before* asking Claude to build anything.** A reusable text doc defining fonts, color tokens, spacing, component rules. Without it you get "the median of every Tailwind tutorial scraped from GitHub between 2019 and 2024." ([prg.sh](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website), [mindstudio.ai](https://www.mindstudio.ai/blog/claude-design-avoid-ai-slop-design-system))
- **Put tokens and rules in `CLAUDE.md`.** Lee keeps a `.claude/CLAUDE.md` documenting design tokens, component preferences, page structure, and validation rules so every session inherits them. ([outofthinblair.com](https://www.outofthinblair.com/p/how-i-built-a-static-website-in-8-hours-with-claude-code))
- **Lock the theme with XML tags** (e.g. `<theme>…</theme>`) so it persists across iterations; ask for **3 design directions** up front to escape the default local maximum; assign a senior-designer **role** in the prompt. ([prg.sh](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website))
- **Reference-driven prompting:** pick 3–5 sites you admire and describe their *mechanics* (layout structure, type pairing, color hierarchy, whitespace) rather than saying "make it modern." ([prg.sh](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website))

## 3. Claude design clichés to explicitly ban

Named repeatedly across sources as the "AI slop" fingerprint — list them as prohibitions in your prompt/CLAUDE.md:

- Purple/indigo gradients on white backgrounds (traceable to Tailwind's old `bg-indigo-500` demos)
- Inter/Roboto/Open Sans/Lato/system fonts everywhere
- 2×2 bento card grids and "three boxes with icons" feature rows
- Glassmorphism overlays, sparkline widgets, side-tab accent borders, generic SaaS-dashboard look
- Emoji bullets / cookie-cutter shadcn aesthetic; convergence on "safe" picks like Space Grotesk

Sources: [productivetechtalk.com](https://productivetechtalk.com/2026/04/16/claude-code-ui-slop-is-killing-your-frontend-taste/), [prg.sh](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website), Anthropic's own [frontend aesthetics cookbook](https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics), [theadpharm.com](https://www.theadpharm.com/insights/claude-design-without-the-ai-slop-look).

## 4. Typography, color, motion (Anthropic's official guidance)

Anthropic's cookbook gives a drop-in aesthetics prompt; key rules:

- **Fonts:** never Inter/Roboto/Arial; pick one distinctive font decisively (editorial: Fraunces, Playfair Display, Crimson Pro; technical: IBM Plex family, Source Sans 3; startup: Satoshi, Cabinet Grotesk). Pair with high contrast (serif + geometric sans). Use weight extremes (200 vs 800, not 400 vs 600) and 3x+ size jumps.
- **Color:** CSS variables for everything; one dominant color with sharp accents beats timid evenly-distributed palettes.
- **Motion:** CSS-only; one well-orchestrated page-load with staggered `animation-delay` reveals beats scattered micro-interactions.
- **Backgrounds:** layered subtle gradients/geometric patterns for depth, not flat default white.

([platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics](https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics))

## 5. Workflow: plan mode, screenshots, short prompts, tight loops

- **Plan mode before any major change** (Shift+Tab twice) so Claude states intentions first; then the loop is *describe → review in browser → screenshot the problem → iterate*. ([outofthinblair.com](https://www.outofthinblair.com/p/how-i-built-a-static-website-in-8-hours-with-claude-code)); HN commenters echo "plan → review → iterate" as where the power is. ([news.ycombinator.com/item?id=45430535](https://news.ycombinator.com/item?id=45430535))
- **Short prompts + file context beat verbose instructions**; correct Claude the moment it drifts — context-window degradation is the main failure mode. ([news.ycombinator.com/item?id=44864185](https://news.ycombinator.com/item?id=44864185), [builder.io](https://www.builder.io/blog/claude-code-tips-best-practices))
- **Keep a scratchpad.md** of decisions between sessions; commit after each working piece. ([outofthinblair.com](https://www.outofthinblair.com/p/how-i-built-a-static-website-in-8-hours-with-claude-code), [builder.io](https://www.builder.io/blog/claude-code-tips-best-practices))
- **Pre-prepared content dramatically reduces iterations** — brand pack, copy docs, and images in the folder before the first prompt. ([leonfurze.com](https://leonfurze.com/2026/02/14/building-websites-with-claude-code/))
- **Babysit, don't autopilot:** HN consensus is Claude Code works as a supervised junior dev; review everything. ([news.ycombinator.com/item?id=44864185](https://news.ycombinator.com/item?id=44864185))

## 6. Verification: automated checks, not eyeballing

- Run **Pa11y** (accessibility), **Hyperlink** (broken links), **Schema Markup Validator**, and **Lighthouse CI** before launch — all free; "avoid relying solely on visual browser inspection." ([outofthinblair.com](https://www.outofthinblair.com/p/how-i-built-a-static-website-in-8-hours-with-claude-code))
- Have Claude run **WCAG AA audits** (parallel agents work well for accessibility + link + fact checks), and convert images to **WebP**. ([leonfurze.com](https://leonfurze.com/2026/02/14/building-websites-with-claude-code/))
- Use **Playwright-driven checks** instead of manual browser clicking for nav/forms. ([productivetechtalk.com](https://productivetechtalk.com/2026/04/16/claude-code-ui-slop-is-killing-your-frontend-taste/))

## 7. Deployment

- Git push → auto-deploy (Netlify/Cloudflare Pages/GitHub Pages) is the universal pattern; preview locally first; let Claude do the git/hosting setup if unfamiliar. ([outofthinblair.com](https://www.outofthinblair.com/p/how-i-built-a-static-website-in-8-hours-with-claude-code), [leonfurze.com](https://leonfurze.com/2026/02/14/building-websites-with-claude-code/))

---

## 10-Point Checklist: 9-page static MSP marketing site on GitHub Pages

1. **Stay plain HTML/CSS/vanilla JS** — no framework, no build step; GitHub Pages serves it directly and Claude edits it most reliably. Use shared CSS custom properties in one stylesheet as the de-facto design system.
2. **Codify the design system in CLAUDE.md first**: font choices, color tokens, spacing scale, component patterns (header, footer, CTA block, card), and validation rules — before writing any page.
3. **Add an explicit anti-slop blocklist** to CLAUDE.md: no purple/indigo gradients, no Inter/Roboto, no 2×2 bento grids, no three-icon-boxes rows, no glassmorphism, no emoji bullets, no generic SaaS-dashboard look.
4. **Pick one distinctive font pairing decisively** (e.g. a characterful serif or IBM Plex family for a trustworthy-IT feel) with weight extremes and 3x+ heading size jumps; load from Google Fonts.
5. **One dominant brand color + sharp accent**, defined as CSS variables; layered subtle background treatment instead of flat white sections.
6. **Prepare content before prompting**: finalized copy, logo, images per page in the repo so Claude assembles rather than invents (fewer iterations, fewer hallucinated claims).
7. **Work in plan mode → small diffs → screenshot-driven review** of every page at desktop and mobile widths; correct drift immediately rather than letting it compound across 9 pages.
8. **Enforce cross-page consistency**: shared header/footer/nav markup duplicated identically (or templated via a tiny build script), one canonical CTA pattern, identical meta/OG tag structure on all 9 pages.
9. **Automated quality gates before merge**: Pa11y or WCAG AA audit, broken-link check across all internal anchors, Lighthouse (target 90+ on performance/SEO/accessibility), WebP images with width/height attributes, valid schema.org LocalBusiness markup.
10. **Deploy via git push to GitHub Pages with one orchestrated page-load animation max** (CSS-only staggered reveals); verify the live URL, sitemap.xml, robots.txt, and 404 page after each deploy.

## Sources

- Ask HN: Anyone build a full website with Claude Code? — https://news.ycombinator.com/item?id=45430535
- HN: Using Claude Code — The unreasonable effectiveness of HTML — https://news.ycombinator.com/item?id=48071940
- HN: Claude Code is all you need — https://news.ycombinator.com/item?id=44864185
- How I Built a Static Website in 8 Hours with Claude Code (Blair John Lee) — https://www.outofthinblair.com/p/how-i-built-a-static-website-in-8-hours-with-claude-code
- Building Websites with Claude Code (Leon Furze) — https://leonfurze.com/2026/02/14/building-websites-with-claude-code/
- Why Your AI Keeps Building the Same Purple Gradient Website — https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website
- Anthropic Cookbook: Prompting for frontend aesthetics — https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics
- Claude Code UI Slop Is Killing Your Front-End Taste — https://productivetechtalk.com/2026/04/16/claude-code-ui-slop-is-killing-your-frontend-taste/
- 50 Claude Code Tips and Best Practices (Builder.io) — https://www.builder.io/blog/claude-code-tips-best-practices
- How to Avoid AI Slop When Using Claude Design (MindStudio) — https://www.mindstudio.ai/blog/claude-design-avoid-ai-slop-design-system
- Claude Design produces AI slop unless you tell it not to (The Adpharm) — https://www.theadpharm.com/insights/claude-design-without-the-ai-slop-look
- 11 Frontend Design Tools for Claude Code That Kill AI Slop — https://www.jonalonso.com/frontend-design-tools-claude-code-kill-ai-slop/
