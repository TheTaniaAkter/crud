
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyAw0N04qFxeKZwdc6K4AWZuinriUxOl1cQ",
  authDomain: "crud-project-f2d2f.firebaseapp.com",
  projectId: "crud-project-f2d2f",
  storageBucket: "crud-project-f2d2f.firebasestorage.app",
  messagingSenderId: "451928009681",
  appId: "1:451928009681:web:93a5fb73a4d593578f4ef0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default firebaseConfig;