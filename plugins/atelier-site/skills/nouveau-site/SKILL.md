---
name: nouveau-site
description: Crée le site vitrine d'un commerce ou d'un cabinet à partir d'un modèle par métier. À utiliser quand la personne veut un nouveau site, ou colle une phrase « Crée un site avec le modèle … » ou « Crée le site de … (prospect 12) ».
---
La personne ne code pas. Parle français simple, au vouvoiement, une étape à la fois.

1. Vérifie que Node.js est installé (`node --version`, 18 ou plus). Sinon, explique : télécharger la version LTS sur nodejs.org, l'installer, puis rouvrir l'application. Attends.
2. Appelle `modeles`. Si le modèle et l'ambiance sont déjà donnés, garde-les. Sinon, propose le modèle le plus proche du métier et laisse choisir l'ambiance.
3. Si la phrase cite un prospect, appelle `mes_prospects` avec son `id` : tu as le nom, l'adresse, la ville, le téléphone et l'e-mail. Ne les redemande pas. Sinon, demande le nom du commerce. Si le site de ce commerce existe déjà, suis la skill modifier-site. Sinon, appelle `creer_site`, avec `prospect` si la phrase en cite un. N'appelle cet outil qu'une fois par site : chaque appel utilise une place de l'abonnement.
4. Télécharge le modèle dans un sous-dossier du dossier ouvert :
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/site.mjs" telecharger "<lien>"`
5. Lis le `CLAUDE.md` du dossier créé et suis-le.
6. Pour un prospect qui n'a encore rien demandé, le site est un exemple à lui montrer : remplis le nom, l'adresse, la ville et le téléphone connus, garde les textes du modèle, et dis à la personne que les horaires, les prix et les textes sont des exemples. Passe à l'étape 7. Pour un client, demande les informations en une fois : adresse, téléphone, e-mail, horaires, services et prix, histoire, SIRET et responsable, lien de réservation. La personne peut tout coller en vrac. Ce qui manque reste écrit `[À COMPLÉTER : …]`.
7. Remplis `contenu.json`, construis, corrige les erreurs, puis ouvre l'aperçu. Dis en deux phrases ce qui est fait et ce qui manque.
8. Pour un prospect, propose la suite : mettre le site en ligne avec la skill publier (`--essai`, car des informations sont des exemples), puis écrire au commerce avec le lien, étape 7 de la skill prospection.

N'invente jamais un avis, un diplôme, un chiffre, un prix ou un numéro légal. Pour la santé et le droit, rappelle que le professionnel doit relire le site avant sa publication. Ne recopie ni les textes ni les photos d'un autre site.
