// Firebase setup: creates (or reuses) the Firebase app and exports
// the Firestore database (db) and Authentication (auth) services.
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Config values come from .env.local. The NEXT_PUBLIC_ prefix lets
// Next.js include them in the browser bundle.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Next.js can run this file more than once (e.g. hot reload in development).
// getApps() checks if an app already exists so we don't initialise it twice.
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Firestore database (products, orders) and Auth (login/register)
export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;
