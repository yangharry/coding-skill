# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS, one page, no build step. Hosted on GitHub Pages at https://yangharry.github.io/coding-skill (public repository `yangharry/coding-skill`, served from `/docs`). The user named the URL and approved a public repository.

## Users

One person: the owner, a full-stack developer who runs Claude Code (desktop app, terminal) with many installed agent skills and plugins. They open the page from any device (laptop, phone) when they need to remember which skill or tool to reach for and where it lives.

## Product Purpose

A personal, always-reachable reference of the agent skills and tools the owner uses, and the ones they intend to try. Success: in a few seconds the owner finds the right entry and opens its source link.

## Capabilities and Constraints

- Two top-level groups: "사용하는 것" (in use) and "사용해볼 것" (to try), each split into categories.
- Each entry shows only name, a one-line description, and a link (owner's choice). Invocation names the owner wrote next to a name, such as `/qa` or `dogfood`, are part of that name.
- "사용해볼 것" is seeded from skills installed in `~/.claude/skills` that are not in the in-use list (owner's choice), grouped by source repository.
- Entries are edited by hand (or by Claude) in the page's data; there is no backend.
- Language: Korean UI; product names stay in their original spelling.

## Evidence on Hand

- In-use list as given by the owner: phone-harness, gstack (`/qa`), agent-browser (`dogfood`), ECC (`browser-qa`, optional), agent-desktop, agent-browser, impeccable, cc-blender-skill, visual-skills.
- Repository descriptions from GitHub (fetched 2026-12-06) and `~/.agents/.skill-lock.json` for install sources.
- No usage stats, ratings, or reviews exist; none may be invented.

## Product Principles

- Lookup speed over decoration: the right entry and its link within seconds, on a phone too.
- The owner's own words and naming win over repository marketing copy.
- Easy to extend: adding an entry is one line of data.
