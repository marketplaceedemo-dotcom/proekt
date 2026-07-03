import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Layout";
import { tgAddToCart, tgSaveProduct, tgLogout } from "../utils/telegram";
import ProductCard from "../components/ProductCard";

export function OrderSuccess() {
  const nav = useNavigate();
  const { t } = useTranslation();
  return (
    <div className="site-body page-content">
      <div className="success-wrap">
        <div className="success-circle">✓</div>
        <h2 style={{fontSize:28,fontWeight:800,marginBottom:10}}>{t("orderSuccess")}</h2>
        <p style={{fontSize:16,color:"var(--gray4)",marginBottom:32,lineHeight:1.6}}>{t("orderSuccessSub")}</p>
        <button className="btn btn-primary btn-lg" onClick={()=>nav("/")}>{t("backHome")}</button>
      </div>
    </div>
  );
}
export default OrderSuccess;

export function SavedPage() {
  const { t } = useTranslation();
  const nav = useNavigate();
  const { saved, toggleSaved, addToCart, cart } = useCart();
  const { user } = useAuth();
  const showToast = useToast();
  const lang = localStorage.getItem("lang")||"uz";

  function handleCart(e, p) {
    e.stopPropagation();
    if (!user) { nav("/auth"); return; }
    addToCart(p); showToast("🛒 "+t("toastAdded")); tgAddToCart(user, p);
  }
  function handleSave(e, p) {
    e.stopPropagation();
    toggleSaved(p); showToast("💔 "+t("toastUnsaved"));
  }

  return (
    <div className="site-body page-content">
      <h1 style={{fontSize:24,fontWeight:700,marginBottom:24}}>{t("saved")} ({saved.length})</h1>
      {!saved.length ? (
        <div className="empty">
          <span className="empty-icon">❤️</span>
          <div className="empty-title">Saralangan bo'sh</div>
          <div className="empty-sub">Yoqtirgan tovarlaringizni saqlang</div>
          <button className="btn btn-primary btn-lg" onClick={()=>nav("/catalog")}>Katalogga o'tish →</button>
        </div>
      ) : (
        <div className="product-grid cols-5">
          {saved.map(p=>(
            <ProductCard key={p.id} product={p} lang={lang}
              isSaved={true}
              inCart={cart.some(c=>c.id===p.id)}
              onCart={e=>handleCart(e,p)}
              onSave={e=>handleSave(e,p)}
              onClick={()=>nav(`/product/${p.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function ProfilePage() {
  const { t } = useTranslation();
  const nav = useNavigate();
  const { user, userData, logout, isAdmin } = useAuth();
  const showToast = useToast();
  const lang = localStorage.getItem("lang")||"uz";
  const initials = (userData?.displayName||user?.email||"U").slice(0,2).toUpperCase();

  async function handleLogout() {
    tgLogout(userData||{email:user?.email});
    await logout();
    showToast("👋 Chiqildi");
    nav("/");
  }

  const menu = [
    isAdmin && {icon:"⚙️",label:t("adminPanel"),onClick:()=>nav("/admin"),admin:true},
    {icon:"🛍️",label:lang==="ru"?"Мои заказы":"Buyurtmalarim",onClick:()=>nav("/my-orders")},
    {icon:"❤️",label:t("saved"),onClick:()=>nav("/saved")},
    {icon:"🛒",label:t("myCart"),onClick:()=>nav("/cart")},
    {icon:"🚪",label:t("logout"),onClick:handleLogout,red:true},
  ].filter(Boolean);

  return (
    <div className="site-body page-content">
      <div className="profile-layout">
        <div className="profile-sidebar">
          <div className="profile-top">
            <div className="avatar">{userData?.photoURL?<img src={userData.photoURL} alt=""/>:initials}</div>
            <div className="profile-name">{userData?.displayName||"Foydalanuvchi"}</div>
            <div className="profile-email">{user?.email}</div>
            {isAdmin && <div style={{marginTop:8,background:"var(--gold)",color:"#5A1F8F",fontSize:11,fontWeight:700,padding:"2px 12px",borderRadius:20,display:"inline-block"}}>ADMIN</div>}
          </div>
          {menu.map((item,i)=>(
            <div key={i} className={`profile-menu-item`} style={item.red?{color:"var(--err)"}:item.admin?{color:"var(--p)",background:"var(--pl)"}:{}} onClick={item.onClick}>
              <div className="menu-icon" style={item.red?{background:"#FEE2E2",color:"var(--err)"}:item.admin?{background:"var(--p)",color:"#fff"}:{}}>{item.icon}</div>
              <span>{item.label}</span>
              <span style={{marginLeft:"auto",color:"var(--gray3)",fontSize:18}}>›</span>
            </div>
          ))}
        </div>
        <div className="card">
          <h2 style={{fontSize:18,fontWeight:700,marginBottom:16}}>Mening profilim</h2>
          <div style={{display:"grid",gap:12}}>
            <div><div style={{fontSize:12,color:"var(--gray4)",marginBottom:4}}>Ism</div><div style={{fontSize:15,fontWeight:500}}>{userData?.displayName||"—"}</div></div>
            <div><div style={{fontSize:12,color:"var(--gray4)",marginBottom:4}}>Email</div><div style={{fontSize:15,fontWeight:500}}>{user?.email||"—"}</div></div>
            <div><div style={{fontSize:12,color:"var(--gray4)",marginBottom:4}}>Ro'yxatdan o'tgan</div><div style={{fontSize:15,fontWeight:500}}>{userData?.createdAt?new Date(userData.createdAt).toLocaleDateString("uz-UZ"):"—"}</div></div>
            <div><div style={{fontSize:12,color:"var(--gray4)",marginBottom:4}}>Rol</div><span className={`badge badge-${isAdmin?"err":"p"}`}>{isAdmin?"Admin":"Foydalanuvchi"}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
