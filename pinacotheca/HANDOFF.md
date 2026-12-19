# PINACOTHECA — build handoff

**Task (Corey, Dec 6, 2026):** one gallery page collecting every AI-made logo/artwork
across Corey's projects, with the community-art invitation. Latin name PINACOTHECA.
Build into `~/workspace/coreyspangler-org/site/pinacotheca/` for a future deploy at
coreyspangler.org/pinacotheca/. **DO NOT DEPLOY — build + local verify only.
Deployment waits for Corey's look.**

## Governing framing (Corey, Dec 6, 2026 — read before touching copy)
- The page is an **accountability ledger, NOT Corey's showcase**: "here's everything
  I made that is AI and here's why." His pieces are the disclosed part; the community
  (interpolations, showcase originals, artist links, conversation) is the living center.
- Each piece is a **family**: Corey's AI original + human interpolations of the SAME
  idea (his ideas; humans render them by hand). Empty frame slots where no human
  version exists yet.
- Every piece carries a **meaning note** (the artist's brief). Undocumented meaning
  is marked [MEANING NOTE — … TO BE WRITTEN BY COREY], never invented.
- Every artist card carries the **artist's own links** (pattern in an HTML comment
  above the Showcase Wing section of index.html).
- Submissions are gifts to a free project (AGPLv3, credit attached); no payment
  offered or implied; Corey's AI pieces stay in the rotation pool permanently.

## Steps — ALL DONE Dec 6, 2026
- [x] HANDOFF.md created before long work
- [x] EXPLAINER.md (updated interpolation framing) + art-note-snippet.html read
- [x] Artwork inventoried in ~/workspace/publishing/brand-assets/ + site marks;
      every image eye-checked before inclusion
- [x] 8 real artwork files copied to assets/ (no new art generated)
- [x] index.html built: accountability framing → explainer → The Ledger (7 families,
      meaning notes, art-note disclaimer per piece, empty human frames w/ artist-link
      promise) → Showcase Wing (honest empty state) → The Conversation panel
      (feedback@autviam.net, no fake comment system) → footer
- [x] Local verify: Playwright/Chromium — all 8 images load, 7 families, 7 meaning
      notes, 7 empty frames, 7 art-notes, 11 mailto doors; screenshots eyeballed

## Open items for Corey
- Two meaning notes carry [TO BE WRITTEN BY COREY] markers: (1) what the Shields
  Ring form itself adds; (2) which virtue each Four Pillars quadrant stands for.
- Deploy to coreyspangler.org/pinacotheca/ only after his look.
- Submission channel is mailto:feedback@autviam.net (labelled as the door for now).
