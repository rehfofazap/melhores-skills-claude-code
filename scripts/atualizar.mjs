// Atualiza o README com as estrelas atuais de cada repositório da lista
// e avisa (falhando o job) se algum repositório sumiu ou mudou de nome.
import { readFileSync, writeFileSync } from "node:fs";

const ARQ = "README.md";
let md = readFileSync(ARQ, "utf8");
const cab = { "User-Agent": "melhores-skills-claude-code", Accept: "application/vnd.github+json" };
if (process.env.GITHUB_TOKEN) cab.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const fmt = (n) => (n >= 1000 ? `${Math.round(n / 1000).toLocaleString("pt-BR")} mil` : String(n));
const linha = /\*\*\[([\w.-]+\/[\w.-]+)\]\(https:\/\/github\.com\/[^)]+\)\*\* · ⭐ [\d.,]+(?: mil)?/g;

const problemas = [];
const repos = [...new Set([...md.matchAll(linha)].map((m) => m[1]))];
const dados = {};
for (const r of repos) {
  const res = await fetch(`https://api.github.com/repos/${r}`, { headers: cab });
  if (!res.ok) { problemas.push(`${r}: não encontrado (${res.status})`); continue; }
  const j = await res.json();
  if (j.full_name.toLowerCase() !== r.toLowerCase()) problemas.push(`${r}: agora se chama ${j.full_name}`);
  if (j.archived) problemas.push(`${r}: foi arquivado`);
  dados[r] = j.stargazers_count;
}

md = md.replace(linha, (txt, r) => (r in dados ? txt.replace(/⭐ [\d.,]+(?: mil)?/, `⭐ ${fmt(dados[r])}`) : txt));
const hoje = new Date().toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
md = md.replace(/As estrelas são de [\d/]+\./, `As estrelas são de ${hoje}.`);
writeFileSync(ARQ, md);

console.log(`${repos.length} repositórios conferidos.`);
if (problemas.length) {
  console.log("PROBLEMAS:\n- " + problemas.join("\n- "));
  writeFileSync("problemas.txt", problemas.join("\n"));
}
