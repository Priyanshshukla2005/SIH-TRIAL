// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCcGoJCdYmJcFtbdYT7mq_gHgN3CXwuID4",
  authDomain: "ayursutra-sih-ca296.firebaseapp.com",
  projectId: "ayursutra-sih-ca296",
  storageBucket: "ayursutra-sih-ca296.firebasestorage.app",
  messagingSenderId: "812699913607",
  appId: "1:812699913607:web:4c9fb7a9decdd034995722",
  measurementId: "G-GEYXRT3XRW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Analytics (only in browser environment)
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export default app;

