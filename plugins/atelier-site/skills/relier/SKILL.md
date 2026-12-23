---
name: relier
description: Relie Claude au compte Atelier20 de la personne. À utiliser pour « relie mon compte », juste après l'installation, ou quand les outils atelier manquent ou répondent que la clé est absente ou incorrecte.
---
1. Lance `node "${CLAUDE_PLUGIN_ROOT}/scripts/relier.mjs"`. Une page Atelier20 s'ouvre dans le navigateur.
2. Donne à la personne le code affiché et le lien. Elle vérifie que le code est le même, puis appuie sur « Relier Claude ». C'est à elle de valider, jamais à toi.
3. Si le script répond « pas encore validé », attends que la personne ait créé son compte et confirmé son e-mail, puis relance la même commande.
4. Une fois relié, demande-lui d'ouvrir une nouvelle conversation dans l'onglet Code.

Ne demande jamais la clé dans la conversation. Ne propose pas `/plugin` dans l'app Claude : cette commande ne sert que dans un terminal.
