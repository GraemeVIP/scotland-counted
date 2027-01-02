<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Scotland Counted editorial image rule

- **Zero duplicate article images:** Every article in `src/lib/data/posts.ts` MUST have its own unique `image.src` file under `public/images/editorial/`. Never reuse another article's or hub page's editorial image on a new post. This rule is enforced automatically by `src/lib/readability.test.ts`.

## Scotland Counted article approval rule

- **Show Graeme every article on the local preview site before it goes live:** Keep a local preview server running and give Graeme the localhost URL so he can review the full page (headline, standfirst, body, charts, and image/photo) in his browser before committing, pushing, or deploying to the live site.

## Scotland Counted public writing and branding

These rules apply to every agent and every public page, including articles, guides, tools, results, profiles, charts, FAQs and shared components.

- Reading age targets: keep advice pages, benefit guides, calculators and everyday help at reading age 8 to 10 (Flesch-Kincaid grade <= 5.5, estimated age <= 10.5). For news articles and investigations, aim for natural, clear journalism at reading age 12 to 14 (Flesch-Kincaid grade <= 9.0, estimated age <= 14.0). The score is a guide. Keep the correct legal, medical, financial and official terms, figures, conditions and deadlines. Never change a fact or a proper name to lower a score, and never make investigation prose choppy just to chase a lower number.
- Necessary technical terms and abbreviations must have a tappable dotted underline (a squiggle) with a short, accurate explanation in plain English. Add the definition in `src/lib/data/glossary.ts`, register its ID in `AUTO_GLOSSARY_IDS` in `src/components/glossaryAnnotate.tsx`, and render the prose in `ExplainText` from `@/components/ExplainServer` on the server or `@/components/Glossary` in client components. Use `G` for an exact label or a context specific meaning. Check the meaning in context. Include data driven text and interactive results. If a term is in a heading, link, control or field label, explain it in nearby prose. Never nest a glossary button inside a control, link or label. Don’t change copied letters, inputs or official quotations.
- Before handing over a public copy change, run `node scripts/check-reading-age.mjs <local-preview-URL> [more URLs...]` against each changed page. For repeated templates cover every distinct layout and state with representative URLs. Also check unfamiliar terms by eye and tap a new squiggle on the preview. Correct missing or misleading explanations. Simplify long passages and report remaining high scores and any coverage gaps. Never report that an article passed solely because the general tests passed. Do not pad prose, hide text or weaken the check to pass.
- When a public page passes the glossary check, add its path to `scripts/glossary-checked-pages.json` if it is not already covered. All `/advice/` guides are covered automatically. The build checks rendered static pages, so check interactive results and dynamic routes separately.
- Use the existing Scotland Counted components and theme tokens. For advice and help pages reuse the navy, white and gold advice header and blue controls. Preserve accessible contrast, meaningful chart and warning colours, dark mode and the sight loss reader controls. Keep text at least 15px.
- Show the actual date of the last substantive edit or source check near the heading. Say what was checked when only part of a page was reviewed. Never set a check date from the clock, build or deployment.

