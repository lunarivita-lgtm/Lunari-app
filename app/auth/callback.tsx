import React, { useEffect, useRef } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../services/api';
import { LinearGradient } from 'expo-linear-gradient';

export default function AuthCallback() {
  const { session_id } = useLocalSearchParams();
  const router = useRouter();
  const { login } = useAuth();
  const hasProcessed = useRef(false);

  useEffect(() => {
    if (hasProcessed.current) return;
    hasProcessed.current = true;

    const processAuth = async () => {
      try {
        if (!session_id || typeof session_id !== 'string') {
          throw new Error('Session ID mancante');
        }

        const response = await api.googleCallback(session_id);
        await login(response.session_token, response.user);

        // Check if user needs onboarding
        if (response.user.nome && response.user.cognome && response.user.data_nascita) {
          router.replace('/home');
        } else {
          router.replace('/onboarding');
        }
      } catch (error) {
        console.error('Auth callback error:', error);
        router.replace('/auth/login');
      }
    };

    processAuth();
  }, [session_id]);

  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e', '#0f3460']}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.moon}>🌙</Text>
        <ActivityIndicator size="large" color="#ffffff" />
        <Text style={styles.text}>Connessione con Lunari...</Text>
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
  moon: {
    fontSize: 80,
    marginBottom: 24,
  },
  text: {
    fontSize: 16,
    color: '#ffffff',
    marginTop: 16,
    fontWeight: '300',
  },
});
