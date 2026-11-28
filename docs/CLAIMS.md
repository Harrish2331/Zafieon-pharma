# Claims Register — zafieonpharma.com

Every factual statement published on this site, and the supplied document it
comes from. If a claim is not in this table, it does not belong on the site.

This register exists because the mockup supplied at the start of the project
(`ZAFIEON PHARMA branding/Sample.png`) carried a **"USFDA COMPLIANT"** badge, a
world map of "global manufacturing partners", and four products that do not
exist. None of that was supported by anything in the source material. The rule
from here on: **no claim ships without a row in this table.**

---

## 1. Company claims

| Claim as published | Where it appears | Source | Status |
|---|---|---|---|
| "Every Dose Matters" (tagline) | Site-wide | Brand Guidelines p.2 — "Tagline: Every Dose Matters" | ✅ Verified |
| "Precision in science. Care in every dose." | Homepage closing, Contact | Creative concept supplied in the build brief (§6) | ✅ Client-supplied |
| "New-generation pharmaceutical company founded with a clear purpose…" | Hero, About | Client-supplied About copy (build brief §14, §29) | ✅ Client-supplied |
| ~~"More than 12 years of pharmaceutical industry experience" / "12+"~~ | — | — | ✅ **Removed at Zafieon's instruction.** The "12+" figure was never evidenced in any supplied document and was flagged in the original audit. It has been taken out of the homepage statistic, the homepage prose and the About page prose, and replaced with "substantial pharmaceutical industry experience", which asserts no number. No other years-of-experience claim was substituted. |
| "Certifications held across our manufacturing network" (About section) | Home About | Derived from `partners[].certifications` via `marksAcross()` | ✅ Derived — the heading and the note beneath both state that these are the partners' certifications, not Zafieon's |
| Mission: "…reliable wholesale distribution, with a vision to grow into manufacturing and R&D." | About | Brand Guidelines p.3 — Brand Mission | ✅ Verified |
| Vision: "…product integrity, innovation, and healthcare impact." | About | Brand Guidelines p.3 — Brand Vision | ✅ Verified |
| Values: Science · Quality · Integrity · Innovation · People | Hero register, About | Build brief §31 (client-supplied) | ✅ Client-supplied |
| "Beginning its journey with a focused presence in Women's Health…" | About, Our Focus | Build brief §30 (client-supplied) | ✅ Client-supplied |
| Office photograph presented as Zafieon's reception | Home About, About | `The office.jpeg` | ⚠️ **Unconfirmed.** Image appears generated/composited. Confirm it depicts a real Zafieon premises before launch, or replace it. |

### Claims deliberately NOT made

| Not published | Why |
|---|---|
| USFDA compliance / registration | No supporting document exists. Present in the supplied mockup; removed. |
| "Global manufacturing partners" | Every supplied partner manufactures in India. |
| Any Zafieon-held GMP / ISO / WHO / PIC-S certification | Zafieon holds no corporate certification in the supplied material. The certification block that now occupies the old "12+" space on the About section shows **partner** certifications and says so twice — in the heading and in the note beneath. |
| Any Ravenbhel USFDA / UK MHRA / PIC/S approval | The catalogue states Unit III is *compliant with* those requirements. That is a statement about how the unit was built, not an approval held, and no regulator's emblem is drawn against it. |
| Reported industry news, market statistics or study references in Zafieon Insights | None supplied. The four pieces carry Zafieon's own perspective on its focus and its quality framework, and nothing else. |
| Any product efficacy, benefit, indication, dosage or safety claim | None supplied, and none may be inferred. |
| Registered address, telephone number | Not supplied. Rendered as "To be confirmed". |

---

## 2. Product claims

All twelve products are described **only** from the supplied pack artwork. No
indication, dosage, benefit or efficacy statement appears anywhere. Where a
purpose statement is printed on the pack itself (Ferrin-XT: "food for managing
iron and folate reserves in pregnancy"), it is reproduced verbatim as a pack
marking and attributed to the pack — never restated as a Zafieon claim.

| Product | Fields published | Source file |
|---|---|---|
| Femi-Dros 30 | Name · composition · pack · Rx marking | `Product Images/Femi dros.jpeg` |
| Femi-Dros 20 | Name · composition · pack · Rx marking | `Product Images/Femi dros 0.2.jpeg` |
| MISO-PRO | Name · composition · pack · Rx marking | `Product Images/MISO-pro tablets.png` |
| Zyfolic | Name · composition · pack | `Product Images/Zyfolic softgel capsules.png` |
| Femulet | Name · composition · pack · FSSAI Lic. 22426535000422 · vegetarian mark | `Product Images/Femulet tablets.png` |
| Florabet LL | Name · composition · pack · vegetarian mark | `Product Images/Florabet LL.png` |
| Let Bloom | Name · composition · pack · Rx marking | `source-assets/images/Letrozole.png` |
| Mifiprine | Name · composition · pack · Rx marking | `source-assets/images/Mifiprine.png` |
| Ferrin-XT | Name · composition · pack · pack statements · vegetarian mark | `source-assets/images/Ferrin XT.png` |
| Luna 35 | Name · composition · pack · Rx marking | `source-assets/products/cyproterone acetate.png` |
| Proluvia-AQ 50 mg | Name · composition · pack · Rx marking · route of administration | `source-assets/products/proluvia-AQ.png` |
| Meta-CoQ 300 | Name · composition · pack · "For Men" marking | `public/products/meta coq.jpeg` |
| Zyfolic Q4 | Name · composition · pack | `public/products/zyfolic Q4.jpeg` |
| Iro Cal | Name · composition · pack · pack statement | `public/products/irocal.jpeg` |
| Iro Plus | Name · composition · pack · pack statement | `public/products/iroplus.jpeg` |

**Meta-CoQ 300 is no longer pending.** The artwork first supplied was a brand
mock-up carrying the brand mark and nothing else, and the product was published
with `detailsPending: true` while that was true. The carton Zafieon supplied
since prints the full detail — Coenzyme Q10 (Ubiquinol Acetate) 300 mg with
L-Carnitine L-Tartrate 750 mg and Astaxanthin 8 mg, 1 x 5 x 1 — so the record
now carries it and the "details to follow" note is gone. It stays under
**Nutraceuticals**: no Rx marking is printed on the carton. The carton supplied
14 September is marked **"For Men"**, so the product is no longer listed under
Gynaecology; it stays under Fertility, which is not a women-only area, and the
marking is shown on the product page.

**Zyfolic Q4 is a separate product from Zyfolic**, not a second photograph of
it: the carton is branded "ZYFOLIC Q4" in its own right, the dose is a tablet
rather than a softgel, and the carton supplied 14 September prints a different
formula — (6S)-5-Methyltetrahydrofolic Acid 527.25 mcg, Glucosamine Salt 570 mcg
Folate, Pyridoxal 5'-Phosphate 2.3 mg, Cyanocobalamin 2.45 mcg and Glycine
10.0 mg. The composition and description were updated to that carton at
Zafieon's instruction, replacing the L-Methyl folate / Methylcobalamin / DHA /
Vitamin D3 formula the earlier artwork carried.
⚠️ **Flagged for Zafieon to confirm the category and supply the pack artwork.**

**Category assignment.** `categories` is a display grouping for the catalogue
filter. Products carrying the Rx symbol are `prescription`; products presented
as foods or nutraceuticals are `nutraceutical`; products whose stated active is
a steroid hormone or steroid hormone analogue are also `hormone`. By that rule
Femi-Dros 20/30, Luna 35, Proluvia-AQ and Mifiprine are hormones; MISO-PRO
(a prostaglandin analogue) and Let Bloom (a non-steroidal aromatase inhibitor)
are not. The rule is restated at the top of `src/data/products.ts` so every
assignment can be audited against the pack. It carries no clinical meaning and
changes no behaviour — `productClass` remains the only regulatory field.

**"Reproductive" is no longer a visible product category**, at Zafieon's
instruction. "Reproductive Health" remains a *therapeutic focus area* on Our
Focus, which is a different thing and was not asked to change.

**Therapeutic-area assignment** (gynecology / reproductive health / fertility /
women's wellness) is editorial categorisation by composition and pack copy, not
a clinical claim. It drives navigation only.

### Regulatory handling

- **Femi-Dros 20, Femi-Dros 30, MISO-PRO, Let Bloom (Letrozole), Mifiprine
  (Mifepristone), Luna 35 (Cyproterone Acetate + Ethinylestradiol) and
  Proluvia-AQ (Progesterone injection)** are Schedule H prescription medicines. Under the Drugs and Magic Remedies (Objectionable Advertisements)
  Act 1954 and the Drugs & Cosmetics Rules, promoting them to the general public
  is restricted. Their pages therefore:
  - sit behind a healthcare-professional / trade acknowledgement
    (`PrescriptionGate`), with content not rendered until acknowledged;
  - are set `robots: noindex`;
  - are excluded from `sitemap.xml`;
  - carry factual, non-promotional copy only.
- **Mifepristone and Misoprostol** are, together, the medical abortion regimen.
  In India their supply is restricted well beyond ordinary Schedule H: sale is
  permitted only to a registered medical practitioner or a hospital approved
  under the Medical Termination of Pregnancy Act, and the Drugs and Magic
  Remedies (Objectionable Advertisements) Act 1954 specifically prohibits
  advertising anything for procuring miscarriage. **Both product pages are
  gated, noindex and excluded from the sitemap, and carry composition and pack
  facts only.** Zafieon should confirm its own supply-chain compliance for these
  two products before launch, and may wish to take a view on whether they belong
  on a public website at all.
- **Femulet, Florabet LL, Ferrin-XT** are FSSAI nutraceuticals / foods for
  special dietary use and carry the standard "not
  intended to diagnose, treat, cure or prevent any disease" statement.
- Only three packs carry the Zafieon mark in the supplied artwork —
  **Femi-Dros 30**, **Femi-Dros 20** and **Proluvia-AQ 50 mg**. The other ten
  (MISO-PRO, Zyfolic, Zyfolic Q4, Femulet, Florabet LL, Let Bloom, Mifiprine,
  Ferrin-XT, Luna 35, Meta-CoQ 300) carry none. Flagged for client
  confirmation; `zafieonBranded` is recorded per product in
  `src/data/products.ts` and this list is derived from it.

---

## 3. Manufacturing partner claims

Everything on partner pages is attributed to the partner and sourced from that
partner's own brochure. Nothing is presented as Zafieon's.

| Partner | Published | Source |
|---|---|---|
| Symbiosis Group | 7 units + 3 support sites, capabilities, ISO 9001:2015 / GMP / WHO / PIC-S, 39 export markets, 24 client companies | `Manufacturing network/symbiosis.pdf` |
| Systole Remedies | CRAMS, 14 dosage capabilities, 2 directors, GMP + GLP certificate numbers, licence to 12.11.2026 | `Manufacturing network/systol remedies.pdf` |
| Eurocrit Labs | 5 capabilities, 18 client companies | `Manufacturing network/eurocrit labs.pdf` |
| Philanto Wellness | 4 capabilities, 2 named people, 2 sites, "500+ approvals" | `Manufacturing network/philant wellness.pdf` |
| Bionexy Pharma | 2 capabilities, 3 MDs, GMP/GLP/ISO/WHO badges | `Manufacturing network/bionexy pharma and unilite india injection.pdf` |
| Unilite India | 4 capabilities, Baddi site, GMP/GLP, associations | same file |
| Janus Biotech India | Profile, 15 capabilities, WHO-GMP/GLP/ISO 9001:2015, DCGI product approvals, Kala Amb and Chandigarh sites | `https://www.janusbiotech.co.in/`, accessed September 2026 — the supplied PDF is a cover page only and still provides the logo. No certificate documents supplied; two conflicting product-range figures on the site are not reproduced |

### Qualifiers surfaced on the site (not buried)

- **Systole Remedies** — the supplied GMP and GLP certificates state on their
  face that they are valid two years from issue and were issued for the limited
  purpose of government/institutional tender submission. Published as a visible
  qualifier on the partner page.
- **Philanto Wellness** — its own profile states both a 15-year history and 5
  years of manufacturing experience. Both reproduced; qualifier published.
- **Bionexy Pharma** — certification marks are brochure badges; no certificate
  documents were supplied. Qualifier published.
- **Symbiosis Group** — its export list includes "Kurdistan", which is not a
  sovereign state. Reproduced as printed; **client decision needed** before
  launch.

### Partner logos

Each partner card shows that partner's own logo. All seven are **client-supplied
cropped artwork**, replacing the earlier brochure extractions. They are clean,
complete and correctly proportioned.

**Permission still outstanding.** These are third-party trademarks. Zafieon
holds each partner's brochure, which implies a working relationship, but written
consent to reproduce their marks on zafieonpharma.com should be obtained before
launch.

### Certification marks

Marks are resolved from each partner's own claim strings by
`src/data/certifications.ts`. There is deliberately no way to attach a mark to a
partner except by that partner claiming the certification in `partners.ts`, so a
mark can never assert something the source documents do not.

| Mark | Supplied? | Shown for |
|---|---|---|
| GMP | ✅ generic "GMP certified" seal | Symbiosis, Systole, Bionexy, Unilite |
| GLP | ✅ generic "GLP certified" seal | Systole, Bionexy, Unilite |
| ISO 9001 | ✅ generic "ISO 9001:2015 certified" seal | Symbiosis, Bionexy |
| WHO | ✅ the WHO emblem | Symbiosis, Bionexy |
| PIC/S | ❌ none — drawn seal used | Symbiosis |
| Manufacturing licence | ❌ none — drawn seal used | Systole |

Where no artwork was supplied, the site's own drawn seal is used. **No official
regulator or standards-body emblem has been recreated.** Fabricating a
regulator's mark to make a claim look more official is the exact failure mode
this register exists to prevent.

> ### ⚠️ Two marks need a decision before launch
>
> **The WHO emblem.** The emblem shown is the genuine World Health Organization
> emblem. Two problems:
> 1. It is protected under Article 6ter of the Paris Convention, and in India
>    specifically by the **Emblems and Names (Prevention of Improper Use) Act,
>    1950**, whose Schedule lists the WHO name and emblem. Commercial use
>    without Central Government authorisation is an offence.
> 2. **The WHO does not certify manufacturers.** WHO-GMP certificates are issued
>    by national or state drug regulators applying WHO guidelines. The emblem is
>    not the correct visual for that claim. The site surfaces this in a note
>    beside the mark, but the note does not cure the first problem.
>
> **The ISO seal.** ISO's own policy is that it does not perform certification
> and that **certified organisations may not use the ISO logo**. The supplied
> seal is a generic third-party "ISO 9001 certified" badge that embeds the ISO
> wordmark.
>
> Both are one-line changes: delete the `logo` property from the `who` or `iso`
> entry in `src/data/certifications.ts` and that mark falls back to the site's
> drawn seal automatically, everywhere, with no other edits. The certification
> text itself is unaffected either way.
>
> Note also that Bionexy's GMP/GLP/ISO/WHO claims are **brochure badges with no
> certificate documents supplied** — already flagged above. Rendering them as
> large official-looking emblems increases the weight of an unverified claim.

### Associated brands

The ~42 companies listed under Eurocrit Labs and Symbiosis Group are companies
**those partners** manufacture for. They appear only on that partner's own
detail page, under a disclaimer that leads the section, and:

- are **never** shown on the homepage;
- are set as text, not reproduced logos — the only artwork available is
  photographs of printed brochures, and reproducing third-party trademarks from
  those scans carries both quality and legal exposure;
- carry an explicit statement that Zafieon neither owns them nor claims any
  relationship with them.

---

## 4. Derived figures

Computed from the data, not asserted:

| Figure | How derived |
|---|---|
| "08 manufacturing partners" | `partners.length` — the directory order Zafieon fixed |
| Documented facilities | Sum of `facilities[]` across listed partners |
| Partners with stated certifications | Count where `certifications[]` is non-empty |
| Export markets reached by partners | Distinct union of `exportMarkets[]` — attributed per partner in the caption |
| Per-state site counts on the footprint | Facilities whose `location` names that state |
| Product counts and category counts | Derived from `products[]` — never written down |

Retired partners (Systole Remedies, Unilite India) are excluded from every one
of these figures. Their records remain in `partners.ts` with `retired: true` so
the supplied documentation is not lost.

---

## 5. Open items before launch

1. Legal entity name, CIN, GST, registered address, telephone.
2. Confirm `The office.jpeg` shows real Zafieon premises.
3. Substantiation for "12+ years of pharmaceutical industry experience".
4. Decision on "Kurdistan" in the Symbiosis export list.
5. Current certification status for Systole Remedies (supplied certificates appear expired).
6. Confirm the four packs that carry no Zafieon mark.
7. **Confirm the regulatory position on Mifiprine and Let Bloom** — see §2.
8. Confirm the licence and origin of the manufacturing film — see §6.
8. FM Bolyar Sans Pro **webfont licence** — the font is self-hosted at
   `src/fonts/FMBolyarSansPro-700.woff2` and is not a Google Font.
8. Legal review of `/legal/privacy`, `/legal/terms`, `/legal/disclaimer` — all
   three currently render an "Awaiting legal review" banner.
9. A real endpoint for the contact form (currently hands off to the visitor's
   mail client — see `src/components/ContactForm.tsx`).
10. Written consent from each manufacturing partner to reproduce its logo.
11. **A decision on the WHO emblem and the ISO seal** — see the boxed note in
    §3. Both carry a legal-use problem independent of whether the underlying
    claim is true.

---

## 6. The manufacturing film

| What is shown | Where | Source | Status |
|---|---|---|---|
| Manufacturing film, 848×480, 15.3s | `/manufacturing` hero | `public/video/manufacturing.mp4`, supplied by Zafieon | ✅ Client-supplied |
| Poster frame | Same | Frame extracted from that film | ✅ Derived from the supplied file |
| Four Zafieon Insights images | `/insights`, homepage | Frames extracted from the 1920×1080 master | ✅ Derived from a supplied file |

⚠️ **Two different cuts of this footage exist, and they are not
interchangeable.** The one served is the **branded edit**: it closes on a
six-second reveal of a ZAFIEON PHARMA Proluvia-AQ carton, which is the point of
putting it on this page. The **master** held at `source-assets/video/Video
Project.mp4` is longer per shot and far higher resolution, but it is generic
stock with **no product reveal and no Zafieon branding anywhere in it**.

The branded edit has only ever reached this project as an 848×480, 1.5 MB copy
sent through chat, which is why the served file is not the full-resolution
export. **A 1920×1080 export of the branded edit, placed in
`source-assets/video/`, is an open item** — it would give the product reveal at
master quality, which neither file on hand does.

The film is **not presented as footage of a Zafieon Pharma facility or of any
named manufacturing partner.** The caption beneath it states in plain words that
it is illustrative of pharmaceutical manufacturing practice. The footage shows
generic cleanroom, laboratory and filling-line work with no identifying signage,
and nothing on the page invites the reader to read it as a partner site.

⚠️ **Open item.** If Zafieon intends this to be understood as one of its
partners' facilities, that has to be established with the partner and the
caption rewritten to name it. As supplied it is unattributed footage, and the
caption reflects that.

---

## 7. Therapeutic areas — the Hormonal Health rename

"Reproductive Health" is renamed **Hormonal Health** throughout, at Zafieon's
instruction. The area now has a definition, and it is the same one the Hormones
product category uses:

> The stated active ingredient is a steroid hormone or a steroid hormone
> analogue.

Applying it, the area holds Femi-Dros 20, Femi-Dros 30, Luna 35, Proluvia-AQ and
Mifiprine. It does **not** hold MISO-PRO (misoprostol is a prostaglandin
analogue) or Let Bloom (letrozole is a non-steroidal aromatase inhibitor).

Two products were carrying the old label and have lost it, because they do not
meet that definition: **Zyfolic** (folate, B12, DHA, vitamin D3) and
**Ferrin-XT** (lactoferrin and iron). Neither is hormonal in any sense; both
inherited the label from the broader "reproductive health" grouping.
**Mifiprine** has gained it, since the category rule already counted
mifepristone as a hormone.

One rule, applied in two places, means the Our Focus panel and the catalogue
filter cannot disagree about what a hormone product is.

### Women's-health products appear under Gynaecology

At Zafieon's instruction, every women's-health product carries `gynecology` as
its first therapeutic area — fourteen of the fifteen. This is editorial
placement for navigation, not a clinical claim — as §2 already records for
therapeutic areas generally. The rationale is that a reader filtering to that
area should see the full women's-health range rather than a subset; the
narrower areas beside it are what actually reduce the list, and the chip counts
make that visible before the reader clicks.

The exception is **Meta-CoQ 300**, whose carton is marked "For Men". It is not
a gynaecology product and is listed under Fertility only.

### Area changes of 19 September, at Zafieon's instruction

- A new area, **Reproductive & Women's Health**, holds Mifiprine and MISO-PRO.
  Both keep their existing areas as well. No area artwork has been supplied for
  it, and none is substituted.
- **Femulet** moves from Women's Wellness to Fertility.
- **Zyfolic** and **Zyfolic Q4** move from Fertility to Women's Wellness.

### The green vegetarian mark

At Zafieon's instruction the green vegetarian mark is shown on **every**
product card. ⚠️ Only Femulet, Florabet LL and Ferrin-XT print a vegetarian
mark on their supplied artwork; the prescription tablets and the Proluvia-AQ
injection do not. The mark on those cards is Zafieon's own statement, not a
reproduction of the pack, and Zafieon should confirm it is accurate for every
product before launch.

⚠️ Nothing about this asserts that a given product is indicated for a given
condition. No page states an indication for any product.

---

## 8. AI-generated imagery — provenance

The manufacturing film Zafieon supplied is AI-generated. The site already says
so obliquely: the caption beneath it states the footage is illustrative of
pharmaceutical manufacturing practice and is not a named partner facility.

**An earlier 1280×720 export of that film carried a visible AI-provenance mark**
— the four-point Gemini/Veo sparkle — burned into one shot. The four Zafieon
Insights stills were cut from that export and kept the mark on `insight-03`
after the film itself was replaced with a clean 1920×1080 version. All four
stills have been re-cut from the current file, which carries no visible mark at
any timestamp (verified frame by frame).

Two things follow from that, and both are worth Zafieon knowing:

1. **Re-cut the Insights stills whenever the film is replaced.** They are frames
   of it, and they do not update themselves. `src/data/insights.ts` says so at
   the top.
2. **A visible mark being absent is not the same as the footage being real.**
   Invisible provenance watermarking (SynthID and equivalents) survives
   re-encoding, and the imagery is synthetic either way. Nothing on the site
   presents it as a photograph of a Zafieon or partner facility, and that is
   the disclosure that matters — it should stay.

⚠️ The office photograph on About is flagged separately in §1 as appearing
generated. That confirmation is still outstanding.

### Where the master film lives

Zafieon supplied the film twice under two names, byte for byte identical:

```
5e893df9d71cfb10df9ce05649d4383a5c2f30e1692ac580d80e0d18a2b957d0
  source-assets/video/Video Project.mp4
  source-assets/video/AI video..mp4     (exact duplicate, deleted)
```

`source-assets/video/` is git-ignored, so the master is held on disk beside the
repository rather than inside it — a second 30 MB copy of the same footage
bought nothing but repository weight. Running `node tools/faststart.mjs` on the
master moves its `moov` atom ahead of `mdat` and yields
`15b031ed…c8f5` — a lossless container re-order, not a re-encode.

**The served file is not that.** `public/video/manufacturing.mp4` is the
branded edit, a different cut supplied separately through chat:

```
84e18418eef824d8046e08f9b41283a4af02a339105e6e62f6d4f71c83b3e9ae
  public/video/manufacturing.mp4      848x480, 15.33s, 1.48 MB
```

It is served as delivered, byte for byte — nothing in this project re-encoded
it, and it already had `moov` before `mdat`. The master's hash is kept above so
that cut stays verifiable too, but the two must not be confused: serving the
master in place of the branded edit silently removes the product reveal from
the hero, which has happened once already.

---

## 19 October 2026 — area ordering, Meta-CoQ, office maps

**The Gynaecology sequence** is Zafieon's, supplied by name on 19 October and
held in `AREA_ORDER` in `src/data/products.ts`:

> Femi-Dros 30 · Femi-Dros 20 · Proluvia-AQ · Meta-CoQ 300 · Zyfolic ·
> Zyfolic Q4 · Iro Plus · Femulet · Florabet LL · Ferrin-XT · Luna 35 ·
> Iro Cal · Mifiprine · MISO-PRO

Two things about that list are worth recording rather than leaving implicit:

* **Meta-CoQ 300 is in it.** On 14 September its carton's "For Men" marking
  took it *out* of Gynaecology, at Zafieon's instruction. The 19 October
  sequence names it fourth, so it is back in. The carton marking has not
  changed and is still printed on the card and the product page.
* **Let Bloom is not in it.** It is a gynaecology product and the sequence does
  not mention it, so it is kept in the area and sorted after the fourteen
  rather than being dropped. If Zafieon intends it removed from Gynaecology,
  that is a data change, not an ordering one.

**Meta-CoQ 300 is marked "Coming soon"** at Zafieon's instruction. No release
date, price or availability date is stated anywhere, because none was supplied;
`availability: "coming-soon"` on the record drives the badge, the specification
row and the wording of the enquiry section.

**Office map links.** Both were supplied by Zafieon on 19 October.

* Mumbai — `https://share.google/OHvZiG2RnKI5Pc2wG` — **opened and checked.**
  It resolves to the Google listing for *Awfis BKC Adani Inspire*, Unit No. 4,
  3rd Floor, Inspire BKC, Bandra Kurla Complex, Mumbai 400051, which is the
  corporate-office address held in `site.ts`. The listing belongs to the
  building's workspace operator, not to Zafieon.
* Chennai — `https://share.google/galcaQTS09mTWwMQ2` — **opened and checked.**
  It resolves to Zafieon Pharma's own Google listing, a "Pharmaceutical
  company in Chennai, Tamil Nadu" at Mint Modern City, No CS2, 1/1, Old
  Washermanpet, Chennai 600021 — the registered-office address in `site.ts`.
  The first link supplied, `…MQ2g`, was one character longer and answered
  share.google's error page; Zafieon corrected it the same day. The same
  listing is reachable at `https://maps.google.com/?cid=4207767364672018297`
  if the share link ever lapses.

  That listing is also Zafieon's Google Business Profile, so it is where the
  review links belong when Zafieon supplies them. Its rating and review count
  are deliberately NOT copied into the site: a number read off a search page
  today is stale tomorrow, and the only sound source is the Business Profile
  API under Zafieon's own credentials.

**WhatsApp and Google reviews** are configured but empty: no business WhatsApp
number and no Google Business Profile review URL has been supplied, so no
button renders and nothing is invented. No rating or review count appears
anywhere on the site, and none may be added except from Zafieon's own Business
Profile through its API.

---

## 31 October 2026 — the office number

Zafieon supplied one telephone number, named by Zafieon as **"Zafieon Office
Number"**: `8838282151`. It is published on Contact, directly under the email,
and in the footer on every page, under that name rather than a generic
"Telephone".

Two things about it are worth recording:

* **The +91 is ours.** Zafieon sent ten digits. The site prints
  "+91 88382 82151" and dials `tel:+918838282151`, because a tel: link without
  a country code cannot be routed from outside India, and both offices are in
  India. Nothing else about the number was altered.
* **No hours are stated.** Zafieon has not given any, so the row carries the
  number alone — no "Mon-Sat", no office hours, nothing implied.

It is **not** wired to WhatsApp. Whether this number is on WhatsApp is not
something the site can know, and sending visitors to a wa.me link for a number
that is not on WhatsApp produces a dead end. `whatsapp.number` in `site.ts`
stays empty until Zafieon confirms it.

---

## 29 November 2026 — brand entity, and one new stated fact

**"More than twelve years of pharmaceutical industry experience"** now appears
on the homepage and on About, where both previously read "substantial
pharmaceutical industry experience". The figure was supplied by Zafieon in
writing on 29 November 2026 as "12+ years of pharmaceutical industry
experience". It is the company's own claim about its people's experience, not
a claim about the company's age — ZAFIEON PHARMA is described throughout as a
new-generation company, and nothing here dates its incorporation.

**Structured data** was added site-wide (`src/lib/seo.ts`). Every field in it
is either already published on the site or was supplied by Zafieon: name,
alternate spellings, logo, description, email, telephone, both offices, and
the three social profiles. Deliberately absent, and to stay absent:

* `hasCredential`, or any certification. Zafieon's partners hold the
  certifications; Zafieon does not restate them as its own.
* `offers`, `aggregateRating`, `review` on products. No prices are published
  and no ratings are collected.
* `datePublished` on Insights. The pieces are undated in the content model,
  and a build timestamp would date them all to the last deploy.
* An Organization node for any manufacturing partner. Those pages describe
  other companies; emitting their entities from this domain works against
  establishing which organization this domain is.

**The Google listing's rating** ("5.0, 3 reviews", seen 19 October) is still
not copied into the site, for the reason recorded above.

---

## 29 November 2026 — industry news moves out of Insights

Four pieces published through the dashboard were industry news about other
pharmaceutical companies — Novartis, Sun Pharma, Cipla, Gland Pharma — served
from Zafieon's own essay slugs, so `/insights/why-we-began-in-womens-health`
returned a summary of a Novartis licensing deal. Four of the site's indexable
pages were therefore about four other companies, on a domain whose problem was
that Google did not reliably know which company it belonged to.

News now has its own section at `/news/<headline-slug>`. Nothing was deleted:
the same stored records render there, and `/insights` returns to the four
essays written for those slugs. The dashboard publishes news, and says so.

**Attribution is now asked for and printed.** A summary of someone else's
reporting carries `Reported by <source>. Summarised by Zafieon Pharma.` at the
top, the source again at the foot, and `citation` / `isBasedOn` in the
structured data. Where no source has been entered the page still states that
the summary is Zafieon's own and published for information.

**Every news page carries this line, and it is deliberate:**

> It is not an endorsement, and no connection between Zafieon Pharma and the
> companies named is implied.

Zafieon has no stated relationship with Novartis, Sun Pharma, Cipla or Gland
Pharma, and a pharmaceutical company publishing their news unqualified invites
the inference that it has one.

`NewsArticle` markup states no `datePublished`: the store records when text was
last saved, which is neither when the piece was written nor when the events
happened.
