#!/usr/bin/env node
// Relie Claude au compte Atelier20 : ouvre une page, attend la validation, puis enregistre la clé dans Claude Code. La clé n'est jamais affichée.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn, spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const ici = path.dirname(fileURLToPath(import.meta.url)), base = new URL(JSON.parse(fs.readFileSync(path.join(ici, '../.mcp.json'), 'utf8')).mcpServers.atelier.url).origin;
const dossier = path.join(os.homedir(), '.claude', 'atelier20'), attente = path.join(dossier, 'liaison.json'), sortir = (m, c = 1) => { console.log(m); process.exit(c); }, pause = ms => new Promise(r => setTimeout(r, ms));
const appel = async (quoi, d = {}) => { let r; try { r = await fetch(`${base}/relier/${quoi}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) }); } catch { sortir(`Connexion à ${new URL(base).host} impossible. Vérifiez Internet. Si Internet marche, ce site est peut-être bloqué par un réseau d’entreprise ou une session cloud : utilisez une session « Local ».`); } const t = await r.text(); try { return JSON.parse(t); } catch { sortir(t.slice(0, 200) || 'Réponse inattendue. Réessayez dans un instant.'); } };
const claude = (args, input) => { const x = process.env.CLAUDE_CODE_EXECPATH; return spawnSync(x || 'claude', args, { input, encoding: 'utf8', shell: !x && process.platform === 'win32' }); };
const ouvrir = u => { if (process.env.ATELIER_SANS_NAVIGATEUR) return; const [c, a] = process.platform === 'darwin' ? ['open', [u]] : process.platform === 'win32' ? ['rundll32', ['url.dll,FileProtocolHandler', u]] : ['xdg-open', [u]]; const p = spawn(c, a, { detached: true, stdio: 'ignore' }); p.on('error', () => {}); p.unref(); };

if (process.env.CLAUDE_CODE_REMOTE === 'true') sortir('Cette session tourne dans le cloud, pas sur votre ordinateur. Dans l’onglet Code de l’app Claude, ouvrez une nouvelle conversation, choisissez « Local » sous la zone de texte, puis collez à nouveau le texte d’installation.');
if (claude(['--version']).status !== 0) sortir('Claude Code est introuvable. Lancez cette commande depuis l’onglet Code de l’app Claude.');
let l; try { l = JSON.parse(fs.readFileSync(attente, 'utf8')); if (l.exp < Date.now() || l.base !== base) l = null; } catch { l = null; }
if (!l) { const d = await appel('demarrer'); if (!d.secret) sortir('Atelier20 n’a pas répondu. Réessayez dans un instant.'); l = { ...d, base, exp: Date.now() + 55 * 6e4 }; fs.mkdirSync(dossier, { recursive: true, mode: 0o700 }); fs.writeFileSync(attente, JSON.stringify(l), { mode: 0o600 }); ouvrir(l.lien); }
console.log(`Code : ${l.code}\nPage à valider : ${l.lien}`);
for (let i = 0; i < 30; i++) {
  const d = await appel('attendre', { secret: l.secret });
  if (d.etat === 'expire') { fs.rmSync(attente, { force: true }); sortir('Ce code a expiré. Relancez cette commande pour en avoir un nouveau.'); }
  if (d.etat === 'ok') {
    fs.rmSync(attente, { force: true });
    for (const id of ['atelier-site@atelier', 'atelier-site@synced']) if (claude(['plugin', 'configure', id, '--values-stdin'], JSON.stringify({ cle: d.cle })).status === 0) sortir('C’est relié. Ouvrez une nouvelle conversation dans l’onglet Code pour utiliser le plugin.', 0);
    sortir('Le compte est validé, mais Claude Code n’a pas pu enregistrer la clé. Vérifiez que le plugin est installé et que Claude est à jour, puis relancez cette commande.');
  }
  await pause(3000);
}
sortir('Pas encore validé. Créez votre compte et confirmez votre e-mail dans la page ouverte, puis relancez la même commande : le code reste valable une heure.', 2);
