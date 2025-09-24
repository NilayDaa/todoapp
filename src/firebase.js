import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA_wyy9d2SPtv52hEGBhmInS7p3AvA6Lgs",
  authDomain: "todo-firebase-c810c.firebaseapp.com",
  projectId: "todo-firebase-c810c",
  storageBucket: "todo-firebase-c810c.firebasestorage.app",
  messagingSenderId: "89712782573",
  appId: "1:89712782573:web:25b7d4c16b2c7bfbed70e4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

// Authentication
export const auth = getAuth(app);