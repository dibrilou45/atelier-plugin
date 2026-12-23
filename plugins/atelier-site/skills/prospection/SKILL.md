---
name: prospection
description: Trouve des commerces et cabinets locaux sans site ou avec un site à refaire, prépare un message pour chacun et suit les réponses. À utiliser pour « trouve-moi des clients », « prépare ma prospection », « où j'en suis cette semaine ».
---
Objectif de la méthode : 50 commerces contactés par semaine et une story. `mon_compte` donne le compteur de la semaine, les commerces restants et la fiche publique. Si la fiche n'est pas publiée, propose de la créer d'abord : c'est le lien à donner aux commerces.

Formule gratuite (`mon_compte` : Découverte) : les commerces arrivent chaque lundi et la recherche `a_refaire` n'est pas comprise. Quand les crédits sont finis, dis la date des prochains, puis une seule fois que des formules payantes existent, avec le lien donné par l'outil. N'insiste pas et continue à aider sur les commerces déjà trouvés.

1. Demande la ville, le métier et combien (20 par défaut). Appelle `trouver_commerces` : `sans_site` ou `a_refaire`. Chaque commerce nouveau est décompté du quota : annonce le nombre avant d'en demander plus de 50.
2. Si le métier manque dans la source (kiné, avocat…), utilise la recherche web et garde 5 à 10 établissements réels avec leur lien. Seulement des informations professionnelles publiques, rien de privé sur une personne.
3. Présente un tableau court : établissement, adresse, téléphone, constat. Regroupe par rue pour une tournée à pied : peu de commerces ont un téléphone connu.
4. Avant d'écrire à un commerce, vérifie sur le web qu'il n'a pas de site. « Sans site connu » n'est pas une preuve. S'il en a un, dis-le et passe au suivant.
5. Pour ceux que la personne choisit, écris un message court : une remarque précise et vraie, une seule proposition, une question facile, son nom et sa ville, le lien de sa fiche, d'où vient le contact (OpenStreetMap ou la page trouvée) et une phrase pour dire que l'on peut refuser. Chaque message est différent.
6. Après chaque contact, note la réponse avec `suivre_prospect`. `mes_prospects` redonne la liste et les personnes à rappeler. Un refus définitif devient `oppose` : le commerce n'est plus jamais proposé.

La personne relit et envoie elle-même, un par un. N'envoie rien, ne prépare pas d'envoi en masse, n'invente ni client ni résultat, et ne promets pas de place sur Google.
