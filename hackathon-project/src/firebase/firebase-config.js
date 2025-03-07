import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC78FDraFlenMM8NqaNtWu8nfTEB_TiXbo",
  authDomain: "saahaayaa-a2399.firebaseapp.com",
  projectId: "saahaayaa-a2399",
  storageBucket: "saahaayaa-a2399.firebasestorage.app",
  messagingSenderId: "821318390532",
  appId: "1:821318390532:web:2d6d8ba56011015d08f651",
  measurementId: "G-D6D1MWGN4R",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleAuthProvider = new GoogleAuthProvider();
