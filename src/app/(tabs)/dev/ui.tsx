import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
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
  const themeColors = useThemeColors();
  const sectionStyle = [
    styles.section,
    { backgroundColor: themeColors.surface },
  ];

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
          Aperçu du composant Text d’Alora et de ses propriétés principales.
        </Text>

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
  colorSample: {
    padding: spacing.sm,
    borderRadius: radii.sm,
  },
});
