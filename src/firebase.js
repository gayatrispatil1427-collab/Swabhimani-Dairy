// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBQr-cgNz-I8fQ8MmaBRskxOV7wvk0YZqg",
  authDomain: "swabhimani-dairy-b2ac8.firebaseapp.com",
  databaseURL: "https://swabhimani-dairy-b2ac8-default-rtdb.firebaseio.com",
  projectId: "swabhimani-dairy-b2ac8",
  storageBucket: "swabhimani-dairy-b2ac8.firebasestorage.app",
  messagingSenderId: "543467382417",
  appId: "1:543467382417:web:b634c82595580d68c60130",
  measurementId: "G-TYE975F8N2"
};

import { getDatabase } from "firebase/database";

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
const db = getFirestore(app);
const rtdb = getDatabase(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, analytics, db, rtdb, auth, storage };
