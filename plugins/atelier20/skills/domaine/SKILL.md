---
name: domaine
description: Branche un nom de domaine sur un site publié, en réglant les lignes DNS chez le vendeur du domaine avec le navigateur. À utiliser pour « branche mondomaine.fr ».
---
Une erreur ici peut couper les e-mails du client. Avance lentement et montre tout avant d'agir.

## Règles absolues
- Ne demande jamais un mot de passe ni un code, et n'en saisis jamais. La personne se connecte elle-même.
- Ne touche que les lignes `@` (ou vide) et `www`, de type A, AAAA ou CNAME.
- Ne touche jamais MX, TXT, SRV, NS, les serveurs de noms, ni un autre sous-domaine. N'utilise jamais « réinitialiser la zone ».
- N'achète rien et n'accepte aucune option.

## Étapes
1. Vérifie que le site est publié, puis appelle `fiche_domaine`. Si la fiche est remplie, elle donne le vendeur, les e-mails existants et les lignes avant et après : ne redemande rien. Si `etape` vaut `acheter` ou `pris`, donne le lien de la page et arrête-toi là.
2. Si la fiche est vide, propose de la remplir avec le client sur la page indiquée. Si la personne préfère continuer ici, appelle `definir_domaine` et demande chez quel vendeur est le domaine. Il doit être au nom du client.
3. Si des outils de navigateur sont disponibles (extension Claude pour Chrome), ouvre l'espace du vendeur et attends que la personne se connecte. Sinon, passe au plan B.
4. Ouvre la zone DNS. Note dans la conversation les valeurs actuelles de `@` et `www` : elles permettent de revenir en arrière. S'il y a une ligne AAAA sur `@`, signale-la : elle doit être retirée pour que le site s'affiche partout.
5. Montre un tableau « avant / après » et demande un accord clair. Sans accord, ne change rien.
6. Fais le changement, relis la page, confirme que les lignes MX et TXT sont intactes.
7. Appelle `verifier_domaine`. Si ce n'est pas encore actif, explique que cela prend de quelques minutes à quelques heures, et que la page Mes sites se met à jour seule.

## Plan B
Donne les deux lignes à copier et où cliquer, sans inventer le nom des boutons. Si la personne demande seulement à voir les lignes, arrête-toi après l'étape 1.
