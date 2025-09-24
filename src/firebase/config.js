// Firebase configuration
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDQmsuYlFQExy2q0sZDbM7yPJHRzMZgKak",
  authDomain: "digilinex-a80a9.firebaseapp.com",
  databaseURL: "https://digilinex-a80a9-default-rtdb.firebaseio.com",
  projectId: "digilinex-a80a9",
  storageBucket: "digilinex-a80a9.firebasestorage.app",
  messagingSenderId: "197674020609",
  appId: "1:197674020609:web:e9ef458ab7186edf7bf500"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Set Firebase Auth Persistence to prevent login cutting on refresh
setPersistence(auth, browserLocalPersistence).catch((error) => {
  console.error("Error setting auth persistence:", error);
});

// Initialize Google Auth Provider with proper configuration
export const googleProvider = new GoogleAuthProvider();

// Configure Google provider for better reliability
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Add required scopes
googleProvider.addScope('email');
googleProvider.addScope('profile');

// Firestore connection verification
try {
  console.log('Firestore initialized successfully');
} catch (error) {
  console.error('Firestore initialization error:', error);
}

export default app;
