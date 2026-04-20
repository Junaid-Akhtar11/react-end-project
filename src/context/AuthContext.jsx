import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../services/firebase";

const AuthContext = createContext();

async function getProfile(uid) {
  const profileRef = doc(db, "profiles", uid);
  const snapshot = await getDoc(profileRef);
  return snapshot.exists() ? snapshot.data() : null;
}

function toAppUser(firebaseUser, profile) {
  return {
    id: firebaseUser.uid,
    email: firebaseUser.email || "",
    displayName: profile?.displayName || firebaseUser.displayName || "",
    role: profile?.role || "customer",
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setLoading(false);
        return;
      }

      const profile = await getProfile(firebaseUser.uid);
      setUser(toAppUser(firebaseUser, profile));
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signupWithEmail = async ({ email, password, displayName, role }) => {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    const profileRef = doc(db, "profiles", credential.user.uid);
    await setDoc(profileRef, {
      email,
      displayName,
      role,
      createdAt: new Date().toISOString(),
    });

    setUser({
      id: credential.user.uid,
      email,
      displayName,
      role,
    });
  };

  const loginWithEmail = async ({ email, password, role }) => {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    const profile = await getProfile(credential.user.uid);

    if (!profile) {
      const fallbackProfile = {
        email,
        displayName: email.split("@")[0],
        role,
        createdAt: new Date().toISOString(),
      };
      await setDoc(doc(db, "profiles", credential.user.uid), fallbackProfile);
      setUser(toAppUser(credential.user, fallbackProfile));
      return;
    }

    if (profile.role !== role) {
      await signOut(auth);
      throw new Error(`This account is registered as ${profile.role}, not ${role}.`);
    }

    setUser(toAppUser(credential.user, profile));
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, loading, signupWithEmail, loginWithEmail, logout }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);