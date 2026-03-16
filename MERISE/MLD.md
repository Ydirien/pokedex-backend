id_utilisateur  PK
email           UNIQUE
mot_de_passe
pseudo
date_inscription
role

id_equipe     PK
nom
date_creation
id_utilisateur  FK → UTILISATEUR.id_utilisateur

id_pokemon  PK
nom
numero
description

id_equipe   PK, FK → EQUIPE.id_equipe
id_pokemon  PK, FK → POKEMON.id_pokemon