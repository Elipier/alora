import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { typography } from "../../theme/tokens";
import { useThemeColors } from "../../theme/useThemeColors";

export default function TabLayout(): React.JSX.Element {
  const themeColors = useThemeColors();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: themeColors.accent,
        tabBarInactiveTintColor: themeColors.tabInactive,
        headerStyle: {
          backgroundColor: themeColors.accent,
        },
        headerShadowVisible: false,
        headerTintColor: themeColors.textInverse,
        tabBarStyle: {
          backgroundColor: themeColors.accent,
        },
        tabBarLabelStyle: {
          fontFamily: typography.fontFamilies.bodyMedium,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "home-sharp" : "home-outline"}
              color={typeof color === "string" ? color : "#fff"}
              size={24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: "About",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={
                focused ? "information-circle" : "information-circle-outline"
              }
              color={typeof color === "string" ? color : "#fff"}
              size={24}
            />
          ),
        }}
      />
      {__DEV__
        ? [
            <Tabs.Screen
              key="dev"
              name="dev"
              options={{
                title: "UI",
                tabBarIcon: ({ color, focused }) => (
                  <Ionicons
                    name={focused ? "color-palette" : "color-palette-outline"}
                    color={typeof color === "string" ? color : "#fff"}
                    size={24}
                  />
                ),
              }}
            />,
          ]
        : []}
    </Tabs>
  );
}
