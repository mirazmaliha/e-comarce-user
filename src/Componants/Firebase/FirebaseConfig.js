import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
const firebaseConfig = {
  apiKey: "AIzaSyCRM61l0YSOHZp45EwAem8MeVc103gBuDM",
  authDomain: "e-comarce-2ed9f.firebaseapp.com",
  projectId: "e-comarce-2ed9f",
  storageBucket: "e-comarce-2ed9f.firebasestorage.app",
  messagingSenderId: "152529030324",
  appId: "1:152529030324:web:11f0f1c0f00488b134dbe1",
  measurementId: "G-2PJE7NLWWZ"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);