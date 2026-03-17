import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
  ScrollView,
  ActivityIndicator,
  Share,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useAuth } from '../../contexts/AuthContext';
import { api, Revelation } from '../../services/api';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';
import { Ionicons } from '@expo/vector-icons';
import { showRewardedAd } from '../../utils/admob';

const { width, height } = Dimensions.get('window');
const CARD_WIDTH = width * 0.85;
const CARD_HEIGHT = CARD_WIDTH * 1.4;

// AdMob Ad Unit IDs
const ANDROID_AD_UNIT_ID = 'ca-app-pub-1164336514469472/1690373921';
const IOS_AD_UNIT_ID = 'ca-app-pub-1164336514469472/4151217436';

const adUnitId = Platform.OS === 'ios' ? IOS_AD_UNIT_ID : ANDROID_AD_UNIT_ID;

const getCardColors = (cardStyle: string) => {
  const styles: Record<string, string[]> = {
    'gold-moon': ['#FFD700', '#FFA500', '#FF8C00'],
    'dark-moon': ['#2C1B47', '#1a0033', '#000000'],
    'silver-moon': ['#E8E8E8', '#C0C0C0', '#A8A8A8'],
    'cosmic-moon': ['#4B0082', '#8B008B', '#4B0082'],
  };
  return styles[cardStyle] || styles['cosmic-moon'];
};

export default function HomeScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [revelation, setRevelation] = useState<Revelation | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const cardRef = React.useRef<View>(null);

  useEffect(() => {
    loadTodayRevelation();
  }, []);

  const loadTodayRevelation = async () => {
    setLoading(true);
    try {
      const todayRev = await api.getTodayRevelation();
      if (todayRev) {
        setRevelation(todayRev);
        setIsFlipped(todayRev.revealed);
      }
    } catch (error: any) {
      console.error('Error loading revelation:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateRevelation = async () => {
    setGenerating(true);
    try {
      const newRevelation = await api.generateRevelation();
      setRevelation(newRevelation);
      setIsFlipped(false);
    } catch (error: any) {
      Alert.alert('Errore', error.message || 'Impossibile generare la rivelazione');
    } finally {
      setGenerating(false);
    }
  };

  const handleFlipCard = async () => {
    if (!revelation || isFlipped) return;

    setIsFlipped(true);
    try {
      await api.markRevelationRevealed(revelation.revelation_id);
    } catch (error) {
      console.error('Error marking revelation as revealed:', error);
    }
  };

  const handleShare = async () => {
    if (!revelation) return;

    try {
      await Share.share({
        message: `🌙 Rivelazione di Lunari \n\n${revelation.text}\n\n- Il Dio Mago della Luna`,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleDownload = async () => {
    if (!cardRef.current) return;

    try {
      const uri = await captureRef(cardRef, {
        format: 'png',
        quality: 1,
      });

      const canShare = await Sharing.isAvailableAsync();
      if (canShare) {
        await Sharing.shareAsync(uri);
      } else {
        Alert.alert('Successo', 'Immagine salvata');
      }
    } catch (error) {
      console.error('Error downloading card:', error);
      Alert.alert('Errore', 'Impossibile salvare l\'immagine');
    }
  };

  const handleAdMob = async () => {
    await showRewardedAd(adUnitId, () => {
      Alert.alert(
        'Tributo Accolto',
        'Il tuo tributo di tempo è stato accolto. Il varco verso la saggezza di Lunari è alimentato e rimane aperto: può così continuare a guidare l\'umanità verso un futuro più luminoso.',
        [{ text: 'Grazie, Lunari 🌙', style: 'default' }]
      );
    });
  };

  if (loading) {
    return (
      <LinearGradient colors={['#1a1a2e', '#16213e', '#0f3460']} style={styles.container}>
        <ActivityIndicator size="large" color="#ffffff" />
      </LinearGradient>
    );
  }

  const cardColors = revelation ? getCardColors(revelation.card_style) : ['#4B0082', '#8B008B'];

  return (
    <LinearGradient colors={['#1a1a2e', '#16213e', '#0f3460']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.push('/home/history')} style={styles.headerButton}>
            <Ionicons name="time-outline" size={24} color="#ffffff" />
          </TouchableOpacity>
          <View style={styles.titleContainer}>
            <Text style={styles.moon}>🌙</Text>
            <Text style={styles.title}>Lunari</Text>
          </View>
          <TouchableOpacity onPress={logout} style={styles.headerButton}>
            <Ionicons name="log-out-outline" size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>

        <View style={styles.greeting}>
          <Text style={styles.greetingText}>Ciao, {user?.nome || user?.name}</Text>
        </View>

        {/* Card */}
        {revelation ? (
          <View style={styles.cardContainer}>
            <TouchableOpacity activeOpacity={0.9} onPress={handleFlipCard} disabled={isFlipped}>
              <View ref={cardRef} collapsable={false}>
                <View style={styles.card}>
                  {!isFlipped ? (
                    // Front of card
                    <LinearGradient
                      colors={['#1a1a2e', '#16213e', '#0f3460']}
                      style={styles.cardGradient}
                    >
                      <View style={styles.cardContent}>
                        <View style={styles.moonContainer}>
                          <View style={styles.moonGlow}>
                            <View style={styles.moonCircle} />
                          </View>
                        </View>
                        <Text style={styles.tapText}>Tocca per svelare</Text>
                      </View>
                    </LinearGradient>
                  ) : (
                    // Back of card
                    <LinearGradient colors={cardColors} style={styles.cardGradient}>
                      <View style={styles.cardContent}>
                        <Text style={styles.revelationEmoji}>
                          {revelation.revelation_type === 'fortuna' ? '🌕' : 
                           revelation.revelation_type === 'sfortuna' ? '🌑' :
                           revelation.revelation_type === 'benedizione' ? '✨' : '🌙'}
                        </Text>
                        <Text style={styles.revelationText}>{revelation.text}</Text>
                        {revelation.seasonal && (
                          <Text style={styles.seasonalBadge}>❄️ Stagionale</Text>
                        )}
                      </View>
                    </LinearGradient>
                  )}
                </View>
              </View>
            </TouchableOpacity>

            {/* Action buttons */}
            {isFlipped && (
              <View style={styles.actions}>
                <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
                  <Ionicons name="share-social-outline" size={24} color="#ffffff" />
                  <Text style={styles.actionText}>Condividi</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton} onPress={handleDownload}>
                  <Ionicons name="download-outline" size={24} color="#ffffff" />
                  <Text style={styles.actionText}>Salva</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ) : (
          // No revelation yet
          <View style={styles.noRevelation}>
            <Text style={styles.noRevText}>Nessuna rivelazione oggi</Text>
            <TouchableOpacity
              style={styles.generateButton}
              onPress={handleGenerateRevelation}
              disabled={generating}
            >
              <LinearGradient colors={['#4a90e2', '#357abd']} style={styles.buttonGradient}>
                <Text style={styles.buttonText}>
                  {generating ? 'Generazione...' : 'Ricevi Rivelazione'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}

        {/* AdMob fire button */}
        <TouchableOpacity style={styles.fireButton} onPress={handleAdMob}>
          <Text style={styles.fireEmoji}>🔥</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  headerButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    alignItems: 'center',
  },
  moon: {
    fontSize: 32,
  },
  title: {
    fontSize: 20,
    color: '#ffffff',
    fontWeight: '300',
    letterSpacing: 3,
  },
  greeting: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  greetingText: {
    fontSize: 18,
    color: '#d0d0e0',
    fontWeight: '300',
  },
  cardContainer: {
    alignItems: 'center',
    marginBottom: 32,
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
  cardGradient: {
    flex: 1,
    padding: 32,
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
  moonCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f0f0f0',
  },
  tapText: {
    fontSize: 18,
    color: '#ffffff',
    marginTop: 32,
    fontWeight: '300',
    letterSpacing: 2,
  },
  revelationEmoji: {
    fontSize: 64,
    marginBottom: 24,
  },
  revelationText: {
    fontSize: 20,
    color: '#ffffff',
    textAlign: 'center',
    lineHeight: 32,
    fontWeight: '300',
    paddingHorizontal: 16,
  },
  seasonalBadge: {
    marginTop: 24,
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.8,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 24,
    gap: 16,
  },
  actionButton: {
    alignItems: 'center',
    padding: 12,
  },
  actionText: {
    color: '#ffffff',
    fontSize: 12,
    marginTop: 4,
  },
  noRevelation: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  noRevText: {
    fontSize: 18,
    color: '#a0a0c0',
    marginBottom: 24,
  },
  generateButton: {
    width: width * 0.7,
    borderRadius: 12,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  fireButton: {
    alignSelf: 'center',
    marginTop: 32,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 100, 0, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 100, 0, 0.5)',
  },
  fireEmoji: {
    fontSize: 32,
  },
});
