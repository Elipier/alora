import { StyleSheet, Text, View } from "react-native";
import { elevation, radii, spacing, typography, type ThemeColors } from "../../../theme/tokens";
import { useThemeColors } from "../../../theme/useThemeColors";

type CardOutlineProps = {
  target_text: string;
  cp_name: string;
  source_text: string;
};

export default function CardOutline({
  target_text,
  cp_name,
  source_text,
}: CardOutlineProps): React.JSX.Element {
  const themeColors = useThemeColors();
  const styles = createStyles(themeColors);

  return (
    <View style={styles.card}>
      <Text style={styles.category}>{cp_name}</Text>
      <View style={styles.targetContainer}>
        <Text style={styles.target}>{target_text}</Text>
      </View>
      <Text style={styles.source}>{source_text}</Text>
    </View>
  );
}

const createStyles = (
  themeColors: ThemeColors,
): ReturnType<typeof StyleSheet.create> =>
  StyleSheet.create({
  card: {
    backgroundColor: themeColors.surfaceElevated,
    borderColor: themeColors.accent,
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.lg,
    height: "50%",
    width: "90%",
    alignItems: "stretch",
    alignSelf: "center",
    ...elevation.md,
  },
  category: {
    fontFamily: typography.fontFamilies.bodyMedium,
    fontSize: typography.sizes.xs,
    letterSpacing: typography.letterSpacing.wide,
    textAlign: "left",
    color: themeColors.textSecondary,
  },
  targetContainer: {
    flex: 1,
    justifyContent: "center",
  },
  target: {
    fontFamily: typography.fontFamilies.heading,
    fontSize: typography.sizes.xxl,
    fontWeight: "700",
    lineHeight: 40,
    textAlign: "center",
    color: themeColors.textPrimary,
  },
  source: {
    fontFamily: typography.fontFamilies.body,
    fontSize: typography.sizes.sm,
    lineHeight: typography.lineHeights.sm,
    textAlign: "center",
    color: themeColors.textSecondary,
  },
});
