import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { auth, googleAuthProvider } from "../firebase/firebase-config";
import userIcon from "../assets/user.svg";
import "../index.css";

export default function Auth() {
  const [user, setUser] = useState(null);
  const [loginError, setLoginError] = useState("");
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      // Update the user state
      setUser(currentUser);
    });

    // Cleanup on unmount
    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await signOut(auth);
    console.log(`Logged  out`);
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleAuthProvider);
      setLoginError("");
    } catch (error) {
      setLoginError(error.message || "Sign-in could not be completed.");
    }
  };

  return user ? (
    <a onClick={handleSignOut} className="user-icon-container">
      <img src={auth.currentUser.photoURL} alt="User Icon" />
    </a>
  ) : (
    <div>
      <button type="button" onClick={handleGoogleSignIn} className="user-icon-container" aria-label="Sign in with Google">
        <img src={userIcon} alt="" />
      </button>
      {loginError && <span role="alert">{loginError}</span>}
    </div>
  );
}
