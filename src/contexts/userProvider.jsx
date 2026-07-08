import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "@/services/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useState } from "react";
import { userContext } from "./userContext";

export default function UserProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userRef = doc(db, "users", firebaseUser.uid);
        const userSnapshot = await getDoc(userRef);

        if (!userSnapshot.exists()) {
          const firstName = firebaseUser.displayName || "";
          await setDoc(userRef, { firstName, email: firebaseUser.email });
          setUser(firebaseUser);
        } else {
          setUser({ ...firebaseUser, ...userSnapshot.data() });
        }
      } else {
        setUser(null);
      }
    });

    return () => unscribeAuth();
  }, []);

  return (
    <userContext.Provider value={{ user, setUser, isLoggedIn: !!user }}>
      {children}
    </userContext.Provider>
  );
}
