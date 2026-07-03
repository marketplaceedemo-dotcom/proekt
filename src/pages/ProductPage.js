import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useCart } from "../context/CartContext";
import { PRODUCTS } from "../utils/products";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Layout";
import { tgAddToCart, tgSaveProduct, tgViewProduct } from "../utils/telegram";
import ReviewSection from "../components/ReviewSection";

export default function ProductPage() {
  const { t, i18n } = useTranslation();
  const nav = useNavigate();
  const { id } = useParams();
  const { addToCart, toggleSaved, saved, cart } = useCart();
  const { user } = useAuth();
  const showToast = useToast();
  const [product, setProduct] = useState(() => PRODUCTS.find(p=>p.id===id) || null);
  const lang = i18n.language === "ru" ? "ru" : "uz";

  useEffect(() => { loadProduct(); }, [id]);

  async function loadProduct() {
    // demo'da bo'lsa darhol ko'rsatamiz, aks holda Firebase'dan olamiz
    const demo = PRODUCTS.find(p=>p.id===id);
    if (demo) { setProduct(demo); tgViewProduct(user, demo); return; }
    try {
      const snap = await getDoc(doc(db,"products",id));
      if (snap.exists()) { const p = {id:snap.id,...snap.data()}; setProduct(p); tgViewProduct(user, p); }
      else setProduct(null);
    } catch { setProduct(null); }
  }

  if (!product) return (
    <div className="site-body page-content">
      <div className="empty"><span className="empty-icon">🔍</span><div className="empty-title">{lang==="ru"?"Товар не найден":"Tovar topilmadi"}</div><button className="btn btn-primary mt-16" onClick={()=>nav("/catalog")}>{lang==="ru"?"Назад в каталог":"Katalogga qaytish"}</button></div>
    </div>
  );

  const name = (lang==="ru"&&product.nameRu)?product.nameRu:product.name;
  const disc = product.oldPrice ? Math.round((1-product.price/product.oldPrice)*100) : 0;
  const stars = Math.round(product.rating||4);
  const isSaved = saved.some(s=>s.id===product.id);
  const inCart  = cart.some(c=>c.id===product.id);

  function handleCart() {
    if (!user) { showToast("⚠️ "+t("toastLoginRequired")); nav("/auth"); return; }
    addToCart(product); showToast("🛒 "+t("toastAdded")); tgAddToCart(user, product);
  }
  function handleSave() {
    if (!user) { showToast("⚠️ "+t("toastLoginRequired")); nav("/auth"); return; }
    toggleSaved(product); showToast(isSaved?"💔 "+t("toastUnsaved"):"❤️ "+t("toastSaved"));
    if (!isSaved) tgSaveProduct(user, product);
  }

  return (
    <div className="site-body page-content">
      <div style={{display:"flex",gap:4,fontSize:13,color:"var(--gray4)",marginBottom:24,alignItems:"center"}}>
        <span style={{cursor:"pointer",color:"var(--p)"}} onClick={()=>nav("/")}>Bosh sahifa</span>
        <span style={{color:"var(--gray3)"}}>›</span>
        <span style={{cursor:"pointer",color:"var(--p)"}} onClick={()=>nav("/catalog")}>Katalog</span>
        <span style={{color:"var(--gray3)"}}>›</span>
        <span style={{color:"var(--gray4)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:200}}>{name}</span>
      </div>
      <div className="pd-layout">
        <div className="pd-images">
          <img className="pd-main-img" src={product.img||product.image||`https://picsum.photos/seed/${product.id}/600/600`} alt={name}
            onError={e=>{e.target.src=`https://picsum.photos/seed/${product.id}x/600/600`}}/>
        </div>
        <div>
          {product.brand && <div className="pd-brand">{product.brand}</div>}
          <div className="pd-name">{name}</div>
          <div className="pd-rating-row">
            <span style={{color:"var(--gold)",fontSize:16}}>{"★".repeat(stars)}{"☆".repeat(5-stars)}</span>
            <span style={{fontSize:14,fontWeight:600}}>{product.rating||"4.5"}</span>
            <span style={{fontSize:13,color:"var(--gray4)"}}>({product.cnt||product.ratingCount||0} {t("reviews")})</span>
          </div>
          <div className="pd-price-row">
            <span className="pd-price">{Number(product.price).toLocaleString()} so'm</span>
            {product.oldPrice && <span className="pd-old">{Number(product.oldPrice).toLocaleString()} so'm</span>}
            {disc>0 && <span className="pd-disc">-{disc}%</span>}
          </div>
          <div className="pd-info-box">
            <div className="pd-info-row"><span>🚚</span><span>Bepul yetkazish — 1-3 kun</span></div>
            <div className="pd-info-row"><span>✅</span><span>Original mahsulot, kafolat bilan</span></div>
            <div className="pd-info-row"><span>↩️</span><span>14 kun ichida qaytarish mumkin</span></div>
          </div>
          {product.description && <div className="pd-desc">{product.description}</div>}
          <div className="pd-btn-row">
            <button className={`btn btn-lg ${inCart?"btn-ok":"btn-primary"}`} onClick={handleCart}>
              {inCart ? "✓ Savatda" : "🛒 "+t("addToCart")}
            </button>
            <button className={`btn btn-lg ${isSaved?"btn-err":"btn-outline"}`} onClick={handleSave}>
              {isSaved ? "❤️ Saqlangan" : "🤍 Saqlash"}
            </button>
          </div>
          {inCart && <button className="btn btn-ghost btn-full" onClick={()=>nav("/cart")}>{lang==="ru"?"Перейти в корзину →":"Savatga o'tish →"}</button>}
        </div>
      </div>

      {/* REVIEWS */}
      <div style={{marginTop:16}}>
        <ReviewSection productId={id} lang={lang}/>
      </div>
    </div>
  );
}
