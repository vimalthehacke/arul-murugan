import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import dayjs from 'dayjs';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export const NotificationService = {
  async requestPermissions() {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      return false;
    }

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('reminders', {
        name: 'Cattle Reminders',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#00E5FF',
      });
    }
    return true;
  },

  async schedulePDCheck(cowName: string, date: string) {
    const triggerDate = dayjs(date).subtract(1, 'day').toDate(); // 1 day before PD check
    
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Pregnancy Check Reminder 🐄',
        body: `Tomorrow is the PD check for ${cowName}. Please prepare for examination.`,
        data: { type: 'PD_CHECK' },
        sound: 'default',
      },
      trigger: triggerDate,
    });
  },

  async scheduleCalvingReminder(cowName: string, date: string) {
    const triggerDate = dayjs(date).subtract(7, 'day').toDate(); // 7 days before calving
    
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Calving Due Soon! 🍼',
        body: `${cowName} is expected to calve in 7 days. Ensure isolation area is ready.`,
        data: { type: 'CALVING' },
      },
      trigger: triggerDate,
    });
  },

  async cancelAll() {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }
};
