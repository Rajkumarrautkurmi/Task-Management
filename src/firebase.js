import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAETvKObdQoyxMCZYHPxOggzmVPt5LfKNs",
    authDomain: "task-manager-7a2a3.firebaseapp.com",
    projectId: "task-manager-7a2a3",
    storageBucket: "task-manager-7a2a3.firebasestorage.app",
    messagingSenderId: "795224269165",
    appId: "1:795224269165:web:b11693fd8d4730f4fcba64",
    measurementId: "G-Z2RD0SK961"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
