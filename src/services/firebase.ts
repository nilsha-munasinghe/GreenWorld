import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, initializeAuth, type Auth } from 'firebase/auth';
// @ts-expect-error Firebase's React Native persistence export is not included in some type definitions.
import { getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyAGHPND1TCLAouCi-tljBvZ7eIbdhtFpo',
  authDomain: 'greenworld-d418c.firebaseapp.com',
  projectId: 'greenworld-d418c',
  storageBucket: 'greenworld-d418c.firebasestorage.app',
  messagingSenderId: '744071215148',
  appId: '1:744071215148:web:637cae5f231f61a94e7989',
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

let authInstance: Auth;
try {
  authInstance = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch {
  authInstance = getAuth(app);
}

export const auth = authInstance;
export default app;

export const db = getFirestore(app);
