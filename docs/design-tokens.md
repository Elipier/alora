# Design tokens

Alora utilise une identité inspirée du carnet d'artiste méditerranéen :
ivoire, teal profond, ambre, sauge, terre cuite et ocre.

## Palette

| Rôle | Valeur |
| --- | --- |
| Fond | `#FBF7EC` |
| Surface | `#FFFDF7` |
| Texte principal | `#1F2D2D` |
| Texte secondaire | `#5F6D69` |
| Accent | `#174C4F` |
| Bordure | `#D8D1C1` |
| Succès | `#347A5B` |
| Attention | `#B06A1B` |
| Erreur | `#A33C32` |

Les deux variantes sont disponibles via `lightColors` et `darkColors` dans
`src/theme/tokens.ts`. `getThemeColors(colorScheme)` et le hook
`useThemeColors()` permettent aux composants React Native de récupérer les
rôles adaptés au mode système actif.

## Mode sombre

| Rôle | Valeur sombre |
| --- | --- |
| Fond | `#102C2F` |
| Surface | `#173A3D` |
| Surface élevée | `#1E4648` |
| Texte principal | `#F7F1E3` |
| Texte secondaire | `#C1CDBF` |
| Accent | `#D9A441` |
| Bordure | `#3F5A58` |
| Erreur | `#F09A8F` |

Les composants React Native doivent utiliser les rôles de `src/theme/tokens.ts`,
pas les valeurs hexadécimales brutes.

## Typographie

- `Noto Sans` : police unique pour les titres, le contenu, les formulaires et les textes secondaires.

L'échelle mobile va de 12 à 32 px, avec des hauteurs de ligne dédiées.

## Espacements et rayons

Les espacements sont définis sur une échelle de 4 à 40 px.
Les rayons vont de 4 à 24 px, avec une valeur pill complète pour les badges.

## Élévation

Les niveaux `none`, `sm`, `md` et `lg` utilisent les ombres React Native natives
(`shadowColor`, `shadowOffset`, `shadowOpacity`, `shadowRadius`) et
`elevation` sur Android.
