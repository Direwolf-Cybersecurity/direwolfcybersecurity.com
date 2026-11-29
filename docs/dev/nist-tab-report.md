# NIST SP 800-171 tab: build report (2026-11-28)

Owner request (2026-11-28, verbatim): "for my website, I want to also make sure it's clear to
everyone that I do consulting, vCISO, and cyber GRC work, and more specifically, we are capable of
assisting orgs getting NIST 800-171 compliant. CMMC has been stopped but NIST 800-171 is still
required. False claims are on the rise and we're here to help prevent that and get you contract
ready. Maybe we can make a specific tab for this."

Nothing is committed, pushed or deployed. Every change is in the working tree on `main`. A review
of the same day was applied before any commit (see "Review of 2026-11-28" below).

**Before `main` is next pushed:** the owner checks https://dowcio.war.gov/CMMC/ in a browser
(launch runbook G10, now in the "Launch record" open-gates table). The deploy workflow publishes
`main` on every push, so this check comes first.

## What was built

- A new page, `/nist-800-171/` (`src/pages/nist-800-171.astro`).
  - Browser title: "NIST SP 800-171, vCISO and GRC consulting".
  - Eyebrow "NIST SP 800-171"; heading "Consulting, vCISO and cyber GRC, including NIST SP 800-171
    for defense contracts". The heading fits a visitor who came for general consulting or a vCISO
    as well as a defense supplier.
  - A "Contact us" button in the page header, above the "On this page" links. It opens the contact
    form with the compliance-readiness topic chosen, the same as the closing call to action.
  - Six parts, in this order:
    1. What we do: security consulting, a fractional security officer (vCISO) and cyber GRC. Each
       card links its service on the Services page. The consulting card says to ask for it as the
       risk analysis service. The vCISO card has "Ask for a scoping call", which opens the contact
       form with that service chosen.
    2. How we help, in six steps: read your contracts with you, gap assessment, SSP, POA&M and
       policies, evidence, your own self-assessment, and keeping it current. A "Contact us about
       NIST SP 800-171" link follows the steps.
    3. Why it still matters: the CMMC status and DFARS 252.204-7012, -7021, -7019 and -7020, each
       with its source, under a one-line "In short" summary.
    4. Why accuracy matters: four Department of Justice False Claims Act settlements from 2026,
       each on its own card with its own source and the Department's "allegations only" qualifier.
    5. What we do not do, plus Direwolf's own standing ("Pursuing CMMC Level 2", linked to the
       Compliance page).
    6. The footnotes and the closing call to action.
- **The menu tab is labelled "NIST 800-171".** It sits after Services in the header and in the
  footer's Company column. Why this label:
  - It is the exact term defense suppliers search for and the owner used.
  - It is short (12 characters), so the header still fits on one row from 768 px up, with about
    31 px to spare at 768 px.
  - It cannot be confused with the footer's "Compliance" page, which is about Direwolf's own
    standing.
  - It keeps the menu at six plain items.

  The page's heading, title and first section carry the broader offer (consulting, vCISO and GRC),
  and Home carries it at heading size.

- Links to the new page:
  - Home: a small titled block after the services, headed "Consulting, vCISO and cyber GRC", with
    one sentence and a "See how we help" link. It is set off by a rule, not a card, so it stays
    lighter than the four service cards (`docs/design-direction.md` rule 6) and is never the hero
    (register row F5).
  - Services: one link under the "Comply and prove" lede and one under the "Plan and lead" lede.
  - Compliance page: "Looking for help with your own NIST SP 800-171 program? See how we help." in
    the page header. The new page links back to the Compliance page.
- **vCISO on Services.** The Services card is now named "Fractional security officer (vCISO)".
  Row R11 records the owner's approval of "vCISO".

## Review of 2026-11-28: what changed

Most severe first.

| Finding                                                                                                | What changed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No call to action above the fold (high)                                                                | A "Contact us" button in the page header, above the chips (same label and target as the closing call to action; row N1).                                                                                                                                                                                                                                                                                                                                                                                          |
| Consulting, vCISO and GRC not clear on Home (high)                                                     | Home's one line under Why Direwolf became a titled block after the services: "Consulting, vCISO and cyber GRC" / "Including help to prepare, document and evidence NIST SP 800-171 for defense contracts." / "See how we help". The menu label stays "NIST 800-171".                                                                                                                                                                                                                                              |
| ILC Dover card stretched one date range over every allegation (medium)                                 | Release re-read today. The card now says "at various times between January 2018 and October 2024", keeps "800-171 and 800-53", says "plans of action and milestones", and dates the assessment allegation "from November 2020". Each allegation's own range is in row N5's Evidence.                                                                                                                                                                                                                              |
| Heading implied a false-score theory; LOGZONE lost "certain" (medium)                                  | Heading: "What the government has alleged in NIST SP 800-171 cases". LOGZONE: "Certain NIST SP 800-171 controls not implemented ... A Defense Contract Management Agency assessment resulted in a score of -170, on a scale from -203 to 110." (release re-read today).                                                                                                                                                                                                                                           |
| Two sentences read as Direwolf vouching for the affirmation or the score (medium)                      | Bold line: "You make the affirmation. We help you check the records behind it." Step 5 is now "Your self-assessment": "We work through each requirement with you against those records, so you can work out your own score before you enter it in SPRS, the government's Supplier Performance Risk System. The score and the affirmation are yours." (rows N5, N6).                                                                                                                                               |
| Publication gates only in the register, and a dated check that did not reach a primary source (medium) | Runbook G10 now covers the page, records that the 2026-11-28 check was secondary-source only, and requires the owner's browser check before `main` is next pushed. G10 is in the "Launch record" open-gates table. G1 (both tables) now names rows N3 to N5 and N7. The page's `statusChecked` is 2026-10-23, the last primary-source reading, until the owner's check. Then set it to that day.                                                                                                                  |
| "How we help" came fourth (medium)                                                                     | Moved to directly after "What we do"; chips reordered; tones alternate; SPRS is spelled out in step 5, its first use.                                                                                                                                                                                                                                                                                                                                                                                             |
| H1 said only NIST; "Security consulting" was not a listed service (medium)                             | New eyebrow and H1 (above). The consulting card now says "Ask for it as our risk analysis service." and links `/services/#risk-analysis`.                                                                                                                                                                                                                                                                                                                                                                         |
| Headings stated "not cancelled" and "still applies" flatly (low)                                       | Card "CMMC: one phase suspended"; section "CMMC was paused in part. NIST SP 800-171 still applies where your contract requires it." (row N3).                                                                                                                                                                                                                                                                                                                                                                     |
| The 7012 summary was broader than the clause (low)                                                     | Clause re-read today. The card now says "a contractor's own systems" and "cyber incidents that affect them or that information", reported "to the Department" (row N4).                                                                                                                                                                                                                                                                                                                                           |
| Rule 13 and the register header contradicted the page (low)                                            | Rule 13 now names row N5's settlement figures. The header reads v2026.11.28, and the live site matches v2026.11.11 (deployed from `main` on 2026-11-11, GitHub Actions run 43052138778).                                                                                                                                                                                                                                                                                                                          |
| "What we do" cards had no links (low)                                                                  | One link per card, each with distinct text: "About the risk analysis service", "Ask for a scoping call" and "About the fractional security officer service", and "About the compliance tracking (GRC) service".                                                                                                                                                                                                                                                                                                   |
| Browser title left out the broader offer (low)                                                         | "NIST SP 800-171, vCISO and GRC consulting" (row N1).                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Plain-language gaps (low)                                                                              | "In short: if your contract carries these clauses, you still have to meet NIST SP 800-171, score yourself, and report that score to the government." Glosses: covered defense information ("controlled information you receive from the Department, or create or handle, for the contract", from the clause's own definition), "pass the requirement on to your subcontractors", and "a February 2026 class deviation (2026-O0025, an approved exception to the standard defense acquisition rules)" (FAR 1.401). |

Two choices differ from the review's examples:

- **The 7012 gloss** for covered defense information is "controlled information you receive from
  the Department, or create or handle, for the contract", not "the controlled information your
  contract tells you to protect". The clause's definition also covers information the contractor
  creates or handles for the contract, not only what the contract marks.
- **ILC Dover's assessment allegation** reads "no current NIST SP 800-171 assessment meeting the
  Department of Defense's requirements". The release says ILC Astrospace submitted no current
  assessment, but ILC Dover submitted none that was current, based on a review of its SSP and done
  under the DoD Assessment Methodology. "No current assessment submitted" would overstate the ILC
  Dover half. The card also says "not all controls ... fully implemented", as the release does
  ("had not fully implemented all").

## Files changed

| File                                | Change                                                                                                                                                                        |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/pages/nist-800-171.astro`      | New page (with the review's changes).                                                                                                                                         |
| `src/data/navigation.ts`            | "NIST 800-171" added to the header navigation and the footer Company column, after Services.                                                                                  |
| `src/data/services.ts`              | Service name "Fractional security officer (vCISO)" (row R11).                                                                                                                 |
| `src/pages/services.astro`          | Links under the Comply and prove and Plan and lead group ledes.                                                                                                               |
| `src/pages/index.astro`             | The "Consulting, vCISO and cyber GRC" block after the services (it replaces the line under Why Direwolf); the header comment cites row N1.                                    |
| `src/pages/compliance.astro`        | Pointer line in the page header ("See how we help"); `lastReviewed` set to 2026-11-28 (its statements were re-checked against rows C1 to C3 and H1 to H6, unchanged).         |
| `src/components/CallToAction.astro` | Optional `contactHref` prop (default `/contact/`), so the new page's button opens the compliance-readiness topic.                                                             |
| `src/components/PageHeader.astro`   | Comment only: the new page uses the standard header.                                                                                                                          |
| `scripts/check-motion.mjs`          | `/nist-800-171/` added to the standard page headers the motion check covers.                                                                                                  |
| `docs/claims-register.md`           | Header v2026.11.28; rule 13 amended; section "NIST SP 800-171 page" (rows N1 to N7); rows C2, C5, R5 and R11 updated; change log v2026.11.28 (with the review).               |
| `docs/launch-runbook.md`            | G10 added to the "Launch record" open-gates table and extended in section 1 to cover the page and block the next push of `main`; G1 (both tables) names rows N3 to N5 and N7. |
| `docs/design-direction.md`          | The page added to the "Page header (standard)" and "Reading-progress hairline" rows; rule 6 records the Home block (a titled block, not a card).                              |
| `README.md`                         | The page added to the `src/pages/` layout line.                                                                                                                               |
| `docs/dev/nist-tab-report.md`       | This report.                                                                                                                                                                  |

## Every claim and its register row

| Claim on the site                                                                                                                                                                                                                                                                                                                     | Row                   | Status                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | ---------------------------------------------------------------------- |
| Tab "NIST 800-171", browser title, eyebrow, heading, lede, header button, meta description, section "Consulting, vCISO and cyber GRC", the security consulting card and its risk analysis link, the step link, the call to action, and the pointers on Home, Services and Compliance                                                  | N1                    | `true today` (owner statement 2026-11-28)                              |
| Fractional security officer (vCISO) card (row R11's summary, "On request, after a scoping call.", "Ask for a scoping call", the Services link), the Services name, "vCISO" in the title, heading, lede and pointers                                                                                                                   | R11 (updated), N1     | `true today`                                                           |
| Cyber GRC card and its compliance tracking link                                                                                                                                                                                                                                                                                       | N2                    | `true today` (owner statement 2026-11-28)                              |
| CMMC card "one phase suspended", the July 2026 Phase 2 suspension, Phase 1 self-assessments in place, NIST SP 800-171 Rev. 2 enforcement in the meantime; the section heading; "When we last checked, on October 23, 2026, we found no published outcome"; "Program status last checked"                                              | N3                    | `true today` (public record, cited); owner's browser check before push |
| "In short" sentence; DFARS 252.204-7012 (a contractor's own systems with covered defense information; 72-hour reporting of incidents that affect them), 252.204-7021 (CMMC status, SPRS results, yearly affirmation, passed on to subcontractors), 252.204-7019 and -7020 (current assessment, score in SPRS) and the class deviation | N4                    | `true today` (public record, cited)                                    |
| LOGZONE, Honeywell Aerospace, ILC Dover and ILC Astrospace, and Johnson Controls settlements (amounts, dates, what was alleged, whistleblower shares, the -170 score), "allegations only", "You make the affirmation. We help you check the records behind it."                                                                       | N5                    | `true today` (public record, cited)                                    |
| The six "How we help" steps and the related-services links                                                                                                                                                                                                                                                                            | N6 (with C5, R5, R11) | `true today`                                                           |
| "What we do not do", Direwolf's own standing card, the three footnotes                                                                                                                                                                                                                                                                | N7 (with C2, C3, C5)  | `true today`                                                           |
| "Pursuing CMMC Level 2" and "Direwolf is preparing for a CMMC Level 2 assessment." on the new page                                                                                                                                                                                                                                    | C2 (where updated)    | `pursuing`                                                             |
| Gap assessment, SSP and POA&M drafting, and "Readiness support only. Direwolf does not certify organizations and is not an assessor."                                                                                                                                                                                                 | C5 (where updated)    | `true today`                                                           |
| "Compliance tracking (GRC)" in step 6 and in the links                                                                                                                                                                                                                                                                                | R5 (where updated)    | `true today`                                                           |

## Where the owner's words were narrowed, and why

- **"CMMC has been stopped"** became "CMMC: one phase suspended". Only Phase 2 (the third-party
  Level 2 assessments) was suspended. Self-assessment requirements and the CMMC clause remain
  (row N3).
- **"NIST 800-171 is still required"** became "NIST SP 800-171 still applies where your contract
  requires it". The requirement comes from contract clauses, not from every contract (rows N3,
  N4).
- **"getting NIST 800-171 compliant"** became "prepare, document and evidence". Rule 1 and row C5
  never allow "compliant" as an outcome.
- **"False claims are on the rise"** became four cited 2026 settlements, with no trend claim.
  - The Department of Justice's record fiscal year 2025 figures ($6.8 billion, 1,297 whistleblower
    suits) cover every kind of False Claims Act case, not cybersecurity, so they are not used.
  - Law-firm tallies are not used either.
- **"we're here to help prevent that"** is not used. Rule 13 forbids implying that Direwolf
  prevents the outcome. The page says what Direwolf does instead: "You make the affirmation. We
  help you check the records behind it."
- **"get you contract ready"** became "Prepare for the cybersecurity terms in your contracts".
  Rule 4 bans "ready" in a NIST or CMMC sense, and the closing call to action no longer says
  "Ready when you are." on this page.
- **Left off the page:**
  - "C3PAO" (rule 4: it appears only in the Compliance page's sentence).
  - ILC Dover's cloud-provider allegation, because it names FedRAMP and rule 2 keeps FedRAMP off
    this page.
  - LOGZONE's "self-reported 110" (secondary sources only).
  - Any statement that existing certificates stay valid.
  - 252.204-7019 and -7020 as a present-tense rule for every contract (the February 2026 class
    deviation changed the clauses in new solicitations).

## Checks (2026-11-28, after the review's changes)

- `npm run build`: 17 pages.
- `npm run check`: 0 errors, 0 warnings. One hint, which was already there: the deprecated
  `tseslint.config` call in `eslint.config.js`.
- `npm run lint` and `npm run format:check`: clean.
- `npm run links`: 17 pages, 1,111 internal links and anchors resolve, 16 external links (not
  fetched).
- `npm run a11y`: no WCAG 2.1 A/AA violations on 17 pages in 3 modes.
- `npm run csp`: 17 pages, zero violations.
- `npm run motion`: 327 checks passed.
  - CSS is 11,307 B gzipped. That is unchanged by the review, which added no classes. It was
    already over the 10,800 B budget before this work (warning only) and is under the 11,500 B cap.
  - Home HTML is 7,407 B gzipped (budget 7,500 B, cap 8,000 B). The Home block added about 110 B.
- `npm run hero-contrast`: every line at least 4.5:1 (worst 6.37:1).
- Sources re-read on 2026-11-28 for the review: the four Department of Justice releases, DFARS
  252.204-7012, and FAR 1.401 and 1.404. Each answered HTTP 200. The war.gov release and
  dowcio.war.gov answered 403 to scripted requests. The release was read in a browser on
  2026-10-23, which is why the page's status date is 2026-10-23.

## Open before publication (for the owner)

1. **Check the CMMC page yourself, before the next push of `main`.** Open
   https://dowcio.war.gov/CMMC/ in a browser and confirm nothing changed after mid-October 2026: no
   published outcome of the review, no new Phase 2 date, no rule change.
   - Then set `statusChecked` in `src/pages/nist-800-171.astro` to that day, and change row N3's
     two dates to match (runbook G10).
   - If anything changed, rows N3 and C2, this page and the Compliance page change together.
2. **Counsel review.** Counsel's reading of the CMMC and DFARS summaries, the False Claims Act
   section and the "What we do not do" list (rows N3 to N5 and N7) is now part of gate G1 in the
   runbook. No attorney has reviewed any site wording yet. The settlements name real companies.
3. **Confirm the consulting and GRC wording.** Rows N1 and N2 rest on your statement of
   2026-11-28. The consulting card now sends visitors to the risk analysis service; say if you
   would rather it point somewhere else. The fractional security officer keeps "On request, after
   a scoping call". Its sale-time conditions (engagement letter, the E&O insurer's written answer,
   a named backup, the five-customer cap) are unchanged.
4. **Header before turning on "Log in".** With `PLATFORM_LOGIN` on, the header wraps to two rows
   from 768 to about 860 px. Recheck the header in the change that turns it on (row N1 evidence).
5. **Project instructions not edited.** Agents may not edit `CLAUDE.md`, so two lines there are now
   out of date. Update them yourself if you want them current:
   - It still lists the pages without `nist-800-171`.
   - It says third-party figures come only from `src/data/stats.ts` (rows S-STAT-1 to S-STAT-6).
     The register's rule 13 now also allows row N5's settlement figures.

The other part of your 2026-11-28 message (the spider-web chart of the environment and the scans)
is platform work, not this website change. Nothing was done on it here.

## Refocus on NIST SP 800-171 and CMMC (2026-11-28)

Owner request (2026-11-28, verbatim): "can the NIST 800-171 TAB BE ON PRIMAERILY nist, AND CMMC ?"

Nothing is committed, pushed or deployed. `dist/` was rebuilt, so the preview on port 4322 shows the
new page.

### What changed

- **Tab:** the header and footer label is now "NIST & CMMC" (`src/data/navigation.ts`). The URL
  stays `/nist-800-171/`. The label is one character shorter than before, so the header still
  fits; it was not re-measured.
- **Page frame** (`src/pages/nist-800-171.astro`, row N1):
  - Browser title "NIST SP 800-171 and CMMC for defense contractors".
  - Eyebrow "NIST SP 800-171 and CMMC"; heading "Help with NIST SP 800-171 and CMMC for your
    defense contracts".
  - Lede "We help you prepare, document and evidence NIST SP 800-171 for your contracts, and
    prepare for CMMC, step by step and in plain words."
  - The meta description and the closing call to action ("Talk to us about NIST SP 800-171 and
    CMMC") name both. The "Contact us" button and the contact topic are unchanged.
- **New order**, tones alternating default and surface:
  1. What they are (new, row N8): NIST SP 800-171 and CMMC in plain words, the two kinds of
     information (FCI and CUI), the three CMMC levels with who assesses each, and a short paragraph
     on SPRS and the yearly affirmation. Every card names its source.
  2. Where CMMC stands (rows N3 and N9): a new Phase 1 card, the existing "CMMC: one phase
     suspended" card (unchanged), the "When we last checked, on October 23, 2026" sentence
     (unchanged), and a new "What still applies" list.
  3. How we help (row N6): six steps, now covering CMMC too (details below).
  4. Contract clauses (row N4): the three DFARS cards and the "In short" sentence, unchanged, in a
     section of their own.
  5. Why accuracy matters (row N5): the four settlements, unchanged.
  6. Ways to work with us (rows N1, N2, R11): the security consulting, fractional security officer
     (vCISO) and cyber GRC cards, shorter. Each still links its Services entry.
  7. What we do not do (row N7), with the CUI note and Direwolf's own standing card, unchanged.
  8. The footnotes (unchanged) and the call to action.
- **How we help, step by step:**
  - Step 1 also notes which CMMC level each contract names.
  - Step 2 covers a Level 2 gap assessment (NIST SP 800-171 Rev. 2, for CUI) or a Level 1 one (the
    15 basic safeguarding requirements, where you handle only FCI).
  - Step 4 now carries compliance tracking (GRC), "between your yearly affirmations". This replaces
    the old step 6 "Keep it current"; the vCISO moved to "Ways to work with us" and stays in the
    related-services links.
  - Step 5 covers a NIST SP 800-171 score or a CMMC self-assessment result. The result and the
    affirmation stay the customer's.
  - Step 6 is new: "Preparing for a third-party assessment". Where a contract requires a
    third-party Level 2 assessment, we help prepare the records and evidence. An authorized
    assessor, not Direwolf, carries it out and decides the result.
- **Pointers to the page:**
  - Home: the block after the services is headed "NIST SP 800-171 and CMMC" and still names the
    consulting, vCISO and cyber GRC offers. Its screen-reader link text is "with NIST SP 800-171 and
    CMMC".
  - Services: "How we help with NIST SP 800-171 and CMMC for defense contracts" (Comply and prove)
    and "Consulting, vCISO and cyber GRC for NIST SP 800-171 and CMMC" (Plan and lead). The second
    now opens `#ways-to-work`, because `#what-we-do` no longer exists.
  - Compliance: "Looking for help with your own program? See how we help with NIST SP 800-171 and
    CMMC."
- **Register** (`docs/claims-register.md`): rows N1 to N7 updated, with every replaced wording
  recorded as superseded and never published. New rows N8 and N9. Rows R11, R5 and C5 updated for
  where they appear on the page. The section introduction, the version line and the change log are
  updated too.
- **Comments and docs:** the page's head comment, the navigation comment, the Home, Services and
  Compliance comments, the `PageHeader.astro` comment, and the two `docs/design-direction.md` rows
  that name the page.

### New register rows and their sources

Every source below was fetched and read on 2026-11-28 ("checked 2026-11-28" in the rows).

- **N8, "What they are":**
  - NIST SP 800-171 Rev. 2, https://csrc.nist.gov/pubs/sp/800/171/r2/upd1/final , and its PDF,
    https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-171r2.pdf . These give what
    it protects (the confidentiality of CUI in nonfederal systems), the 14 families, and 110
    requirements, counted from 3.1.1 to 3.14.7. They also give "Withdrawn on May 14, 2024.
    Superseded by SP 800-171 Rev. 3". The page says "a newer revision" and never names Rev. 3
    (row C1).
  - 32 CFR part 170 in the eCFR,
    https://www.ecfr.gov/current/title-32/subtitle-A/chapter-I/subchapter-G/part-170 , sections
    170.1, 170.3, 170.4, 170.5, 170.14 to 170.19 and 170.22. These give:
    - the program's purpose, and that it does not alter DFARS 252.204-7012;
    - Level 1 is FAR 52.204-21, Level 2 is NIST SP 800-171 Rev. 2, and Level 3 is selected
      requirements from NIST SP 800-172;
    - who assesses each level, and how often;
    - that Level 3 is generally for the most critical programs;
    - that the status is stored in SPRS;
    - the Affirming Official and the yearly affirmation.
  - FAR 4.1901, https://www.acquisition.gov/far/4.1901 , for the definition of federal contract
    information.
  - FAR 52.204-21, https://www.acquisition.gov/far/52.204-21 , for its fifteen requirements, (i) to
    (xv).
  - 32 CFR 2002.4(h), the definition of CUI (eCFR,
    https://www.ecfr.gov/current/title-32/subtitle-B/chapter-XX/part-2002/subpart-A/section-2002.4
    ).
- **N9, Phase 1 and "What still applies":**
  - 32 CFR 170.3(e) (eCFR, as above): Phase 1 starts when the DFARS CMMC rule takes effect, and in
    it the Department "intends" to require Level 1 or Level 2 self-assessment statuses.
  - Federal Register, DFARS Case 2019-D041, 90 FR 43560,
    https://www.federalregister.gov/documents/2025/09/10/2025-17359/defense-federal-acquisition-regulation-supplement-assessing-contractor-implementation-of
    : "This rule is effective November 10, 2025."
  - Federal Register, the CMMC Program final rule, 89 FR 83092,
    https://www.federalregister.gov/documents/2024/10/15/2024-22905/cybersecurity-maturity-model-certification-cmmc-program
    : effective December 16, 2024, with no later rule listed for 32 CFR part 170.
  - The eCFR versioner for title 32, part 170: latest amendment date December 16, 2024 for every
    section (title 32 is current to November 25, 2026).
  - The eCFR's own notice, "It is not an official legal edition of the CFR". This is why the page
    says "the government's online Code of Federal Regulations", never "official".
- The page's new `ruleChecked` date (November 28, 2026) is the day the eCFR was read. It is not the
  program-status date: `statusChecked` stays 2026-10-23 until your browser check (runbook G10).

### Facts left out because they could not be confirmed at a primary source today

- **The CMMC review:** any outcome, a new Phase 2 date, or anything after mid-October 2026. war.gov
  and dowcio.war.gov still answered HTTP 403 to scripted requests, so nothing about the program's
  status was re-read today. Your browser check (G10) is still open.
- **Phase 1's third-party option:** whether the July 2026 suspension affects the Department's
  discretion to require a third-party Level 2 assessment in Phase 1. The page says only "where the
  contract requires it".
- **Old certificates and voluntary assessments:** whether existing third-party certificates stay
  valid, or voluntary third-party assessments continue. These are already forbidden by row N3.
- **Phases 3 and 4:** their status under the suspension.
- **DFARS 252.204-7012 and Revision 2:** whether that clause is tied to Revision 2 (the DoD class
  deviation on that point was not read). The page says only that CMMC Level 2 uses Revision 2.
- **Later revisions of class deviation 2026-O0025**, as before (row N4).
- **How many contractors** need each level, and what assessments cost.

### Facts confirmed but left out to keep the page plain

- POA&M rules and the 180-day closeout (32 CFR 170.16, 170.21).
- The six-year retention of assessment evidence (170.16(c)(4)).
- The scoring values (170.24) and the "Conditional" and "Final" statuses.
- The cloud and external service provider conditions of 170.16(c)(2) and (3). They name FedRAMP,
  which rule 2 keeps off this page.

### Checks (2026-11-28, after the refocus)

`npm run verify` exited 0.

- `npm run build`: 17 pages.
- `npm run check`: 0 errors, 0 warnings. One hint, which was already there: the deprecated
  `tseslint.config` call.
- `npm run lint` and `npm run format:check`: clean.
- `npm run links`: 1,114 internal links and anchors resolve, and there are 34 external links (not
  fetched). That is 18 more than before, all new source links.
- `npm run a11y`: no WCAG 2.1 A/AA violations on 17 pages in 3 modes.
- `npm run csp`: zero violations.
- `npm run motion`: 327 checks passed.
  - CSS is unchanged at 11,307 B gzipped. It is still over its 10,800 B budget (a warning, as
    before) and under the 11,500 B cap. The page added no style block, but one utility (the
    footnotes' bottom padding) was used only on this page; the review of the refocus removed it
    (below).
  - Home HTML is 7,429 B gzipped (budget 7,500 B).
- `npm run hero-contrast`: worst 6.37:1.

### Still open for you

- **Gate G10:** your browser check of https://dowcio.war.gov/CMMC/ before `main` is next pushed.
- **Gate G1:** counsel's reading. The runbook's G1 rows name rows N3 to N5 and N7, and were not
  changed here. Rows N8 and N9 are new regulatory summaries, so counsel should read them too; add
  them to G1 if you agree.
- **The Home block's heading** is now "NIST SP 800-171 and CMMC". The consulting, vCISO and GRC
  offers are named in its text, not its heading. Say if you would rather keep "Consulting, vCISO
  and cyber GRC" as the Home heading.

## Review of the refocus (2026-11-28)

Three reviewers read the refocused page: honesty of claims, content focus, and design checks.
Nothing is committed, pushed or deployed. `dist/` was rebuilt, so the preview on port 4322 shows
the changes.

The fractional security officer (vCISO) is on the Services page, in the "Plan and lead" group, as
"Fractional security officer (vCISO)" (row R11). The NIST & CMMC page also has a card for it under
"Ways to work with us".

### Findings, most severe first

| #   | Finding (lens, severity)                                                                                 | Outcome | What changed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --- | -------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | "What still applies" heading had no contract limit and listed the CMMC rule's text (honesty, should-fix) | Fixed   | List heading "What still applies where your contract carries it". The rule's text left the list for its own dated sentence: "We also read the text of the CMMC rule, 32 CFR part 170, on November 28, 2026. It had not been changed since it took effect on December 16, 2024." Row N3's forbidden entry stays as it was (the new heading passes it), and a new entry forbids listing the rule's text under "still applies" (rows N3, N9).                                                                                                                                                              |
| 2   | Owner's core message not in the hero (content, should-fix)                                               | Fixed   | Lede: "CMMC was paused in part, but NIST SP 800-171 still applies where your contract requires it. We help you prepare, document and gather evidence for NIST SP 800-171, and prepare for CMMC, step by step and in plain words." The first sentence is row N3's heading wording, with its limit. The "On this page" links keep the section order (row N1).                                                                                                                                                                                                                                             |
| 3   | "What still applies" never named NIST SP 800-171 (content, should-fix)                                   | Fixed   | First item: "NIST SP 800-171 itself, through the defense contract clause DFARS 252.204-7012 (DFARS: the defense acquisition rules). CMMC does not change that clause (32 CFR 170.5). See the contract clauses below." (row N9).                                                                                                                                                                                                                                                                                                                                                                         |
| 4   | Two "checked" dates looked like a mistake (content, should-fix)                                          | Fixed   | Each date now says what was checked. "When we last checked the Department of War's own pages, on October 23, 2026, we found no published outcome of the CMMC review." and the rule-text sentence above. `statusChecked` stays 2026-10-23 (runbook G10). The eCFR gloss is gone; the link opens the eCFR (rows N3, N9).                                                                                                                                                                                                                                                                                  |
| 5   | "What they are" was long and dense (content, should-fix)                                                 | Fixed   | Cards split into short sentences, each leading with a plain one. The NIST card's revision note is now two short sentences at its end. The CMMC card's clause sentence moved to the list (finding 3). Not done: "sensitive" and "your contract marks it" for CUI. 32 CFR 2002.4(h) says neither, and it says "requires or permits", so the card says "requires, or allows", not "must". The section order is unchanged; moving "Where CMMC stands" first is your call (row N8).                                                                                                                          |
| 6   | Terms without a plain explanation (content, should-fix)                                                  | Fixed   | "Prepare, document and gather evidence for" in the lede, meta description, "How we help" lede and Home block. "DFARS (... the defense acquisition rules)" and "FAR (... the federal acquisition rules)" at first use, from 32 CFR 170.4's acronym list. System Security Plan glossed from 32 CFR 170.4's definition. "Before a contract can be awarded" in both CMMC cards. NIST SP 800-172 glossed from its NIST page (rows N1, N3, N6, N8, N9).                                                                                                                                                       |
| 7   | False Claims Act section hard to find (content, should-fix)                                              | Fixed   | "On this page" link and eyebrow "False Claims Act cases"; heading "False Claims Act settlements over NIST SP 800-171". No trend, count or outcome; no figures combined (row N5).                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 8   | Step 4 passive; "How we help" heading named neither subject (content, should-fix)                        | Fixed   | Step 4: "We help you collect the evidence for each requirement, such as policies, records, settings and screenshots, and keep it with that requirement's status and plan of action, updated as you close gaps." ("evidence", not the suggested "proof": proof could read as Direwolf proving compliance.) Heading "NIST SP 800-171 and CMMC, step by step"; "step by step" left the lede (row N6).                                                                                                                                                                                                      |
| 9   | Home block description in `docs/design-direction.md` rule 6 out of date (design, should-fix)             | Fixed   | Rule 6 now names the heading "NIST SP 800-171 and CMMC", one sentence naming consulting, a vCISO and cyber GRC, and the "See how we help" link.                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 10  | "110 ... in 14 families" not readable at the linked sources (honesty, nit)                               | Fixed   | The NIST card also links the publication (PDF, the 14 families) and 32 CFR 170.4 ("the 110 Level 2 requirements from NIST SP 800-171 R2"). The levels' source line gained 32 CFR 170.4 too, which backs "recorded in SPRS" and had no link before (row N8).                                                                                                                                                                                                                                                                                                                                             |
| 11  | Level 3 "after you pass" looser than the rule (honesty, nit)                                             | Fixed   | "once you hold a final Level 2 status from a third-party assessment" (32 CFR 170.18(a)(1)). The card also names "the February 2021 edition of NIST SP 800-172", the one the rule uses: NIST withdrew it on May 13, 2026 (row N8).                                                                                                                                                                                                                                                                                                                                                                       |
| 12  | Second CUI exclusion not recorded as left out (honesty, nit)                                             | Fixed   | Row N8's "Left out" note quotes it. No page change.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 13  | Repetition (content, nit)                                                                                | Fixed   | The CMMC card no longer repeats the clause point. Step 5 ends "The result is yours.", so the affirmation point is in the bold line after the settlements and in the limits list. The "does not certify" lines stay (deliberate legal limits), and so does the Phase 1 line in the list (it adds the contract limit).                                                                                                                                                                                                                                                                                    |
| 14  | Services "Plan and lead" link went in a circle (content, nit)                                            | Fixed   | "Using a vCISO or cyber GRC for NIST SP 800-171 and CMMC", to the top of the page (rows N1, R11).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 15  | Small polish (content, nit)                                                                              | Mostly  | Fixed: Level 2 "Controlled unclassified information (CUI).", "... by an authorized third-party assessor, every three years.", related services trimmed to the three with no card lower down, and ILC Dover in two sentences (release re-read: that allegation runs November 2020 to October 2024). Skipped: a note on "Department of War" against "Department of Defense" (it needs its own sourced row), and the hero button text (it stays "Contact us", the site's one call-to-action label, rule 8 of `docs/design-direction.md`; the link under the steps already names NIST SP 800-171 and CMMC). |
| 16  | Home block verb (content, nit)                                                                           | Fixed   | "Help to prepare, document and gather evidence for NIST SP 800-171 in defense contracts, and to prepare for CMMC, with consulting, a vCISO and cyber GRC." Home HTML is 7,439 B gzipped (budget 7,500 B).                                                                                                                                                                                                                                                                                                                                                                                               |
| 17  | A utility used only on this page (design, nit)                                                           | Fixed   | The footnotes' bottom padding is gone. The section above and the call to action's own top padding space them (checked in the preview). CSS fell from 11,307 B to 11,301 B gzipped. Tailwind reads class names in comments, so the page comment does not name the class.                                                                                                                                                                                                                                                                                                                                 |
| 18  | Dead label override; bare-number links (design, nit)                                                     | Fixed   | `src.s1703` used directly. Short labels ("170.15" and the like) carry a screen-reader prefix, "32 CFR ", and the PDF link carries "NIST SP 800-171 Rev. 2, ".                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 19  | Eyebrow "Plain limits" against the link "What we do not do" (design, nit)                                | Skipped | A matching eyebrow would repeat the heading "What we do not do". Recorded in row N7.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 20  | Two-row header at exactly 768 px (design, nit)                                                           | No code | Measured in the preview: one row needs 763 px of page width with "NIST & CMMC", 753 px with "NIST 800-171". The new label is about 10 px wider, although it is one character shorter. In a 768 px window with a classic 15 px scrollbar the page is 753 px wide, so the header wraps with either label: the wrap predates the new tab. Row N1's evidence is corrected.                                                                                                                                                                                                                                  |

### New facts and where they were read (all on 2026-11-28)

Each answered HTTP 200 to a scripted request.

- **32 CFR 170.4** (eCFR):
  - "the 110 Level 2 requirements from NIST SP 800-171 R2";
  - the System Security Plan definition: it "describes the security controls in place or planned
    for meeting those requirements";
  - the acronyms "DFARS—Defense Federal Acquisition Regulation Supplement" and "FAR—Federal
    Acquisition Regulation";
  - Level 3 uses "NIST SP 800-172 Feb2021".
- **32 CFR 170.18(a)(1)** (eCFR): "a CMMC Status of Final Level 2 (C3PAO)" is the prerequisite for a
  Level 3 assessment. The page does not use the term C3PAO (rule 4).
- **32 CFR 170.3(e)** (eCFR): Phase 1 and Phase 2 "as a condition of contract award", for
  "applicable" solicitations and contracts.
- **32 CFR 2002.4(h)** (eCFR): the CUI definition and both of its exclusions.
- **The eCFR versioner for part 170**: 2024-12-16 is the only amendment date, and title 32 is
  current to 2026-11-25.
- **FAR 1.101 and 4.1901** (acquisition.gov): what the FAR is, and the FCI definition.
- **NIST SP 800-172** (csrc.nist.gov): "A Supplement to NIST Special Publication 800-171",
  published February 2021, "Withdrawn on May 13, 2026". The page does not name the newer revision.
- **The NIST SP 800-171 Rev. 2 PDF** (nvlpubs.nist.gov): it answered, so the page can link it.
- **The ILC Dover release** (justice.gov): "From November 2020 to October 2024" for the assessment
  allegation.

Not used because they would need a source that was not read: a note on the department's two names,
and the count of Level 3 requirements (24 in 32 CFR 170.4, left off to keep the page plain).

### Files changed in this review

| File                           | Change                                                                                          |
| ------------------------------ | ----------------------------------------------------------------------------------------------- |
| `src/pages/nist-800-171.astro` | Findings 1 to 8 and 10 to 18.                                                                   |
| `src/pages/index.astro`        | The Home block's sentence (finding 16).                                                         |
| `src/pages/services.astro`     | The "Plan and lead" link's text and target (finding 14).                                        |
| `docs/design-direction.md`     | Rule 6 (finding 9).                                                                             |
| `docs/claims-register.md`      | Rows N1, N3 to N9, R5 and R11, the section introduction, the version line and a change-log row. |
| `docs/dev/nist-tab-report.md`  | This section; the CSS line under "Checks (2026-11-28, after the refocus)".                      |

### Checks (2026-11-28, after the review of the refocus)

`npm run verify` exited 0, and again after the last edit to this report and the register.

- `npm run build`: 17 pages.
- `npm run check`: 0 errors, 0 warnings. One hint, which was already there: the deprecated
  `tseslint.config` call.
- `npm run lint` and `npm run format:check`: clean.
- `npm run links`: 1,112 internal links and anchors resolve (two fewer: the related-services links
  to compliance tracking and the vCISO), and there are 39 external links (not fetched), five more
  than after the refocus, all new source links.
- `npm run a11y`: no WCAG 2.1 A/AA violations on 17 pages in 3 modes.
- `npm run csp`: zero violations.
- `npm run motion`: 327 checks passed.
  - CSS is 11,301 B gzipped, down from 11,307 B. It is still over its 10,800 B budget (a warning,
    as before) and under the 11,500 B cap.
  - Home HTML is 7,439 B gzipped (budget 7,500 B).
- `npm run hero-contrast`: worst 6.37:1.

### Still open for you

- **Gate G10**, unchanged: your browser check of https://dowcio.war.gov/CMMC/ before `main` is next
  pushed. Then set `statusChecked` and row N3's dates to that day.
- **Gate G1**: counsel's reading. Rows N8 and N9 changed in this review too; add them to G1 if you
  agree.
- **Section order**: "What they are" still comes before "Where CMMC stands". The news is now in the
  hero, so this order works, but say if you want "Where CMMC stands" first.
- **Header at tablet width**: with a classic scrollbar, the header is two rows from 768 px to about
  778 px of window width, with either label. If you do not want that, it is a spacing change in
  `src/components/Header.astro`, outside this page.
