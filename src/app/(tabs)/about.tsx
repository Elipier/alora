import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { typography, type ThemeColors } from "../../theme/tokens";
import { useThemeColors } from "../../theme/useThemeColors";

export default function About(): React.JSX.Element {
  const themeColors = useThemeColors();
  const styles = createStyles(themeColors);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>About screen</Text>
      <Link href="/" style={styles.button}>
        Go back home
      </Link>
    </View>
  );
}

const createStyles = (
  themeColors: ThemeColors,
): ReturnType<typeof StyleSheet.create> =>
  StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: themeColors.textPrimary,
    fontFamily: typography.fontFamilies.body,
  },
  button: {
    fontFamily: typography.fontFamilies.bodyMedium,
    fontSize: typography.sizes.lg,
    textDecorationLine: "underline",
    color: themeColors.accent,
  },
});
