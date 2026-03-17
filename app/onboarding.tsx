import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';
import { NotificationService } from '../services/notifications';

export default function OnboardingScreen() {
  const [nome, setNome] = useState('');
  const [cognome, setCognome] = useState('');
  const [dataNascita, setDataNascita] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { updateUser } = useAuth();

  const handleSubmit = async () => {
    if (!nome || !cognome || !dataNascita) {
      Alert.alert('Errore', 'Compila tutti i campi');
      return;
    }

    // Validate date format (DD/MM/YYYY)
    const dateRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
    if (!dateRegex.test(dataNascita)) {
      Alert.alert('Errore', 'Data non valida. Usa il formato GG/MM/AAAA');
      return;
    }

    setLoading(true);
    try {
      const updatedUser = await api.updateProfile({
        nome,
        cognome,
        data_nascita: dataNascita,
      });
      updateUser(updatedUser);

      // Request notification permissions and schedule
      const hasPermission = await NotificationService.requestPermissions();
      if (hasPermission) {
        await NotificationService.scheduleRandomDailyNotification();
      }

      router.replace('/home');
    } catch (error: any) {
      Alert.alert('Errore', error.message || 'Impossibile salvare il profilo');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#1a1a2e', '#16213e', '#0f3460']} style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Text style={styles.moon}>🌙</Text>
            <Text style={styles.title}>Benvenuto</Text>
            <Text style={styles.subtitle}>Lunari desidera conoscerti</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Nome</Text>
              <TextInput
                style={styles.input}
                value={nome}
                onChangeText={setNome}
                placeholder="Il tuo nome"
                placeholderTextColor="#808090"
                autoCapitalize="words"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Cognome</Text>
              <TextInput
                style={styles.input}
                value={cognome}
                onChangeText={setCognome}
                placeholder="Il tuo cognome"
                placeholderTextColor="#808090"
                autoCapitalize="words"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Data di Nascita</Text>
              <TextInput
                style={styles.input}
                value={dataNascita}
                onChangeText={setDataNascita}
                placeholder="GG/MM/AAAA"
                placeholderTextColor="#808090"
                keyboardType="numeric"
              />
            </View>

            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmit}
              disabled={loading}
            >
              <LinearGradient colors={['#4a90e2', '#357abd']} style={styles.buttonGradient}>
                <Text style={styles.buttonText}>{loading ? 'Salvataggio...' : 'Continua'}</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <Text style={styles.footer}>Le tue informazioni saranno custodite tra le stelle</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 48,
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  moon: {
    fontSize: 80,
    marginBottom: 16,
  },
  title: {
    fontSize: 36,
    color: '#ffffff',
    fontWeight: '300',
    letterSpacing: 4,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#a0a0c0',
    fontWeight: '300',
  },
  form: {
    width: '100%',
  },
  inputContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    color: '#d0d0e0',
    marginBottom: 8,
    fontWeight: '300',
    letterSpacing: 1,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#ffffff',
  },
  submitButton: {
    marginTop: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 1,
  },
  footer: {
    fontSize: 12,
    color: '#808090',
    textAlign: 'center',
    marginTop: 32,
    fontStyle: 'italic',
  },
});
