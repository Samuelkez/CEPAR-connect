import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import { getAnalytics } from 'firebase/analytics';

// Configurações do Firebase
export const firebaseConfig = {
  apiKey: "AIzaSyBKBJi_9YAHF9hFx6LKfRhWpSXmqVYkMRg",
  authDomain: "cepar-connect-32fff.firebaseapp.com",
  projectId: "cepar-connect-32fff",
  storageBucket: "cepar-connect-32fff.firebasestorage.app",
  messagingSenderId: "453484608295",
  appId: "1:453484608295:web:eaed31df3e01753e4b4702",
  measurementId: "G-XSB777Y1Y1"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Inicializa os serviços
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);
const analytics = getAnalytics(app);

// Exporta as instâncias dos serviços
export {
  app,
  db,
  auth,
  storage,
  analytics
}; 