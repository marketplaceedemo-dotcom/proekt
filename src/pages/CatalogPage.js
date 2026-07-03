import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Layout";
import { tgAddToCart, tgSaveProduct, tgSearch, tgViewCategory } from "../utils/telegram";
import { PRODUCTS, CATEGORIES } from "../utils/products";
import ProductCard from "../components/ProductCard";

export default function CatalogPage() {
  const { t, i18n } = useTranslation();
  const nav = useNavigate();
  const { cat } = useParams();
  const [sp] = useSearchParams();
  const q = sp.get("q") || "";
  const { addToCart, toggleSaved, saved, cart } = useCart();
  const { user } = useAuth();
  const showToast = useToast();
  const [all, setAll] = useState(PRODUCTS); // demo darhol
  const [sort, setSort] = useState("popular");
  const [minP, setMinP] = useState("");
  const [maxP, setMaxP] = useState("");
  const lang = i18n.language === "ru" ? "ru" : "uz";

  const SORTS = lang === "ru"
    ? [{key:"popular",label:"Популярные"},{key:"cheap",label:"Сначала дешевле"},{key:"exp",label:"Сначала дороже"},{key:"new",label:"Новинки"}]
    : [{key:"popular",label:"Mashhur"},{key:"cheap",label:"Arzon avval"},{key:"exp",label:"Qimmat avval"},{key:"new",label:"Yangi"}];

  useEffect(() => { loadAll(); }, []);
  useEffect(() => {
    if (cat) tgViewCategory(user, cat);
    if (q) tgSearch(user, q);
  }, [cat, q]);

  async function loadAll() {
    try {
      const snap = await getDocs(query(collection(db,"products"), orderBy("createdAt","desc")));
      const list = snap.docs.map(d=>({id:d.id,...d.data()}));
      if (list.length) setAll([...list, ...PRODUCTS]);
    } catch { /* demo qoladi */ }
  }

  let filtered = [...all];
  if (cat) filtered = filtered.filter(p => p.cat === cat || p.category === cat);
  if (q) filtered = filtered.filter(p => {
    const name = ((lang==="ru"&&p.nameRu)?p.nameRu:p.name)||"";
    return name.toLowerCase().includes(q.toLowerCase()) || (p.brand||"").toLowerCase().includes(q.toLowerCase());
  });
  if (minP) filtered = filtered.filter(p => p.price >= Number(minP));
  if (maxP) filtered = filtered.filter(p => p.price <= Number(maxP));
  if (sort==="cheap") filtered.sort((a,b)=>a.price-b.price);
  else if (sort==="exp") filtered.sort((a,b)=>b.price-a.price);
  else if (sort==="new") filtered.sort((a,b)=>(b.createdAt||"").localeCompare(a.createdAt||""));

  function handleCart(e, p) {
    e.stopPropagation();
    if (!user) { showToast("⚠️ "+t("toastLoginRequired")); nav("/auth"); return; }
    addToCart(p); showToast("🛒 "+t("toastAdded")); tgAddToCart(user, p);
  }
  function handleSave(e, p) {
    e.stopPropagation();
    if (!user) { showToast("⚠️ "+t("toastLoginRequired")); nav("/auth"); return; }
    const was = saved.some(s=>s.id===p.id);
    toggleSaved(p); showToast(was?"💔 "+t("toastUnsaved"):"❤️ "+t("toastSaved"));
    if (!was) tgSaveProduct(user, p);
  }

  const catObj = CATEGORIES.find(c=>c.id===cat);
  const title = catObj ? t(catObj.key) : q ? `"${q}"` : t("catalog");
  const homeLabel = lang === "ru" ? "Главная" : "Bosh sahifa";
  const allLabel  = lang === "ru" ? "Все" : "Hammasi";
  const filterLabel = lang === "ru" ? "Фильтр" : "Filter";
  const catsLabel = lang === "ru" ? "Категории" : "Kategoriyalar";
  const priceLabel = lang === "ru" ? "Диапазон цен" : "Narx oralig'i";
  const fromLabel = lang === "ru" ? "от" : "dan";
  const toLabel = lang === "ru" ? "до" : "gacha";
  const resetLabel = lang === "ru" ? "Сбросить" : "Tozalash";
  const sortLabel = lang === "ru" ? "Сортировка:" : "Saralash:";
  const resultsLabel = lang === "ru" ? "результатов" : "ta natija";
  const productsCountLabel = lang === "ru" ? "товаров" : "ta tovar";

  return (
    <div className="site-body page-content">
      <div style={{display:"flex",gap:4,fontSize:13,color:"var(--gray4)",marginBottom:20,alignItems:"center"}}>
        <span style={{cursor:"pointer",color:"var(--p)"}} onClick={()=>nav("/")}>{homeLabel}</span>
        <span style={{color:"var(--gray3)"}}>›</span>
        <span>{title}</span>
        <span style={{marginLeft:"auto",color:"var(--gray4)"}}>{filtered.length} {productsCountLabel}</span>
      </div>
      <div className="catalog-layout">
        <div className="filter-box">
          <div className="filter-title">🔽 {filterLabel}</div>
          <div className="filter-section">
            <h4>{catsLabel}</h4>
            <div style={{display:"flex",flexDirection:"column",gap:4}}>
              <div style={{padding:"7px 10px",borderRadius:6,cursor:"pointer",background:!cat?"var(--p)":"transparent",color:!cat?"#fff":"var(--txt2)",fontSize:13,fontWeight:500,transition:"all .15s"}} onClick={()=>nav("/catalog")}>{allLabel}</div>
              {CATEGORIES.filter(c=>c.id!=="all").map(c=>(
                <div key={c.id} style={{padding:"7px 10px",borderRadius:6,cursor:"pointer",background:cat===c.id?"var(--p)":"transparent",color:cat===c.id?"#fff":"var(--txt2)",fontSize:13,fontWeight:500,transition:"all .15s"}}
                  onClick={()=>nav(`/catalog/${c.id}`)}>
                  {c.icon} {t(c.key)}
                </div>
              ))}
            </div>
          </div>
          <div className="filter-section">
            <h4>{priceLabel}</h4>
            <div className="price-inputs">
              <input className="inp" value={minP} onChange={e=>setMinP(e.target.value)} placeholder={fromLabel} type="number"/>
              <span className="price-dash">—</span>
              <input className="inp" value={maxP} onChange={e=>setMaxP(e.target.value)} placeholder={toLabel} type="number"/>
            </div>
          </div>
          <button className="btn btn-ghost btn-full btn-sm" onClick={()=>{setMinP("");setMaxP("");}}>{resetLabel}</button>
        </div>
        <div>
          <div className="sort-bar">
            <span style={{fontSize:14,fontWeight:600,color:"var(--txt2)"}}>{sortLabel}</span>
            {SORTS.map(s=>(
              <button key={s.key} className={`sort-btn ${sort===s.key?"active":""}`} onClick={()=>setSort(s.key)}>{s.label}</button>
            ))}
            <span className="result-count">{filtered.length} {resultsLabel}</span>
          </div>
          {filtered.length===0 ? (
            <div className="empty"><span className="empty-icon">🔍</span><div className="empty-title">{t("notFound")}</div><div className="empty-sub">{t("notFoundSub")}</div><button className="btn btn-primary" onClick={()=>nav("/catalog")}>{lang==="ru"?"Посмотреть все":"Hammasi ko'rish"}</button></div>
          ) : (
            <div className="product-grid cols-4">
              {filtered.map(p=>(
                <ProductCard key={p.id} product={p} lang={lang}
                  isSaved={saved.some(s=>s.id===p.id)}
                  inCart={cart.some(c=>c.id===p.id)}
                  onCart={e=>handleCart(e,p)}
                  onSave={e=>handleSave(e,p)}
                  onClick={()=>nav(`/product/${p.id}`)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
