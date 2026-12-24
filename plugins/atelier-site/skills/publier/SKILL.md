---
name: publier
description: Vérifie puis met en ligne le site du dossier ouvert. À utiliser pour « publie », « mets en ligne », ou « prépare la publication ».
---
S'il n'y a pas de `contenu.json` dans le dossier, le site n'a pas été fait avec un modèle Atelier20. Il peut quand même être mis en ligne : suis la skill heberger-dossier.

1. Lance `node "${CLAUDE_PLUGIN_ROOT}/scripts/site.mjs" verifier`. S'il y a des erreurs, corrige-les.
2. Liste en français simple ce qui n'est pas prêt : informations manquantes, téléphone d'exemple, image trop lourde, mentions légales. Demande les vraies valeurs.
3. Si la personne voulait seulement préparer, arrête-toi là. Sinon, dis quel site part en ligne et obtiens son accord si elle ne vient pas de le donner.
4. Trouve l'identifiant dans `.site.json`, appelle `preparer_publication`, puis tout de suite :
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/site.mjs" envoyer "<lien>"`
   Pour un site d'entraînement avec des informations d'exemple, demande confirmation, puis ajoute `--essai` à la fin.
5. Si le site a été préparé pour un prospect, propose d'écrire maintenant le message au commerce avec ce lien (skill prospection, étape 7).
6. Donne l'adresse et rappelle les deux vérifications à faire à la main : appeler le numéro depuis le site, et relire les prix.

Si l'envoi répond que le site a été modifié par l'équipe ou sur Atelier20, suis l'étape 2 de la skill modifier-site. Le lien d'envoi ne sert qu'une fois : en cas d'échec, corrige puis demande-en un nouveau.
