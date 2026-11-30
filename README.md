<div align="center">

<img src="docs/icon.svg" width="96" alt="Melhores skills para o Claude Code" />

# Melhores skills para o Claude Code

As coleções de skills que valem a pena instalar no [Claude Code](https://github.com/anthropics/claude-code).<br>
O que cada uma faz, o comando pra instalar e um prompt pronto pra colar.

<br>

[![Stars](https://img.shields.io/github/stars/rehfofazap/melhores-skills-claude-code?style=for-the-badge&color=FEE75C&label=STARS)](https://github.com/rehfofazap/melhores-skills-claude-code/stargazers)
&nbsp;
[![Skills](https://img.shields.io/badge/COLE%C3%87%C3%95ES-18-d97757?style=for-the-badge)](#sumário)
&nbsp;
[![Atualiza](https://img.shields.io/github/actions/workflow/status/rehfofazap/melhores-skills-claude-code/atualizar.yml?style=for-the-badge&label=ATUALIZA%20TODA%20SEGUNDA)](.github/workflows/atualizar.yml)
&nbsp;
[![Licença](https://img.shields.io/badge/LICEN%C3%87A-MIT-a3acbd?style=for-the-badge)](LICENSE)

<br>

### [⚡ Kit recomendado](#comece-por-aqui-o-kit-recomendado) &nbsp;•&nbsp; [📦 Instalar tudo](#instalar-tudo-de-uma-vez) &nbsp;•&nbsp; [💡 Sugerir skill](https://github.com/rehfofazap/melhores-skills-claude-code/issues/new/choose) &nbsp;•&nbsp; [🇺🇸 English](README.en.md)

<sub>Comandos tirados do README oficial de cada skill • Estrelas atualizadas sozinhas toda segunda</sub>

</div>

<br>

> **O que é uma skill?** É uma pasta com instruções (um `SKILL.md`), referências e às vezes scripts. O Claude Code carrega a skill sozinho quando o pedido combina com ela, ou quando você chama pelo nome com `/nome-da-skill`. Elas ficam em `~/.claude/skills/` (todas as pastas de projeto) ou em `.claude/skills/` (só aquele projeto).

## Sumário

- [Como instalar (3 jeitos)](#como-instalar-3-jeitos)
- [Comece por aqui: o kit recomendado](#comece-por-aqui-o-kit-recomendado)
- [Design e interface](#design-e-interface)
- [Coleções oficiais](#coleções-oficiais)
- [Ferramentas para instalar skills](#ferramentas-para-instalar-skills)
- [Método de trabalho](#método-de-trabalho)
- [Vídeo](#vídeo)
- [Nichos](#nichos)
- [Instalar tudo de uma vez](#instalar-tudo-de-uma-vez)
- [Cuidados](#cuidados)

---

## Como instalar (3 jeitos)

**1. Pelo marketplace de plugins, dentro do Claude Code** (o mais fácil):

```
/plugin marketplace add dono/repositorio
/plugin install nome-do-plugin@nome-do-marketplace
```

**2. Pelo `npx skills`** (no terminal, precisa de Node 22+):

```bash
npx skills add dono/repositorio -g -a claude-code
```

O `-g` instala para todos os projetos. Sem ele, instala só na pasta atual.

**3. Pedindo para o próprio Claude Code** (cole o prompt):

```text
Instale a skill do repositório https://github.com/DONO/REPO na pasta ~/.claude/skills.
Leia o README antes, me diga o que ela faz e quais comandos vai rodar, e não instale hooks sem me perguntar.
```

Depois de instalar, rode `/reload-skills` ou abra uma conversa nova.

---

## Comece por aqui: o kit recomendado

Se você quer só o essencial, instale estas cinco:

| Skill | Para quê |
|---|---|
| [anthropics/skills](#anthropicsskills) | Word, Excel, PowerPoint, PDF, criar novas skills |
| [ui-ux-pro-max](#ui-ux-pro-max) | Banco de estilos, cores, fontes e regras de UX |
| [taste-skill](#taste-skill) | Sites que não têm cara de feito por IA |
| [emil](#emil-kowalski) | Animações e acabamento de interface |
| [superpowers](#superpowers) | Planejar, testar e revisar antes de sair codando |

---

## Design e interface

### taste-skill
**[Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)** · ⭐ 124 mil

Ensina o Claude a fazer sites com direção de arte de verdade: texto com voz própria, uma ideia por tela, fotos reais, animação de entrada no topo e uma checagem no navegador antes de entregar. Serve para landing page, site de empresa, loja, cafeteria, SaaS. Precisa de Node 22+ e Chrome ou Edge.

```
/plugin marketplace add Leonxlnx/taste-skill
/plugin install taste-skill@taste-skill
```

ou

```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"
```

**Prompt de uso:** `Use a taste skill e faça a landing page de uma barbearia em São Paulo.`

### ui-ux-pro-max
**[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** · ⭐ 156 mil

Um banco de dados de design que o Claude consulta antes de desenhar: estilos de interface, paletas, pares de fontes, tipos de gráfico e regras de UX por tipo de produto. Funciona bem para painéis, apps e sistemas. O script de busca usa Python 3.

```
/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
/plugin install ui-ux-pro-max@ui-ux-pro-max-skill
```

ou

```bash
npm install -g ui-ux-pro-max-cli
uipro init --ai claude --global
```

**Prompt de uso:** `/ui-ux-pro-max monte o design system de um painel de clínica de estética.`

### Hallmark
**[Nutlope/hallmark](https://github.com/Nutlope/hallmark)** · ⭐ 64 mil

Contra o "visual de IA": 50 temas com imagem de referência, 21 estruturas de página e um verificador que aponta os vícios comuns (gradiente roxo, tudo centralizado, cards iguais). Só entra sozinha em páginas novas; em sites existentes, chame pelo nome.

```text
Baixe https://github.com/Nutlope/hallmark e copie a pasta skills/hallmark para ~/.claude/skills/hallmark. Não rode os scripts de instalação de hooks.
```

**Uso:** `/hallmark site de portfólio para fotógrafa`, `/hallmark redesign ./site`, `/hallmark audit ./site`.

### Emil Kowalski
**[emilkowalski/skills](https://github.com/emilkowalski/skills)** · ⭐ 62 mil

Skills do criador do Sonner e do Vaul: decidir se algo deve animar, qual curva e duração usar, gestos de arrastar, revisão de animações e acabamento de componentes.

```
/plugin marketplace add emilkowalski/skills
/plugin install emil@emilkowalski
```

ou `npx skills@latest add emilkowalski/skills`

### Impeccable
**[pbakaus/impeccable](https://github.com/pbakaus/impeccable)** · ⭐ 120 mil

Vocabulário de design para o agente: comandos para polir, deixar mais ousado, criticar e auditar uma interface. Também tem um detector de "AI slop" que roda numa pasta ou numa URL.

```bash
npx impeccable install
npx impeccable detect src/
```

### Make interfaces feel better
**[jakubkrehel/make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better)** · ⭐ 4 mil

Os detalhes pequenos que fazem uma interface parecer caprichada: sombras, bordas, raio de canto, números alinhados, ícones, estados de hover e microanimações. Tem um modo de revisão rápida e um completo.

```bash
npx skills add jakubkrehel/make-interfaces-feel-better -g -a claude-code
```

**Prompt de uso:** `Use a make-interfaces-feel-better e revise esta tela: está com cara de inacabada.`

### UIZZE
**[uizze/uizze](https://github.com/uizze/uizze)** · ⭐ 160

Cinco skills que usam mais de 800 mil telas reais de sites e apps iOS como referência: `anti-ui-slop` (dá direção a rascunhos genéricos e faz a checagem final), `ui-design`, `image-to-ui` (transforma um print ou mockup em código igual e compara), `ui-radar` (procura telas parecidas para tirar uma dúvida de design) e `uizze-ui`. As duas últimas consultam o site uizze.com.

```bash
npx skills@latest add uizze/uizze
```

**Prompt de uso:** `Use a image-to-ui e recrie esta tela do print em HTML, igual ao original.`

### ThinkUI
**[Dionisselami/thinkui](https://github.com/Dionisselami/thinkui)** · ⭐ 1

Referências de interface por MCP: telas, fluxos, componentes, fontes e ícones animados de produtos reais, para o Claude decidir com base em exemplo e não inventar. **Precisa de conta e chave** em thinkui.xyz.

```bash
npx skills add https://thinkui.xyz --skill thinkui -y
npx skills add Dionisselami/thinkui --skill thinkui-anti-slop -y
claude mcp add --transport http thinkui https://thinkui.xyz/mcp
```

O último comando liga o servidor MCP. Siga o README deles para colocar a sua chave.

### Diretrizes de design da Vercel
Dentro de **[vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills)** tem a `web-design-guidelines`: uma lista de regras de acessibilidade, formulário, foco, tipografia e performance que o Claude usa para revisar uma página. Funciona sem internet.

```bash
npx skills add vercel-labs/agent-skills --skill web-design-guidelines -g -a claude-code
```

---

## Coleções oficiais

### anthropics/skills
**[anthropics/skills](https://github.com/anthropics/skills)** · ⭐ 203 mil

O repositório oficial da Anthropic. Traz as skills que o próprio Claude usa para criar e editar **Word (docx), Excel (xlsx), PowerPoint (pptx) e PDF**, mais skills de arte com código, design de canvas, testes de web app, criação de servidores MCP e o **skill-creator**, que ajuda a criar as suas.

```
/plugin marketplace add anthropics/skills
/plugin install document-skills@anthropic-agent-skills
/plugin install example-skills@anthropic-agent-skills
```

**Prompt de uso:** `Use a skill de PDF para extrair os campos do formulário em ./contrato.pdf.`

### Plugins oficiais do Claude Code
**[anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official)** · ⭐ 49 mil

Diretório de plugins revisados pela Anthropic. Já vem configurado no Claude Code: abra `/plugin` e vá em **Discover**.

```
/plugin install nome-do-plugin@claude-plugins-official
```

### Claude Code
**[anthropics/claude-code](https://github.com/anthropics/claude-code)** · ⭐ 158 mil

O próprio Claude Code. Não é uma skill, é a ferramenta onde todas elas rodam. O repositório tem plugins de exemplo e é onde se abrem bugs.

```powershell
# Windows
irm https://claude.ai/install.ps1 | iex
# ou
winget install Anthropic.ClaudeCode
```

```bash
# macOS / Linux
curl -fsSL https://claude.ai/install.sh | bash
```

### Vercel agent-skills
**[vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills)** · ⭐ 35 mil

Coleção da Vercel: boas práticas de React e Next.js, diretrizes de design web e deploy.

```bash
npx skills add vercel-labs/agent-skills -g -a claude-code
```

### OpenAI plugins
**[openai/plugins](https://github.com/openai/plugins)** · ⭐ 8 mil

Exemplos de plugins **para o Codex** (o agente da OpenAI): Figma, Notion, apps iOS e macOS, Expo, Netlify, Remotion. O formato é do Codex (`.codex-plugin`), então **não instala direto no Claude Code**. Vale como referência: as pastas `skills/` dentro de cada plugin seguem o mesmo padrão de `SKILL.md` e podem ser copiadas.

```text
Leia https://github.com/openai/plugins/tree/main/plugins/expo e copie só as skills que funcionam no Claude Code para ~/.claude/skills. Me diga o que ficou de fora e por quê.
```

---

## Ferramentas para instalar skills

### npx skills
**[vercel-labs/skills](https://github.com/vercel-labs/skills)** · ⭐ 41 mil

É o "gerenciador de pacotes" das skills. Funciona com Claude Code, Codex, Cursor e mais de 75 agentes. O catálogo fica em [skills.sh](https://skills.sh).

```bash
npx skills find design          # procurar
npx skills add dono/repo -g     # instalar
npx skills list                 # ver instaladas
npx skills update               # atualizar
npx skills remove nome          # remover
```

---

## Método de trabalho

### Superpowers
**[obra/superpowers](https://github.com/obra/superpowers)** · ⭐ 331 mil

A coleção mais usada. Muda o jeito do Claude trabalhar: primeiro conversa e planeja, depois escreve testes, implementa em passos pequenos e revisa. Ótimo para projetos grandes, onde sair codando direto dá problema.

```
/plugin install superpowers@claude-plugins-official
```

**Prompt de uso:** `Quero adicionar login com Google no meu app. Use o superpowers: faça o brainstorm comigo antes de escrever código.`

---

## Vídeo

### Remotion skills
**[remotion-dev/skills](https://github.com/remotion-dev/skills)** · ⭐ 8 mil

Skills oficiais do Remotion, que faz vídeo com React: legendas, animação, renderização, mapas.

```bash
npx skills add remotion-dev/skills
```

### Claude Shorts Skills
**[fahniazz/claude-shorts-skills](https://github.com/fahniazz/claude-shorts-skills)** · ⭐ 438

Quatro skills para fazer Shorts, TikTok e Reels no seu PC, sem gerador de vídeo por IA:

- `cartoon-3d-short`: histórias de 55 a 70 s em desenho 3D;
- `captions`: legenda palavra por palavra em fundo verde, para o After Effects;
- `minecraft-shorts`: roteiros de Minecraft;
- `minecraft-story`: vídeos de história em Minecraft feitos por código.

Precisa de Node 20+, Remotion, Python 3 e ffmpeg. As texturas de Minecraft você extrai da sua própria cópia do jogo.

```text
Clone https://github.com/fahniazz/claude-shorts-skills e copie a pasta skills/* para ~/.claude/skills/. Confira se tenho Node 20+, Python 3 e ffmpeg e me diga o que falta instalar.
```

**Prompt de uso:** `Use a skill cartoon short e faça um short sobre a invenção do freio do elevador.`

---

## Nichos

### NVIDIA skills
**[NVIDIA/skills](https://github.com/NVIDIA/skills)** · ⭐ 4 mil

Skills e plugins oficiais da NVIDIA: CUDA, robótica, simulação, IA física, RAG. Só vale se você trabalha com GPU e produtos NVIDIA.

```bash
npx skills add nvidia/skills --skill nvidia-skill-finder --yes
```

ou

```
/plugin marketplace add NVIDIA/skills
/plugin install nvidia-skills@nvidia-official
```

O `nvidia-skill-finder` pergunta o que você precisa e instala as skills certas.

---

## Instalar tudo de uma vez

Cole no Claude Code:

```text
Instale estas skills para todos os meus projetos. Para cada uma: leia o README, use o método recomendado
(plugin ou npx skills), não instale hooks nem rode scripts sem me mostrar antes, e no final me dê uma
tabela com o que foi instalado, o que falhou e o que falta (Node, Python, ffmpeg).

- anthropics/skills (document-skills e example-skills)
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

Os de nicho (NVIDIA e Shorts) ficaram de fora de propósito: instale só se for usar.

---

## Cuidados

- **Skill é código.** Algumas trazem scripts e hooks que rodam no seu computador. Leia antes, principalmente os de repositórios pequenos.
- **Menos é mais.** Muitas skills parecidas (várias de design, por exemplo) podem brigar entre si. Se o resultado ficar estranho, chame a que você quer pelo nome.
- **Atualize de vez em quando:** `/plugin update` ou `npx skills update`.
- As estrelas são de 30/11/2026.

---

Feito por [@rehfofazap](https://github.com/rehfofazap). Quer ajudar? Veja o [CONTRIBUTING](CONTRIBUTING.md). Licença [MIT](LICENSE): cada skill listada tem a licença de quem fez.
