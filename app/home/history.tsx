import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { api, Revelation } from '../../services/api';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const getCardColors = (cardStyle: string) => {
  const styles: Record<string, string[]> = {
    'gold-moon': ['#FFD700', '#FFA500'],
    'dark-moon': ['#2C1B47', '#1a0033'],
    'silver-moon': ['#E8E8E8', '#C0C0C0'],
    'cosmic-moon': ['#4B0082', '#8B008B'],
  };
  return styles[cardStyle] || styles['cosmic-moon'];
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('it-IT', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

export default function HistoryScreen() {
  const router = useRouter();
  const [revelations, setRevelations] = useState<Revelation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setLoading(true);
    try {
      const history = await api.getRevelationHistory();
      setRevelations(history);
    } catch (error) {
      console.error('Error loading history:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: Revelation }) => {
    const cardColors = getCardColors(item.card_style);
    return (
      <View style={styles.card}>
        <LinearGradient colors={cardColors} style={styles.cardGradient}>
          <View style={styles.cardHeader}>
            <Text style={styles.date}>{formatDate(item.timestamp)}</Text>
            <Text style={styles.emoji}>
              {item.revelation_type === 'fortuna' ? '🌕' : 
               item.revelation_type === 'sfortuna' ? '🌑' :
               item.revelation_type === 'benedizione' ? '✨' : '🌙'}
            </Text>
          </View>
          <Text style={styles.text}>{item.text}</Text>
          {item.seasonal && (
            <Text style={styles.seasonalBadge}>❄️ Stagionale</Text>
          )}
        </LinearGradient>
      </View>
    );
  };

  return (
    <LinearGradient colors={['#1a1a2e', '#16213e', '#0f3460']} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.title}>Storico Rivelazioni</Text>
        <View style={styles.placeholder} />
      </View>

      {loading ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#ffffff" />
        </View>
      ) : revelations.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Nessuna rivelazione ancora</Text>
        </View>
      ) : (
        <FlatList
          data={revelations}
          renderItem={renderItem}
          keyExtractor={(item) => item.revelation_id}
          contentContainerStyle={styles.list}
        />
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 16,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    color: '#ffffff',
    fontWeight: '300',
    letterSpacing: 2,
  },
  placeholder: {
    width: 44,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#a0a0c0',
  },
  list: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  cardGradient: {
    padding: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  date: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.8,
  },
  emoji: {
    fontSize: 24,
  },
  text: {
    fontSize: 16,
    color: '#ffffff',
    lineHeight: 24,
    fontWeight: '300',
  },
  seasonalBadge: {
    marginTop: 12,
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.7,
  },
});
