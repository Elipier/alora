import type { ReactNode } from "react";
import {
  StyleSheet,
  Text as NativeText,
  type StyleProp,
  type TextProps as NativeTextProps,
  type TextStyle,
} from "react-native";
import {
  textColorRoles,
  typography,
  type TextColorRole,
} from "../../theme/tokens";
import { useThemeColors } from "../../theme/useThemeColors";

export type TextVariant =
  | "heading"
  | "subheading"
  | "body"
  | "caption"
  | "label";

type TextNativeProps = Pick<
  NativeTextProps,
  | "accessible"
  | "accessibilityLabel"
  | "accessibilityHint"
  | "accessibilityRole"
  | "accessibilityState"
  | "accessibilityValue"
  | "accessibilityLiveRegion"
  | "accessibilityElementsHidden"
  | "accessibilityViewIsModal"
  | "accessibilityIgnoresInvertColors"
  | "role"
  | "allowFontScaling"
  | "maxFontSizeMultiplier"
  | "numberOfLines"
  | "ellipsizeMode"
  | "selectable"
  | "onLayout"
  | "onTextLayout"
  | "textBreakStrategy"
  | "lineBreakStrategyIOS"
  | "android_hyphenationFrequency"
  | "testID"
  | "nativeID"
  | "id"
>;

export interface TextProps extends TextNativeProps {
  children: ReactNode;
  variant?: TextVariant;
  color?: TextColorRole;
  style?: StyleProp<TextStyle>;
}

export default function Text({
  children,
  variant = "body",
  color,
  style,
  selectable = false,
  ...nativeProps
}: TextProps): React.JSX.Element {
  const themeColors = useThemeColors();
  const colorRole =
    color ?? (variant === "caption" ? "textSecondary" : "textPrimary");
  const colorKey = textColorRoles[colorRole];

  return (
    <NativeText
      {...nativeProps}
      selectable={selectable}
      style={[styles[variant], { color: themeColors[colorKey] }, style]}
    >
      {children}
    </NativeText>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontFamily: typography.fontFamilies.heading,
    fontSize: typography.sizes.xxl,
    lineHeight: typography.lineHeights.xxl,
  },
  subheading: {
    fontFamily: typography.fontFamilies.bodySemiBold,
    fontSize: typography.sizes.lg,
    lineHeight: typography.lineHeights.lg,
  },
  body: {
    fontFamily: typography.fontFamilies.body,
    fontSize: typography.sizes.md,
    lineHeight: typography.lineHeights.md,
  },
  caption: {
    fontFamily: typography.fontFamilies.body,
    fontSize: typography.sizes.xs,
    lineHeight: typography.lineHeights.xs,
  },
  label: {
    fontFamily: typography.fontFamilies.bodyMedium,
    fontSize: typography.sizes.sm,
    lineHeight: typography.lineHeights.sm,
    letterSpacing: typography.letterSpacing.wide,
  },
});
