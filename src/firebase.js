// ═══════════════════════════════════════════════════════════
//  FIREBASE SOZLASH
//  1. https://console.firebase.google.com → Yangi project
//  2. Project Settings → Your apps → Web app → config copy
//  3. Authentication → Sign-in method → Email/Password + Google yoqing
//  4. Firestore Database → Create database (test mode)
//  5. Quyidagi qiymatlarga o'zingiznikini yozing
// ═══════════════════════════════════════════════════════════
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBx-6qnzBHhYk1ShR3leX1tBVsoF52wtlM",
  authDomain: "uzum-market-a9215.firebaseapp.com",
  projectId: "uzum-market-a9215",
  storageBucket: "uzum-market-a9215.firebasestorage.app",
  messagingSenderId: "530566906174",
  appId: "1:530566906174:web:d803c9cf8b489689086c6f",
  measurementId: "G-EB8X0DJLPD"
};

const app     = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db   = getFirestore(app);
export default app;
