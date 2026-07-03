import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { db } from "../firebase";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Layout";
import { tgAddToCart, tgSaveProduct, tgViewCategory } from "../utils/telegram";
import { PRODUCTS, CATEGORIES } from "../utils/products";
import ProductCard from "../components/ProductCard";

const BANNERS_UZ = [
  { bg:"linear-gradient(135deg,#7B2FBE,#B44FE8)", tag:"🔥 Yozgi chegirma", title:"50% gacha\nchegirma!", sub:"10,000+ mahsulot aksiyada", img:"https://images.unsplash.com/photo-1607082349566-187342175e2f?w=300&h=300&fit=crop" },
  { bg:"linear-gradient(135deg,#1a1a2e,#16213e)", tag:"📱 Yangi keldi", title:"Elektronika\nulkan chegirma!", sub:"iPhone, Samsung, Xiaomi", img:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=300&h=300&fit=crop" },
  { bg:"linear-gradient(135deg,#FF6B00,#FF9A3C)", tag:"⚡ Flash Sale", title:"Bugun\n-30%!", sub:"Kiyim va poyabzal", img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop" },
  { bg:"linear-gradient(135deg,#16A34A,#22C55E)", tag:"🚚 Bepul yetkazish", title:"10 mingdan\northiq tovar", sub:"Barcha shaharlarga", img:"https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=300&h=300&fit=crop" },
];
const BANNERS_RU = [
  { bg:"linear-gradient(135deg,#7B2FBE,#B44FE8)", tag:"🔥 Летняя скидка", title:"Скидки до\n50%!", sub:"10,000+ товаров со скидкой", img:"https://images.unsplash.com/photo-1607082349566-187342175e2f?w=300&h=300&fit=crop" },
  { bg:"linear-gradient(135deg,#1a1a2e,#16213e)", tag:"📱 Новинки", title:"Электроника\nогромные скидки!", sub:"iPhone, Samsung, Xiaomi", img:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=300&h=300&fit=crop" },
  { bg:"linear-gradient(135deg,#FF6B00,#FF9A3C)", tag:"⚡ Флэш-распродажа", title:"Сегодня\n-30%!", sub:"Одежда и обувь", img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop" },
  { bg:"linear-gradient(135deg,#16A34A,#22C55E)", tag:"🚚 Бесплатная доставка", title:"Более 10\nтысяч товаров", sub:"По всем городам", img:"https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=300&h=300&fit=crop" },
];

const PROMOS_UZ = [
  { bg:"linear-gradient(135deg,#7B2FBE,#B44FE8)", title:"Smartfonlar", sub:"-40% gacha", icon:"📱", cat:"phones" },
  { bg:"linear-gradient(135deg,#DC2626,#EF4444)", title:"Kiyim", sub:"Yangi kolleksiya", icon:"👗", cat:"women" },
  { bg:"linear-gradient(135deg,#D97706,#F59E0B)", title:"Sport", sub:"Top brendlar", icon:"⚽", cat:"sport" },
  { bg:"linear-gradient(135deg,#0891B2,#06B6D4)", title:"Elektronika", sub:"Bepul yetkazish", icon:"💻", cat:"laptops" },
];
const PROMOS_RU = [
  { bg:"linear-gradient(135deg,#7B2FBE,#B44FE8)", title:"Смартфоны", sub:"Скидка до -40%", icon:"📱", cat:"phones" },
  { bg:"linear-gradient(135deg,#DC2626,#EF4444)", title:"Одежда", sub:"Новая коллекция", icon:"👗", cat:"women" },
  { bg:"linear-gradient(135deg,#D97706,#F59E0B)", title:"Спорт", sub:"Топ бренды", icon:"⚽", cat:"sport" },
  { bg:"linear-gradient(135deg,#0891B2,#06B6D4)", title:"Электроника", sub:"Бесплатная доставка", icon:"💻", cat:"laptops" },
];

export default function HomePage() {
  const { t, i18n } = useTranslation();
  const nav = useNavigate();
  const { addToCart, toggleSaved, saved, cart } = useCart();
  const { user } = useAuth();
  const showToast = useToast();
  const [products, setProducts] = useState(PRODUCTS); // demo darhol ko'rsatiladi
  const [bannerIdx, setBannerIdx] = useState(0);
  const lang = i18n.language === "ru" ? "ru" : "uz";

  useEffect(() => {
    // Firebase'dan background'da yuklaymiz, foydalanuvchi kutmaydi
    loadProducts();
    const iv = setInterval(() => setBannerIdx(i => (i+1) % BANNERS_UZ.length), 4000);
    return () => clearInterval(iv);
  }, []);

  async function loadProducts() {
    try {
      const q = query(collection(db,"products"), orderBy("createdAt","desc"), limit(40));
      const snap = await getDocs(q);
      const list = snap.docs.map(d=>({id:d.id,...d.data()}));
      if (list.length) setProducts([...list, ...PRODUCTS]);
    } catch { /* demo qoladi */ }
  }

  function handleCart(e, p) {
    e.stopPropagation();
    if (!user) { showToast("⚠️ "+t("toastLoginRequired")); nav("/auth"); return; }
    addToCart(p);
    showToast("🛒 "+t("toastAdded"));
    tgAddToCart(user, p);
  }

  function handleSave(e, p) {
    e.stopPropagation();
    if (!user) { showToast("⚠️ "+t("toastLoginRequired")); nav("/auth"); return; }
    const was = saved.some(s=>s.id===p.id);
    toggleSaved(p);
    showToast(was ? "💔 "+t("toastUnsaved") : "❤️ "+t("toastSaved"));
    if (!was) tgSaveProduct(user, p);
  }

  function goCategory(catId) {
    tgViewCategory(user, catId);
    nav(`/catalog/${catId}`);
  }

  const BANNERS = lang === "ru" ? BANNERS_RU : BANNERS_UZ;
  const PROMOS  = lang === "ru" ? PROMOS_RU  : PROMOS_UZ;
  const b = BANNERS[bannerIdx];

  return (
    <div>
      <div className="site-body" style={{paddingTop:20}}>
        <div className="hero-wrap">
          <div style={{background:b.bg,padding:"48px 56px",borderRadius:12,position:"relative",overflow:"hidden",transition:"background .5s",minHeight:220}}>
            <div style={{position:"absolute",right:0,top:0,bottom:0,width:"45%",background:"rgba(0,0,0,.06)",borderRadius:"0 12px 12px 0"}}/>
            <div className="hero-tag">{b.tag}</div>
            <div className="hero-title" style={{whiteSpace:"pre-line"}}>{b.title}</div>
            <div className="hero-sub">{b.sub}</div>
            <button className="btn btn-accent btn-lg" onClick={()=>nav("/catalog")}>{t("shopNow")}</button>
            <img src={b.img} alt="" className="hero-img" onError={e=>{e.target.style.display="none"}}/>
          </div>
          <div className="hero-dots">
            {BANNERS.map((_,i)=><div key={i} className={`hero-dot ${i===bannerIdx?"active":""}`} onClick={()=>setBannerIdx(i)}/>)}
          </div>
        </div>

        <div className="promo-grid">
          {PROMOS.map((p,i)=>(
            <div key={i} className="promo-card" style={{background:p.bg}} onClick={()=>goCategory(p.cat)}>
              <div className="promo-title">{p.title}</div>
              <div className="promo-sub">{p.sub}</div>
              <div className="promo-icon">{p.icon}</div>
            </div>
          ))}
        </div>

        <div className="section">
          <div className="section-hdr"><span className="section-title">{t("catalog")}</span><Link to="/catalog" className="see-all">{t("catAll")} →</Link></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(8,1fr)",gap:10}}>
            {CATEGORIES.filter(c=>c.id!=="all").slice(0,16).map(c=>(
              <div key={c.id} onClick={()=>goCategory(c.id)}
                style={{background:"#fff",border:"1px solid var(--brd)",borderRadius:10,padding:"14px 8px",textAlign:"center",cursor:"pointer",transition:"all .15s"}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--p)";e.currentTarget.style.boxShadow="0 4px 12px rgba(123,47,190,.1)"}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--brd)";e.currentTarget.style.boxShadow="none"}}>
                <div style={{fontSize:26,marginBottom:6}}>{c.icon}</div>
                <div style={{fontSize:11,fontWeight:600,color:"var(--txt2)",lineHeight:1.3}}>{t(c.key)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="section">
          <div className="section-hdr"><span className="section-title">🔥 {lang==="ru"?"Популярные товары":"Mashhur tovarlar"}</span><Link to="/catalog" className="see-all">{t("catAll")} →</Link></div>
          <div className="product-grid cols-5">
            {products.slice(0,10).map(p=>(
              <ProductCard key={p.id} product={p} lang={lang}
                isSaved={saved.some(s=>s.id===p.id)}
                inCart={cart.some(c=>c.id===p.id)}
                onCart={e=>handleCart(e,p)}
                onSave={e=>handleSave(e,p)}
                onClick={()=>nav(`/product/${p.id}`)}
              />
            ))}
          </div>
        </div>

        <div className="section">
          <div className="section-hdr"><span className="section-title">📱 {t("catElectronics")}</span><Link to="/catalog/phones" className="see-all">{lang==="ru"?"Все":"Hammasi"} →</Link></div>
          <div className="product-grid cols-5">
            {products.filter(p=>["phones","laptops","audio","gadgets","tv"].includes(p.cat)).slice(0,10).map(p=>(
              <ProductCard key={p.id} product={p} lang={lang}
                isSaved={saved.some(s=>s.id===p.id)}
                inCart={cart.some(c=>c.id===p.id)}
                onCart={e=>handleCart(e,p)}
                onSave={e=>handleSave(e,p)}
                onClick={()=>nav(`/product/${p.id}`)}
              />
            ))}
          </div>
        </div>

        <div className="section">
          <div className="section-hdr"><span className="section-title">👗 {t("catClothes")}</span><Link to="/catalog/women" className="see-all">{lang==="ru"?"Все":"Hammasi"} →</Link></div>
          <div className="product-grid cols-5">
            {products.filter(p=>["men","women","kids","shoes","bags"].includes(p.cat)).slice(0,10).map(p=>(
              <ProductCard key={p.id} product={p} lang={lang}
                isSaved={saved.some(s=>s.id===p.id)}
                inCart={cart.some(c=>c.id===p.id)}
                onCart={e=>handleCart(e,p)}
                onSave={e=>handleSave(e,p)}
                onClick={()=>nav(`/product/${p.id}`)}
              />
            ))}
          </div>
        </div>

        <div className="section">
          <div className="section-hdr"><span className="section-title">🛍️ {lang==="ru"?"Все товары":"Barcha tovarlar"}</span><Link to="/catalog" className="see-all">{lang==="ru"?"Все":"Hammasi"} →</Link></div>
          <div className="product-grid cols-5">
            {products.map(p=>(
              <ProductCard key={p.id} product={p} lang={lang}
                isSaved={saved.some(s=>s.id===p.id)}
                inCart={cart.some(c=>c.id===p.id)}
                onCart={e=>handleCart(e,p)}
                onSave={e=>handleSave(e,p)}
                onClick={()=>nav(`/product/${p.id}`)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
