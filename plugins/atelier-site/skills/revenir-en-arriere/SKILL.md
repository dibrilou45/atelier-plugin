---
name: revenir-en-arriere
description: Remet en ligne une version précédente d'un site. À utiliser quand une publication a cassé quelque chose ou que le client préférait avant.
---
1. Identifie le site avec `.site.json` ou `mes_sites`, puis appelle `versions`.
2. Dis quelle version est en ligne et laquelle tu proposes, avec sa date. Demande confirmation.
3. Appelle `revenir_en_arriere` et donne l'adresse.
4. Précise que le dossier sur l'ordinateur n'a pas changé. Propose `recuperer_contenu` pour le remettre au même état, sinon l'erreur reviendra à la prochaine publication.
