import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { doc, setDoc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "./AuthContext";

const Ctx = createContext(null);
const LS_CART  = "uzm_cart";
const LS_SAVED = "uzm_saved";

function readLS(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
}
function writeLS(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

export function CartProvider({ children }) {
  const { user, loading: authLoading } = useAuth();
  // localStorage'dan darhol o'qiymiz — refresh bo'lganda yo'qolmaydi
  const [cart,  setCart]  = useState(() => readLS(LS_CART));
  const [saved, setSaved] = useState(() => readLS(LS_SAVED));
  const hydrated = useRef(false);

  // Har bir o'zgarishda localStorage'ga yozamiz (instant, hech narsani kutmaydi)
  useEffect(() => { writeLS(LS_CART, cart); }, [cart]);
  useEffect(() => { writeLS(LS_SAVED, saved); }, [saved]);

  // Firebase bilan sinxronlash (faqat foydalanuvchi user bo'lsa, background'da)
  useEffect(() => {
    if (authLoading) return; // hali auth holati aniq emas — hech narsa qilmaymiz, eskisi turadi
    if (!user) return; // mehmon — faqat localStorage ishlatiladi
    const unsub = onSnapshot(doc(db, "carts", user.uid), snap => {
      if (snap.exists()) {
        const data = snap.data();
        // Firestore'da ma'lumot bo'lsa va localStorage bo'sh bo'lmasa - merge qilmaymiz, Firestore asosiy manba
        if (data.items) setCart(data.items);
        if (data.saved) setSaved(data.saved);
      } else if (!hydrated.current) {
        // Birinchi marta kirgan — localStorage'dagi mavjud savatni Firestore'ga yozamiz
        const localCart  = readLS(LS_CART);
        const localSaved = readLS(LS_SAVED);
        if (localCart.length || localSaved.length) {
          setDoc(doc(db,"carts",user.uid), { items: localCart, saved: localSaved }).catch(()=>{});
        }
      }
      hydrated.current = true;
    }, ()=>{});
    return unsub;
  }, [user, authLoading]);

  const persist = (items, s) => {
    if (user) setDoc(doc(db,"carts",user.uid), { items, saved: s }).catch(()=>{});
  };

  const addToCart = p => setCart(prev => {
    const ex = prev.find(i=>i.id===p.id);
    const next = ex ? prev.map(i=>i.id===p.id?{...i,qty:i.qty+1}:i) : [...prev,{...p,qty:1}];
    persist(next, saved); return next;
  });

  const removeFromCart = id => setCart(prev => {
    const next = prev.filter(i=>i.id!==id); persist(next,saved); return next;
  });

  const changeQty = (id, d) => setCart(prev => {
    const next = prev.map(i=>i.id===id?{...i,qty:Math.max(0,i.qty+d)}:i).filter(i=>i.qty>0);
    persist(next, saved); return next;
  });

  const toggleSaved = p => setSaved(prev => {
    const ex = prev.find(i=>i.id===p.id);
    const next = ex ? prev.filter(i=>i.id!==p.id) : [...prev, p];
    persist(cart, next); return next;
  });

  const clearCart = () => { setCart([]); persist([], saved); };

  return (
    <Ctx.Provider value={{
      cart, saved,
      cartCount:  cart.reduce((s,i)=>s+i.qty,0),
      savedCount: saved.length,
      subtotal:   cart.reduce((s,i)=>s+i.price*i.qty,0),
      addToCart, removeFromCart, changeQty, toggleSaved, clearCart
    }}>
      {children}
    </Ctx.Provider>
  );
}

export const useCart = () => useContext(Ctx);
