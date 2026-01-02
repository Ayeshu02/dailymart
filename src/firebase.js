// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAOdD3rc3GJBW__Ev07DADysR4N5DXZOvk",
  authDomain: "dailymart-3d38a.firebaseapp.com",
  projectId: "dailymart-3d38a",
  storageBucket: "dailymart-3d38a.firebasestorage.app",
  messagingSenderId: "1005891643198",
  appId: "1:1005891643198:web:989b5adb1d05499fbfae6f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);