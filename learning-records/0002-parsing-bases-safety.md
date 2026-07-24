# Le 10 dans parseInt est une mesure de sécurité

L'utilisateur a correctement compris que le 10 dans `parseInt("24", 10)` est un paramètre de base qui dit "traite en base 10 (décimale)". C'est une habitude de bonne pratique pour éviter les comportements anciens des navigateurs, pas une nécessité fonctionnelle dans les navigateurs modernes.

Implications : l'utilisateur est capable de lire des fonctions avec des arguments optionnels et de comprendre leur rôle même quand ils ne changent pas le résultat.
