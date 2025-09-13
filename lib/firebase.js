// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCFql1_jcxfXtmGnhu-E-j7qlLi_09BvxM",
  authDomain: "yakoyo-ac0d9.firebaseapp.com",
  projectId: "yakoyo-ac0d9",
  storageBucket: "yakoyo-ac0d9.firebasestorage.app",
  messagingSenderId: "75277114576",
  appId: "1:75277114576:web:afab4e377e5c65218e92d5",
  measurementId: "G-HPZJJN6SV1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics only in browser environment
let analytics = null;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage, analytics };

