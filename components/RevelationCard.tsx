import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.85;
const CARD_HEIGHT = CARD_WIDTH * 1.4;

interface RevelationCardProps {
  isFlipped: boolean;
  cardStyle: string;
  revelationType: string;
  revelationText: string;
}

const getCardColors = (cardStyle: string) => {
  const styles: Record<string, string[]> = {
    'gold-moon': ['#FFD700', '#FFA500', '#FF8C00'],
    'dark-moon': ['#2C1B47', '#1a0033', '#000000'],
    'silver-moon': ['#E8E8E8', '#C0C0C0', '#A8A8A8'],
    'cosmic-moon': ['#4B0082', '#8B008B', '#4B0082'],
  };
  return styles[cardStyle] || styles['cosmic-moon'];
};

const getMoonEmoji = (revelationType: string) => {
  const emojis: Record<string, string> = {
    fortuna: '🌕',
    sfortuna: '🌑',
    benedizione: '✨',
    neutrale: '🌙',
  };
  return emojis[revelationType] || '🌙';
};

export default function RevelationCard({
  isFlipped,
  cardStyle,
  revelationType,
  revelationText,
}: RevelationCardProps) {
  const rotation = useSharedValue(0);

  React.useEffect(() => {
    rotation.value = withTiming(isFlipped ? 180 : 0, { duration: 600 });
  }, [isFlipped]);

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(rotation.value, [0, 180], [0, 180]);
    const opacity = interpolate(rotation.value, [0, 90, 180], [1, 0, 0]);
    return {
      transform: [{ perspective: 1000 }, { rotateY: `${rotateY}deg` }],
      opacity,
      backfaceVisibility: 'hidden',
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(rotation.value, [0, 180], [180, 360]);
    const opacity = interpolate(rotation.value, [0, 90, 180], [0, 0, 1]);
    return {
      transform: [{ perspective: 1000 }, { rotateY: `${rotateY}deg` }],
      opacity,
      backfaceVisibility: 'hidden',
    };
  });

  const cardColors = getCardColors(cardStyle);
  const moonEmoji = getMoonEmoji(revelationType);

  return (
    <View style={styles.container}>
      {/* Front of card */}
      <Animated.View style={[styles.card, frontAnimatedStyle, styles.absolute]}>
        <LinearGradient colors={['#1a1a2e', '#16213e', '#0f3460']} style={styles.cardGradient}>
          <View style={styles.cardContent}>
            <View style={styles.moonContainer}>
              <View style={styles.moonGlow}>
                <View style={styles.moon} />
              </View>
            </View>
            <View style={styles.stars}>
              {[...Array(20)].map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.star,
                    {
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      opacity: Math.random() * 0.5 + 0.3,
                    },
                  ]}
                />
              ))}
            </View>
          </View>
        </LinearGradient>
      </Animated.View>

      {/* Back of card */}
      <Animated.View style={[styles.card, backAnimatedStyle, styles.absolute]}>
        <LinearGradient colors={cardColors} style={styles.cardGradient}>
          <View style={styles.cardContent}>
            <View style={styles.backHeader}>
              <View style={styles.moonEmojiContainer}>
                <View style={styles.moonEmojiGlow} />
                <View style={styles.moonEmoji}>
                  {/* Moon emoji rendered as text */}
                  <View style={styles.emojiWrapper}>
                    {/* We'll use a simple circle for now since emojis can be tricky */}
                    <View style={styles.symbolCircle}>
                      <View style={styles.symbolInner} />
                    </View>
                  </View>
                </View>
              </View>
            </View>
            <View style={styles.textContainer}>
              {/* Revelation text will be rendered here */}
              <View style={styles.textWrapper}>
                {revelationText.split('\n').map((line, index) => (
                  <View key={index} style={styles.textLine}>
                    {/* Text lines */}
                  </View>
                ))}
              </View>
            </View>
          </View>
        </LinearGradient>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    position: 'relative',
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 24,
    overflow: 'hidden',
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
  },
  absolute: {
    position: 'absolute',
  },
  cardGradient: {
    flex: 1,
    padding: 24,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  moonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  moonGlow: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f0f0f0',
  },
  stars: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  star: {
    position: 'absolute',
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#ffffff',
  },
  backHeader: {
    alignItems: 'center',
    marginBottom: 32,
  },
  moonEmojiContainer: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moonEmojiGlow: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    position: 'absolute',
  },
  moonEmoji: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emojiWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  symbolCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  symbolInner: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  textWrapper: {
    alignItems: 'center',
  },
  textLine: {
    height: 24,
    width: '100%',
    marginVertical: 4,
  },
});
