import type { ReactNode } from "react";
import {
  processColor,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import {
  radii,
  type ThemeColor,
  type ThemeColors,
  type ThemeRadius,
} from "../../theme/tokens";
import { useThemeColors } from "../../theme/useThemeColors";

const surfaceLayoutStyleKeys = [
  "width",
  "height",
  "minWidth",
  "maxWidth",
  "minHeight",
  "maxHeight",
  "aspectRatio",
  "margin",
  "marginTop",
  "marginRight",
  "marginBottom",
  "marginLeft",
  "marginHorizontal",
  "marginVertical",
  "marginStart",
  "marginEnd",
  "marginBlock",
  "marginBlockStart",
  "marginBlockEnd",
  "marginInline",
  "marginInlineStart",
  "marginInlineEnd",
  "flex",
  "flexGrow",
  "flexShrink",
  "flexBasis",
  "alignSelf",
  "position",
  "top",
  "right",
  "bottom",
  "left",
  "start",
  "end",
  "zIndex",
] as const satisfies readonly (keyof ViewStyle)[];

type SurfaceLayoutStyleKey = (typeof surfaceLayoutStyleKeys)[number];

export type SurfaceStyle = Pick<ViewStyle, SurfaceLayoutStyleKey> &
  Partial<
    Record<Exclude<keyof ViewStyle, SurfaceLayoutStyleKey>, never>
  >;

export interface SurfaceProps {
  backgroundColor?: ThemeColor;
  borderColor?: ThemeColor;
  borderWidth?: number;
  borderRadius?: ThemeRadius;
  style?: StyleProp<SurfaceStyle>;
  children?: ReactNode;
  testID?: string;
}

const isThemeColorToken = (
  value: string,
  themeColors: ThemeColors,
): value is keyof ThemeColors =>
  Object.prototype.hasOwnProperty.call(themeColors, value);

const resolveColor = (
  value: ThemeColor | undefined,
  themeColors: ThemeColors,
  propName: "backgroundColor" | "borderColor",
): string | number | undefined => {
  if (value === undefined) {
    return undefined;
  }

  if (typeof value === "string" && isThemeColorToken(value, themeColors)) {
    return themeColors[value];
  }

  const processedColor = processColor(value);
  if (processedColor !== null && processedColor !== undefined) {
    return value;
  }

  if (__DEV__) {
    throw new Error(
      `Surface: invalid ${propName} "${String(value)}". Use a ThemeColors token or a valid React Native color.`,
    );
  }

  return undefined;
};

const resolveNonNegativeNumber = (
  value: number | undefined,
  propName: "borderWidth" | "borderRadius",
  fallback: number,
): number => {
  if (value === undefined) {
    return fallback;
  }

  if (Number.isFinite(value) && value >= 0) {
    return value;
  }

  if (__DEV__) {
    throw new Error(
      `Surface: invalid ${propName} "${String(value)}". Supply a finite, nonnegative number.`,
    );
  }

  return 0;
};

const resolveRadius = (value: ThemeRadius | undefined): number => {
  if (value === undefined) {
    return 0;
  }

  if (typeof value === "number") {
    return resolveNonNegativeNumber(value, "borderRadius", 0);
  }

  if (Object.prototype.hasOwnProperty.call(radii, value)) {
    return radii[value as keyof typeof radii];
  }

  if (__DEV__) {
    throw new Error(
      `Surface: invalid borderRadius token "${value}". Use a key from radii or a finite, nonnegative number.`,
    );
  }

  return 0;
};

const filterLayoutStyle = (
  style: StyleProp<SurfaceStyle>,
): SurfaceStyle => {
  const flattenedStyle = StyleSheet.flatten(style);
  const layoutStyle: SurfaceStyle = {};

  if (flattenedStyle) {
    for (const key of surfaceLayoutStyleKeys) {
      const value = flattenedStyle[key];
      if (value !== undefined) {
        Object.assign(layoutStyle, { [key]: value });
      }
    }
  }

  return layoutStyle;
};

export default function Surface({
  backgroundColor,
  borderColor,
  borderWidth,
  borderRadius,
  style,
  children,
  testID,
}: SurfaceProps): React.JSX.Element {
  const themeColors = useThemeColors();
  const resolvedBackgroundColor =
    resolveColor(backgroundColor, themeColors, "backgroundColor") ??
    "transparent";
  const resolvedBorderColor = resolveColor(
    borderColor,
    themeColors,
    "borderColor",
  );
  const effectiveBorderWidth =
    resolvedBorderColor === undefined
      ? 0
      : resolveNonNegativeNumber(borderWidth, "borderWidth", 1);
  const effectiveBorderColor = resolvedBorderColor ?? "transparent";
  const effectiveBorderRadius = resolveRadius(borderRadius);
  const layoutStyle = filterLayoutStyle(style);

  return (
    <View
      testID={testID}
      style={[
        layoutStyle,
        {
          backgroundColor: resolvedBackgroundColor,
          borderColor: effectiveBorderColor,
          borderWidth: effectiveBorderWidth,
          borderRadius: effectiveBorderRadius,
        },
      ]}
    >
      {children}
    </View>
  );
}
