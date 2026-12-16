# Button

`Button` est le composant générique d’action d’Alora. Il réutilise le composant `Text` et les tokens du thème pour la typographie, les couleurs, les espacements et les arrondis. L’appelant ne peut pas choisir librement les couleurs.

## API TypeScript

```ts
import type {
  PressableProps,
  StyleProp,
  ViewStyle,
} from "react-native";

type ButtonVariant = "primary" | "secondary" | "tertiary";
type ButtonSize = "small" | "medium";

type ButtonIconName =
  | "arrowRight"
  | "check"
  | "plus"
  | "x"
  | "bookOpen"
  | "headphones"
  | "volume2"
  | "refreshCw"
  | "chevronRight"
  | "play";

type ButtonLayoutStyle = Pick<
  ViewStyle,
  | "margin"
  | "marginBottom"
  | "marginEnd"
  | "marginHorizontal"
  | "marginLeft"
  | "marginRight"
  | "marginStart"
  | "marginTop"
  | "marginVertical"
  | "width"
  | "alignSelf"
>;

type ButtonAccessibilityProps = Pick<
  PressableProps,
  | "accessible"
  | "accessibilityHint"
  | "accessibilityState"
  | "accessibilityLiveRegion"
  | "accessibilityLanguage"
  | "accessibilityElementsHidden"
  | "accessibilityViewIsModal"
  | "accessibilityIgnoresInvertColors"
  | "nativeID"
  | "id"
  | "onLayout"
>;

interface ButtonProps extends ButtonAccessibilityProps {
  children: string;
  onPress: NonNullable<PressableProps["onPress"]>;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  icon?: ButtonIconName;
  iconPosition?: "left" | "right";
  loading?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
  testID?: string;
  style?: StyleProp<ButtonLayoutStyle>;
}
```

Le rôle d’accessibilité est toujours `button`. Le composant accepte uniquement la sélection de propriétés natives indiquée ci-dessus, plutôt que toute l’API de `Pressable`.

`ButtonLayoutStyle` limite les styles personnalisés au niveau TypeScript : marges, largeur et alignement. Il n’y a pas de filtrage à l’exécution; une variable déjà élargie à `ViewStyle` peut contourner la restriction. Gardez les styles ponctuels aux ajustements de disposition. Quand `fullWidth` est vrai, il prend priorité sur `style.width`.

## Variantes et tailles

| Variante | État normal | État pressed | Désactivé / loading |
| --- | --- | --- | --- |
| `primary` | Fond `accent`, texte inverse | Fond `textPrimary`, texte inverse | Fond `surface`, texte secondaire |
| `secondary` | Fond `accentSubtle`, texte principal | Fond `surface`, texte principal | Fond `surface`, texte secondaire |
| `tertiary` | Fond transparent, texte `accent` | Fond `accentSubtle`, texte `accent` | Fond opaque `background`, texte secondaire |

`medium` est la taille par défaut et possède une hauteur visuelle minimale de 48 px. `small` a une hauteur visuelle minimale de 40 px. Les deux tailles réservent une zone interactive d’au moins 48 × 48 px. Le texte peut revenir à la ligne et augmenter la hauteur visuelle lorsque la largeur disponible est contrainte.

## Icônes

Seuls les dix noms de `ButtonIconName` sont autorisés. Les icônes font 16 px en `small` et 20 px en `medium`; l’espacement avec le texte utilise le token `spacing.sm`. `iconPosition` vaut `left` par défaut.

## Accessibilité et états

- Sans `accessibilityLabel`, le texte de `children` sert de nom accessible. Fournissez un libellé si le texte visible ne décrit pas suffisamment l’action.
- `accessibilityState` est fusionné avec les états internes `disabled` et `busy`. Un bouton désactivé ou en chargement ne peut pas être activé.
- Sur le Web, l’état loading est aussi exposé avec `aria-busy`.
- Le focus clavier affiche un indicateur sans déplacer le bouton. Une activation au pointeur le masque; iOS et Android conservent leur comportement natif.
- Le parent contrôle `loading`. Le texte reste visible et l’indicateur remplace l’icône existante. Sans icône initiale, l’indicateur apparaît à gauche. Reliez cet état à l’opération réellement en cours.
- `disabled` indique une action indisponible; ne l’utilisez pas à la place du retour de chargement.

## Exemples

```tsx
<Button
  variant="primary"
  size="medium"
  fullWidth
  icon="arrowRight"
  iconPosition="right"
  loading={isLoading}
  onPress={handleContinue}
>
  Continuer
</Button>

<Button variant="secondary" size="small" onPress={handleListen}>
  Écouter la phrase
</Button>
```
