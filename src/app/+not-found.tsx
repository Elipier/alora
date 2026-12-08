import { Link, Stack } from "expo-router";
import { StyleSheet, View } from "react-native";
import { typography, type ThemeColors } from "../theme/tokens";
import { useThemeColors } from "../theme/useThemeColors";

export default function NotFoundScreen(): React.JSX.Element {
  const themeColors = useThemeColors();
  const styles = createStyles(themeColors);

  return (
    <>
      <Stack.Screen options={{ title: "Not found" }} />
      <View style={styles.container}>
        <Link href="/" style={styles.button}>
          Go back to home screen!
        </Link>
      </View>
    </>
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

  button: {
    fontFamily: typography.fontFamilies.bodyMedium,
    fontSize: typography.sizes.lg,
    textDecorationLine: "underline",
    color: themeColors.accent,
  },
});
