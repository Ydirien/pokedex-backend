# Modèle Conceptuel de Données — Pokédex
## Entités
 ### Pokémon
- name
- hp
- atk
- def
- atk_spe
- def_spe
- speed

###  Type

- name
- color

### Team

- name
- description
  
### User

- username
- password
- role

## Associations

### Pokémon — Type
- Nom de l’association : possède
- Description : un Pokémon possède plusieurs types, et un type regroupe plusieurs Pokémons
- Cardinalités :
- Pokémon (1,N) — possède — (1,N) Type

### Team — Pokémon
- Nom de l’association : contient
- Description : une équipe contient plusieurs Pokémons, et un Pokémon peut appartenir à plusieurs équipes
- Cardinalités :
- Team (1,N) — contient — (1,N) Pokémon

### User — Team
- Nom de l’association : possède
- Description : un utilisateur possède plusieurs équipes, mais une équipe appartient à un seul utilisateur
- Cardinalités :
- User (1,1) — possède — (0,N) Team


[User] 1,1 ---- possède ---- 0,N [Team]

[Team] 1,N ---- contient ---- 1,N [Pokemon]

[Pokemon] 1,N ---- possède ---- 1,N [Type]