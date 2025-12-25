// Paste your Firebase web config here
// Example structure — replace values with your project values
// ✅ firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

export const firebaseConfig = {
 apiKey: "AIzaSyAu4N6v9B-jVcTMa9Pkz-sXEyCuLQb30Dw",
  authDomain: "sports-club-47c43.firebaseapp.com",
  projectId: "sports-club-47c43",
  storageBucket: "sports-club-47c43.firebasestorage.app",
  messagingSenderId: "1083867164145",
  appId: "1:1083867164145:web:37cc8508f4f526116f2850"
};
// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);