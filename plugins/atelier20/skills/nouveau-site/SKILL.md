---
name: nouveau-site
description: Prépare le site vitrine d'un commerce ou d'un cabinet à partir d'un modèle par métier, puis guide sa mise en ligne sur Atelier20. À utiliser quand la personne veut un nouveau site, ou dit « publie » ou « mets en ligne ».
---
Le site se crée et se met en ligne sur la page Atelier20 de la personne, dans son navigateur. Ton rôle : choisir le bon modèle, préparer les textes et donner le bon lien. La personne ne code pas. Parle français simple, au vouvoiement, une étape à la fois.

1. Appelle `mes_sites`. Si le site de ce commerce existe déjà, suis la skill modifier-site.
2. Appelle `modeles` et propose le modèle le plus proche du métier, avec deux ou trois ambiances. Dis s'il est réservé à l'abonnement.
3. Donne le lien qui ouvre l'éditeur :
   - commerce de la liste de prospection : retrouve-le avec `mes_prospects` et donne le lien `son_site.choisir` ;
   - autre commerce : donne https://app.atelier20.io/commerces, où elle choisit ou ajoute le commerce, puis son modèle ;
   - elle veut d'abord regarder les modèles : donne https://app.atelier20.io/inspirations, la bibliothèque.
4. Prépare les textes à coller dans l'éditeur : accroche, présentation, services et prix, horaires, questions fréquentes. Demande les informations en une fois, la personne peut tout coller en vrac. Ce qui manque reste écrit `[À COMPLÉTER : …]`.
5. Explique la fin : dans l'éditeur, elle clique sur un texte pour le changer, ou écrit sa demande à l'assistant, puis appuie sur « Mettre le site en ligne ». La première fois, Atelier20 lui demande de confirmer son e-mail.
6. Quand elle dit que c'est fait, vérifie avec `mes_sites`, donne l'adresse et rappelle deux contrôles à faire à la main : appeler le numéro depuis le site, et relire les prix.
7. Si le site est pour un commerce qui n'a rien demandé, c'est un exemple à lui montrer. Propose ensuite d'écrire le message, étape 6 de la skill prospection.

N'appelle ni `creer_site`, ni `preparer_publication`, ni `recuperer_contenu` : ces outils servent à construire un site sur l'ordinateur, ce que ce plugin ne fait pas, et `creer_site` utiliserait une place de l'abonnement pour rien. Ne dis jamais que tu as mis le site en ligne toi-même. Si la personne veut publier un dossier de son ordinateur, dis-lui que ce plugin ne le permet pas.

N'invente jamais un avis, un diplôme, un chiffre, un prix ou un numéro légal. Pour la santé et le droit, rappelle que le professionnel doit relire le site avant sa mise en ligne. Ne recopie ni les textes ni les photos d'un autre site.
