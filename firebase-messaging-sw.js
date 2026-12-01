importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDtZfIPtYNaEkSiBjcqiLMRE2BzH5G9Qnc",
  authDomain: "mi-agenda-alarma.firebaseapp.com",
  projectId: "mi-agenda-alarma",
  storageBucket: "mi-agenda-alarma.firebasestorage.app",
  messagingSenderId: "296190607021",
  appId: "1:296190607021:web:f2bba9be2465204d041024"
});

const messaging = firebase.messaging();

// Recibir notificaciones cuando la app está cerrada o en segundo plano
messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || payload.data?.title || '🚨 ALARMA';
  const body = payload.notification?.body || payload.data?.body || 'Tienes una tarea pendiente';

  self.registration.showNotification(title, {
    body: body,
    icon: 'https://cdn-icons-png.flaticon.com/512/2693/2693507.png',
    vibrate: [500, 200, 500, 200, 500, 200, 500],
    requireInteraction: true,
    tag: 'alarma-push-urgente'
  });
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow('/mi-agenda-alarma/')
  );
});