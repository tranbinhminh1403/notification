 
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAJluVpFvCrywqyT_HY8hF0QUzyplnwutk",
  authDomain: "karaoke-f0533.firebaseapp.com",
  projectId: "karaoke-f0533",
  storageBucket: "karaoke-f0533.firebasestorage.app",
  messagingSenderId: "647402413635",
  appId: "1:647402413635:web:d6a9eb2759d7caf2dc7ef6",
  measurementId: "G-E32N39TNVY"
});

const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage((payload) => {
  console.log("📬 Received background message:", payload);

  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: "/vite.svg", // or your custom icon
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
