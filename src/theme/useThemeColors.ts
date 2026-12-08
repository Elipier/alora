import { useColorScheme } from "react-native";
import { getThemeColors, type ThemeColors } from "./tokens";

export const useThemeColors = (): ThemeColors =>
  getThemeColors(useColorScheme());
