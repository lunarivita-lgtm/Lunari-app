import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';
import { LinearGradient } from 'expo-linear-gradient';

export default function Index() {
  const { isLoading, isAuthenticated, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated && user) {
        // Check if user has completed onboarding
        if (user.nome && user.cognome && user.data_nascita) {
          router.replace('/home');
        } else {
          router.replace('/onboarding');
        }
      } else {
        router.replace('/auth/login');
      }
    }
  }, [isLoading, isAuthenticated, user]);

  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e', '#0f3460']}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title}>🌙</Text>
        <Text style={styles.subtitle}>Lunari</Text>
        <ActivityIndicator size="large" color="#ffffff" style={styles.loader} />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 80,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 32,
    color: '#ffffff',
    fontWeight: '300',
    letterSpacing: 4,
  },
  loader: {
    marginTop: 32,
  },
});
