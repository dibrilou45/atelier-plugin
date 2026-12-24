# Atelier20, le plugin Claude Code pour publier et vendre des sites

Trois choses, en parlant à Claude :

- **Mettre en ligne** un site vitrine en une phrase : hébergement, HTTPS, nom de domaine, retour en arrière.
- **Héberger un site déjà fait** : dites « Héberge ce dossier ». Accepté si le site est statique (HTML, ou React, Vite, Astro une fois construits).
- **Trouver des clients** : des commerces en France sans site connu ou avec un site à refaire, avec un message prêt pour chacun.

**Dans l'app Claude (Mac ou Windows)**, ouvrez l'onglet Code, choisissez **Local** sous la zone de texte (pas Cloud), et collez ce texte :

```
Installe le plugin Atelier20 et relie-le à mon compte. Lance ces deux commandes, l'une après l'autre :
"$CLAUDE_CODE_EXECPATH" plugin install atelier-site --marketplace dibrilou45/atelier-plugin
node ~/.claude/plugins/marketplaces/atelier/plugins/atelier-site/scripts/relier.mjs
La deuxième ouvre une page dans mon navigateur, où je valide moi-même.
```

Le plugin ne marche ni dans l'onglet Chat, ni dans une session cloud.

**Dans un terminal**, tapez ceci dans Claude Code (2.1.292 ou plus récent) :

```
/plugin install atelier-site --marketplace dibrilou45/atelier-plugin
```

1. Créez un compte gratuit sur [atelier20.io](https://atelier20.io/?de=github), sans carte bancaire. Dans l'app, la page s'ouvre toute seule.
2. Dans l'app, appuyez sur « Relier Claude ». Dans un terminal, créez une clé dans **Mon compte** et donnez-la quand elle est demandée.
3. Dites « Publie ce site » ou « Trouve 10 restaurants sans site à Paris 13 ».

Il faut un abonnement Claude payant, Claude Code 2.1.292 ou plus récent et Node.js 18 ou plus. La commande `/plugin` se tape dans un terminal : dans l'app, collez le texte ci-dessus. Les formules et leurs limites sont sur [la page des prix](https://atelier20.io/#offres).

Agents : tout est résumé dans [llms.txt](https://atelier20.io/llms.txt).

## Ce que le plugin lance et envoie

- `scripts/site.mjs` : télécharge un modèle dans un nouveau dossier, vérifie et construit le site sur votre ordinateur, puis envoie le site construit à app.atelier20.io quand vous demandez de publier. Pour un site fait ailleurs, il lit le dossier que vous indiquez, cherche les clés secrètes oubliées, et envoie ses fichiers quand vous dites oui.
- `scripts/relier.mjs` : ouvre une page de votre navigateur, attend que vous validiez, puis enregistre votre clé dans le coffre de Claude Code avec `claude plugin configure`. La clé n'est jamais affichée. Un fichier temporaire est gardé dans `~/.claude/atelier20` pendant l'attente, puis supprimé.
- Le serveur app.atelier20.io reçoit votre clé, vos recherches (ville, métier), vos notes de prospection et vos demandes d'aide. Rien n'est envoyé ailleurs. [Politique de confidentialité](https://app.atelier20.io/confidentialite).
- Pas de hook, pas de paquet à télécharger, aucun message envoyé à votre place.

## English

A Claude Code plugin that deploys small business websites to managed hosting and finds French local businesses with no known website. Free plan available. Interface in French. Its two Node scripts only talk to app.atelier20.io: one downloads a template and uploads the site or static folder you asked to publish, the other links your account after you approve it in your browser and stores the key through `claude plugin configure`. No hooks, no package installs, no messages sent for you.

Service indépendant de Twenty Consultancy, non affilié à Anthropic. Données des commerces : © les contributeurs d'OpenStreetMap.
