# MDC

- MDC de la version attendu du projet
  
## Entité

### UTILISATEUR

- (id_utilisateur)
- email
- mot_de_passe
- pseudo
- date_inscription
- rôle

### EQUIPE

- (id_equipe)
- nom
- date_creation

### POKEMON

- (id_pokemon)
- nom
- numero
- description


## Association & cardinalité


UTILISATEUR (1,N) —POSSEDER — (0,N) EQUIPE

EQUIPE (1,N) —POSSEDER — (1,N) POKEMON
