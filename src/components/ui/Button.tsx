import { useState, useRef } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Headphones,
  Play,
  Plus,
  RefreshCw,
  Volume2,
  X,
  type LucideIcon,
} from "lucide-react-native";
import Text from "./Text";
import { radii, spacing, type TextColorRole } from "../../theme/tokens";
import { useThemeColors } from "../../theme/useThemeColors";

export type ButtonVariant = "primary" | "secondary" | "tertiary";
export type ButtonSize = "small" | "medium";

const buttonIcons = {
  arrowRight: ArrowRight,
  check: Check,
  plus: Plus,
  x: X,
  bookOpen: BookOpen,
  headphones: Headphones,
  volume2: Volume2,
  refreshCw: RefreshCw,
  chevronRight: ChevronRight,
  play: Play,
} satisfies Record<string, LucideIcon>;

export type ButtonIconName = keyof typeof buttonIcons;

export type ButtonLayoutStyle = Pick<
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

export interface ButtonProps extends ButtonAccessibilityProps {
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

const disabledBackgrounds = {
  primary: "surface",
  secondary: "surface",
  tertiary: "background",
} as const;

const textColorRoles: Record<ButtonVariant, TextColorRole> = {
  primary: "textInverse",
  secondary: "textPrimary",
  tertiary: "accent",
};

const pressedBackgrounds = {
  primary: "textPrimary",
  secondary: "surface",
  tertiary: "accentSubtle",
} as const;

const normalBackgrounds = {
  primary: "accent",
  secondary: "accentSubtle",
  tertiary: null,
} as const;

export default function Button({
  children,
  onPress,
  variant = "primary",
  size = "medium",
  fullWidth = false,
  icon,
  iconPosition = "left",
  loading = false,
  disabled = false,
  accessibilityLabel,
  accessibilityState,
  testID,
  style,
  ...accessibilityProps
}: ButtonProps): React.JSX.Element {
  const themeColors = useThemeColors();
  const [keyboardFocused, setKeyboardFocused] = useState(false);
  const pointerFocused = useRef(false);
  const isDisabled =
    disabled || loading || accessibilityState?.disabled === true;
  const isBusy = loading || accessibilityState?.busy === true;
  const iconSize = size === "small" ? 16 : 20;
  const foregroundColor =
    themeColors[isDisabled ? "textSecondary" : textColorRoles[variant]];
  const iconComponent = icon ? buttonIcons[icon] : undefined;
  const spinnerPosition = icon ? iconPosition : "left";
  const showLeadingAdornment = loading
    ? spinnerPosition === "left"
    : iconComponent !== undefined && iconPosition === "left";
  const showTrailingAdornment = loading
    ? spinnerPosition === "right"
    : iconComponent !== undefined && iconPosition === "right";

  const handleFocus: NonNullable<PressableProps["onFocus"]> = () => {
    if (Platform.OS === "web") {
      setKeyboardFocused(!pointerFocused.current);
    }
  };
  const handleBlur: NonNullable<PressableProps["onBlur"]> = () => {
    pointerFocused.current = false;
    setKeyboardFocused(false);
  };
  const handlePointerDown: NonNullable<
    PressableProps["onPointerDown"]
  > = () => {
    if (Platform.OS === "web") {
      pointerFocused.current = true;
      setKeyboardFocused(false);
    }
  };
  const handleKeyDown: NonNullable<PressableProps["onKeyDown"]> = (event) => {
    if (Platform.OS === "web" && event.nativeEvent.key === "Tab") {
      pointerFocused.current = false;
      setKeyboardFocused(true);
    }
  };

  const renderAdornment = (
    position: "left" | "right",
  ): React.JSX.Element | null => {
    const showAdornment =
      position === "left" ? showLeadingAdornment : showTrailingAdornment;

    if (!showAdornment) {
      return null;
    }

    if (loading) {
      return (
        <View
          key={`spinner-${position}`}
          accessible={false}
          accessibilityElementsHidden
          importantForAccessibility="no"
          aria-hidden
          style={[styles.adornment, { width: iconSize, height: iconSize }]}
        >
          <ActivityIndicator size={iconSize} color={foregroundColor} />
        </View>
      );
    }

    if (!iconComponent) {
      return null;
    }

    const Icon = iconComponent;
    return (
      <View
        key={`icon-${position}`}
        accessible={false}
        accessibilityElementsHidden
        importantForAccessibility="no"
        aria-hidden
        style={[styles.adornment, { width: iconSize, height: iconSize }]}
      >
        <Icon size={iconSize} color={foregroundColor} />
      </View>
    );
  };

  return (
    <Pressable
      {...accessibilityProps}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? children}
      accessibilityState={{
        ...accessibilityState,
        disabled: isDisabled,
        busy: isBusy,
      }}
      aria-busy={Platform.OS === "web" ? isBusy : undefined}
      disabled={isDisabled}
      onPress={onPress}
      onFocus={Platform.OS === "web" ? handleFocus : undefined}
      onBlur={Platform.OS === "web" ? handleBlur : undefined}
      onPointerDown={Platform.OS === "web" ? handlePointerDown : undefined}
      onKeyDown={Platform.OS === "web" ? handleKeyDown : undefined}
      testID={testID}
      style={[
        styles.touchTarget,
        fullWidth
          ? styles.fullWidthTouchTarget
          : styles.contentWidthTouchTarget,
        Platform.OS === "web" && styles.webFocusOutlineReset,
        style,
        fullWidth && styles.fullWidthPriority,
      ]}
    >
      {({ pressed }) => {
        const backgroundRole = isDisabled
          ? disabledBackgrounds[variant]
          : pressed
            ? pressedBackgrounds[variant]
            : normalBackgrounds[variant];
        const backgroundColor = backgroundRole
          ? themeColors[backgroundRole]
          : "transparent";

        return (
          <View
            style={[
              styles.surface,
              size === "small" ? styles.smallSurface : styles.mediumSurface,
              fullWidth && styles.fullWidthSurface,
              { backgroundColor },
            ]}
          >
            <View
              style={[styles.content, fullWidth && styles.fullWidthContent]}
            >
              {renderAdornment("left")}
              <Text
                variant="label"
                color={isDisabled ? "textSecondary" : textColorRoles[variant]}
                style={styles.label}
              >
                {children}
              </Text>
              {renderAdornment("right")}
            </View>
            {keyboardFocused && !isDisabled ? (
              <View
                pointerEvents="none"
                accessible={false}
                style={styles.focusRingContainer}
              >
                {variant === "primary" ? (
                  <>
                    <View
                      style={[
                        styles.focusRing,
                        styles.primaryOuterFocusRing,
                        {
                          borderColor: themeColors.textPrimary,
                          borderRadius: radii.md + 4,
                        },
                      ]}
                    />
                    <View
                      style={[
                        styles.focusRing,
                        styles.primaryInnerFocusRing,
                        {
                          borderColor: themeColors.textInverse,
                          borderRadius: radii.md + 2,
                        },
                      ]}
                    />
                  </>
                ) : (
                  <View
                    style={[
                      styles.focusRing,
                      styles.singleFocusRing,
                      {
                        borderColor: themeColors.accent,
                        borderRadius: radii.md + 3,
                      },
                    ]}
                  />
                )}
              </View>
            ) : null}
          </View>
        );
      }}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  touchTarget: {
    minWidth: 48,
    minHeight: 48,
    maxWidth: "100%",
    justifyContent: "center",
  },
  webFocusOutlineReset: {
    outlineStyle: "solid",
    outlineWidth: 0,
  },
  contentWidthTouchTarget: {
    alignSelf: "flex-start",
    alignItems: "center",
  },
  fullWidthTouchTarget: {
    width: "100%",
    alignSelf: "stretch",
    alignItems: "stretch",
  },
  fullWidthPriority: {
    width: "100%",
    alignSelf: "stretch",
  },
  surface: {
    position: "relative",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
  },
  smallSurface: {
    minHeight: 40,
  },
  mediumSurface: {
    minHeight: 48,
  },
  fullWidthSurface: {
    alignSelf: "stretch",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
  },
  fullWidthContent: {
    width: "100%",
  },
  label: {
    flexShrink: 1,
  },
  adornment: {
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  focusRingContainer: {
    ...StyleSheet.absoluteFill,
    zIndex: 1,
  },
  focusRing: {
    position: "absolute",
    borderWidth: 2,
  },
  primaryOuterFocusRing: {
    top: -4,
    right: -4,
    bottom: -4,
    left: -4,
  },
  primaryInnerFocusRing: {
    top: -2,
    right: -2,
    bottom: -2,
    left: -2,
  },
  singleFocusRing: {
    top: -3,
    right: -3,
    bottom: -3,
    left: -3,
  },
});
