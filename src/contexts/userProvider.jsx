import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "@/services/firebase";
import { doc, onSnapshot } from "firebase/firestore";
import { useState } from "react";
import { userContext } from "./userContext";

export default function UserProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    let unsubDoc = null;

    const unsubAuth = onAuthStateChanged(auth, (firebaseUser) => {
      // Clean up previous Firestore listener when user changes
      if (unsubDoc) {
        unsubDoc();
        unsubDoc = null;
      }

      if (firebaseUser) {
        const userRef = doc(db, "users", firebaseUser.uid);

        unsubDoc = onSnapshot(userRef, (docSnap) => {
          if (docSnap.exists()) {
            setUser({ ...firebaseUser, ...docSnap.data() });
          } else {
            // No Firestore doc yet — Login/SignUp will create it
            setUser(firebaseUser);
          }
        });
      } else {
        setUser(null);
      }
    });

    return () => {
      unsubAuth();
      if (unsubDoc) unsubDoc();
    };
  }, []);

  return (
    <userContext.Provider value={{ user, setUser, isLoggedIn: !!user }}>
      {children}
    </userContext.Provider>
  );
}
