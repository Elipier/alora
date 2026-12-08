import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Swiper from "react-native-deck-swiper";
import CardOutline from "./card";
import { spacing, typography, type ThemeColors } from "../../../theme/tokens";
import { useThemeColors } from "../../../theme/useThemeColors";

type Sentence = {
  cp_name: string;
  source_id: number;
  source_text: string;
  target_id: number;
  target_text: string;
};

type SentenceListProps = {
  sentences: Sentence[];
};

export default function PhraseSwiper({
  sentences,
}: SentenceListProps): React.JSX.Element {
  const themeColors = useThemeColors();
  const styles = createStyles(themeColors);
  const [swipedCount, setSwipedCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Frases en español</Text>
      <Text style={styles.progress}>
        {sentences.length === 0
          ? "0 / 0"
          : isComplete
            ? `${sentences.length} / ${sentences.length}`
            : `${swipedCount + 1} / ${sentences.length} · Desliza para continuar`}
      </Text>
      {isComplete ? (
        <Text style={styles.completeMessage}>
          ¡Muy bien! Has repasado todas las frases.
        </Text>
      ) : sentences.length === 0 ? (
        <Text style={styles.completeMessage}>No hay frases para mostrar.</Text>
      ) : (
        <Swiper<Sentence>
          cards={sentences}
          renderCard={(sentence) => (
            <View style={styles.cardSlot}>
              <CardOutline
                target_text={sentence.target_text}
                cp_name={sentence.cp_name}
                source_text={sentence.source_text}
              />
            </View>
          )}
          keyExtractor={(sentence) => String(sentence.target_id)}
          onSwiped={(cardIndex) => setSwipedCount(cardIndex + 1)}
          onSwipedAll={() => setIsComplete(true)}
          stackSize={2}
          cardHorizontalMargin={20}
          cardVerticalMargin={36}
          marginTop={36}
          marginBottom={170}
          backgroundColor="transparent"
        />
      )}
    </View>
  );
}

const createStyles = (
  themeColors: ThemeColors,
): ReturnType<typeof StyleSheet.create> =>
  StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColors.accent,
    paddingTop: spacing.lg,
  },
  title: {
    color: themeColors.textInverse,
    fontFamily: typography.fontFamilies.display,
    fontSize: typography.sizes.xl,
    fontWeight: "700",
    textAlign: "center",
  },
  progress: {
    color: themeColors.tabInactive,
    fontFamily: typography.fontFamilies.body,
    fontSize: typography.sizes.sm,
    marginTop: spacing.sm,
    textAlign: "center",
  },
  cardSlot: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  completeMessage: {
    color: themeColors.textInverse,
    fontFamily: typography.fontFamilies.bodySemiBold,
    fontSize: typography.sizes.md,
    marginHorizontal: spacing.xxl,
    marginTop: spacing.section,
    textAlign: "center",
  },
});
