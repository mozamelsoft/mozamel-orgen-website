import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  getMessaging,
  getToken,
  onMessage
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging.js';

// استبدل القيم ببيانات مشروع Firebase ومفتاح Web Push (VAPID)
const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_AUTH_DOMAIN',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_STORAGE_BUCKET',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID'
};

const VAPID_PUBLIC_KEY = 'YOUR_PUBLIC_VAPID_KEY';

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

async function registerMozamelPush(onTokenReady) {
  if (!('Notification' in window) || !('serviceWorker' in navigator)) {
    return null;
  }

  const permission = await Notification.requestPermission();
  if (permission !== 'granted') {
    return null;
  }

  const swRegistration = await navigator.serviceWorker.register('./firebase-messaging-sw.js');

  const token = await getToken(messaging, {
    vapidKey: VAPID_PUBLIC_KEY,
    serviceWorkerRegistration: swRegistration
  });

  if (token && typeof onTokenReady === 'function') {
    onTokenReady(token);
  }

  onMessage(messaging, (payload) => {
    const title =
      (payload && payload.notification && payload.notification.title) ||
      'مزمل أورغن';
    const body =
      (payload && payload.notification && payload.notification.body) || '';
    const icon =
      (payload && payload.notification && payload.notification.icon) ||
      'assets/profile.jpg';

    if (Notification.permission === 'granted' && swRegistration.showNotification) {
      swRegistration.showNotification(title, {
        body,
        icon
      });
    }
  });

  return token;
}

window.MozamelFCM = {
  enableNotifications: registerMozamelPush
};
