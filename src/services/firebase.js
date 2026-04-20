import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA4FCANuM4UYMGZLgfJroeniaAxd64zKws",
  authDomain: "end-project-305d1.firebaseapp.com",
  projectId: "end-project-305d1",
  storageBucket: "end-project-305d1.firebasestorage.app",
  messagingSenderId: "649610093998",
  appId: "1:649610093998:web:970dd171b6c5edc207943f",
  measurementId: "G-4JLWX38JZ7",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Analytics is browser-only and may not be available in all environments.
let analytics = null;
if (typeof window !== "undefined") {
  isSupported()
    .then((supported) => {
      if (supported) analytics = getAnalytics(app);
    })
    .catch(() => {
      analytics = null;
    });
}

export { app, auth, db, analytics };
