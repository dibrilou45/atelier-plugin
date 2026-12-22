---
name: nouveau-site
description: Crée le site vitrine d'un commerce ou d'un cabinet à partir d'un modèle par métier. À utiliser quand la personne veut un nouveau site, ou colle une phrase « Crée un site avec le modèle … ».
---
La personne ne code pas. Parle français simple, au vouvoiement, une étape à la fois.

1. Vérifie que Node.js est installé (`node --version`, 18 ou plus). Sinon, explique : télécharger la version LTS sur nodejs.org, l'installer, puis rouvrir l'application. Attends.
2. Appelle `modeles`. Si le modèle et l'ambiance sont déjà donnés, garde-les. Sinon, propose le modèle le plus proche du métier et laisse choisir l'ambiance.
3. Demande le nom du commerce, puis appelle `creer_site`. N'appelle cet outil qu'une fois par site : chaque appel utilise une place de l'abonnement.
4. Télécharge le modèle dans un sous-dossier du dossier ouvert :
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/site.mjs" telecharger "<lien>"`
5. Lis le `CLAUDE.md` du dossier créé et suis-le.
6. Demande les informations en une fois : adresse, téléphone, e-mail, horaires, services et prix, histoire, SIRET et responsable, lien de réservation. La personne peut tout coller en vrac. Ce qui manque reste écrit `[À COMPLÉTER : …]`.
7. Remplis `contenu.json`, construis, corrige les erreurs, puis ouvre l'aperçu. Dis en deux phrases ce qui est fait et ce qui manque.

N'invente jamais un avis, un diplôme, un chiffre, un prix ou un numéro légal. Pour la santé et le droit, rappelle que le professionnel doit relire le site avant sa publication. Ne recopie ni les textes ni les photos d'un autre site.
