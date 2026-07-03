import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
  const { t, i18n } = useTranslation();
  const { registerEmail, loginEmail, loginGoogle } = useAuth();
  const nav = useNavigate();
  const lang = i18n.language === "ru" ? "ru" : "uz";

  const [tab,     setTab]     = useState("login");
  const [name,    setName]    = useState("");
  const [email,   setEmail]   = useState("");
  const [pass,    setPass]    = useState("");
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  async function handleSubmit() {
    if (loading) return;
    setError("");
    // Validation
    if (!email.trim()) { setError(lang==="ru"?"Введите email":"Email kiriting"); return; }
    if (pass.length < 6) { setError(lang==="ru"?"Пароль минимум 6 символов":"Parol kamida 6 ta belgi"); return; }
    if (tab === "register" && !name.trim()) { setError(lang==="ru"?"Введите имя":"Ismingizni kiriting"); return; }

    setLoading(true);
    try {
      if (tab === "register") {
        await registerEmail(email.trim(), pass, name.trim());
      } else {
        await loginEmail(email.trim(), pass);
      }
      nav("/");
    } catch(e) {
      const code = e.code || "";
      const msg = code === "auth/user-not-found" || code === "auth/invalid-credential"
        ? (lang==="ru" ? "Неверный email или пароль" : "Email yoki parol noto'g'ri")
        : code === "auth/wrong-password"
        ? (lang==="ru" ? "Неверный пароль" : "Parol noto'g'ri")
        : code === "auth/email-already-in-use"
        ? (lang==="ru" ? "Этот email уже зарегистрирован" : "Bu email allaqachon ro'yxatdan o'tgan")
        : code === "auth/invalid-email"
        ? (lang==="ru" ? "Неверный формат email" : "Email manzil noto'g'ri")
        : code === "auth/network-request-failed"
        ? (lang==="ru" ? "Ошибка сети. Проверьте интернет" : "Internet aloqasini tekshiring")
        : (lang==="ru" ? "Ошибка: " : "Xato: ") + e.message;
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    if (loading) return;
    setError("");
    setLoading(true);
    try {
      await loginGoogle();
      nav("/");
    } catch(e) {
      setError((lang==="ru"?"Ошибка Google: ":"Google xato: ") + e.message);
    } finally {
      setLoading(false);
    }
  }

  const labels = lang === "ru" ? {
    title:"uzummarket",
    tagline:"Покупайте по лучшим ценам",
    login:"Войти", register:"Регистрация",
    namePh:"Имя Фамилия", emailPh:"example@mail.com", passPh:"Минимум 6 символов",
    nameL:"Полное имя", emailL:"Электронная почта", passL:"Пароль",
    googleBtn:"Войти через Google", orLabel:"или",
    submitLogin:"Войти", submitRegister:"Зарегистрироваться",
    back:"← На главную"
  } : {
    title:"uzummarket",
    tagline:"Eng yaxshi narxlarda xarid qiling",
    login:"Kirish", register:"Ro'yxatdan o'tish",
    namePh:"Ism Familiya", emailPh:"example@mail.com", passPh:"Kamida 6 ta belgi",
    nameL:"To'liq ism", emailL:"Email manzil", passL:"Parol",
    googleBtn:"Google orqali kirish", orLabel:"yoki",
    submitLogin:"Kirish", submitRegister:"Ro'yxatdan o'tish",
    back:"← Bosh sahifaga qaytish"
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo-big">uzum<span>market</span></div>
          <div className="auth-tagline">{labels.tagline}</div>
        </div>
        <div className="auth-body">
          <div className="auth-tabs">
            <button className={`auth-tab ${tab==="login"?"active":""}`}
              onClick={()=>{setTab("login");setError("");}}>
              {labels.login}
            </button>
            <button className={`auth-tab ${tab==="register"?"active":""}`}
              onClick={()=>{setTab("register");setError("");}}>
              {labels.register}
            </button>
          </div>

          {/* Google */}
          <button className="google-btn" onClick={handleGoogle} disabled={loading}>
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            {loading ? "..." : labels.googleBtn}
          </button>

          <div className="divider-or"><span>{labels.orLabel}</span></div>

          {tab==="register" && (
            <div className="inp-g">
              <label className="inp-lbl">{labels.nameL}</label>
              <input className="inp" value={name}
                onChange={e=>setName(e.target.value)}
                placeholder={labels.namePh}
                disabled={loading}
              />
            </div>
          )}

          <div className="inp-g">
            <label className="inp-lbl">{labels.emailL}</label>
            <input className="inp" type="email" value={email}
              onChange={e=>setEmail(e.target.value)}
              placeholder={labels.emailPh}
              onKeyDown={e=>e.key==="Enter"&&handleSubmit()}
              disabled={loading}
            />
          </div>

          <div className="inp-g">
            <label className="inp-lbl">{labels.passL}</label>
            <input className="inp" type="password" value={pass}
              onChange={e=>setPass(e.target.value)}
              placeholder={labels.passPh}
              onKeyDown={e=>e.key==="Enter"&&handleSubmit()}
              disabled={loading}
            />
          </div>

          {error && (
            <div style={{color:"var(--err)",fontSize:13,padding:"10px 14px",background:"#FEE2E2",borderRadius:8,marginBottom:12,lineHeight:1.4}}>
              ⚠️ {error}
            </div>
          )}

          <button
            className="btn btn-primary btn-full btn-lg"
            onClick={handleSubmit}
            disabled={loading}
            style={{opacity:loading?0.7:1}}
          >
            {loading
              ? <span style={{display:"flex",alignItems:"center",gap:8,justifyContent:"center"}}>
                  <span style={{width:16,height:16,border:"2px solid rgba(255,255,255,.4)",borderTopColor:"#fff",borderRadius:"50%",display:"inline-block",animation:"spin 0.8s linear infinite"}}/>
                  {lang==="ru"?"Загрузка...":"Yuklanmoqda..."}
                </span>
              : tab==="login" ? labels.submitLogin : labels.submitRegister
            }
          </button>

          <div className="tc mt-16">
            <Link to="/" style={{color:"var(--gray4)",fontSize:13}}>{labels.back}</Link>
          </div>
        </div>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
