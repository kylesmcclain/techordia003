### [should-fix] index.html
- WHERE: <h2>The week before people call us</h2> (bad-week section, line 90)
- ISSUE: The H2 spoils the section's own kicker. The prose is built to land on "That's usually the week people call us" — the line the brief engineered as the payoff — but the headline says the same thing first, so the closer arrives pre-chewed. Classic case of putting the punchline in the title.
- FIX: Replace the H2 with: "Monday's ticket is still open" — sentence case, concrete, previews the first beat of the story instead of the last, and lets "That's usually the week people call us" actually land. (Eyebrow "The bad week" already names the theme.)

### [should-fix] index.html
- WHERE: "restores we test, not assume" (line 147); "that's a tested fact and not a hope" (line 176); "with evidence from your actual setup, not guesses" (line 180)
- ISSUE: One signature move played three times. The "X, not Y" contrast appears in three pieces of original body copy, and the two adjacent "Why people stay" cards both lean on guessing — line 176 opens "…is a guess", line 180 closes "not guesses" — while the nav dropdown already says "Evidence, not guesses". Each instance is fine alone; three on one page reads as a tic. Bonus muddle: "We run ours on purpose" has no clean antecedent (ours = backups? restores?).
- FIX: Keep "restores we test, not assume" as the page's one contrast. Rewrite the restore card body to: "A backup nobody has ever restored from is a guess. We run test restores and keep the logs, so when we say your data comes back, we've already watched it happen." Rewrite the insurer card body to: "Cyber insurance questionnaires keep getting longer. We fill them out from your actual setup and attach the evidence."

### [should-fix] index.html
- WHERE: Managed IT card: "One flat monthly bill that doesn't grow when things break, so a bad server day costs you nothing extra." (line 107)
- ISSUE: Same sentence skeleton as the "The bill stays flat" card sixty lines down — [flat bill] + [when things break] + "so" + [you-don't-pay payoff] (line 168: "When something breaks, fixing it is already paid for, so you'll never open an invoice…"). It's also the second of three "when something/things break(s)" in body copy (lines 71, 107, 168). The claim is rightly in both places per the brief; the identical phrasing is the tell. Hero's instance is blueprint wording — trim this one.
- FIX: Replace the sentence with: "One flat monthly bill. A rough server day costs you nothing extra." Two short sentences vary the card's rhythm after the long vendor list, drop the third "when things break", and let the "Why people stay" card own the full version of the claim.

### [must-fix] services.html
- WHERE: Page hero lede: "We never liked hunting through eight service pages for a straight answer, so we didn't build any."
- ISSUE: Factually false against the site's own structure. The site has four dedicated service pages (managed-it, co-managed-it, cybersecurity, it-projects), and this very page links to three of them within the next two scrolls ("How Managed IT works", "What co-managed looks like", "How we run projects"). A reader who clicks any of those catches the site in a fib in its second sentence. Honesty is the stated brand.
- FIX: We never liked hunting through a maze of service pages for a straight answer, so we put the whole menu here. One list, two halves. Connection keeps your people working. Protection keeps trouble out.

### [must-fix] services.html
- WHERE: Protection 01 Cybersecurity entry: "Most breaches aren't clever hacking. They're a guessed password and a convincing email. ... And we'll skip the hoodie-and-padlock slideshow. Fear is a sales tactic, and we don't need it."
- ISSUE: Two problems in one paragraph. (1) "aren't clever hacking. They're a guessed password..." is the contrastive-negation structure the guide documents as the single most cited AI sentence shape; BRIEF section 2 sets the budget at zero uses. (2) Both the breach line and the hoodie-and-padlock bit are cybersecurity.html's assigned copy (its mandated lede and its section 1), so the visitor reads Techordia's two best security lines twice within one click. Recycling the child page's signature material cheapens both pages.
- FIX: The way into most companies is a guessed password or a convincing email, so we build in layers: protected sign-ins, patched and encrypted devices, filtered email, access trimmed to what each person needs. And we sell it without the scare tactics; the case is strong enough on its own.

### [should-fix] services.html
- WHERE: Connection 02 Co-Managed IT entry, first sentence: "Your IT person knows the business better than we ever will."
- ISSUE: This is co-managed-it.html's mandated lede, lifted near-verbatim. The entry's link goes straight to that page, so the reader meets the same sentence twice in a row. Same recycling pattern as the cybersecurity entry: the overview page should summarize the child page, not pre-empt its opening line.
- FIX: You already have someone who knows every system and every quirk of the business. What one person can't supply is depth: escalation for the strange problems, coverage for vacations and sick days, documentation that survives turnover, tooling they couldn't justify alone. They stay in charge, and we won't pitch to change that.

### [should-fix] services.html
- WHERE: Protection 04 Security Awareness entry: "Annual security training nobody remembers is a waste of everyone's time. Little and often works..."
- ISSUE: This is the BRIEF's own voice example, and cybersecurity.html is briefed to carry the "little and often beats annual training nobody remembers" opinion in its layers section — so the line will appear on two pages. Worse, its opener shares an exact skeleton with Protection 02 two blocks up ("A backup nobody has ever restored from is a hope, not a plan" / "Annual security training nobody remembers is a waste of everyone's time"): [thing] nobody [verbs] is a [letdown]. Twice in one column reads as one trick played twice.
- FIX: The once-a-year security lecture wears off by Friday. We train in short, regular doses instead: practice at spotting the fake invoice and the gift-card email before anyone clicks. Done right, your people become the layer that catches what the filters miss.

### [should-fix] services.html
- WHERE: CTA band: "Tell us what's going on and we'll give you an honest read on where things stand."
- ISSUE: This is contact.html's mandated lede, nearly word for word — and the button beside it leads directly to contact.html, so the visitor reads the identical sentence again the moment the next page loads. Fourth instance of the page borrowing a sibling page's opening line.
- FIX: Explain what's been breaking and we'll tell you what we'd look at first. The consultation is free, with no obligation attached. If we're not the right fit, we'll say that too.

### [should-fix] services.html
- WHERE: Connection 01 Managed IT entry: "One flat monthly bill that stays flat when something breaks" vs FAQ "What does it cost?": "it stays flat when something breaks — no surprise charges"
- ISSUE: The same construction ("flat monthly bill ... stays flat when something breaks") appears twice on one page, near-verbatim. The FAQ is the right home for the full claim since the question is literally about cost; the service entry should make the point in different clothes.
- FIX: In the Connection 01 entry, replace the second sentence with: "One flat monthly bill, and a broken server doesn't add a line to it; fixing things is already the job." Leave the FAQ answer as is.

### [should-fix] services.html
- WHERE: Protection 02 Backup & Recovery entry: "A backup nobody has ever restored from is a hope, not a plan. ... agreed before anyone's having a bad morning."
- ISSUE: Protection 02 through 05 are four consecutive blocks of exactly three sentences at near-identical length — the uniform-rectangle rhythm the guide calls out — and three of them open with the same flat-aphorism move. This block also stacks the page's third "bad + time-word" riff ("the bad week", "the bad day", "a bad morning", plus "boring Monday"): a good motif, but four per page is a tic. Rewriting this one block with shorter sentences and a second-person opener breaks the rectangle run, kills the twin-skeleton problem with Protection 04, and thins the motif.
- FIX: A backup you've never restored from is a hope, not a plan. So we run test restores and keep the evidence. There's a written order for what comes back first too, agreed long before anyone needs it.

### [should-fix] services.html
- WHERE: Connection 03 Microsoft 365 & Cloud entry: "We also review your licenses every so often, because most companies quietly pay for seats nobody uses."
- ISSUE: "Every so often" reads as "when we remember" and undersells a claim the BRIEF explicitly permits (license reviews that often pay for part of the service). It's also the fifth "nobody" construction on the page — the word appears in five separate blocks of original copy, which is a verbal crutch an editor would thin.
- FIX: We also keep a regular eye on your licenses, because most companies are quietly paying for accounts that belong to people who left. Those reviews often cover part of our fee on their own.

### [nit] services.html
- WHERE: Connection 04 Hardware & Network entry, last sentence: "we call the provider and sit through the hold music so you don't have to"
- ISSUE: "...so you don't have to" is the tail of managed-it.html's mandated H1 ("We run your IT so you don't have to"). Spending the site's most prominent phrase as a throwaway clause here dilutes the headline, and the phrase itself is a stock MSP construction. The hold-music joke carries the sentence fine without it.
- FIX: When the internet drops, we're the ones who call the provider and sit through the hold music.

### [must-fix] managed-it.html
- WHERE: The rhythm of the work, step '01 · Daily': "Most of what comes in is sorted the same day."
- ISSUE: This is a resolution-time performance claim, and BRIEF §1 forbids printing any response-time figure ('response times put in writing — never state a number'). 'Same day' is a number in disguise. Worse, the FAQ two sections down explicitly refuses to print a response time because 'a response time on a website... is just marketing' — the page contradicts its own stated principle.
- FIX: Delete the middle sentence: "The phone gets answered and the day's problems get fixed. The stubborn ones get a named owner and honest updates until they're done."

### [should-fix] managed-it.html
- WHERE: What's inside, block '01 · Support', second paragraph: "When someone leaves, their accounts are locked out the same day."
- ISSUE: Second unprinted turnaround promise on the page. 'Set up before their first morning' is on the permitted-claims list in BRIEF §1; same-day offboarding is not. It's an invented SLA, and the page's own FAQ logic (don't print time promises without context) applies here too.
- FIX: Replace with a scope claim instead of a speed claim: "When someone leaves, one call from you locks down everything they had access to."

### [should-fix] managed-it.html
- WHERE: FAQ 'How fast do you respond?': "...so you know what to expect and we have something to be held against."
- ISSUE: Broken idiom. 'Held against' means resented ('don't hold it against me'); the intended idiom is 'hold us to it'. As written it says clients will resent the document. Also 'response expectations... what to expect' repeats the same word inside one sentence.
- FIX: "What we do instead: during onboarding we put response expectations in writing, so you know exactly what you're getting and have something to hold us to."

### [should-fix] managed-it.html
- WHERE: CTA band H2: "Ready to stop thinking about IT?"
- ISSUE: Rhetorical-question section opener — the voice rules allow one per SITE, and the brief's it-projects blueprint already spends a question on its CTA band ('Have a move or migration coming up?'), so the site is over budget. It's also the one line on this page any MSP could paste unchanged ('Ready to stop worrying about IT?' is a stock MSP CTA). The brief supplies this line, but only H1s are final copy; CTA copy is direction to refine within voice rules.
- FIX: Replace the H2 with a statement that closes the loop on the hero's 'The problems are ours to fix': "Make IT our problem instead". Body copy below it stays as is.

### [should-fix] managed-it.html
- WHERE: FAQ 'Do we have to sign a long contract?': "...and none of them stayed because a contract made them."
- ISSUE: The answer makes the same point three times: 'paperwork has never kept a client, the work has' / decade-long clients / 'none of them stayed because a contract made them.' The third beat is pure restatement, and it leans hardest into implied no-lock-in territory — BRIEF §5 says month-to-month emphasis is NOT claimable and to frame as 'we earn the renewal' without characterizing contract terms.
- FIX: End the answer one clause earlier: "Terms get covered properly in the consultation, where you can read the specifics instead of trusting a website's summary of them. What we'll say here is how we think about it: paperwork has never kept a client, the work has. Some of ours have been with us most of a decade."

### [should-fix] managed-it.html
- WHERE: Hero lede: "One team accountable for the lot: your people's computers..."
- ISSUE: 'The lot' is British idiom. The voice is two American owners talking across a desk (US toll-free number, one military-trained); UK phrasing in the hero reads as borrowed texture — the exact 'charming-plainspoken' register drift models produce. The hero is the worst place for it.
- FIX: "One team accountable for all of it: your people's computers, Microsoft 365, the network, security, backups, plus the vendors behind them."

### [nit] managed-it.html
- WHERE: What's inside, block '02 · Security': "the mail filter bins the fake invoice"
- ISSUE: 'Bins' is British (to bin = to trash). Same register drift as 'the lot'. An American owner would say junk it — which also matches where the email actually goes.
- FIX: "And the mail filter junks the fake invoice before anyone has the chance to click it."

### [nit] managed-it.html
- WHERE: The rhythm of the work, step '02 · Ongoing': "It's the quiet work nobody sees, which is rather the point."
- ISSUE: 'Rather the point' is arch, British-magazine register — third UK-ism on an American page. The aside is good; the adverb is the affectation.
- FIX: "It's the quiet work nobody sees, which is exactly the point."

### [nit] managed-it.html
- WHERE: What's inside, block '05 · Hardware': "...sit through the hold music so you don't have to."
- ISSUE: 'So you don't have to' is the page's H1 ('We run your IT so you don't have to') recycled verbatim mid-page. Repeating the headline hook for hold music cheapens both uses — the signature phrase should appear once.
- FIX: Cut the phrase; the meaning survives: "When the internet drops, we call the provider and sit through the hold music. Same goes for the copier company and the software vendor who only answers email."

### [should-fix] co-managed-it.html
- WHERE: Hero lede ("Your IT person knows the business better than we ever will...") and the second paragraph of the 'We're not after your IT person's job' section ("Your IT person knows which server the old accounting system lives on...")
- ISSUE: The page's two most prominent sentences open with the identical phrase "Your IT person knows..." — hero lede, then again one screen down. Same distinctive opener recycled is exactly the templated tell the guide warns about, and it's the kind of echo a reader feels even without naming it.
- FIX: Flip the second instance so it argues from our side: "It would be a bad trade anyway. Nobody here knows which server the old accounting system lives on, which printer the office manager guards, or why the warehouse Wi-Fi is wired the way it is. Your person does, and that knowledge took years. We can't replace it, and we're not going to try."

### [should-fix] co-managed-it.html
- WHERE: 'Who owns what' section, the 'Yours' card: "Your team stays the face of IT inside the company. ... None of that transfers to us, and we don't pretend it does."
- ISSUE: This card re-makes the argument already made in full in section one (concrete-knowledge list, then a we-can't-replace-it closer), and its stinger "None of that transfers to us, and we don't pretend it does" is a near-twin of "We can't replace it, and we're not going to try" — the third paragraph on the page to land on a [negative clause], and [we + negative verb] close (after "...it's not how either of us wants to run this company"). One writer's tic repeated three times reads as a template. Per the brief, this card's job is defining what the internal team OWNS going forward, not re-litigating that we won't replace them.
- FIX: Keep the texture, land on ownership instead of negation: "Your team stays the face of IT inside the company. They know the people and the history. They remember which vendor promise turned out to be hot air. Anything that needs that context stays their call."

### [should-fix] co-managed-it.html
- WHERE: 'What we add' grid, 'Cover for vacations and sick days' card: "We can be the reason that changes."
- ISSUE: The card's setup is great ("nobody else has the passwords" is concrete and true), but the payoff is a mechanism-free inspirational tagline any MSP could paste onto its site unchanged. It fails the competitor-paste test and the pub test — nobody says "we can be the reason that changes" across a desk.
- FIX: Pay off the passwords line instead: "Plenty of IT managers haven't taken a real vacation in years, because nobody else has the passwords. Once somebody else does, they can turn their phone off for a week."

### [nit] co-managed-it.html
- WHERE: Hero lede "...someone to hand the weird problems to..." vs. 'What we add' card heading "Escalation for the weird stuff"
- ISSUE: "Weird" is a distinctive word and it appears twice within one scroll, both times for the same concept. The card heading owns it (it's the brief's own phrase); the lede shouldn't pre-spend it.
- FIX: In the lede, change the first list item: "What they're usually missing is depth — someone to hand a stuck problem to, better tooling, cover when they're out, another pair of hands when projects stack up."

### [nit] co-managed-it.html
- WHERE: Hero lede "...another pair of hands when projects stack up" vs. 'Project muscle' card "We bring extra hands and a plan."
- ISSUE: The hands image is used twice for the same idea (project capacity). The lede's "another pair of hands" comes straight from the brief, so the card is the one to vary.
- FIX: In the 'Project muscle' card: "An office move or a Microsoft 365 migration doesn't pause the day job, and that's usually how projects stall. We bring a plan and the time to run it. Your person keeps the helpdesk moving."

### [must-fix] cybersecurity.html
- WHERE: Hero lede: "Most breaches aren't clever hacking. They're a guessed password or a convincing email."
- ISSUE: Contrastive negation ("aren't X. They're Y.") — the exact structure BRIEF §2 budgets at zero uses and the guide calls the most documented AI sentence shape. Yes, the brief's own lede direction seeded it, but ledes are 'direction — refine within voice rules,' and the page's own meta description already proves the line works stated positively. Worse, this is the page's third negation flip (see the stance section and insurance section), so the hero spends a budget the page has already blown.
- FIX: Most breaches start with a guessed password or a convincing email. We layer defenses against both and keep them current, with proof on paper when your insurer asks.

### [should-fix] cybersecurity.html
- WHERE: "We don't sell fear" section, second paragraph: "...kept current month after month. No single product saves you. The habit does."
- ISSUE: Second contrastive-negation flip on the page ("No X saves you. Y does.") against a zero budget. It's a good opinion wearing an AI structure. Also, "kept current" repeats the hero lede's "keep them current" two screens up — the writer's tic showing.
- FIX: Good security is a stack of mostly boring controls, each doing one small job, kept up month after month. The habit is the product.

### [should-fix] cybersecurity.html
- WHERE: Insurance & compliance section: "We fill it out with you, and every answer has evidence behind it. Restore logs and reports, not guesses."
- ISSUE: Third "X, not Y" contrast, and a double recycle: "not guesses" duplicates the nav dropdown's "Evidence, not guesses," and the "guess" move was already spent — better — on Layer 05's "A backup nobody has ever restored from is a guess." Keep that one; this echo is the weaker copy of it. "Restore logs and reports" is also half-vague: name what the evidence actually is.
- FIX: We fill it out with you, and every answer has evidence behind it. Restore logs we can pull up. Patch reports with dates on them.

### [should-fix] cybersecurity.html
- WHERE: Layer 04 (Access control): "When someone leaves, their accounts close the same day."
- ISSUE: "The same day" is a standing time commitment published on the site. BRIEF §1 permits no such claim — the company's posture is response expectations go in writing during onboarding, never stated as a number or timeframe in site copy ("before their first morning" is the only authorized time-bound promise, and it's for onboarding, not offboarding). A competitor's lawyer would screenshot this.
- FIX: When someone leaves, their accounts close right behind them.

### [should-fix] cybersecurity.html
- WHERE: Layer 05 (Backup and recovery): "The layer that saves you when the others have a bad day."
- ISSUE: Third "bad day" on one page: the mandated H1 owns the phrase, the testimonial headline "What a bad day sounds like" earns its echo by tying the attorney's story back to the H1's promise — this one is just the phrase wearing thin. A signature line works once or twice; three times reads like a writer who found one trick.
- FIX: The layer that saves you when something gets through anyway.

### [nit] cybersecurity.html
- WHERE: Layers 01 and 02 openers: "MFA on every account, which is the second check..." / "Laptops and desktops patched on a schedule, so known weaknesses..."
- ISSUE: Adjacent cards open with the identical verbless noun-phrase + trailing-clause shape, and Layer 05's second sentence runs it a third time ("Copies of your data kept where..."). Mild grid parallelism — the guide wants card grammar to vary, and two twins side by side is where a reader first feels the template.
- FIX: Open Layer 02 with a subject-verb sentence: "We patch laptops and desktops on a schedule, so known weaknesses get fixed before anyone can use them. Disks encrypted too. A laptop forgotten in a cab becomes an annoyance instead of a breach."

### [must-fix] it-projects.html
- WHERE: Rollback box after the five steps ("If a cutover goes sideways on a Saturday night, Monday simply runs on the old setup while we work out what happened.") vs FAQ 2 ("Worst case, Monday runs on the old setup while we sort out what went wrong, and your staff never find out how exciting Saturday night got.")
- ISSUE: The same scenario is told twice on one page, nearly beat-for-beat: Saturday night + Monday runs on the old setup + we work/sort out what happened/went wrong. A reader hitting the FAQ gets deja vu, and the duplication reads like one passage stamped out twice — exactly the recycled-signature-phrase tell. The FAQ version is the better of the two (the Saturday-night joke lands), so cut the scenario from the box, not the FAQ.
- FIX: Replace the rollback box paragraph with: "Through all five steps, a rollback plan stays on standby — a worked-out, tested way to put everything back exactly as it was. Nobody limps along on a half-finished migration."

### [should-fix] it-projects.html
- WHERE: Five steps section lede: "The order never changes. The boring early steps are why the exciting one turns out uneventful."
- ISSUE: The lede's first sentence restates the H2 directly above it ("Five steps, in the same order every time"). Saying the same thing twice in adjacent lines is filler; the second sentence is the one doing the work.
- FIX: Cut the first sentence. Lede becomes: "The boring early steps are why the exciting one turns out uneventful."

### [should-fix] it-projects.html
- WHERE: Typical projects grid, adjacent card openers: "Your mail and calendars come over first..." (Microsoft 365 migrations) and "The internet line gets ordered first..." (Office moves)
- ISSUE: Two side-by-side cards open with the identical "[thing] [verb]s first" move (and the hardware card also leads with sequencing: "set up before it reaches a desk"). That's the card-grid parallelism tell — the grid starts to feel stamped from one mold. Reshape one opener.
- FIX: Open the Office moves card with the observation instead of the sequence: "Carriers take their time, so the internet line gets ordered well ahead of moving day. A beautiful new office with no internet is just an expensive room. After that come the Wi-Fi survey, the cabling, the phones, and the move weekend itself."

### [should-fix] it-projects.html
- WHERE: Microsoft 365 migrations card: "The old system stays running until the new one has proven itself with real work."
- ISSUE: "Real work" duplicates the Test step's best line ("Real people try their real work"), and "proven" duplicates the hero ("until the job is proven"). Each instance is fine alone; together they're a pet phrase recycled three times, and the echo dilutes the strongest sentence on the page.
- FIX: Replace with: "The old system stays running until the new one has earned its keep." (Keep the follow-on "Only then does it get switched off.")

### [nit] it-projects.html
- WHERE: FAQ 3: "...plenty of project clients end up asking about one once the dust settles." vs "Project, then managed": "The handoff notes never gather dust..."
- ISSUE: Two dust idioms within a screen of each other. Small, but a copy chief circles it.
- FIX: End FAQ 3 with: "No pressure toward a monthly plan, though plenty of project clients end up asking about one a few weeks after the cutover."

### [nit] it-projects.html
- WHERE: "Project, then managed" second paragraph: "And if you like how the project went, the team that built it is the same one that can look after it."
- ISSUE: Third restatement of the same-team idea inside two short paragraphs (after "we'll be the ones answering the phone about this network next year" and "the people who wrote them keep using them"). The point is made; the third pass is padding.
- FIX: Compress the paragraph to: "One-off work is welcome all the same. Some of our clients have been with us most of a decade."

### [should-fix] techordia-way.html
- WHERE: Six qualities grid, Commitment card: "Problems stay ours until they're fixed, however long that takes."
- ISSUE: Signature phrase recycled. The persistence idea already appears twice above it on this page — "it's ours from the first alert to the final fix" (story P2, blueprint-mandated here) and "The fix isn't finished until we know what caused it" (Thorough card) — and a fourth time sitewide (co-managed-it.html: "it stays ours until it's fixed"). Third pass on one page reads templated, and it leaves Commitment saying the same thing as Thorough.
- FIX: The same effort in year five as in week one.

### [should-fix] techordia-way.html
- WHERE: Vision card: "To be the team companies call first. When the technology misbehaves, or a big decision is coming and someone needs a straight answer, we want to be the first number that comes to mind."
- ISSUE: The second sentence restates the first — "call first" becomes "the first number that comes to mind" with no new information. That trailing clause is pasteable onto any MSP site, and restating the headline idea in softer words is a classic model tic.
- FIX: To be the team companies call first — when technology misbehaves, and when a big decision needs a straight answer. (Page em-dash count goes from 1 to 2, still under the 3 budget.)

### [should-fix] techordia-way.html
- WHERE: Six qualities section lede: "Six words that decide how we hire and how we work. Here's what each one means in practice."
- ISSUE: Third consecutive restatement of the same setup. The story's closing paragraph just said "six qualities we hire by and measure ourselves against," the H2 directly above says "Six qualities we hold ourselves to," and then this lede says it again ("decide how we hire and how we work"). Adjacent-block redundancy a human editor cuts on sight.
- FIX: Delete the first sentence; keep the lede as just: Here's what each one means in practice.

### [should-fix] techordia-way.html
- WHERE: Story P2 closer: "Anyone who has waited three days on a \"we'll escalate it\" email knows it isn't."
- ISSUE: This is the homepage's anecdote retold with the same details — index.html line 91 already runs "The reply... says 'we'll escalate this.' That was three days ago." The likely reading path is home then this page, so the visitor hits the identical three-days-and-escalate image twice. Recycled signature scene = templated feel.
- FIX: Anyone who's spent an afternoon on hold with a national help desk knows it isn't.

### [should-fix] contact.html
- WHERE: Form card intro, line 78: "A few lines is plenty. One of the two of us reads it, not a sales team, and we'll get back to you with a time to talk."
- ISSUE: Negation-shaped reassurance is this page's one trick, and it's played five times: "nobody here works from a script" (lede), "not a sales team" (here), "not a pitch" (rail intro), "if we're not the right fit" and "no phone tree, no chatbot" (permitted claims). This instance is the most redundant — "not a sales team" sits one column away from "not a pitch" saying the same thing. It also makes the form intro a rhythm twin of the lede: both are a 4–6 word opener followed by a long compound sentence with an embedded "not a [noun]" and an ", and" clause. Cut the negation here and both the pile-on and the metronome break.
- FIX: A few lines is plenty. One of the two of us reads it and writes back with a time to talk.

### [should-fix] contact.html
- WHERE: First rail bullet, line 146: "An honest read on where your IT stands today"
- ISSUE: Recycled signature phrase. The lede already promises "an honest read on where things stand" and the meta description uses it a third time. The bullet repeats the lede almost word for word within the same viewport, which dulls the phrase and reads as template fill. (The brief seeds both lines, but rail items are direction, not FINAL copy — only H1s are locked.)
- FIX: A straight answer on where your IT stands today

### [nit] contact.html
- WHERE: Aside element, line 141: aria-label="Other ways to reach us"
- ISSUE: The label is inaccurate copy for screen-reader users: the first block in this aside is "What you'll get from the call" (consultation benefits), not a contact method. Only the phone, LinkedIn, and Yelp rows below it are "ways to reach us".
- FIX: aria-label="Consultation details and ways to reach us"

### [must-fix]  — index.html:241, services.html:302, co-managed-it.html:187, cybersecurity.html:209, it-projects.html:200, techordia-way.html:194, contact.html:149
- WHERE: "If we're not the right fit, we'll say that too." — CTA bands on 5 pages, co-managed FAQ ('Can we start small?'), contact right-rail bullet
- ISSUE: The site's single most distinctive honesty line appears VERBATIM 7 times on 7 of 9 pages (plus managed-it.html:224's variant "we'll say so"). BRIEF §1 lists it as a claimable line and §5 assigns it only to the home CTA band. At 7 repeats it stops being a personality marker and becomes visible templating — anyone reading two pages catches it.
- FIX: Keep it ONCE, on index.html:241 (where the brief mandates it). Non-band fixes: co-managed-it.html:187 → "If we're useful, grow the scope. If we're not, you've spent very little finding out." contact.html:149 → "Zero obligation. Worst case, you leave with a free second opinion." The four CTA-band occurrences disappear inside the band rewrites in the next finding.

### [must-fix]  — services.html:302, managed-it.html:224, cybersecurity.html:209, it-projects.html:200, techordia-way.html:194, co-managed-it.html:198, contact.html:69+147
- WHERE: CTA band body copy sitewide; template = "Tell us X and we'll give you an honest read on Y. The consultation is free + (no/zero obligation) + kicker"
- ISSUE: Band HEADLINES vary nicely (good), but the body is a mail-merge. Counts: "honest read" ×8 (services:302, managed-it:224, it-projects:200, techordia-way:194, contact:7/12/69/146); "The consultation is free" ×7; "Tell us what/how…" opener ×5 pages; services:302 and cybersecurity:209 share the IDENTICAL sentence "The consultation is free and there's no obligation attached."; co-managed:198 and it-projects:200 share "The consultation is free, with zero obligation."; contact's lede:69 nearly equals services' band line ("Tell us what's going on… honest read on where things stand").
- FIX: Let contact.html own "honest read" (keep rail bullet 146-147 and metas; change lede:69 to "Tell us what's going on. We'll tell you where things actually stand, and nobody here works from a script."). Rewrite bands: services:302 → "Tell us what's going on. The answer might be one project, or it might be nothing at all. The call is free either way, and you keep the advice." cybersecurity:209 → "We'll go through the six layers, tell you which ones you already have, and put a price on closing the gaps that matter. The call is free, and the list is yours to keep whoever does the closing." it-projects:200 → "Tell us what's on the calendar. Scoping is free, and you leave knowing what the work really involves and where the risk hides. If it's small enough to handle in-house, we'll tell you how." techordia-way:194 → "Book a free consultation and measure what shows up against this page. If the standard you just read doesn't survive the first call, walk away owing nothing." co-managed:198 first sentence → "The first conversation is free and signs you up for nothing." (keep its grill-us line). managed-it:224 → "Tell us how things run today and we'll tell you plainly what we'd fix first and what can wait." (keep its "right shape for you, we'll say so" close — it becomes the site's one variant). index band stays as-is.

### [must-fix] services.html
- WHERE: line 195, Protection 01 entry: "Most breaches aren't clever hacking. They're a guessed password and a convincing email… hoodie-and-padlock slideshow. Fear is a sales tactic…"
- ISSUE: This entry is a compressed copy of cybersecurity.html's two signature moments: its lede (cybersecurity.html:69 "Most breaches aren't clever hacking. They're a guessed password or a convincing email." — first sentence verbatim, second differs by one word, also in its meta:7/12) and its "We don't sell fear" section (:84, hacker-in-a-hoodie). A visitor clicking through from services to cybersecurity reads the same riff twice in 10 seconds. Counts: "clever hacking" ×2 files, "guessed password" ×2 files, "hoodie" ×2 files.
- FIX: Cybersecurity.html keeps all of it (the brief assigns both the lede and the no-fear stance there). Replace services.html:195 with a fresh angle: "Layers, each doing one small job: sign-ins that need more than a password, patched and encrypted machines, filtered mail, access trimmed to the job at hand. We keep them current and we keep the receipts, because a control nobody checks quietly stops being one."

### [should-fix] services.html
- WHERE: line 167, Support Desk entry vs managed-it.html lines 102-103, Help desk block
- ISSUE: Sibling near-duplicates: both run person-picks-up + "No phone tree, no chatbot"/"Not a phone tree. Not a chatbot." + owns-your-issue-until-done/fixed + new-hire-first-morning, in the same order. Sitewide, "phone tree" appears in body copy on 4 pages plus 3 metas (index:172, services:167, managed-it:102, contact:158, metas index/managed-it/contact); "first morning" ×2 (services:167, managed-it:103).
- FIX: managed-it.html keeps the full riff (it's the flagship detail page); index and contact keep theirs (brief-mandated claim, tiny footprint; 404:79's three-word "A person answers." is fine). Rewrite services:167 → "Something breaks, you call, and someone who can actually fix it answers. That person sees the issue through to the end, wherever it has to travel. Response expectations go in writing during onboarding, so 'fast' means something you can hold us to. And the new hire starting Monday walks in to a working account."

### [should-fix]  — index.html:176, services.html:204, managed-it.html:128, cybersecurity.html:134
- WHERE: The backup aphorism: "A backup nobody has ever restored from is a guess / a hope, not a plan / a hope, not a backup"
- ISSUE: The same aphorism is told 4 times on 4 pages; index:176 and cybersecurity:134 are word-for-word IDENTICAL ("A backup nobody has ever restored from is a guess."). "restored from" ×4 files. One aphorism, one home.
- FIX: index.html keeps it (the "We test our restores" card is its best stage). services:204 → delete the opening sentence; start at "We run test restores and keep the evidence…" (rest already stands alone). managed-it:128 → "We don't take the backup software's word for it. We run real restores on a schedule and keep the logs to prove it happened." cybersecurity:134 final sentence → "If we've never watched it come back, we don't count it as a backup."

### [should-fix] services.html
- WHERE: line 220, Security Awareness entry vs cybersecurity.html:142, Layer 06
- ISSUE: The two-sentence opinion "Annual security training nobody remembers is a waste of everyone's time. Little and often works…" is duplicated nearly verbatim on both pages, down to the same props ("fake invoice" + "gift-card" on both; "fake invoice" ×3 files counting managed-it:111). The brief offers this opinion as a voice EXAMPLE, not a stamp.
- FIX: cybersecurity.html:142 keeps it (the brief assigns the little-and-often stance to that page; index:149's three-word "little and often" link annotation can stay). Replace services:220 → "We train people in small, regular doses instead of one annual session everyone forgets, with practice runs at the emails that fool real offices: the bogus payment change, the login page one letter off. Done right, your people become the layer that catches what the filters miss."

### [should-fix] services.html
- WHERE: line 159, Hardware & Network entry: "we call the provider and sit through the hold music so you don't have to"
- ISSUE: Verbatim duplicate of managed-it.html:136 — the exact same 16-word sentence on two pages ("hold music" ×2 files). It's a great line; it can only be great once.
- FIX: managed-it.html keeps it (detail page). services:159 → "When the internet drops, we deal with the provider and you find out when it's back on."

### [should-fix]  — index.html:113, services.html:141 (canonical: co-managed-it.html)
- WHERE: Co-Managed teaser copy: "escalation for the weird stuff", "vacations and sick days", "documentation that survives (staff) turnover", "knows the/your business better than we ever could/will"
- ISSUE: The co-managed value list is recycled word-for-word on three pages: "weird stuff" ×2 (index:113, co-managed:105), "vacations and sick days" ×3 (index:113, services:141, co-managed:109), "survives turnover" ×3, "better than we ever" ×3 (index:113, services:141, co-managed:69) — services:141 and co-managed:69 open with the identical sentence "Your IT person knows the business better than we ever will." Teasers should tease, not pre-read the page.
- FIX: co-managed-it.html keeps every canonical phrasing (the brief puts them in its lede/cards). index:113 → "You already have an IT person, and they know things about your business no outsider ever will. What one person can't be is a whole department. We're the second opinion on the ugly problems, the bench when they're out, and the notes that don't quit when somebody does." services:141 → "Your IT person carries context nobody can replace, and carries it alone. We stand behind them: harder problems escalated to us, real tooling they couldn't license solo, the queue covered when they're away, and the how-it-works written down where both teams can find it. They stay in charge, and we won't pitch to change that."

### [should-fix] index.html
- WHERE: line 229, story teaser: "One of us spent a civilian career making complicated systems make sense to the people stuck using them…"
- ISSUE: 13 consecutive words identical to techordia-way.html:80 ("One of us spent a civilian career making complicated systems make sense to the people…"). The teaser links directly to the page that repeats it, so a clicker gets déjà vu in the first sentence. (Facts themselves are consistent — good.)
- FIX: techordia-way.html keeps the canonical telling (brief assigns the full story there). index:229 → "One of us made a career of translating complicated systems for the people stuck living with them. The other learned the job in the military, where a mission left half-finished counts as failed."

### [should-fix] managed-it.html
- WHERE: lines 7 and 12, meta/og description: "…computers, Microsoft 365, security, and backups, on a flat monthly bill. When something breaks, a person answers."
- ISSUE: No two descriptions are exact duplicates sitewide (good), but managed-it's meta is a near-clone of index's: same inventory list (computers, Microsoft 365, security, backups) and the same closing sentence ("When something breaks, a (real) person answers."). contact.html's meta makes it a third "person answers" description. In SERPs the two money pages read interchangeable.
- FIX: Replace managed-it meta (both lines 7 and 12) with: "Techordia as your whole IT department: help desk, Microsoft 365, security, backups and the vendor calls, for one flat monthly bill that stays flat in a bad week." (154 chars; leads with the differentiator — the flat bill — instead of the homepage's hook.)

### [should-fix] it-projects.html
- WHERE: line 158: "Some of our clients have been with us most of a decade."
- ISSUE: Word-for-word identical to techordia-way.html:82, with managed-it.html:212 a near twin ("Some of ours have been with us most of a decade") and index:108 a fourth telling ("the better part of a decade"). "most of a decade" ×3 files + 1 variant. The longevity claim is approved (BRIEF §1); the identical sentence is not.
- FIX: techordia-way.html:82 keeps the sentence (longevity is that page's theme) and index keeps its "better part of a decade" variant. it-projects:158 → delete the sentence; end the paragraph at "…the team that built it is the same one that can look after it." managed-it:212 → "Our longest client relationships are closing in on ten years, and none of them stayed because a contract made them."

### [nit]  — managed-it.html:111, it-projects.html:137 (keep: cybersecurity.html:102, services.html:150)
- WHERE: MFA gloss: "the second check on top of your password" — "second check" ×4 files
- ISSUE: Glossing MFA on every page is correct policy (BRIEF §2), but all four pages paste the brief's example gloss verbatim, which reads templated to anyone who visits two pages.
- FIX: Keep the canonical gloss on cybersecurity:102 and services:150. Vary managed-it:111 → "every account gets MFA, so a stolen password alone opens nothing" (then trim its now-redundant next clause). it-projects:137 → "Putting MFA, the extra proof at sign-in, in front of a whole company is more of a people project than a technical one."

### [nit] services.html
- WHERE: line 151: "most companies quietly pay for seats nobody uses. Those reviews often cover part of our fee on their own."
- ISSUE: Near-duplicate of managed-it.html:120 ("quietly paying for seats nobody sits in. Trimming those often pays for part of our service.") — "seats nobody" ×2 files, same two-beat structure.
- FIX: managed-it keeps its version. services:151 → "because unused licenses pile up quietly in every company we've reviewed. Cutting them often covers a chunk of our fee."

### [nit] cybersecurity.html
- WHERE: line 179, FAQ heading "Questions we hear a lot"
- ISSUE: Identical H2 to services.html:272. The other three FAQ headings already vary ("Questions we always get", "Questions IT managers ask us", "Questions we hear while scoping") — these two break the pattern.
- FIX: Change cybersecurity:179 → "Asked on almost every first call" (services keeps the plain one).

### [nit] services.html
- WHERE: line 159: "we don't take a commission on anything you buy"
- ISSUE: "commission" claim appears ×3 (services:159, managed-it:145, cybersecurity:197) in the same negative-promise shape. Cybersecurity's is contextually distinct (insurance), managed-it's lands hardest (strategy block); services' is the spare.
- FIX: services:159 → "and we don't make a margin on anything you buy, so the recommendation is just the recommendation."

### [nit]  — cybersecurity.html:207, techordia-way.html:192, services.html:271
- WHERE: Repeated eyebrows: "Next step" ×3 (managed-it:222, cybersecurity:207, techordia-way:192); "Before you call" ×2 (services:271, managed-it:193)
- ISSUE: Mono-label eyebrows recycle across pages while everything around them varies. Low stakes, but they're the first words in the band.
- FIX: Keep "Next step" on managed-it and "Before you call" on managed-it's FAQ. Change cybersecurity:207 → "Where you stand"; techordia-way:192 → "Hold us to it"; services:271 → "Still deciding".

### [nit] managed-it.html
- WHERE: line 166 "which is rather the point" and line 200 "we have something to be held against"
- ISSUE: The only real voice drift found sitewide: "rather the point" is a British hedge in an otherwise plain-American voice, and "something to be held against" is a stilted passive paraphrase of the site's own idiom ("something you can hold us to", services:167; "hold us to them", techordia-way:82). No page reads as a wholly different author — the site's failure mode is sameness, not drift.
- FIX: Line 166 → "It's the quiet work nobody sees. Which is the point." Line 200 → "…so you know what to expect, and we're on the hook for it."

### [nit] cybersecurity.html
- WHERE: line 191: "Sometimes the right answer is to buy nothing, and we'll say so."
- ISSUE: "buy nothing" line appears ×2 (services:278, cybersecurity:191). The brief quotes it once as a voice example; twice verbatim is a stamp. Cybersecurity's also carries the site's second "we'll say so".
- FIX: services FAQ keeps it (the buying-decision page). cybersecurity:191 → "If your Microsoft 365 setup already covers part of this, we'll switch it on rather than sell it to you twice."

### [nit] techordia-way.html
- WHERE: line 6, <title>The Techordia Way | Techordia</title>
- ISSUE: Only title-tag wrinkle sitewide (all 9 titles and all 9 descriptions are otherwise unique): the brand word appears twice in one SERP title.
- FIX: Title → "Two owners, six qualities, one way of working | Techordia" (H1 stays "The Techordia Way" per brief).

### [must-fix] 404.html
- WHERE: Lines 7 and 12 — <meta name="description"> and <meta property="og:description">: "...or call us at 877-925-4785 instead."
- ISSUE: Phone number rendered as hyphenated "877-925-4785" instead of the mandated display format. BRIEF §1: display as 877·925·4785 (link tel:8779254785). This is the only place sitewide that deviates from the approved rendering, and meta/og descriptions are user-visible in search results and link previews.
- FIX: In both meta tags replace "or call us at 877-925-4785 instead." with "or call us at 877·925·4785 instead."

### [should-fix] managed-it.html
- WHERE: Line 161, "The rhythm of the work" section, 01 · Daily card: "Most of what comes in is sorted the same day."
- ISSUE: Invented resolution-time commitment. BRIEF §1 allows only "response times put in writing (never state a number)" and the forbidden list bans response-time figures; "sorted the same day" is a stated timeframe not in the allowed claims, and it contradicts this page's own FAQ ("we won't print a number here").
- FIX: Delete the sentence so the card reads: "The phone gets answered and the day's problems get fixed. The stubborn ones get a named owner and honest updates until they're done."

### [nit] managed-it.html
- WHERE: Line 103, Help desk and support block: "When someone leaves, their accounts are locked out the same day."
- ISSUE: Invented same-day service commitment. The mirrored allowed claim covers only "new hires set up before their first morning"; a same-day offboarding promise appears nowhere in BRIEF §1.
- FIX: Replace with a qualitative line, e.g. "When someone leaves, their accounts get locked out, not left open for months."

### [nit] cybersecurity.html
- WHERE: Line 126, Layer 04 Access control: "When someone leaves, their accounts close the same day."
- ISSUE: Same invented same-day offboarding commitment as managed-it.html; not among BRIEF §1's allowed claims.
- FIX: Replace with "When someone leaves, their accounts close right behind them."

### [must-fix] assets/css/app.css
- WHERE: --ink-3: #6d7891 (line 14), used by .breadcrumb, .svc .tag, h4 footer labels, .foot__bottom, .dropdown a span, .quote cite, .review cite, .form-note
- ISSUE: Measured WCAG contrast for --ink-3 #6d7891 is 4.06:1 on --paper #f7f5f0, 3.72:1 on --paper-2 #efebe2, and 4.39:1 on --card #fffefb. Every use is small text (0.76rem-0.96rem), which requires 4.5:1. Real content fails AA on all 9 pages: footer copyright line and h4 column labels (on paper-2), breadcrumbs, dropdown link descriptions, quote citations, service tags, form note.
- FIX: Darken the token: --ink-3: #5c6783; (verified 5.18:1 on paper, 4.74:1 on paper-2, 5.59:1 on card). Same hue family, passes AA everywhere with margin, no per-selector overrides needed.

### [should-fix] co-managed-it.html
- WHERE: line 34: <a href="co-managed-it.html" class="is-active"> (and it-projects.html line 37; index.html line 29; services.html line 50; techordia-way.html line 51; contact.html line 52)
- ISSUE: Headers are otherwise hash-identical across all 9 pages after normalizing the active marker, but aria-current="page" is applied inconsistently: managed-it.html (line 33) and cybersecurity.html (line 43) have class="is-active" aria-current="page", while co-managed-it.html and it-projects.html have only class="is-active", and all four top-level active links (Home, All services, The Techordia Way, Contact) also lack aria-current. Screen-reader users get the current-page announcement on only 2 of 8 pages.
- FIX: Add aria-current="page" next to every class="is-active" occurrence: co-managed-it.html line 34, it-projects.html line 37, index.html line 29, services.html line 50, techordia-way.html line 51, contact.html line 52. 404.html correctly has neither.

### [should-fix] assets/css/app.css
- WHERE: line 135: .mainnav > a.is-active { box-shadow: inset 0 -2px 0 var(--blue); }
- ISSUE: This is the only .is-active rule, and it matches direct children of .mainnav only. On managed-it.html, co-managed-it.html, cybersecurity.html, and it-projects.html the is-active class sits on a .dropdown a element, which matches no selector — those four pages render with zero visible active state anywhere in the nav (and the parent Connection/Protection buttons get no indicator either).
- FIX: Add a rule such as: .dropdown a.is-active { background: var(--paper-2); box-shadow: inset 3px 0 0 var(--blue); } and optionally mark the parent button, e.g. .navitem.has-active > button { box-shadow: inset 0 -2px 0 var(--blue); } with a has-active class on the wrapping .navitem in those four pages.

### [should-fix] services.html
- WHERE: lines 78-87: the two anchor cards <h3>Connection</h3> / <h3>Protection</h3> immediately after the pagehero
- ISSUE: Heading order skips a level: the document goes h1 (line 69) -> h3 -> h3 -> h2 (line 96). These two h3s appear before any h2 exists. Confirmed by scan: services.html is the only page with an in-content skip (1->3).
- FIX: Change both card headings to <h2> and add a small style so they keep the card look, e.g. .card--link h2 { font-size: 1.22rem; line-height: 1.3; font-weight: 640; } — or reuse existing h3 sizing via a class like <h2 class="h3"> with .h3 { font-size: 1.22rem; ... } in app.css.

### [should-fix] assets/js/site.js
- WHERE: line 41: if (e.key === "Escape") { closeAll(null); document.body.classList.remove("nav-open"); }
- ISSUE: Pressing Escape closes the mobile nav panel by removing nav-open, but never resets the .navtoggle button's aria-expanded, leaving it stuck at "true" while the menu is visually closed — a state mismatch for assistive tech.
- FIX: In the keydown handler, also reset the toggle: if (e.key === "Escape") { closeAll(null); document.body.classList.remove("nav-open"); if (toggle) toggle.setAttribute("aria-expanded", "false"); }

### [should-fix] assets/css/app.css
- WHERE: line 173: .nav-open .mainnav .dropdown { position: static; display: block; ... }
- ISSUE: In the open mobile panel both dropdowns are forced permanently visible (display: block), but the Connection/Protection buttons still carry aria-expanded="false" and clicking them produces no visual change (toggling .open is a no-op when the dropdown is already block). Screen-reader users hear collapsed-state buttons whose content is in fact expanded.
- FIX: Either let mobile visibility follow the toggle (.nav-open .mainnav .navitem.open .dropdown { display: block; } and default display: none, with JS as-is), or have site.js set aria-expanded="true" on both .navitem buttons whenever nav-open is added and back to "false" when removed.

### [should-fix] cybersecurity.html
- WHERE: line 66: <nav class="breadcrumb" aria-label="Breadcrumb">...Home · Protection · Cybersecurity</nav>
- ISSUE: Breadcrumb markup diverges from the other six subpages, which all use <p class="breadcrumb"> with "/" separators (e.g. managed-it.html line 66, it-projects.html line 67, contact.html line 66). cybersecurity.html alone uses a <nav aria-label="Breadcrumb"> with "·" separators and a different trail (Protection vs Services).
- FIX: Standardize — preferably adopt cybersecurity's pattern site-wide since <nav aria-label="Breadcrumb"> is the better a11y semantics: convert the <p class="breadcrumb"> on managed-it, co-managed-it, it-projects, services, techordia-way, and contact to <nav class="breadcrumb" aria-label="Breadcrumb">, and pick one separator character.

### [should-fix] assets/css/app.css
- WHERE: line 236: .stars { color: var(--amber); ... } — rendered in index.html truststrip/yelp-chip/review cards, techordia-way.html yelp-chip, contact.html yelp-chip
- ISSUE: Amber #f2a91f star glyphs measure 1.84:1 on --paper and 1.99:1 on --card, far below the 3:1 non-text minimum (WCAG 1.4.11). In the four home-page review cards the stars are the only rating indicator inside the card (no adjacent "5.0" text), so the rating is nearly invisible to low-vision users.
- FIX: Use a darker gold for stars on light backgrounds, e.g. .stars { color: #a86e00; } (verified 3.94:1 on paper, 3.61:1 on paper-2, 4.25:1 on card), or keep amber but add visible "5.0" text beside the stars in the review cards.

### [nit] assets/css/app.css
- WHERE: lines 164-182: two consecutive @media (max-width: 980px) blocks; line 175 .nav-open .header-cta { display: flex; position: absolute; top: calc(100% + 240px); } vs line 180 .nav-open .header-cta { position: static; display: none; }
- ISSUE: Verified the final computed behavior is sane: both rules have equal specificity so the later block wins — the header CTA is fully hidden when the mobile panel is open, and the nav panel itself works (absolute panel under the sticky header, links and dropdowns reachable). But line 175 is 100% dead code, line 181 (.nav-open .mainnav::after { content: ""; }) is an empty no-op pseudo-element, and the comment "mobile: simpler — show CTA inside nav panel" (line 178) describes the opposite of what ships. Note the consequence: the phone number and Book-a-consultation button are absent from the mobile header/menu entirely (hero, CTA bands, footer, and the Contact nav link still cover it).
- FIX: Merge the two media blocks into one: delete the line 175 .nav-open .header-cta rule and the empty ::after rule, keep .nav-open .header-cta { display: none; }, and fix or remove the misleading comment. If the original intent (CTA inside the panel) is still wanted, instead append a phone/CTA row inside .nav-open .mainnav rather than absolutely positioning .header-cta.

### [nit] index.html
- WHERE: footer <h4>Connection</h4> / <h4>Protection</h4> / <h4>Talk to us</h4> (identical footer on all 9 pages)
- ISSUE: The shared footer's h4 column labels skip a heading level on every page: the last main-content heading is h2, so the outline jumps 2->4 on eight pages, and on 404.html (whose main has only an h1) it jumps 1->4. Single shared cause, surfaces 9 times.
- FIX: In the shared footer, change the three column labels to <h2 class="foot-label"> and move the existing h4 styling to .foot-label (font-family: var(--font-mono); font-size: .78rem; text-transform: uppercase; letter-spacing: .12em; color: var(--ink-3); margin: 0 0 .9em;), applied identically across all 9 pages.

### [nit] index.html
- WHERE: line 77 truststrip <span class="stars">★★★★★</span>, line 192 yelp-chip, review cards lines 196/201/206/211; techordia-way.html line 184
- ISSUE: Star spans are aria-hidden="true" on contact.html (line 171) but not on index.html or techordia-way.html, so screen readers on those pages read five raw "★" characters per occurrence (nine times on the home page alone). Inconsistent treatment of the same component.
- FIX: Add aria-hidden="true" to every <span class="stars"> and, where the stars are the only rating signal (home review cards), pair with visually-hidden text, e.g. <span class="sr-only">5 out of 5 stars</span> plus a .sr-only utility in app.css.

### [nit] 404.html
- WHERE: line 8: <link rel="canonical" href="https://kylesmcclain.github.io/techordia003/404.html" />
- ISSUE: The 404 page declares a canonical URL and has no robots directive. GitHub Pages serves 404.html for every missing URL, so search engines can index an error page that canonicalizes to /404.html. Meta is otherwise consistent with the other pages, but indexability is undesirable here.
- FIX: Add <meta name="robots" content="noindex" /> to 404.html and drop its canonical link (keep title/description/og tags for link previews).

