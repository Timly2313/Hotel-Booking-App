import { initializeApp, getApps } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyAiulMLEpTyPWd3RQa6Gz0VR4ksV2Ltcnk",
  authDomain: "timlydevs.firebaseapp.com",
  projectId: "timlydevs",
  storageBucket: "timlydevs.firebasestorage.app",
  messagingSenderId: "747495817039",
  appId: "1:747495817039:web:9c32c5847a7b735496cf3a",
  measurementId: "G-GMNG2HD8CR"
};

let app;
if (!getApps().length) {
    app = initializeApp(firebaseConfig);
} else {
    app = getApps()[0];
}


const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

export { auth };
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;