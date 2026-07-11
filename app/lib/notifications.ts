import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const STREAK_REMINDER_ID = 'streak-reminder';
const REMINDER_HOUR = 19; // 7pm local time — evening nudge, not a lesson interruption

export async function requestNotificationPermissions(): Promise<boolean> {
  const existing = await Notifications.getPermissionsAsync();
  if (existing.granted) return true;

  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

// One repeating local reminder — no push server/backend involved, per
// Section 1 ("expo-notifications for streak reminders").
export async function scheduleStreakReminder(): Promise<void> {
  const granted = await requestNotificationPermissions();
  if (!granted) return;

  await cancelStreakReminder();
  await Notifications.scheduleNotificationAsync({
    identifier: STREAK_REMINDER_ID,
    content: {
      title: "Don't lose your streak!",
      body: "You haven't done a lesson today — a quick one keeps it alive.",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: REMINDER_HOUR,
      minute: 0,
    },
  });
}

export async function cancelStreakReminder(): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(STREAK_REMINDER_ID).catch(() => {});
}
