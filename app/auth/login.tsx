import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as WebBrowser from 'expo-web-browser';
import Constants from 'expo-constants';

WebBrowser.maybeCompleteAuthSession();

const { width, height } = Dimensions.get('window');

export default function LoginScreen() {
  const handleGoogleLogin = async () => {
    try {
      // REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
      const currentUrl = Constants.expoConfig?.extra?.EXPO_PUBLIC_BACKEND_URL || '';
      const redirectUrl = `${currentUrl}/auth/callback`;
      const authUrl = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
      
      await WebBrowser.openBrowserAsync(authUrl);
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e', '#0f3460']}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.moon}>🌙</Text>
          <Text style={styles.title}>Lunari</Text>
          <Text style={styles.subtitle}>Il Dio Mago della Luna</Text>
        </View>

        <View style={styles.description}>
          <Text style={styles.descText}>Ricevi ogni giorno una rivelazione mistica</Text>
          <Text style={styles.descText}>che illuminerà il tuo cammino</Text>
        </View>

        <TouchableOpacity style={styles.loginButton} onPress={handleGoogleLogin}>
          <LinearGradient
            colors={['#4a90e2', '#357abd']}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>Accedi con Google</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.footer}>Le stelle ti attendono...</Text>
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
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  header: {
    alignItems: 'center',
  },
  moon: {
    fontSize: 100,
    marginBottom: 16,
  },
  title: {
    fontSize: 48,
    color: '#ffffff',
    fontWeight: '300',
    letterSpacing: 6,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#a0a0c0',
    fontWeight: '300',
    letterSpacing: 2,
  },
  description: {
    alignItems: 'center',
  },
  descText: {
    fontSize: 16,
    color: '#d0d0e0',
    textAlign: 'center',
    marginVertical: 4,
    fontWeight: '300',
  },
  loginButton: {
    width: width * 0.8,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#4a90e2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonGradient: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 1,
  },
  footer: {
    fontSize: 14,
    color: '#808090',
    fontStyle: 'italic',
  },
});
