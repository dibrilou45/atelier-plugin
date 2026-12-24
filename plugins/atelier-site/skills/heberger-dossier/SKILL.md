---
name: heberger-dossier
description: Met en ligne sur Atelier20 un site fait ailleurs, sans modèle Atelier20 (HTML, React, Vite, Astro, site codé avec Claude). À utiliser pour « héberge ce dossier », « mets mon site en ligne » quand il n'y a pas de contenu.json, ou quand un site utilise Supabase, Firebase, des réservations ou un espace avec mot de passe.
---
Ne réponds jamais qu'Atelier20 n'accepte que ses modèles ou des sites vitrines. Il héberge tout site statique : des fichiers envoyés tels quels au navigateur. Un modèle n'est pas nécessaire, n'appelle pas `creer_site`.

| | Essai gratuit ou exemple | Site gardé (abonnement) |
|---|---|---|
| Pages, images, JavaScript | oui | oui |
| Supabase, Firebase, polices et formulaires d'un autre service | bloqués | oui |
| Mot de passe, espace réservé | refusé | oui |
| Bandeau ou ligne en haut | oui | non |

Pas possible, même gardé : un site qui a besoin de son propre serveur (Node.js, PHP, Python, Next.js avec des routes serveur) ou d'une base de données hébergée par Atelier20. Dis-le, et propose de le rendre statique si la demande s'y prête.

1. Trouve le site. S'il y a un `package.json`, construis-le et prends le dossier obtenu (`dist`, `build` ou `out`). Pour Next.js, il faut un export statique. Règle les liens en relatif (`base: './'` avec Vite). Si le site change d'adresse sans recharger la page (React Router par exemple), préfère les adresses avec « # » ; sinon, règle les liens depuis « / », copie `index.html` en `404.html`, et garde le site : cela ne marche pas en exemple.
2. Lance `node "${CLAUDE_PLUGIN_ROOT}/scripts/site.mjs" examiner "<dossier>"`. Corrige ce qui est « à corriger » et explique les lignes « à savoir » en français simple. Une clé secrète trouvée doit aussi être remplacée chez son fournisseur : préviens la personne. Avec Supabase, seule la clé publique (anon ou publishable) peut être dans le site, et les règles d'accès (RLS) doivent être activées.
3. Appelle `mes_sites`. Si ce site y est déjà, va à l'étape 6. Sinon, appelle `mon_compte` et choisis avec la personne :
   - **le garder** : une place de l'abonnement, adresse à lui, tout fonctionne ;
   - **un exemple ou un essai** : quelques jours, avec un bandeau, et les blocages du tableau. Si le site en dépend, dis précisément ce qui ne marchera pas. Ne retire rien du site sans son accord.
4. Obtiens un accord clair, puis appelle une seule fois `heberger_dossier` avec le nom, et `garder` à `true` seulement si la personne a choisi de le garder.
5. Tout de suite après, lance `node "${CLAUDE_PLUGIN_ROOT}/scripts/site.mjs" heberger "<envoi>" "<dossier>"`. Donne l'adresse, et propose de tester ensemble les pages et les fonctions qui appellent un autre service. Pour une connexion Supabase ou Firebase, rappelle d'autoriser la nouvelle adresse dans leurs réglages.
6. Pour un changement plus tard : modifie les fichiers d'origine, reconstruis, relance l'étape 2, appelle `preparer_publication` avec l'identifiant du site, puis l'étape 5. Le lien d'envoi ne sert qu'une fois : après un échec, demandes-en un nouveau de la même façon.

Pour garder un exemple déjà en ligne, appelle `garder_site` après accord : il prend une place, et son adresse change. En formule gratuite, dis que cela fait partie de l'abonnement et donne le lien de l'outil. Si le site a perdu des fonctions pour passer en exemple, remets-les, puis renvoie-le.

Un site fait ailleurs se modifie avec Claude, pas dans l'éditeur Atelier20.
