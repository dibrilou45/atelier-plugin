#!/usr/bin/env node
// Télécharge un modèle, récupère un contenu, ou envoie le site construit. Les liens reçus ne servent qu'une fois.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { spawnSync } from 'node:child_process';
const [action, lien, dir] = process.argv.slice(2).filter(x => !x.startsWith('--')), sortir = m => { console.error(m); process.exit(1); };
const lister = (d, b = '') => fs.readdirSync(path.join(d, b), { withFileTypes: true }).flatMap(x => x.name.startsWith('.') ? [] : x.isDirectory() ? lister(d, path.posix.join(b, x.name)) : [path.posix.join(b, x.name)]);
const appel = async (o = {}) => { let r; try { r = await fetch(lien, o); } catch { sortir('Connexion impossible. Vérifiez Internet, puis réessayez.'); } const t = await r.text(); if (!r.ok) sortir(t); return JSON.parse(t); };
const suivi = d => path.join(d, '.site.json');
if (!['telecharger', 'recuperer', 'envoyer', 'verifier'].includes(action) || (action !== 'verifier' && !/^https?:\/\//.test(lien || ''))) sortir('Usage : site.mjs telecharger|recuperer|envoyer <lien> [dossier]  ou  site.mjs verifier [dossier]');
if (action === 'telecharger') {
  const d = await appel(), base = path.resolve(dir || d.dossier); if (fs.existsSync(base) && fs.readdirSync(base).length) sortir(`Le dossier ${base} existe déjà et n'est pas vide. Rien n'a été écrit.`);
  for (const [f, b] of Object.entries(d.fichiers)) { const x = path.resolve(base, f); if (!x.startsWith(base + path.sep)) sortir('Fichier refusé : ' + f); fs.mkdirSync(path.dirname(x), { recursive: true }); fs.writeFileSync(x, Buffer.from(b, 'base64')); }
  fs.writeFileSync(suivi(base), JSON.stringify({ site: d.site, version: d.version || 0 })); console.log(`Modèle installé dans ${base} (site ${d.site})`);
} else {
  const base = path.resolve((action === 'verifier' ? lien : dir) || '.'); if (!fs.existsSync(path.join(base, 'contenu.json'))) sortir('Ouvrez d’abord le dossier du site : contenu.json est introuvable ici.');
  const s = fs.existsSync(suivi(base)) ? JSON.parse(fs.readFileSync(suivi(base))) : { version: 0 };
  if (action === 'recuperer') { const d = await appel(); if (s.site && s.site !== d.site) sortir('Ce contenu appartient à un autre site.'); fs.copyFileSync(path.join(base, 'contenu.json'), path.join(base, 'contenu.avant.json')); fs.writeFileSync(path.join(base, 'contenu.json'), JSON.stringify(d.contenu, null, 2)); fs.writeFileSync(suivi(base), JSON.stringify({ site: d.site, version: d.version })); console.log(`Contenu de la version ${d.version} récupéré. L'ancien est dans contenu.avant.json.`); }
  else {
    const c = spawnSync(process.execPath, ['moteur/construire.mjs'], { cwd: base, encoding: 'utf8' }); process.stdout.write(c.stdout || ''); if (c.status) sortir((c.stderr || '') + 'Le site n’a pas été envoyé.');
    if (action === 'envoyer') {
      const brut = fs.readFileSync(path.join(base, 'contenu.json'), 'utf8'); if (/\[À COMPLÉTER|01 99 00|votre-site\.example/.test(brut) && !process.argv.includes('--essai')) sortir('Il reste des informations d’exemple. Complétez-les, ou ajoutez --essai pour un site d’entraînement.');
      const empreinte = crypto.createHash('sha256').update(['construire.mjs', 'visuels.mjs'].map(f => fs.readFileSync(path.join(base, 'moteur', f), 'utf8').replace(/\r\n/g, '\n')).join('')).digest('hex'), dist = path.join(base, 'dist');
      const d = await appel({ method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ base: s.version, contenu: brut, empreinte, fichiers: Object.fromEntries(lister(dist).map(f => [f, fs.readFileSync(path.join(dist, f)).toString('base64')])) }) }); fs.writeFileSync(suivi(base), JSON.stringify({ ...s, version: d.version })); console.log(`Version ${d.version} en ligne : ${d.adresse}`);
    }
  }
}
