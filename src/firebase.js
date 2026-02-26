// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, RecaptchaVerifier } from "firebase/auth";

// TODO: replace with your own config obtained from Firebase console
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

// initialize firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// helper to create recaptcha verifier instance
export function createRecaptcha(container) {
  return new RecaptchaVerifier(container, {
    size: "invisible",
    callback: (response) => {
      // reCAPTCHA solved - will proceed with request
    },
  }, auth);
}

export { auth };
