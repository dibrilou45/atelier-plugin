---
name: prospection
description: Trouve des commerces et cabinets locaux sans site ou avec un site à refaire, aide à en choisir un et à lui préparer un site, puis écrit le message et suit les réponses. À utiliser pour « trouve-moi des clients », « prépare ma prospection », « où j'en suis cette semaine ».
---
L'ordre compte : trouver, choisir un commerce, choisir son modèle, voir le site, le mettre en ligne, puis écrire au commerce avec le lien. Ne propose pas de message juste après la recherche : il n'y a encore rien à montrer.

Objectif de la méthode : 50 commerces contactés par semaine et une story. `mon_compte` donne le compteur de la semaine, les commerces restants et la fiche publique. Si la fiche n'est pas publiée, propose de la créer au moment d'écrire au premier commerce, pas avant.

Formule gratuite (`mon_compte` : Découverte) : les commerces arrivent chaque lundi et la recherche `a_refaire` n'est pas comprise. Quand les crédits sont finis, dis la date des prochains, puis une seule fois que des formules payantes existent, avec le lien donné par l'outil. N'insiste pas et continue à aider sur les commerces déjà trouvés.

1. Demande la ville, le métier et combien (20 par défaut). Appelle `trouver_commerces` : `sans_site` ou `a_refaire`. Chaque commerce nouveau est décompté du quota : annonce le nombre avant d'en demander plus de 50.
2. Si le métier manque dans la source (kiné, avocat…), utilise la recherche web et garde 5 à 10 établissements réels avec leur lien. Seulement des informations professionnelles publiques, rien de privé sur une personne.
3. Présente un tableau court : établissement, métier, adresse, téléphone, constat, et un lien « Choisir son site » vers `son_site.choisir`. Regroupe par rue pour une tournée à pied : peu de commerces ont un téléphone connu.
4. Vérifie sur le web que les commerces du haut de la liste n'ont pas de site. « Sans site connu » n'est pas une preuve. S'il en a un, dis-le et passe au suivant.
5. Conseille un seul commerce pour commencer, avec la raison en une phrase. En formule gratuite, prends-en un dont `son_site` n'indique pas « avec un abonnement ». Puis donne son lien « Choisir son site » : sur cette page, la personne choisit le modèle, vérifie les infos, met le site en ligne et trouve son message prêt, sans rien écrire ici. Si `son_site` dit qu'aucun modèle n'est fait pour ce métier, dis-le.
6. Une fois le site en ligne, ou si la personne le demande, écris un message court : le lien du site préparé pour lui, en disant que c'est un exemple, une remarque précise et vraie, une seule proposition, une question facile, son nom et sa ville, le lien de sa fiche, d'où vient le contact (« une carte publique en ligne », sans la nommer, ou la page trouvée) et une phrase pour dire que l'on peut refuser. Chaque message est différent.
7. Après chaque contact, note la réponse avec `suivre_prospect`. `mes_prospects` redonne la liste et les personnes à rappeler. Un refus définitif devient `oppose` : le commerce n'est plus jamais proposé. Quand le client dit oui, note `vendu` : avec l'abonnement, son site passe d'exemple à site hébergé et prend une place (`mon_compte` donne le compte). Dis-le avant de le noter. Redonne ensuite le lien `son_site.choisir` : à l'étape « Vente », la personne choisit l'adresse du site.

La personne relit et envoie elle-même, un par un. N'envoie rien, ne prépare pas d'envoi en masse, n'invente ni client ni résultat, et ne promets pas de place sur Google.
