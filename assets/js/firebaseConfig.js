
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBrn8Q-U73QUVix8eX-HMmSPfic2ROA1m8",
  authDomain: "polapopp-9de98.firebaseapp.com",
  projectId: "polapopp-9de98",
  storageBucket: "polapopp-9de98.firebasestorage.app",
  messagingSenderId: "46051576213",
  appId: "1:46051576213:web:4d2c24d2da4aa4b3a84e9c",
  measurementId: "G-1X7MK103GE"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
