

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA0hq-ncbf1h9mpXqFULDi1s9VXdn-KIao",
  authDomain: "clone-e3571.firebaseapp.com",
  projectId: "clone-e3571",
  storageBucket: "clone-e3571.firebasestorage.app",
  messagingSenderId: "42619184740",
  appId: "1:42619184740:web:3fd54618322b4da7c1a171",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);