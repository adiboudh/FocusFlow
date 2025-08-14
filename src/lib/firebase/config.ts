// src/lib/firebase/config.ts
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: "focusflow-jm8zz",
  appId: "1:845008462590:web:614cd49c0e5a5e9f95fbaf",
  storageBucket: "focusflow-jm8zz.firebasestorage.app",
  apiKey: "AIzaSyDm7t9uW6MdIcV5NGEoQfZgSG1kGF10DU8",
  authDomain: "focusflow-jm8zz.firebaseapp.com",
  measurementId: "G-X7BWBJ2NZ2",
  messagingSenderId: "845008462590"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
