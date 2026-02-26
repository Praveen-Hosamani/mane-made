// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, RecaptchaVerifier } from "firebase/auth";

// TODO: replace with your own config obtained from Firebase console
/*
  After registering a web app in your Firebase project you'll be shown
  a block similar to the example below. Copy the entire object and
  paste it here (the strings should not be quoted with YOUR_ prefixes).
*/
const firebaseConfig = {
  apiKey: "AIzaSyAtHrcDQKNKH2yp62hSAhWVCmKGs8jDEHM",   
  authDomain: "mane-made.firebaseapp.com",
  projectId: "mane-made",
  storageBucket: "mane-made.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456",
  measurementId: "G-P3QHCF3Z7V"        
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
