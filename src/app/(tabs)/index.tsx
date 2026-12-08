import PhraseSwiper from "../../features/learning/components/swiper";
import fetchSentences, {
  type ReviewSessionFormulation,
  type FetchReviewSessionParams,
} from "../../features/learning/services/fetchSentences";
import type { AsyncState } from "../../services/result";
import { radii, spacing, typography, type ThemeColors } from "../../theme/tokens";
import { useThemeColors } from "../../theme/useThemeColors";

import { useState } from "react";
import {
  ActivityIndicator,
  Button,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";

// CONSTANTES (TODO - Remplacer par valeurs dynamique users)

const userSentenceParams: FetchReviewSessionParams = {
  limit: 20,
  sourceLocaleId: 2,
  targetLocaleId: 3,
};

type Sentence = {
  cp_name: string;
  source_id: number;
  source_text: string;
  target_id: number;
  target_text: string;
};

const formulationToSentence = (
  formulation: ReviewSessionFormulation,
): Sentence => {
  return {
    cp_name: formulation.content_pack_name,
    source_id: formulation.source_formulation_id,
    source_text: formulation.source_text,
    target_id: formulation.target_formulation_id,
    target_text: formulation.target_text,
  };
};

export default function GetSentences(): React.JSX.Element {
  const themeColors = useThemeColors();
  const styles = createStyles(themeColors);
  const [state, setState] = useState<AsyncState<ReviewSessionFormulation[]>>({
    status: "idle",
  });

  const sentenceArray =
    state.status === "success" ? state.data.map(formulationToSentence) : [];

  async function handleFetchSentence(
    params: FetchReviewSessionParams,
  ): Promise<void> {
    setState({ status: "loading" });
    const result = await fetchSentences(params);
    if (result.ok) setState({ status: "success", data: result.data });
    else setState({ status: "error", error: result.error });
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Alora mes phrases</Text>
      <Button
        title="Récupérer mes phrase"
        disabled={state.status === "loading"}
        onPress={() => handleFetchSentence(userSentenceParams)}
      />
      {state.status === "loading" && (
        <ActivityIndicator style={styles.message} />
      )}
      {state.status === "error" && (
        <>
          <Text style={styles.error}>{state.error.message}</Text>
          {state.error.kind === "recoverable" && (
            <Button
              title="Réessayer"
              onPress={() => handleFetchSentence(userSentenceParams)}
            />
          )}
        </>
      )}
      {state.status === "success" && state.data.length !== 0 && (
        <PhraseSwiper sentences={sentenceArray} />
      )}

      {state.status === "success" && state.data.length === 0 && (
        <Text style={styles.message}>
          Aucune phrases à réviser pour le moment
        </Text>
      )}
    </ScrollView>
  );
}

const createStyles = (
  themeColors: ThemeColors,
): ReturnType<typeof StyleSheet.create> =>
  StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.xxl,
    paddingTop: spacing.section + spacing.xxxl,
    gap: spacing.lg,
    backgroundColor: themeColors.background,
  },
  title: {
    fontFamily: typography.fontFamilies.display,
    fontSize: typography.sizes.xxl,
    lineHeight: typography.lineHeights.xxl,
    color: themeColors.textPrimary,
  },
  message: {
    marginTop: spacing.lg,
    fontFamily: typography.fontFamilies.body,
    color: themeColors.textSecondary,
  },
  error: {
    fontFamily: typography.fontFamilies.body,
    color: themeColors.error,
  },
  card: {
    padding: spacing.lg,
    backgroundColor: themeColors.surface,
    borderRadius: radii.sm,
  },
});
