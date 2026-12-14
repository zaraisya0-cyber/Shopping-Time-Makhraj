import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAfUhFetFdqufJp0T6CkCa36OpaDmsHFFI",
  authDomain: "shopping-time-79667.firebaseapp.com",
  projectId: "shopping-time-79667",
  storageBucket: "shopping-time-79667.firebasestorage.app",
  messagingSenderId: "696086370587",
  appId: "1:696086370587:web:1716fc55b29ba435b39bbe"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
