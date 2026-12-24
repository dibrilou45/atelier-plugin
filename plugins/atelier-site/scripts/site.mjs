#!/usr/bin/env node
// Télécharge un modèle, récupère un contenu, envoie le site construit, ou héberge un dossier fait ailleurs. Les liens reçus ne servent qu'une fois.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { spawnSync } from 'node:child_process';
const [action, lien, dir] = process.argv.slice(2).filter(x => !x.startsWith('--')), sortir = m => { console.error(m); process.exit(1); };
const lister = (d, b = '') => fs.readdirSync(path.join(d, b), { withFileTypes: true }).flatMap(x => x.name.startsWith('.') ? [] : x.isDirectory() ? lister(d, path.posix.join(b, x.name)) : [path.posix.join(b, x.name)]);
const appel = async (o = {}) => { let r; try { r = await fetch(lien, o); } catch { sortir('Connexion impossible. Vérifiez Internet, puis réessayez.'); } const t = await r.text(); if (!r.ok) sortir(t); return JSON.parse(t); };
const suivi = d => path.join(d, '.site.json');
// Un site fait ailleurs : on lit seulement, on n'envoie que des fichiers prêts à servir. bloquant arrête l'envoi, alertes prévient.
const TYPES = /\.(html|css|js|mjs|svg|png|jpe?g|webp|avif|gif|ico|woff2?|ttf|otf|txt|xml|json|webmanifest|pdf|mp4|webm|mp3|wasm)$/i, SECRET = /sk_live_\w{10}|sk-ant-[\w-]{10}|sb_secret_\w{10}|-----BEGIN [A-Z ]*PRIVATE KEY/;
const secret = t => SECRET.test(t) || (t.match(/eyJ[\w-]+\.eyJ[\w-]+\.[\w-]+/g) || []).some(j => { try { return JSON.parse(Buffer.from(j.split('.')[1], 'base64url')).role === 'service_role'; } catch { return false; } });
const examiner = base => {
  const bloquant = [], alertes = [], dit = (L, m, f) => f.length && L.push(`${m} : ${f.slice(0, 8).join(', ')}${f.length > 8 ? ` et ${f.length - 8} autres` : ''}`), index = fs.existsSync(path.join(base, 'index.html'));
  if (['package.json', 'node_modules', 'composer.json', 'requirements.txt'].some(f => fs.existsSync(path.join(base, f)))) { bloquant.push('Ce dossier est un projet à construire, pas un site prêt. Construisez-le, puis donnez le dossier obtenu (souvent dist, build ou out).'); return { bloquant, alertes, L: [] }; }
  if (!index) bloquant.push('Il manque index.html à la racine du dossier.');
  const tout = lister(base).filter(f => !/(\.map|\.md|(^|\/)(Thumbs\.db|desktop\.ini))$/i.test(f)), L = tout.filter(f => TYPES.test(f)), texte = L.filter(f => /\.(html|css|m?js|json|txt|xml|svg)$/i.test(f)).map(f => [f, fs.readFileSync(path.join(base, f), 'utf8')]), ou = x => texte.filter(([f, t]) => x(t, f)).map(([f]) => f);
  dit(bloquant, 'Fichiers refusés (type non accepté, ou site qui a besoin d’un serveur)', tout.filter(f => !TYPES.test(f)));
  dit(bloquant, 'Noms à changer, sans accent ni caractère spécial', L.filter(f => !/^(?:[\w-][\w. -]*\/)*[\w-][\w. -]*$/.test(f) || f.includes('..') || f.length > 180));
  dit(bloquant, 'Clé secrète visible par tous, à retirer et à remplacer chez son fournisseur', ou(secret));
  if (L.length > 400) bloquant.push(`${L.length} fichiers, pour 400 au maximum.`);
  const poids = L.reduce((a, f) => a + fs.statSync(path.join(base, f)).size, 0) / 1e6; if (poids > 40) bloquant.push(`${poids.toFixed(0)} Mo, pour 40 au maximum. Réduisez les images et les vidéos.`); else if (poids > 14) alertes.push(`${poids.toFixed(0)} Mo : trop lourd pour un essai ou un exemple (14 Mo), accepté pour un site gardé.`);
  dit(alertes, 'Demande un mot de passe ou une carte : refusé à l’essai et en exemple, possible sur un site gardé', ou((t, f) => /\.(html|js)$/i.test(f) && /type\s*=\s*\\?["']?password|autocomplete\s*=\s*\\?["']?cc-/i.test(t)));
  dit(alertes, 'Appelle peut-être un autre service (base de données, polices, scripts, cartes) : bloqué à l’essai et en exemple, possible sur un site gardé', ou((t, f) => /\.html$/i.test(f) ? /<(?:script|link|img|iframe|form)\b[^>]*(?:src|href|action)\s*=\s*["']?(?:https?:)?\/\//i.test(t) || /supabase|firebase|\bfetch\(/i.test(t) : /\.css$/i.test(f) ? /(?:url\(|@import)\s*["']?(?:https?:)?\/\//i.test(t) : /\.m?js$/i.test(f) && /supabase|firebase|\bfetch\(|XMLHttpRequest|WebSocket\(/i.test(t)));
  dit(alertes, 'Liens qui commencent par « / » : cassés à l’essai et en exemple, corrects sur un site gardé. Préférez des liens relatifs', ou((t, f) => /\.html$/i.test(f) && /(?:src|href)\s*=\s*["']\/(?!\/)/i.test(t) || /\.css$/i.test(f) && /url\(\s*["']?\/(?!\/)/i.test(t)));
  return { bloquant, alertes, L };
};
if (action === 'examiner' || action === 'heberger') {
  const lieu = action === 'examiner' ? lien : dir; if (!lieu || (action === 'heberger' && !/^https?:\/\//.test(lien))) sortir('Usage : site.mjs examiner <dossier>  ou  site.mjs heberger <lien> <dossier>');
  const base = path.resolve(lieu); if (!fs.existsSync(base) || !fs.statSync(base).isDirectory()) sortir(`Dossier introuvable : ${base}`);
  const { bloquant, alertes, L } = examiner(base); if (action === 'examiner') alertes.forEach(x => console.log('À savoir : ' + x)); if (bloquant.length) sortir(bloquant.map(x => 'À corriger : ' + x).join('\n') + '\nRien n’a été envoyé.');
  if (action === 'examiner') { console.log(`Prêt à héberger : ${L.length} fichiers dans ${base}`); process.exit(0); }
  const d = await appel({ method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ base: 0, fichiers: Object.fromEntries(L.map(f => [f, fs.readFileSync(path.join(base, f)).toString('base64')])) }) }); console.log(`Version ${d.version} en ligne : ${d.adresse}`); process.exit(0);
}
if (!['telecharger', 'recuperer', 'envoyer', 'verifier'].includes(action) || (action !== 'verifier' && !/^https?:\/\//.test(lien || ''))) sortir('Usage : site.mjs telecharger|recuperer|envoyer <lien> [dossier]  ou  site.mjs verifier [dossier]  ou  site.mjs examiner <dossier>  ou  site.mjs heberger <lien> <dossier>');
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
