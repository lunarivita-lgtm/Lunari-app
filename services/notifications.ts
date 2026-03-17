import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export class NotificationService {
  static async requestPermissions(): Promise<boolean> {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    
    return finalStatus === 'granted';
  }

  static async scheduleRandomDailyNotification() {
    // Cancel all previous notifications
    await Notifications.cancelAllScheduledNotificationsAsync();
    
    // Schedule for the next 30 days
    for (let i = 0; i < 30; i++) {
      const randomHour = Math.floor(Math.random() * (23 - 4 + 1)) + 4; // 4-23
      const randomMinute = Math.floor(Math.random() * 60);
      
      const scheduledDate = new Date();
      scheduledDate.setDate(scheduledDate.getDate() + i + 1);
      scheduledDate.setHours(randomHour, randomMinute, 0, 0);
      
      await Notifications.scheduleNotificationAsync({
        content: {
          title: '🌙 Lunari ti chiama',
          body: 'Una nuova rivelazione mistica ti attende...',
          sound: 'mystical.wav',
          data: { type: 'daily_revelation' },
        },
        trigger: scheduledDate,
      });
    }
    
    await AsyncStorage.setItem('notifications_scheduled', 'true');
  }

  static async isScheduled(): Promise<boolean> {
    const scheduled = await AsyncStorage.getItem('notifications_scheduled');
    return scheduled === 'true';
  }

  static async sendImmediateNotification() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '🌙 Lunari ti chiama',
        body: 'Una nuova rivelazione mistica ti attende...',
        sound: 'mystical.wav',
        data: { type: 'daily_revelation' },
      },
      trigger: null, // Send immediately
    });
  }
}
