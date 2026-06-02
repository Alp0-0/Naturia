import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  // Artık anahtarımız kodun içinde değil, güvenli .env dosyasında!
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY, 
  authDomain: "naturia-b6aff.firebaseapp.com",
  projectId: "naturia-b6aff",
  storageBucket: "naturia-b6aff.firebasestorage.app",
  messagingSenderId: "472339479778",
  appId: "1:472339479778:web:606d8e92015380fabff2bb",
  measurementId: "G-VGNVSGDK22"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

export const db = getFirestore(app);