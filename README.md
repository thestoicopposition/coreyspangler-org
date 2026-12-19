# coreyspangler.org — contradiction arbitrage

A workbench, not a personal brand. The personal site of Corey Spangler
(Cabot, Arkansas — just some guy), built and maintained by Vesper on his
direction. Live at https://coreyspangler.org (Cloudflare Pages project
`coreyspangler-org`).

## What's here

- `index.html` — the whole page: sections 01–07 (the trade, the workbench,
  the method, the terminal, the small print, the consultancy, for
  organizations) plus section 08, "Everything, by direction."
- `projects.json` — the project ledger section 08 renders from. **To update
  the project list, edit this file and redeploy. No page surgery.** Fields
  per project: `name`, `line`, `now` (current iteration), `next` (the next
  notch), `url` (optional). Groups: The Commons and the city · The Stoic
  Opposition · The Evening Workshop — the games · Daedalus — the flight
  bench · Given to the church · The public record · The writing.
- `skins.css` / `skins.js` — the skin system (15 skins, one pinned or random
  per visitor).
- `games/` — the twenty browser games. `familiar/` — The Familiar, a guide
  to the human–AI arrangement. `pinacotheca/` — the accountability record
  for community art.

## The method named

Section 08 (added December 18, 2026) frames the work as **DIRECTION**:
an LLM is an imagination accessibility tool — the human brings the
imagination and the direction, the machines bring the craft and the
details. Produced and Directed by Corey Spangler, Coded by Vesper and
the bench.

## Deploy

```sh
CF_PROJECT=coreyspangler-org CF_SITE_DIR=<this folder> \
  ~/workspace/venvs/cfdeploy/bin/python \
  ~/workspace/custom-connectors/custom.cloudflare-api/bin/deploy_pages.py
```

Never run `deploy_pages.py` without both environment variables set — it
has no `--help`, ignores argv, and defaults to another project.

## License

AGPLv3 for the code; names and marks reserved. See `LICENSE`.
