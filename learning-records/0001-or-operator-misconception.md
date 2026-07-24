# Confusion sur l'opérateur OU (||) en JavaScript

L'utilisateur pensait que `false || true` donnait `false`. Il confondait l'opérateur OU (`||`) avec quelque chose qui exigerait les deux conditions vraies. Il a maintenant compris que `||` signifie "au moins l'un des deux est vrai" — le résultat est vrai dès qu'au moins une condition est vraie.

Implications : les prochaines leçons peuvent utiliser `||` librement sans craindre cette confusion. L'opérateur ET (`&&`) n'a pas encore été couvert — à introduire avec la même analogie (double verrou vs porte ouverte).
