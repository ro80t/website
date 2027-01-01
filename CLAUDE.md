# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository. The shared, tool-neutral instructions live in `AGENTS.md`; keep this file to Claude Code-specific additions.

@AGENTS.md

## Claude Code specifics

- Skills in `.claude/skills/` are invoked as `/<name>` (e.g. `/open-pr`, `/auto-commit-and-push`, `/new-article`).
- The topic docs below are imported into context automatically:

@.claude/docs/astro.md
@.claude/docs/markdown.md
@.claude/docs/design.md
@.claude/docs/github-actions.md
@.claude/docs/github-pages.md
