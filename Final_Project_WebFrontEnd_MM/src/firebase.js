import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyAA87kVNOYwywVQmhfzXQCBN0RnLZGU73k",
  authDomain: "webfrontendfinalproject.firebaseapp.com",
  projectId: "webfrontendfinalproject",
  storageBucket: "webfrontendfinalproject.firebasestorage.app",
  messagingSenderId: "863422131850",
  appId: "1:863422131850:web:62f9f5ce9181c9e0444773"
};


const app = initializeApp(firebaseConfig);
export const authorise = getAuth(app);
export const db = getFirestore(app);