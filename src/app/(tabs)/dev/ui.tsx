import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button, {
  type ButtonSize,
  type ButtonVariant,
} from "../../../components/ui/Button";
import Surface from "../../../components/ui/Surface";
import Text, { type TextVariant } from "../../../components/ui/Text";
import {
  radii,
  spacing,
  textColorRoles,
  type TextColorRole,
} from "../../../theme/tokens";
import { useThemeColors } from "../../../theme/useThemeColors";

const variants: TextVariant[] = [
  "heading",
  "subheading",
  "body",
  "caption",
  "label",
];
const colorRoles: TextColorRole[] = Object.values(textColorRoles);

const sampleParagraph =
  "Alora vous aide à apprendre des phrases utiles, à votre rythme et dans des situations de la vie quotidienne. Revenez pratiquer un peu chaque jour.";

export default function UIDemoScreen(): React.JSX.Element {
  const [demoLoading, setDemoLoading] = useState(false);
  const themeColors = useThemeColors();
  const sectionStyle = [
    styles.section,
    { backgroundColor: themeColors.surface },
  ];

  const buttonVariants: ButtonVariant[] = [
    "primary",
    "secondary",
    "tertiary",
  ];
  const buttonSizes: ButtonSize[] = ["small", "medium"];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        style={{ backgroundColor: themeColors.background }}
      >
        <Text variant="heading" accessibilityRole="header">
          Démonstration UI
        </Text>
        <Text variant="body" color="textSecondary">
          Aperçu des composants Text, Button et Surface d’Alora.
        </Text>

        <View style={sectionStyle}>
          <Text variant="subheading">Button — variantes et tailles</Text>
          {buttonVariants.map((variant) => (
            <View key={variant} style={styles.buttonGroup}>
              <Text variant="caption" color="textSecondary">
                {variant}
              </Text>
              <View style={styles.buttonRow}>
                {buttonSizes.map((size) => (
                  <Button
                    key={`${variant}-${size}`}
                    variant={variant}
                    size={size}
                    onPress={() => undefined}
                  >
                    Continuer
                  </Button>
                ))}
              </View>
              <View style={styles.buttonRow}>
                <Button
                  variant={variant}
                  size="small"
                  icon="check"
                  onPress={() => undefined}
                >
                  Confirmer
                </Button>
                <Button
                  variant={variant}
                  size="small"
                  icon="arrowRight"
                  iconPosition="right"
                  onPress={() => undefined}
                >
                  Détail
                </Button>
              </View>
              <Button
                variant={variant}
                fullWidth
                icon="arrowRight"
                iconPosition="right"
                onPress={() => undefined}
              >
                Continuer vers la phrase suivante
              </Button>
            </View>
          ))}
        </View>

        <View style={sectionStyle}>
          <Text variant="subheading">Button — états</Text>
          <View style={styles.buttonRow}>
            <Button onPress={() => undefined}>Normal</Button>
            <Button disabled onPress={() => undefined}>
              Disabled
            </Button>
            <Button loading icon="arrowRight" onPress={() => undefined}>
              Loading
            </Button>
          </View>
          <View style={styles.buttonRow}>
            <Button variant="secondary" disabled onPress={() => undefined}>
              Secondaire désactivé
            </Button>
            <Button variant="tertiary" disabled onPress={() => undefined}>
              Tertiaire désactivé
            </Button>
          </View>
          <Text variant="caption" color="textSecondary">
            Maintenez un bouton interactif pour examiner son état pressed.
            Utilisez Tab au clavier pour vérifier le focus Web.
          </Text>
        </View>

        <View style={sectionStyle}>
          <Text variant="subheading">Button — chargement piloté</Text>
          <Button
            variant="secondary"
            fullWidth
            onPress={() => setDemoLoading((isLoading) => !isLoading)}
          >
            {demoLoading
              ? "Arrêter le chargement de démonstration"
              : "Démarrer un chargement de démonstration"}
          </Button>
          <Button
            variant="primary"
            fullWidth
            icon="play"
            loading={demoLoading}
            onPress={() => undefined}
          >
            Lecture de la phrase de démonstration
          </Button>
          <Button
            variant="tertiary"
            fullWidth
            loading
            onPress={() => undefined}
          >
            Chargement sans icône initiale
          </Button>
        </View>

        <View style={sectionStyle}>
          <Text variant="subheading">Button — texte multiligne</Text>
          <Button
            variant="primary"
            fullWidth
            icon="bookOpen"
            onPress={() => undefined}
          >
            Apprendre cette phrase et découvrir d’autres expressions utiles
            pour une conversation quotidienne
          </Button>
          <Button
            variant="secondary"
            size="small"
            fullWidth
            icon="arrowRight"
            iconPosition="right"
            onPress={() => undefined}
          >
            Continuer vers le prochain exercice de pratique orale
          </Button>
        </View>

        <View style={sectionStyle}>
          <Text variant="subheading">Surface — apparence et contenu</Text>

          <View style={styles.surfaceExample}>
            <Text variant="caption" color="textSecondary">
              Défaut — transparent, sans bordure
            </Text>
            <View
              style={[
                styles.surfaceBackdrop,
                {
                  backgroundColor: themeColors.accentSubtle,
                  borderColor: themeColors.borderStrong,
                },
              ]}
            >
              <Surface style={styles.surfaceDefault}>
                <Text variant="body">Le fond du cadre reste visible</Text>
              </Surface>
            </View>
          </View>

          <View style={styles.surfaceExample}>
            <Text variant="caption" color="textSecondary">
              Fond — token « surface »
            </Text>
            <Surface backgroundColor="surface" style={styles.surfaceSample}>
              <Text variant="body">Surface du thème</Text>
            </Surface>
          </View>

          <View style={styles.surfaceExample}>
            <Text variant="caption" color="textSecondary">
              Fond — couleur personnalisée
            </Text>
            <Surface
              backgroundColor="#F5E6D3"
              style={styles.surfaceSample}
            >
              <Text variant="body">#F5E6D3</Text>
            </Surface>
          </View>

          <View style={styles.surfaceExample}>
            <Text variant="caption" color="textSecondary">
              Bordure — couleur accent, épaisseur par défaut
            </Text>
            <Surface
              borderColor="accent"
              style={styles.surfaceSample}
            >
              <Text variant="body">Bordure de 1 dp</Text>
            </Surface>
          </View>

          <View style={styles.surfaceExample}>
            <Text variant="caption" color="textSecondary">
              Bordure — épaisseur personnalisée
            </Text>
            <Surface
              borderColor="accent"
              borderWidth={3}
              style={styles.surfaceSample}
            >
              <Text variant="body">Bordure de 3 dp</Text>
            </Surface>
          </View>

          <View style={styles.surfaceExample}>
            <Text variant="caption" color="textSecondary">
              Rayon — token « md »
            </Text>
            <Surface
              backgroundColor="surfaceElevated"
              borderColor="borderStrong"
              borderRadius="md"
              style={styles.surfaceSample}
            >
              <Text variant="body">Rayon du thème</Text>
            </Surface>
          </View>

          <View style={styles.surfaceExample}>
            <Text variant="caption" color="textSecondary">
              Rayon — valeur numérique de 20 dp
            </Text>
            <Surface
              backgroundColor="accentSubtle"
              borderColor="accent"
              borderRadius={20}
              style={styles.surfaceSample}
            >
              <Text variant="body">Rayon de 20 dp</Text>
            </Surface>
          </View>

          <View style={styles.surfaceExample}>
            <Text variant="caption" color="textSecondary">
              Enfants — Text et Button
            </Text>
            <Surface
              backgroundColor="surfaceElevated"
              borderColor="border"
              borderRadius="sm"
              style={styles.surfaceSample}
            >
              <View style={styles.surfaceChildren}>
                <Text variant="body">Le contenu reste fourni par les enfants.</Text>
                <Button size="small" onPress={() => undefined}>
                  Action de démonstration
                </Button>
              </View>
            </Surface>
          </View>

          <View style={styles.surfaceExample}>
            <Text variant="caption" color="textSecondary">
              Mise en page — width, margin et alignSelf
            </Text>
            <Surface
              backgroundColor="accentSubtle"
              borderColor="accent"
              style={styles.surfaceLayout}
            >
              <Text variant="body">Largeur 75 %, centré</Text>
            </Surface>
          </View>
        </View>

        <View style={sectionStyle}>
          <Text variant="subheading">Variantes</Text>
          {variants.map((variant) => (
            <Text key={variant} variant={variant}>
              {variant}: Apprendre une phrase à la fois
            </Text>
          ))}
        </View>

        <View style={sectionStyle}>
          <Text variant="subheading">Rôles de couleur</Text>
          {colorRoles.map((role) => (
            <View
              key={role}
              style={[
                styles.colorSample,
                { backgroundColor: themeColors.surface },
                role === "textInverse" && {
                  backgroundColor: themeColors.accent,
                },
              ]}
            >
              <Text variant="body" color={role}>
                {role}: Hola, ¿cómo estás?
              </Text>
            </View>
          ))}
        </View>

        <View style={sectionStyle}>
          <Text variant="subheading">Texte multiligne</Text>
          <Text variant="body">{sampleParagraph}</Text>
        </View>

        <View style={sectionStyle}>
          <Text variant="subheading">Limite de lignes</Text>
          <Text variant="label">Limité à deux lignes</Text>
          <Text variant="body" numberOfLines={2} ellipsizeMode="tail">
            {sampleParagraph}
          </Text>
          <Text variant="label">Sans limite de lignes</Text>
          <Text variant="body">{sampleParagraph}</Text>
        </View>

        <View style={sectionStyle}>
          <Text variant="subheading">Textes imbriqués</Text>
          <Text variant="body">
            Dites{" "}
            <Text variant="body" color="accent">
              buenos días
            </Text>{" "}
            pour saluer quelqu’un le matin.
          </Text>
        </View>

        <View style={sectionStyle}>
          <Text variant="subheading">Sélection</Text>
          <Text variant="body" selectable>
            Ce texte est sélectionnable : maintenez-le appuyé pour le copier.
          </Text>
          <Text variant="caption" selectable={false}>
            Ce texte n’est pas sélectionnable.
          </Text>
        </View>

        <View style={sectionStyle}>
          <Text variant="subheading">Accessibilité</Text>
          <Text
            variant="body"
            accessibilityRole="text"
            accessibilityLabel="Exemple de phrase en espagnol"
            accessibilityHint="Texte de démonstration pour lecteur d’écran"
            testID="ui-demo-accessible-text"
          >
            ¿Dónde está la estación?
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.xxl,
  },
  section: {
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radii.md,
  },
  buttonGroup: {
    gap: spacing.sm,
  },
  buttonRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: spacing.sm,
  },
  colorSample: {
    padding: spacing.sm,
    borderRadius: radii.sm,
  },
  surfaceExample: {
    gap: spacing.xs,
  },
  surfaceBackdrop: {
    padding: spacing.sm,
    borderWidth: 1,
    borderStyle: "dashed",
    borderRadius: radii.sm,
  },
  surfaceDefault: {
    width: "100%",
    minHeight: 44,
  },
  surfaceSample: {
    width: "100%",
    minHeight: 44,
  },
  surfaceChildren: {
    padding: spacing.sm,
    gap: spacing.sm,
  },
  surfaceLayout: {
    width: "75%",
    minHeight: 44,
    marginTop: spacing.sm,
    alignSelf: "center",
  },
});
