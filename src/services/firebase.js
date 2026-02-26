// src/services/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, RecaptchaVerifier } from "firebase/auth";

// ✅ Use your real config (from your Firebase console screenshot)
const firebaseConfig = {
  apiKey: "AIzaSyAThcDK9KNZmyp6zHAsWVCKmGS8jDEHM",
  authDomain: "mane-made.firebaseapp.com",
  projectId: "mane-made",
  storageBucket: "mane-made.firebasestorage.app",
  messagingSenderId: "989088134816",
  appId: "1:989088134816:web:4e34b9baceff8d5a707bc5",
  measurementId: "G-P3QHCF37VV",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ✅ same logic: create recaptcha + return it
// (small bugfix: reuse existing verifier so it won’t crash on multiple clicks)
export function createRecaptcha(containerId) {
  const key = `recaptchaVerifier_${containerId}`;

  if (!window[key]) {
    window[key] = new RecaptchaVerifier(
      containerId,
      { size: "invisible" },
      auth
    );
  }

  return window[key];
}

export { auth };