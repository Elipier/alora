import type { ColorValue } from "react-native";

export const palette = {
  deepTeal: "#174C4F",
  ivory: "#FBF7EC",
  amber: "#D9A441",
  sage: "#A8B89A",
  terracotta: "#B85C43",
  ochre: "#C58A32",
  charcoal: "#1F2D2D",
  stone: "#5F6D69",
  sand: "#D8D1C1",
  white: "#FFFFFF",
  success: "#347A5B",
  warning: "#B06A1B",
  error: "#A33C32",
} as const;

export type ThemeColors = {
  background: string;
  surface: string;
  surfaceElevated: string;
  textPrimary: string;
  textSecondary: string;
  textInverse: string;
  accent: string;
  accentSubtle: string;
  border: string;
  borderStrong: string;
  success: string;
  warning: string;
  error: string;
  tabInactive: string;
  overlay: string;
};

export type ThemeColor =
  | keyof ThemeColors
  | Extract<NonNullable<ColorValue>, string | number>;

export const textColorRoles = {
  textPrimary: "textPrimary",
  textSecondary: "textSecondary",
  textInverse: "textInverse",
  accent: "accent",
  success: "success",
  warning: "warning",
  error: "error",
} satisfies Record<string, keyof ThemeColors>;

export type TextColorRole = keyof typeof textColorRoles;

export const lightColors: ThemeColors = {
  background: palette.ivory,
  surface: "#FFFDF7",
  surfaceElevated: palette.white,
  textPrimary: palette.charcoal,
  textSecondary: palette.stone,
  textInverse: palette.white,
  accent: palette.deepTeal,
  accentSubtle: "#E2ECE8",
  border: palette.sand,
  borderStrong: "#AEB6A4",
  success: palette.success,
  warning: palette.warning,
  error: palette.error,
  tabInactive: "#C9D4D1",
  overlay: "#174C4F1A",
};

// TODO - peaufiner le dark mode
export const darkColors: ThemeColors = lightColors;
// background: "#102C2F",
// surface: "#173A3D",
// surfaceElevated: "#1E4648",
// textPrimary: "#F7F1E3",
// textSecondary: "#C1CDBF",
// textInverse: "#102C2F",
// accent: "#D9A441",
// accentSubtle: "#29484A",
// border: "#3F5A58",
// borderStrong: "#6B817E",
// success: "#74C49A",
// warning: "#E1A44F",
// error: "#F09A8F",
// tabInactive: "#AEBDB8",
// overlay: "#00000066",

export const colors = lightColors;

export type ColorScheme = "light" | "dark";

export const getThemeColors = (
  colorScheme: ColorScheme | null | undefined,
): ThemeColors => (colorScheme === "dark" ? darkColors : lightColors);

export const typography = {
  fontFamilies: {
    display: "NotoSans_700Bold",
    heading: "NotoSans_700Bold",
    body: "NotoSans_400Regular",
    bodyMedium: "NotoSans_500Medium",
    bodySemiBold: "NotoSans_600SemiBold",
  },
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
  },
  lineHeights: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 28,
    xl: 32,
    xxl: 40,
  },
  letterSpacing: {
    narrow: 0,
    normal: 0.2,
    wide: 0.4,
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  section: 40,
} as const;

export const radii = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

export type ThemeRadius = keyof typeof radii | number;

export const elevation = {
  none: {
    elevation: 0,
    shadowColor: "transparent",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
  },
  sm: {
    elevation: 2,
    shadowColor: "#173D3F",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 3,
  },
  md: {
    elevation: 5,
    shadowColor: "#173D3F",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.16,
    shadowRadius: 6,
  },
  lg: {
    elevation: 8,
    shadowColor: "#173D3F",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
} as const;
