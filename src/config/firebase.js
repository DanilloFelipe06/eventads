// src/config/firebase.js
import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence, getAuth } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
 apiKey: "AIzaSyBef_E8wOEc_h9guDn5WX5Ff7-BLT4BWCA",
  authDomain: "eventads-333eb.firebaseapp.com",
  projectId: "eventads-333eb",
  storageBucket: "eventads-333eb.firebasestorage.app",
  messagingSenderId: "161586090040",
  appId: "1:161586090040:web:0d381fb21f7678c0f196cd"};

let auth = null;
let db = null;
let initError = null;

try {
  const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  try {
    auth = initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
  } catch (e) {
    auth = getAuth(app);
  }
  db = getFirestore(app);
} catch (e) {
  initError = e?.message || String(e);
  console.log('FIREBASE INIT ERROR >>>', initError);
}

export { auth, db, initError };