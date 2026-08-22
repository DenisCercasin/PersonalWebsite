# GitHub Repo → Portfolio Project Extraction

You are helping me gather information about a GitHub repository so it can be turned into a
case-study entry on my personal portfolio website. I will paste your output into a separate
chat that already knows the website's data model.

## Repo(s) to analyze
<PASTE ONE OR MORE GITHUB URLs HERE, e.g. https://github.com/deniscercasin/my-repo>

## What to do
For each repo, actually read it — README, source layout, package manifests
(package.json / requirements.txt / pyproject.toml / go.mod / Cargo.toml etc.), config files,
CI, commit history, releases, topics, and the description. Do NOT invent facts. If something
isn't discoverable from the repo, mark it as `UNKNOWN` rather than guessing. Distinguish clearly
between **facts extracted from the repo** and any **inferred/suggested** copy (label the latter).

## Output format
Return one block per repo, using EXACTLY these labeled fields. Keep prose in my voice:
understated, editorial, first-person, no marketing fluff, no emojis.

### FACTUAL (extract only — do not invent)
- **repo_name**: the repository name
- **repo_url**: canonical URL
- **live_url**: deployed/homepage URL if the repo declares one (package "homepage", README badge, About link), else UNKNOWN
- **description**: the repo's own one-line description
- **primary_language(s)**: from GitHub language breakdown
- **tech_stack**: concrete list of frameworks, libraries, languages, databases, and notable tools actually used (read manifests + imports; don't list transitive deps — only meaningful ones). Give real names as they'd appear on a stack chip, e.g. "Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind".
- **created / last_active dates**: from first and most recent commits
- **year**: the year the project was primarily built (single number)
- **status_signal**: evidence of maturity — recent commits, releases/tags, "archived" flag, "work in progress" notes, test coverage, deploy config. State the evidence.
- **key_features**: bullet list of what the project actually does, grounded in code/README (not aspirational roadmap items).
- **architecture_notes**: how it's structured — main modules/services, data flow, notable technical decisions visible in the code (e.g. "client-side inference", "hybrid dense+keyword retrieval", "graph-based validation").
- **notable_implementation_details**: 1–3 specific, concrete engineering choices worth calling out.
- **metrics_or_results**: any real numbers found (benchmarks, test results, accuracy, performance, stars, users) WITH their source. If none, UNKNOWN.
- **team_size**: solo vs team — infer from contributors/commit authors; state what you saw.
- **has_images**: whether the README/repo contains screenshots or diagrams (and their paths/URLs), since I may reuse them.

### SUGGESTED COPY (clearly inferred — I will edit)
Draft these ONLY from the factual material above. Keep them tight and honest.
- **suggested_title**: a short product-style name (often the repo name cleaned up)
- **suggested_category**: pick ONE — Software Engineering | Artificial Intelligence | Product | Design | Business | Research
- **suggested_summary**: one sentence (~20–30 words) for a card.
- **suggested_overview**: 2–3 sentence standfirst for the top of a case study.
- **suggested_role**: my likely role (e.g. "Sole designer & engineer", "Frontend engineer (team of 3)") — base on team_size, mark inferred.
- **suggested_problem**: the problem it solves, in 1–2 sentences.
- **suggested_context**: the setting it was built in (course, internship, personal, hackathon) IF discoverable, else UNKNOWN.
- **suggested_outcomes**: 2–3 bullets, using real metrics where available.
- **suggested_lessons**: 1–3 honest, non-generic takeaways IF supportable, else leave blank.

## Rules
- Ground every factual claim in the repo. No hallucinated features, metrics, or stack items.
- Prefer UNKNOWN over a guess in the FACTUAL section.
- Don't reproduce large blocks of README text verbatim — summarize.
- If I gave multiple repos, keep them in separate, clearly headed blocks.
