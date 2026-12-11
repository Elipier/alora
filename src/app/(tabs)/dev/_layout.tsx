import { Stack } from "expo-router";

export const unstable_settings = {
  anchor: "ui",
};

export default function UIDemoLayout(): React.JSX.Element {
  return <Stack screenOptions={{ headerShown: false }} />;
}
