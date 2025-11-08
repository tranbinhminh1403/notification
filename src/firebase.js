import { initializeApp } from "firebase/app";
import {
  getMessaging,
  getToken,
  onMessage,
  deleteToken,
} from "firebase/messaging";
import { getInstallations, getId } from "firebase/installations";

// 🔧 Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAJluVpFvCrywqyT_HY8hF0QUzyplnwutk",
  authDomain: "karaoke-f0533.firebaseapp.com",
  projectId: "karaoke-f0533",
  storageBucket: "karaoke-f0533.firebasestorage.app",
  messagingSenderId: "647402413635",
  appId: "1:647402413635:web:d6a9eb2759d7caf2dc7ef6",
  measurementId: "G-E32N39TNVY",
};

// 🚀 Initialize Firebase
const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);

// ✅ Request permission + get FCM token
export const requestForToken = async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      console.warn("🔕 Notification permission not granted.");
      return null;
    }

    const currentToken = await getToken(messaging, {
      vapidKey:
        "BEpy1hS0a4_L8zyJNZofTFoxGKxitXFRamK8AA52vY-XpQf1PT-QbcuUgrDfMmlP9IdxK7OlVS4RBNuEYeIDxg4",
    });

    if (currentToken) {
      console.log("🎯 FCM Token:", currentToken);
      // 👉 You should send this token to your backend here
      return currentToken;
    } else {
      console.log("❌ No registration token available.");
      return null;
    }
  } catch (err) {
    console.error("⚠️ Error while retrieving token:", err);
    return null;
  }
};

// 🔁 Force refresh token (delete + get new)
export const refreshFcmToken = async () => {
  try {
    // await deleteToken(messaging);
    console.log("🗑️ Old FCM token deleted.");

    const newToken = await getToken(messaging, {
      vapidKey:
        "BEpy1hS0a4_L8zyJNZofTFoxGKxitXFRamK8AA52vY-XpQf1PT-QbcuUgrDfMmlP9IdxK7OlVS4RBNuEYeIDxg4",
    });

    console.log("🔑 New FCM token generated:", newToken);
    // 👉 Send newToken to backend here
    return newToken;
  } catch (err) {
    console.error("⚠️ Error refreshing FCM token:", err);
    return null;
  }
};

export const getFirebaseInstallationId = async () => {
  try {
    const installations = getInstallations(app);
    const id = await getId(installations);
    console.log("🧩 Firebase Installation ID:", id);
    return id;
  } catch (err) {
    console.error("⚠️ Failed to get installation ID:", err);
    return null;
  }
};

// 💬 Handle foreground messages (when app is open)
onMessage(messaging, (payload) => {
  console.log("📩 Foreground message received:", payload);
  // You can also show a custom toast or notification here
});
