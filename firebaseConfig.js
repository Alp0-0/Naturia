// firebaseConfig.js
import { initializeApp } from 'firebase/app';
// Yeni: Kalıcı hafıza destekli Auth kurulumu için gerekli modüller
import AsyncStorage from '@react-native-async-storage/async-storage'; // Kurduğumuz paket
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAFHiPs9T865-3thGyJA241U9ZUKDYEya4",
  authDomain: "naturia-b6aff.firebaseapp.com",
  projectId: "naturia-b6aff",
  storageBucket: "naturia-b6aff.firebasestorage.app",
  messagingSenderId: "472339479778",
  appId: "1:472339479778:web:606d8e92015380fabff2bb",
  measurementId: "G-VGNVSGDK22"
};

const app = initializeApp(firebaseConfig);

// SİHİR BURADA: Firebase'e "Kullanıcıları AsyncStorage kullanarak hatırla" diyoruz
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

export const db = getFirestore(app);