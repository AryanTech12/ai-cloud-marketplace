import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDSxK3pBW71w-5J6c87Xir8VoxYrOPSsnM",
  authDomain: "nexmarket-1c49c.firebaseapp.com",
  projectId: "nexmarket-1c49c",
  storageBucket: "nexmarket-1c49c.firebasestorage.app",
  messagingSenderId: "1065150221760",
  appId: "1:1065150221760:web:af41020d794da411ec8c25",
  measurementId: "G-75D4NMK0S4"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
