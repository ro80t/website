# AGENTS.md

Guidance for coding agents (Codex, Claude Code, etc.) working in this repository. `CLAUDE.md` imports this file, so keep everything tool-neutral here and put only Claude Code-specific notes in `CLAUDE.md`.

## Project overview

WKTK.moe — a Japanese-language personal blog/portfolio site built with Astro, statically generated and deployed to GitHub Pages. Content and UI copy are in Japanese; keep new user-facing text in Japanese unless told otherwise.

## Commands

```console
npm ci            # install dependencies (Node 24, matches CI)
npm run dev       # start Astro dev server
npm run build     # astro build && pagefind --site dist (build + generate search index)
npm run preview   # preview the production build locally
npm run lint      # prettier --check . && eslint .
npm run format    # prettier --write .
```

There is no test suite. `npm run lint` and `npm run build` are the checks CI runs (`.github/workflows/ci.yml`); both must pass before opening a PR.

On Windows with `core.autocrlf=true`, `prettier --check .` flags every file because of CRLF line endings. That isn't a real failure (CI runs on Linux); check only the files you changed with `npx prettier --check <files>`.

`GH_TOKEN` (a GitHub PAT) is an optional env var used at build time by `src/lib/github.ts` to fetch live GitHub stats. Without it, those fetches are skipped or fall back to unauthenticated requests — the build still succeeds.

## Git workflow policy

Follow the `git-policy` skill. In short: never run `git commit`, `git push`, `gh pr create`, or `gh pr merge` unless the user's current message explicitly invokes one of these skills:

| Skill                  | Claude Code             | Codex                   | Does                           |
| ---------------------- | ----------------------- | ----------------------- | ------------------------------ |
| `open-pr`              | `/open-pr`              | `$open-pr`              | commit, push, open/update a PR |
| `auto-commit-and-push` | `/auto-commit-and-push` | `$auto-commit-and-push` | commit and push only           |

Plain-language requests ("commit this", "反映して") are not enough — tell the user which command to invoke instead. Otherwise leave changes in the working tree and say what's ready. Write PR titles and bodies in **English**, regardless of the conversation language.

## Environment files

Never create, edit, or delete `.env` / `.env.*` files without the user's explicit, specific permission for that edit — ask first even if a task seems to require it (e.g. adding a new env var). Never commit them.

## Architecture

The site is an Astro content-collections blog (`articles`, `specs`) with build-time GitHub-stats fetching, generated OG images, RSS/Atom/JSON feeds, and Pagefind search. It deploys to GitHub Pages by pushing built output to a `gh-pages` branch from GitHub Actions — including a daily scheduled rebuild that exists specifically to keep the baked-in GitHub stats fresh without needing a new commit.

Topic-specific notes live under `.claude/docs/` (Claude Code loads them automatically; other agents should read the relevant one before changing that area):

| Doc                              | Read before touching                                                            |
| -------------------------------- | ------------------------------------------------------------------------------- |
| `.claude/docs/astro.md`          | content collections, layouts, `lib/github.ts`, OG images, feeds, search, consts |
| `.claude/docs/markdown.md`       | articles/specs frontmatter, the remark/rehype pipeline                          |
| `.claude/docs/design.md`         | components, styling, fonts, colors, icons                                       |
| `.claude/docs/github-actions.md` | `.github/workflows/`, Dependabot                                                |
| `.claude/docs/github-pages.md`   | domain, `BASE_PATH`/PR previews, `gh-pages` branch layout                       |

## Skills

Repo skills live in `.agents/skills/<name>/SKILL.md` (the canonical copy, read by Codex) and are mirrored into `.claude/skills/<name>/` for Claude Code. Symlinks don't survive checkout on Windows (`core.symlinks=false`), so the mirror is a real copy — when you edit a skill, update both copies. Skills installed with the `skills` CLI are tracked in `skills-lock.json`; update those with the CLI rather than by hand.

- `new-article` — scaffold a new blog article (repo-local).
- `git-policy`, `open-pr`, `auto-commit-and-push`, `fix-coderabbit` — git/PR workflow (from `ro80t/github-skills`).
- `hush`, `hush-review`, `hush-fix` — comment/naming style (from `ro80t/hush`).
- `hallmark` — UI design guidance (from `nutlope/hallmark`).
