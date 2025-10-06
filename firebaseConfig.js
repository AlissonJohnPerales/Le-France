// config/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAdv6OD8sRTLqDWm3VjojWnRH0lj7avvIQ",
  authDomain: "le-france.firebaseapp.com",
  projectId: "le-france",
  storageBucket: "le-france.firebasestorage.app",
  messagingSenderId: "904155986926",
  appId: "1:904155986926:web:e882a4cfe0782139b7acff"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Auth
export const auth = getAuth(app);
export default app;