import React, { useState, useRef, useEffect, createContext, useContext, useCallback } from "react";
import { Outlet, Link, NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { CATEGORIES, PRODUCTS, SEARCH_SUGGESTIONS } from "../utils/products";

export const ToastCtx = createContext(() => {});
export const useToast = () => useContext(ToastCtx);

export default function Layout() {
  const { t, i18n: i18nInst } = useTranslation();
  const { cartCount, savedCount } = useCart();
  const { user, userData, isAdmin } = useAuth();
  const nav = useNavigate();

  const [lang,  setLang]  = useState(i18nInst.language === "ru" ? "ru" : "uz");
  const [toast, setToast] = useState({ msg:"", show:false });
  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showDrop, setShowDrop] = useState(false);
  const searchRef = useRef(null);
  const dropRef   = useRef(null);

  const showToast = useCallback(msg => {
    setToast({ msg, show:true });
    setTimeout(() => setToast(p => ({ ...p, show:false })), 2800);
  }, []);

  function toggleLang() {
    const next = lang === "uz" ? "ru" : "uz";
    setLang(next);
    localStorage.setItem("lang", next);
    i18n.changeLanguage(next);
  }

  function handleSearch(val) {
    setSearch(val);
    if (!val.trim()) { setSuggestions([]); setShowDrop(false); return; }
    const q = val.toLowerCase();
    const fromProducts = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) || (p.nameRu||"").toLowerCase().includes(q) || (p.brand||"").toLowerCase().includes(q)
    ).slice(0, 4).map(p => ({ text: lang === "uz" ? p.name : (p.nameRu || p.name), type:"product", id: p.id }));
    const fromSugg = SEARCH_SUGGESTIONS.filter(s => s.toLowerCase().includes(q))
      .slice(0, Math.max(0, 4 - fromProducts.length)).map(s => ({ text:s, type:"suggestion" }));
    setSuggestions([...fromProducts, ...fromSugg]);
    setShowDrop(true);
  }

  function doSearch(query) {
    setShowDrop(false);
    if (query) { nav(`/catalog?q=${encodeURIComponent(query)}`); setSearch(query); }
  }

  function handleKey(e) {
    if (e.key === "Enter" && search.trim()) doSearch(search);
    if (e.key === "Escape") setShowDrop(false);
  }

  useEffect(() => {
    function handleClick(e) {
      if (dropRef.current && !dropRef.current.contains(e.target) && !searchRef.current.contains(e.target))
        setShowDrop(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const cats = CATEGORIES.slice(0, 18);

  return (
    <ToastCtx.Provider value={showToast}>
      <div className="site-wrap">
        {/* TOP BAR */}
        <div className="topbar">
          <div className="topbar-inner">
            <div style={{ display:"flex", gap:16 }}>
              <span>{lang==="ru" ? "Доставка: 1-3 дня" : "Yetkazish: 1-3 kun"}</span>
              <span>|</span>
              <span>{lang==="ru" ? "Бесплатный возврат" : "Bepul qaytarish"}</span>
            </div>
            <div style={{ display:"flex", gap:16, alignItems:"center" }}>
              {isAdmin && <Link to="/admin" style={{ color:"var(--gold)",fontWeight:700 }}>⚙ Admin</Link>}
              {user
                ? <Link to="/profile" style={{ color:"rgba(255,255,255,.8)" }}>👤 {userData?.displayName || user.email}</Link>
                : <Link to="/auth">{lang==="ru" ? "Вход / Регистрация" : "Kirish / Ro'yxatdan o'tish"}</Link>}
            </div>
          </div>
        </div>

        {/* MAIN HEADER */}
        <header className="header">
          <div className="header-inner">
            <Link to="/" className="logo">uzum<span>market</span></Link>

            {/* SEARCH */}
            <div className="search-box" ref={searchRef}>
              <div className="search-inner">
                <input
                  value={search}
                  onChange={e => handleSearch(e.target.value)}
                  onKeyDown={handleKey}
                  onFocus={() => search && setShowDrop(true)}
                  placeholder={t("searchPlaceholder")}
                />
                <button className="search-btn" onClick={() => doSearch(search)}>
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                  {lang==="ru" ? "Поиск" : "Qidirish"}
                </button>
              </div>
              {showDrop && suggestions.length > 0 && (
                <div className="search-dropdown" ref={dropRef}>
                  {suggestions.map((s, i) => (
                    <div key={i} className="search-item" onClick={() => s.type === "product" ? nav(`/product/${s.id}`) : doSearch(s.text)}>
                      <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                      <span dangerouslySetInnerHTML={{ __html: s.text.replace(new RegExp(`(${search})`, "gi"), "<b>$1</b>") }}/>
                      {s.type === "product" && <span style={{ marginLeft:"auto", fontSize:11, color:"var(--gray4)", flexShrink:0 }}>Tovar</span>}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ACTIONS */}
            <div className="hdr-actions">
              <button className="lang-switcher" onClick={toggleLang}>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 1 0 20M12 2a14.5 14.5 0 0 0 0 20M2 12h20"/></svg>
                {lang === "uz" ? "O'Z" : "RU"}
              </button>
              <div className="hdr-divider"/>
              <Link to="/saved" className="hdr-btn">
                <svg fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                {savedCount > 0 && <span className="hdr-badge">{savedCount}</span>}
                <span>{t("saved")}</span>
              </Link>
              <Link to="/cart" className="hdr-btn">
                <svg fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                {cartCount > 0 && <span className="hdr-badge">{cartCount}</span>}
                <span>{t("cart")}</span>
              </Link>
              <Link to={user ? "/profile" : "/auth"} className="hdr-btn">
                <svg fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                <span>{user ? (userData?.displayName?.split(" ")[0] || t("profile")) : t("login")}</span>
              </Link>
            </div>
          </div>

          {/* CATEGORY BAR */}
          <div className="catbar">
            <div className="catbar-inner">
              <button className="catbar-btn" onClick={() => nav("/catalog")}>
                <span className="icon">🛍️</span> {t("catAll")}
              </button>
              {cats.filter(c => c.id !== "all").map(c => (
                <button key={c.id} className="catbar-btn" onClick={() => nav(`/catalog/${c.id}`)}>
                  <span className="icon">{c.icon}</span> {t(c.key)}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* CONTENT */}
        <main style={{ flex:1 }}>
          <Outlet />
        </main>

        {/* FOOTER */}
        <footer style={{ background:var_pd(), borderTop:"1px solid rgba(255,255,255,.1)", color:"rgba(255,255,255,.7)", padding:"28px 0", marginTop:40 }}>
          <div className="site-body" style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:20 }}>
            <div>
              <div className="logo" style={{ fontSize:22, marginBottom:8 }}>uzum<span style={{color:"#FFB800"}}>market</span></div>
              <div style={{ fontSize:13 }}>© 2024 UzumMarket. {lang==="ru" ? "Все права защищены." : "Barcha huquqlar himoyalangan."}</div>
            </div>
            <div style={{ display:"flex", gap:32, flexWrap:"wrap" }}>
              {(lang==="ru"
                ? [["Компания",["О нас","Новости","Карьера"]],["Помощь",["Условия продажи","Возврат","Контакты"]]]
                : [["Kompaniya",["Biz haqimizda","Yangiliklar","Karyera"]],["Yordam",["Savdo qoidalari","Qaytarish","Kontakt"]]]
              ).map(([title, links]) => (
                <div key={title}>
                  <div style={{ fontWeight:700, color:"#fff", marginBottom:8, fontSize:14 }}>{title}</div>
                  {links.map(l => <div key={l} style={{ fontSize:13, marginBottom:4, cursor:"pointer" }}>{l}</div>)}
                </div>
              ))}
            </div>
          </div>
        </footer>

        <div className={`toast ${toast.show?"show":""}`}>{toast.msg}</div>
      </div>
    </ToastCtx.Provider>
  );
}

function var_pd() { return "#5A1F8F"; }
