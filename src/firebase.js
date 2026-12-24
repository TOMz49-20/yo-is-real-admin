import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCawIqxheAGY-Q3pvqRZIe17jOPaYvdhHM",
  authDomain: "grade-4de8c.firebaseapp.com",
  projectId: "grade-4de8c",
  storageBucket: "grade-4de8c.firebasestorage.app",
  messagingSenderId: "155529595196",
  appId: "1:155529595196:web:33cec5ae90c8ccadb43639",
  measurementId: "G-W72EZEW4XJ"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;