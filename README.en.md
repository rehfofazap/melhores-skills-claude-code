<div align="center">

<img src="docs/icon.svg" width="96" alt="Best skills for Claude Code" />

# Best skills for Claude Code

The skill collections worth installing in [Claude Code](https://github.com/anthropics/claude-code).<br>
What each one does, the install command and a ready-to-paste prompt.

<br>

[![Stars](https://img.shields.io/github/stars/rehfofazap/melhores-skills-claude-code?style=for-the-badge&color=FEE75C&label=STARS)](https://github.com/rehfofazap/melhores-skills-claude-code/stargazers)
&nbsp;
[![Skills](https://img.shields.io/badge/COLLECTIONS-18-d97757?style=for-the-badge)](#contents)
&nbsp;
[![Updates](https://img.shields.io/github/actions/workflow/status/rehfofazap/melhores-skills-claude-code/atualizar.yml?style=for-the-badge&label=UPDATES%20EVERY%20MONDAY)](.github/workflows/atualizar.yml)
&nbsp;
[![License](https://img.shields.io/badge/LICENSE-MIT-a3acbd?style=for-the-badge)](LICENSE)

<br>

### [⚡ Starter kit](#start-here-the-starter-kit) &nbsp;•&nbsp; [📦 Install everything](#install-everything-at-once) &nbsp;•&nbsp; [💡 Suggest a skill](https://github.com/rehfofazap/melhores-skills-claude-code/issues/new/choose) &nbsp;•&nbsp; [🇧🇷 Português](README.md)

<sub>Commands taken from each skill's official README • Stars update automatically every Monday</sub>

</div>

<br>

> **What is a skill?** A folder with instructions (a `SKILL.md`), references and sometimes scripts. Claude Code loads it on its own when your request matches, or when you call it by name with `/skill-name`. Skills live in `~/.claude/skills/` (all projects) or `.claude/skills/` (one project only).

## Contents

- [How to install (3 ways)](#how-to-install-3-ways)
- [Start here: the starter kit](#start-here-the-starter-kit)
- [Design and UI](#design-and-ui)
- [Official collections](#official-collections)
- [Tools to install skills](#tools-to-install-skills)
- [Workflow](#workflow)
- [Video](#video)
- [Niche](#niche)
- [Install everything at once](#install-everything-at-once)
- [Heads-up](#heads-up)

---

## How to install (3 ways)

**1. From the plugin marketplace, inside Claude Code** (easiest):

```
/plugin marketplace add owner/repo
/plugin install plugin-name@marketplace-name
```

**2. With `npx skills`** (in the terminal, needs Node 22+):

```bash
npx skills add owner/repo -g -a claude-code
```

`-g` installs for every project. Without it, only for the current folder.

**3. Ask Claude Code itself** (paste the prompt):

```text
Install the skill from https://github.com/OWNER/REPO into ~/.claude/skills.
Read the README first, tell me what it does and which commands you will run, and don't install hooks without asking me.
```

After installing, run `/reload-skills` or start a new conversation.

---

## Start here: the starter kit

If you only want the essentials, install these five:

| Skill | What for |
|---|---|
| [anthropics/skills](#anthropicsskills) | Word, Excel, PowerPoint, PDF, creating new skills |
| [ui-ux-pro-max](#ui-ux-pro-max) | Database of styles, colors, fonts and UX rules |
| [taste-skill](#taste-skill) | Sites that don't look AI-made |
| [emil](#emil-kowalski) | Animation and UI polish |
| [superpowers](#superpowers) | Plan, test and review before coding |

---

## Design and UI

### taste-skill
**[Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)** · ⭐ 124k

Teaches Claude to build sites with real art direction: copy with its own voice, one idea per screen, real photos, a hero entrance and a browser check before handing off. Good for landing pages, company sites, shops, cafes, SaaS. Needs Node 22+ and Chrome or Edge.

```
/plugin marketplace add Leonxlnx/taste-skill
/plugin install taste-skill@taste-skill
```

or

```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"
```

**Prompt:** `Use the taste skill and build a landing page for a barbershop in São Paulo.`

### ui-ux-pro-max
**[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** · ⭐ 156k

A design database Claude searches before drawing: UI styles, palettes, font pairs, chart types and UX rules per product type. Works well for dashboards, apps and systems. The search script uses Python 3.

```
/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
/plugin install ui-ux-pro-max@ui-ux-pro-max-skill
```

or

```bash
npm install -g ui-ux-pro-max-cli
uipro init --ai claude --global
```

**Prompt:** `/ui-ux-pro-max build the design system for an aesthetics clinic dashboard.`

### Hallmark
**[Nutlope/hallmark](https://github.com/Nutlope/hallmark)** · ⭐ 64k

Against the "AI look": 50 themes with reference images, 21 page structures and a linter that flags the usual tells (purple gradient, everything centered, identical cards). It only kicks in on its own for new pages; on existing sites, call it by name.

```text
Download https://github.com/Nutlope/hallmark and copy the skills/hallmark folder to ~/.claude/skills/hallmark. Don't run the hook install scripts.
```

**Usage:** `/hallmark portfolio site for a photographer`, `/hallmark redesign ./site`, `/hallmark audit ./site`.

### Emil Kowalski
**[emilkowalski/skills](https://github.com/emilkowalski/skills)** · ⭐ 62k

Skills from the creator of Sonner and Vaul: deciding whether something should animate, which easing and duration to use, drag gestures, animation reviews and component polish.

```
/plugin marketplace add emilkowalski/skills
/plugin install emil@emilkowalski
```

or `npx skills@latest add emilkowalski/skills`

### Impeccable
**[pbakaus/impeccable](https://github.com/pbakaus/impeccable)** · ⭐ 120k

Design vocabulary for your agent: commands to polish, make bolder, critique and audit a UI. Also ships an "AI slop" detector that runs on a folder or a URL.

```bash
npx impeccable install
npx impeccable detect src/
```

### Make interfaces feel better
**[jakubkrehel/make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better)** · ⭐ 4k

The small details that make a UI feel crafted: shadows, borders, corner radius, tabular numbers, icons, hover states and micro-interactions. Has a quick and a full review mode.

```bash
npx skills add jakubkrehel/make-interfaces-feel-better -g -a claude-code
```

**Prompt:** `Use make-interfaces-feel-better and review this screen: it feels unfinished.`

### UIZZE
**[uizze/uizze](https://github.com/uizze/uizze)** · ⭐ 160

Five skills grounded in 800,000+ real web and iOS screens: `anti-ui-slop` (gives generic drafts a direction and runs a final check), `ui-design`, `image-to-ui` (turns a screenshot or mockup into matching code and compares), `ui-radar` (finds similar screens for a design question) and `uizze-ui`. The last two query uizze.com.

```bash
npx skills@latest add uizze/uizze
```

**Prompt:** `Use image-to-ui and rebuild this screenshot in HTML, matching it 1:1.`

### ThinkUI
**[Dionisselami/thinkui](https://github.com/Dionisselami/thinkui)** · ⭐ 1

UI references over MCP: screens, flows, components, fonts and animated icons from real products, so Claude decides from examples instead of inventing. **Needs an account and key** at thinkui.xyz.

```bash
npx skills add https://thinkui.xyz --skill thinkui -y
npx skills add Dionisselami/thinkui --skill thinkui-anti-slop -y
claude mcp add --transport http thinkui https://thinkui.xyz/mcp
```

The last command adds the MCP server. Follow their README to set your key.

### Vercel web design guidelines
Inside **[vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills)** there's `web-design-guidelines`: rules for accessibility, forms, focus, typography and performance that Claude uses to review a page. Works offline.

```bash
npx skills add vercel-labs/agent-skills --skill web-design-guidelines -g -a claude-code
```

---

## Official collections

### anthropics/skills
**[anthropics/skills](https://github.com/anthropics/skills)** · ⭐ 203k

Anthropic's official repo. Includes the skills Claude itself uses to create and edit **Word (docx), Excel (xlsx), PowerPoint (pptx) and PDF**, plus generative art, canvas design, web app testing, MCP server building and **skill-creator**, which helps you make your own.

```
/plugin marketplace add anthropics/skills
/plugin install document-skills@anthropic-agent-skills
/plugin install example-skills@anthropic-agent-skills
```

**Prompt:** `Use the PDF skill to extract the form fields from ./contract.pdf.`

### Official Claude Code plugins
**[anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official)** · ⭐ 49k

Directory of plugins reviewed by Anthropic. It's already set up in Claude Code: open `/plugin` and go to **Discover**.

```
/plugin install plugin-name@claude-plugins-official
```

### Claude Code
**[anthropics/claude-code](https://github.com/anthropics/claude-code)** · ⭐ 158k

Claude Code itself. Not a skill: it's the tool where all of them run. The repo has example plugins and is where bugs get filed.

```powershell
# Windows
irm https://claude.ai/install.ps1 | iex
# or
winget install Anthropic.ClaudeCode
```

```bash
# macOS / Linux
curl -fsSL https://claude.ai/install.sh | bash
```

### Vercel agent-skills
**[vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills)** · ⭐ 35k

Vercel's collection: React and Next.js best practices, web design guidelines and deployment.

```bash
npx skills add vercel-labs/agent-skills -g -a claude-code
```

### OpenAI plugins
**[openai/plugins](https://github.com/openai/plugins)** · ⭐ 8k

Plugin examples **for Codex** (OpenAI's agent): Figma, Notion, iOS and macOS apps, Expo, Netlify, Remotion. The format is Codex's (`.codex-plugin`), so it **doesn't install directly in Claude Code**. Useful as reference: the `skills/` folders inside each plugin follow the same `SKILL.md` standard and can be copied.

```text
Read https://github.com/openai/plugins/tree/main/plugins/expo and copy only the skills that work in Claude Code to ~/.claude/skills. Tell me what was left out and why.
```

---

## Tools to install skills

### npx skills
**[vercel-labs/skills](https://github.com/vercel-labs/skills)** · ⭐ 41k

The "package manager" for skills. Works with Claude Code, Codex, Cursor and 75+ other agents. The catalog is at [skills.sh](https://skills.sh).

```bash
npx skills find design          # search
npx skills add owner/repo -g    # install
npx skills list                 # list installed
npx skills update               # update
npx skills remove name          # remove
```

---

## Workflow

### Superpowers
**[obra/superpowers](https://github.com/obra/superpowers)** · ⭐ 331k

The most used collection. Changes how Claude works: first it talks and plans, then writes tests, implements in small steps and reviews. Great for big projects, where jumping straight into code causes trouble.

```
/plugin install superpowers@claude-plugins-official
```

**Prompt:** `I want to add Google login to my app. Use superpowers: brainstorm with me before writing code.`

---

## Video

### Remotion skills
**[remotion-dev/skills](https://github.com/remotion-dev/skills)** · ⭐ 8k

Official skills from Remotion, which makes video with React: captions, animation, rendering, maps.

```bash
npx skills add remotion-dev/skills
```

### Claude Shorts Skills
**[fahniazz/claude-shorts-skills](https://github.com/fahniazz/claude-shorts-skills)** · ⭐ 438

Four skills to make Shorts, TikTok and Reels on your own PC, with no AI video generator:

- `cartoon-3d-short`: 55 to 70 s 3D cartoon stories;
- `captions`: word-synced green-screen captions for After Effects;
- `minecraft-shorts`: Minecraft scripts;
- `minecraft-story`: code-driven Minecraft story videos.

Needs Node 20+, Remotion, Python 3 and ffmpeg. You extract Minecraft textures from your own copy of the game.

```text
Clone https://github.com/fahniazz/claude-shorts-skills and copy skills/* to ~/.claude/skills/. Check whether I have Node 20+, Python 3 and ffmpeg and tell me what's missing.
```

**Prompt:** `Use the cartoon short skill and make a short about the invention of the elevator brake.`

---

## Niche

### NVIDIA skills
**[NVIDIA/skills](https://github.com/NVIDIA/skills)** · ⭐ 4k

NVIDIA's official skills and plugins: CUDA, robotics, simulation, physical AI, RAG. Only worth it if you work with GPUs and NVIDIA products.

```bash
npx skills add nvidia/skills --skill nvidia-skill-finder --yes
```

or

```
/plugin marketplace add NVIDIA/skills
/plugin install nvidia-skills@nvidia-official
```

`nvidia-skill-finder` asks what you need and installs the right skills.

---

## Install everything at once

Paste into Claude Code:

```text
Install these skills for all my projects. For each one: read the README, use the recommended method
(plugin or npx skills), don't install hooks or run scripts without showing me first, and at the end give
me a table of what was installed, what failed and what's missing (Node, Python, ffmpeg).

- anthropics/skills (document-skills and example-skills)
- nextlevelbuilder/ui-ux-pro-max-skill
- Leonxlnx/taste-skill
- Nutlope/hallmark
- emilkowalski/skills
- pbakaus/impeccable
- jakubkrehel/make-interfaces-feel-better
- uizze/uizze
- obra/superpowers
- vercel-labs/agent-skills
- remotion-dev/skills
```

The niche ones (NVIDIA and Shorts) are left out on purpose: install them only if you'll use them.

---

## Heads-up

- **Skills are code.** Some ship scripts and hooks that run on your computer. Read them first, especially from small repos.
- **Less is more.** Many similar skills (several design ones, for example) can conflict. If results look odd, call the one you want by name.
- **Update now and then:** `/plugin update` or `npx skills update`.
- Stars as of 30/11/2026.

---

Made by [@rehfofazap](https://github.com/rehfofazap). Want to help? See [CONTRIBUTING](CONTRIBUTING.md). [MIT](LICENSE) license: each listed skill keeps its author's license.
