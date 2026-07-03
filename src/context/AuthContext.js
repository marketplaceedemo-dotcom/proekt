import React, { createContext, useContext, useState, useEffect } from "react";
import {
  createUserWithEmailAndPassword, signInWithEmailAndPassword,
  GoogleAuthProvider, signInWithPopup, signOut,
  onAuthStateChanged, updateProfile
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { tgRegister, tgLogin, tgGoogleLogin } from "../utils/telegram";
import { sendRegisterEmail } from "../utils/emailService";

const Ctx = createContext(null);

// Bu email har doim admin — o'zingiznikini yozing
const ADMIN_EMAILS = ["marketplaceedemo@gmail.com"];

export function AuthProvider({ children }) {
  const [user,     setUser]     = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading,  setLoading]  = useState(true);

  const isAdmin = ADMIN_EMAILS.includes(user?.email) || userData?.role === "admin";

  useEffect(() => {
    return onAuthStateChanged(auth, async u => {
      if (u) {
        setUser(u);
        try {
          const snap = await getDoc(doc(db, "users", u.uid));
          if (snap.exists()) setUserData(snap.data());
          else setUserData({ uid:u.uid, email:u.email, displayName:u.displayName||"", role: ADMIN_EMAILS.includes(u.email)?"admin":"user" });
        } catch {
          // Firestore ishlamasa ham foydalanuvchi tizimga kiradi
          setUserData({ uid:u.uid, email:u.email||"", displayName:u.displayName||"", role: ADMIN_EMAILS.includes(u.email)?"admin":"user" });
        }
      } else {
        setUser(null);
        setUserData(null);
      }
      setLoading(false);
    });
  }, []);

  // Firestore'ga foydalanuvchini saqlash (xato bo'lsa ham login davom etadi)
  async function saveUser(u, extra = {}) {
    const role = ADMIN_EMAILS.includes(u.email) ? "admin" : "user";
    const data = {
      uid:         u.uid,
      email:       u.email || "",
      displayName: extra.displayName || u.displayName || "",
      photoURL:    extra.photoURL    || u.photoURL    || "",
      role,
      createdAt:   new Date().toISOString(),
    };
    try {
      const ref  = doc(db, "users", u.uid);
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        await setDoc(ref, data);
        return { data, isNew: true };
      } else {
        const existing = { ...snap.data(), ...{ displayName: data.displayName || snap.data().displayName, photoURL: data.photoURL || snap.data().photoURL } };
        await setDoc(ref, existing, { merge: true });
        return { data: existing, isNew: false };
      }
    } catch {
      // Firestore xato — faqat local ishlatamiz
      return { data, isNew: true };
    }
  }

  async function registerEmail(email, password, name) {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    const { data, isNew } = await saveUser(cred.user, { displayName: name });
    setUserData(data);
    if (isNew) { tgRegister(data); sendRegisterEmail(data); }
  }

  async function loginEmail(email, password) {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const { data } = await saveUser(cred.user);
    setUserData(data);
    tgLogin(data);
  }

  async function loginGoogle() {
    const res  = await signInWithPopup(auth, new GoogleAuthProvider());
    const { data, isNew } = await saveUser(res.user, {
      displayName: res.user.displayName,
      photoURL:    res.user.photoURL,
    });
    setUserData(data);
    if (isNew) tgRegister(data); else tgGoogleLogin(data);
  }

  async function logout() { await signOut(auth); }

  return (
    <Ctx.Provider value={{ user, userData, loading, isAdmin, registerEmail, loginEmail, loginGoogle, logout }}>
      {children}
    </Ctx.Provider>
  );
}

export const useAuth = () => useContext(Ctx);
