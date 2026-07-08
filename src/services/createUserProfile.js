import { db } from "./firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

/**
 * Creates a Firestore user document if one doesn't already exist.
 * Works for both Google sign-in and email/password registration.
 *
 * @param {string} uid - Firebase Auth user UID
 * @param {object} data - Profile data to store
 */
export async function createUserProfile(uid, data) {
  const userRef = doc(db, "users", uid);
  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) return;

  await setDoc(userRef, data);
}
