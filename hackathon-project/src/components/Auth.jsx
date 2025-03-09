import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { auth, googleAuthProvider } from "../firebase/firebase-config";
import userIcon from "../assets/user.svg";
import "../index.css";

export default function Auth(props) {
  const [user, setUser] = useState(null);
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

  //   const [email, setEmail] = useState(auth?.currentUser?.email);
  //   const [password, setPassword] = useState("");

  const makeLogin = () => {
    return (
      <>
        {/* <input placeholder="Email..." onChange={(e) => setEmail(e.target.value)}></input>
        <br />
        <input type="password" placeholder="Password..." onChange={(e) => setPassword(e.target.value)}></input>
        <br /> */}
      </>
    );
  };

  const handleEmailSignIn = async () => {
    console.log(auth?.currentUser?.displayName);
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleAuthProvider);
      console.log("Login Success");
    } catch (error) {
      console.log(error);
      if (error == "FirebaseError: Firebase: Error (auth/user-not-found).") {
        setSubmitNotification((prevValue) => {
          return {
            show: true,
            msg: "User does not exist.",
          };
        });
      } else if (
        error == "FirebaseError: Firebase: Error (auth/wrong-password)."
      ) {
        setSubmitNotification((prevValue) => {
          return {
            show: true,
            msg: "Your email/password is incorrect",
          };
        });
      } else if (
        error ==
        "FirebaseError: Firebase: Access to this account has been temporarily disabled due to many failed login attempts. You can immediately restore it by resetting your password or you can try again later. (auth/too-many-requests)."
      ) {
        setSubmitNotification((prevValue) => {
          return {
            show: true,
            msg: "User blocked, please try again later",
          };
        });
      }
    }
  };

  return user ? (
    <a onClick={handleSignOut} className="user-icon-container">
      <img src={auth.currentUser.photoURL} alt="User Icon" />
    </a>
  ) : (
    <a onClick={handleGoogleSignIn} className="user-icon-container">
      <img src={userIcon} alt="User Icon" />
    </a>
  );
}
