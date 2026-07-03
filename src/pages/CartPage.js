import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Layout";
import { tgRemoveFromCart, tgPromo, tgClearCart } from "../utils/telegram";

const PROMOS = ["UZUM10","SALE10","CHEGIRMA","MARKET10"];

export default function CartPage() {
  const { t } = useTranslation();
  const nav = useNavigate();
  const { cart, removeFromCart, changeQty, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const showToast = useToast();
  const [promo, setPromo] = useState("");
  const [promoOk, setPromoOk] = useState(false);

  const disc  = promoOk ? Math.round(subtotal*0.1) : 0;
  const total = subtotal - disc;

  function applyPromo() {
    const ok = PROMOS.includes(promo.trim().toUpperCase());
    setPromoOk(ok);
    showToast(ok ? "🎉 "+t("toastPromoOk") : "❌ "+t("toastPromoBad"));
    tgPromo(user, promo, ok);
  }

  if (!cart.length) return (
    <div className="site-body page-content">
      <div className="empty">
        <span className="empty-icon">🛒</span>
        <div className="empty-title">{t("emptyCart")}</div>
        <div className="empty-sub">{t("emptyCartSub")}</div>
        <button className="btn btn-primary btn-lg" onClick={()=>nav("/catalog")}>{t("goShopping")}</button>
      </div>
    </div>
  );

  return (
    <div className="site-body page-content">
      <h1 style={{fontSize:24,fontWeight:700,marginBottom:24}}>{t("myCart")} ({cart.length})</h1>
      <div className="cart-layout">
        <div>
          <div className="cart-list">
            {cart.map(item=>(
              <div className="cart-item" key={item.id}>
                <img className="cart-img" src={item.img||item.image||`https://picsum.photos/seed/${item.id}/100/100`} alt={item.name}
                  onError={e=>{e.target.src=`https://picsum.photos/seed/${item.id}x/100/100`}}/>
                <div className="cart-info">
                  <div className="cart-name">{item.name}</div>
                  <div className="cart-price">{(item.price*item.qty).toLocaleString()} so'm</div>
                  <div className="qty-wrap">
                    <button className="qty-btn" onClick={()=>changeQty(item.id,-1)}>−</button>
                    <span className="qty-num">{item.qty}</span>
                    <button className="qty-btn" onClick={()=>changeQty(item.id,1)}>+</button>
                    <span style={{fontSize:12,color:"var(--gray4)",marginLeft:4}}>{Number(item.price).toLocaleString()} so'm/dona</span>
                  </div>
                </div>
                <button className="del-btn" onClick={()=>{ removeFromCart(item.id); showToast("🗑️ "+t("toastRemoved")); tgRemoveFromCart(user,item); }}>
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                </button>
              </div>
            ))}
          </div>
          <div style={{marginTop:12,textAlign:"right"}}>
            <button className="btn btn-gray btn-sm" onClick={()=>{clearCart();showToast("🧹 Savat tozalandi");tgClearCart(user);}}>
              Savatni tozalash
            </button>
          </div>
        </div>
        <div className="cart-summary">
          <div className="summary-title">Buyurtma</div>
          <div className="promo-wrap">
            <input className="inp" value={promo} onChange={e=>setPromo(e.target.value)} placeholder={t("promoCode")} onKeyDown={e=>e.key==="Enter"&&applyPromo()}/>
            <button className="btn btn-ghost" onClick={applyPromo}>{t("applyPromo")}</button>
          </div>
          <div className="summary-row"><span>{t("subtotal")}</span><span>{subtotal.toLocaleString()} so'm</span></div>
          {promoOk && <div className="summary-row" style={{color:"var(--err)"}}><span>{t("discountLabel")}</span><span>-{disc.toLocaleString()} so'm</span></div>}
          <div className="summary-row"><span>Yetkazish:</span><span style={{color:"var(--ok)",fontWeight:600}}>Bepul</span></div>
          <div className="summary-row total"><span>{t("totalLabel")}</span><span>{total.toLocaleString()} so'm</span></div>
          <button className="btn btn-primary btn-full btn-lg" style={{marginTop:8}} onClick={()=>nav("/checkout",{state:{total,disc,promoOk}})}>
            {t("checkout")} →
          </button>
        </div>
      </div>
    </div>
  );
}
