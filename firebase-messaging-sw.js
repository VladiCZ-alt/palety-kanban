importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAgMo4Pi5zghAuyPQ1d2VU7_XYQxRx6Prg",
  authDomain: "kanban-aplikace.firebaseapp.com",
  databaseURL: "https://kanban-aplikace-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "kanban-aplikace",
  storageBucket: "kanban-aplikace.firebasestorage.app",
  messagingSenderId: "350118666445",
  appId: "1:350118666445:web:1c7b770abf3b367e52c984"
});

const messaging = firebase.messaging();

// Notifikace na pozadí (když je prohlížeč zavřený)
messaging.onBackgroundMessage(payload => {
  const { title, body } = payload.notification;
  self.registration.showNotification(title, {
    body,
    icon: '/palety-kanban/icon-192.png',
    badge: '/palety-kanban/icon-192.png',
    vibrate: [200, 100, 200],
    tag: 'palety-notifikace',
    renotify: true
  });
});
