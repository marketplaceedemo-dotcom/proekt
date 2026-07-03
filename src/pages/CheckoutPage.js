import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useLocation } from "react-router-dom";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Layout";
import { tgOrder } from "../utils/telegram";
import { sendOrderEmail } from "../utils/emailService";

export function CheckoutPage() {
  const { t, i18n } = useTranslation();
  const nav       = useNavigate();
  const { state } = useLocation();
  const { cart, clearCart, subtotal } = useCart();
  const { user, userData }  = useAuth();
  const showToast = useToast();
  const lang = i18n.language === "ru" ? "ru" : "uz";

  const [delivery, setDelivery] = useState("delivery");
  const [pay,      setPay]      = useState("card");
  const [address,  setAddress]  = useState("");
  const [loading,  setLoading]  = useState(false);

  const total = state?.total ?? subtotal;

  async function placeOrder() {
    if (loading) return;
    setLoading(true);
    try {
      const order = {
        userId:       user.uid,
        userEmail:    user.email || "",
        userName:     userData?.displayName || user.email || "",
        items:        cart.map(i => ({ id:i.id, name:i.name, price:i.price, qty:i.qty })),
        total,
        deliveryType: delivery,
        payType:      pay,
        address,
        status:       "new",
        createdAt:    serverTimestamp(),
      };
      // Firestore yozish (xato bo'lsa ham davom etamiz)
      try { await addDoc(collection(db, "orders"), order); } catch(e) { console.warn("Firestore:", e.message); }
      // Telegram xabar
      try { tgOrder(userData || { email: user.email }, order); } catch {}
      // Email xabar
      try { sendOrderEmail(order, userData || { email: user.email, displayName: user.email }); } catch {}
      clearCart();
      nav("/order-success");
    } catch(e) {
      showToast("❌ " + e.message);
    } finally {
      setLoading(false);
    }
  }

  const L = lang === "ru" ? {
    title:"Оформление заказа",
    delivery:"Способ доставки",
    home:"Курьером домой", homeSub:"1-3 дня, бесплатно",
    pickup:"Самовывоз", pickupSub:"Готово сегодня",
    pay:"Способ оплаты",
    card:"Картой", cardSub:"Visa, Humo, UzCard",
    cash:"Наличными", cashSub:"При получении",
    addr:"Адрес доставки", addrPh:"Улица, дом, квартира",
    order:"Заказ", ship:"Доставка:", free:"Бесплатно",
    total:"К оплате:", btn:"✅ Подтвердить заказ", back:"Назад",
    loading:"Оформляем..."
  } : {
    title:"Buyurtmani rasmiylashtirish",
    delivery:"Yetkazib berish usuli",
    home:"Uyga yetkazish", homeSub:"1-3 kun, bepul",
    pickup:"Do'kondan olish", pickupSub:"Bugun tayyor",
    pay:"To'lov usuli",
    card:"Karta bilan", cardSub:"Visa, Humo, UzCard",
    cash:"Naqd pul", cashSub:"Olayotganda to'lash",
    addr:"Yetkazish manzili", addrPh:"Ko'cha, uy raqami, kvartira",
    order:"Buyurtma", ship:"Yetkazish:", free:"Bepul",
    total:"To'lash kerak:", btn:"✅ Tasdiqlash", back:"Orqaga",
    loading:"Yuborilmoqda..."
  };

  return (
    <div className="site-body page-content">
      <h1 style={{fontSize:24,fontWeight:700,marginBottom:24}}>{L.title}</h1>
      <div className="checkout-layout">
        <div>
          {/* DELIVERY */}
          <div className="co-card">
            <h3>📦 {L.delivery}</h3>
            <div className="radio-row" onClick={()=>setDelivery("delivery")}>
              <div className={`radio-circle ${delivery==="delivery"?"sel":""}`}/>
              <div><div className="radio-lbl">{L.home}</div><div className="radio-sub">{L.homeSub}</div></div>
            </div>
            <div className="radio-row" onClick={()=>setDelivery("pickup")}>
              <div className={`radio-circle ${delivery==="pickup"?"sel":""}`}/>
              <div><div className="radio-lbl">{L.pickup}</div><div className="radio-sub">{L.pickupSub}</div></div>
            </div>
          </div>

          {/* PAYMENT */}
          <div className="co-card">
            <h3>💳 {L.pay}</h3>
            <div className="radio-row" onClick={()=>setPay("card")}>
              <div className={`radio-circle ${pay==="card"?"sel":""}`}/>
              <div><div className="radio-lbl">{L.card}</div><div className="radio-sub">{L.cardSub}</div></div>
            </div>
            <div className="radio-row" onClick={()=>setPay("cash")}>
              <div className={`radio-circle ${pay==="cash"?"sel":""}`}/>
              <div><div className="radio-lbl">{L.cash}</div><div className="radio-sub">{L.cashSub}</div></div>
            </div>
          </div>

          {/* ADDRESS */}
          <div className="co-card">
            <h3>📍 {L.addr}</h3>
            <input className="inp" value={address}
              onChange={e=>setAddress(e.target.value)}
              placeholder={L.addrPh}
              disabled={loading}
            />
          </div>
        </div>

        {/* SUMMARY */}
        <div className="cart-summary">
          <div className="summary-title">{L.order}</div>
          {cart.map(i=>(
            <div key={i.id} className="summary-row" style={{fontSize:13}}>
              <span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:160}}>
                {i.name} ×{i.qty}
              </span>
              <span style={{flexShrink:0,marginLeft:8}}>
                {(i.price*i.qty).toLocaleString()}
              </span>
            </div>
          ))}
          <div className="summary-row" style={{borderTop:"1px solid var(--brd)",paddingTop:10,marginTop:6}}>
            <span>{L.ship}</span>
            <span style={{color:"var(--ok)",fontWeight:600}}>{L.free}</span>
          </div>
          <div className="summary-row total">
            <span>{L.total}</span>
            <span>{Number(total).toLocaleString()} so'm</span>
          </div>
          <button
            className="btn btn-ok btn-full btn-lg"
            style={{marginTop:8, opacity:loading?0.7:1}}
            onClick={placeOrder}
            disabled={loading}
          >
            {loading
              ? <span style={{display:"flex",alignItems:"center",gap:8,justifyContent:"center"}}>
                  <span style={{width:16,height:16,border:"2px solid rgba(255,255,255,.4)",borderTopColor:"#fff",borderRadius:"50%",display:"inline-block",animation:"spin 0.8s linear infinite"}}/>
                  {L.loading}
                </span>
              : L.btn
            }
          </button>
          <button className="btn btn-gray btn-full mt-8" onClick={()=>nav(-1)} disabled={loading}>
            {L.back}
          </button>
        </div>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

export default CheckoutPage;
