import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBmxUpjiRuwZgeF0Nw9MZ2NEkXVO9sNQm0",
  authDomain: "itu-lms-4618e.firebaseapp.com",
  projectId: "itu-lms-4618e",
  storageBucket: "itu-lms-4618e.firebasestorage.app",
  messagingSenderId: "1052007745537",
  appId: "1:1052007745537:web:ada911042c288b20439800",
  measurementId: "G-BK1REP8D6K"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);