import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { collection, query, where, orderBy, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

const STATUS_CONFIG = {
  new:        { uz:"Yangi",           ru:"Новый",          color:"#7B2FBE", bg:"#F3ECFF", icon:"🆕" },
  confirmed:  { uz:"Tasdiqlandi",     ru:"Подтверждён",    color:"#0891B2", bg:"#ECFEFF", icon:"✅" },
  preparing:  { uz:"Tayyorlanmoqda",  ru:"Готовится",      color:"#D97706", bg:"#FEF3C7", icon:"📦" },
  shipping:   { uz:"Yetkazilmoqda",   ru:"Доставляется",   color:"#2563EB", bg:"#EFF6FF", icon:"🚚" },
  delivered:  { uz:"Yetkazildi",      ru:"Доставлено",     color:"#16A34A", bg:"#DCFCE7", icon:"🎉" },
  cancelled:  { uz:"Bekor qilindi",   ru:"Отменён",        color:"#DC2626", bg:"#FEE2E2", icon:"❌" },
};

const STEPS = ["new","confirmed","preparing","shipping","delivered"];

export default function MyOrdersPage() {
  const { i18n } = useTranslation();
  const nav  = useNavigate();
  const { user } = useAuth();
  const lang = i18n.language === "ru" ? "ru" : "uz";

  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [open,    setOpen]    = useState(null);

  useEffect(() => { if (user) loadOrders(); }, [user]);

  async function loadOrders() {
    setLoading(true);
    try {
      const q = query(
        collection(db, "orders"),
        where("userId", "==", user.uid),
        orderBy("createdAt", "desc")
      );
      const snap = await getDocs(q);
      setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch(e) { console.error(e); }
    setLoading(false);
  }

  const L = lang === "ru" ? {
    title:"Мои заказы", empty:"У вас пока нет заказов", emptySub:"Начните покупки!",
    shop:"За покупками", order:"Заказ", from:"от", total:"Итого:",
    delivery:"Доставка", payment:"Оплата", address:"Адрес",
    home:"Курьером", pickup:"Самовывоз", card:"Картой", cash:"Наличными",
    items:"Товары:", close:"Закрыть", details:"Подробнее",
    loading:"Загрузка..."
  } : {
    title:"Buyurtmalarim", empty:"Hali buyurtma yo'q", emptySub:"Xaridni boshlang!",
    shop:"Xarid qilish", order:"Buyurtma", from:"dan", total:"Jami:",
    delivery:"Yetkazish", payment:"To'lov", address:"Manzil",
    home:"Uyga yetkazish", pickup:"Do'kondan olish", card:"Karta bilan", cash:"Naqd pul",
    items:"Tovarlar:", close:"Yopish", details:"Batafsil",
    loading:"Yuklanmoqda..."
  };

  function fmt(ts) {
    if (!ts) return "—";
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleDateString(lang==="ru"?"ru-RU":"uz-UZ", { day:"2-digit", month:"long", year:"numeric" });
  }

  function StatusBar({ status }) {
    const cur = STEPS.indexOf(status);
    if (status === "cancelled") return (
      <div style={{ display:"flex", alignItems:"center", gap:8, padding:"10px 14px", background:"#FEE2E2", borderRadius:8, fontSize:13, color:"#DC2626", fontWeight:600 }}>
        ❌ {lang==="ru" ? "Заказ отменён" : "Buyurtma bekor qilindi"}
      </div>
    );
    return (
      <div style={{ padding:"12px 0 4px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:0 }}>
          {STEPS.map((s, i) => {
            const cfg  = STATUS_CONFIG[s];
            const done = i <= cur;
            const curr = i === cur;
            return (
              <React.Fragment key={s}>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", flex: i < STEPS.length-1 ? 0 : "none" }}>
                  <div style={{
                    width: curr ? 34 : 26, height: curr ? 34 : 26,
                    borderRadius: "50%",
                    background: done ? cfg.color : "#E5E5E5",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize: curr ? 16 : 12,
                    transition:"all .3s",
                    boxShadow: curr ? `0 0 0 4px ${cfg.bg}` : "none",
                    flexShrink: 0,
                  }}>
                    {done ? <span style={{fontSize:curr?14:11}}>{cfg.icon}</span>
                          : <span style={{width:8,height:8,borderRadius:"50%",background:"#ccc",display:"block"}}/>}
                  </div>
                  <div style={{ fontSize:10, color: done ? cfg.color : "#9E9E9E", marginTop:4, fontWeight: curr ? 700 : 400, whiteSpace:"nowrap", maxWidth:64, textAlign:"center", lineHeight:1.2 }}>
                    {cfg[lang]}
                  </div>
                </div>
                {i < STEPS.length-1 && (
                  <div style={{ flex:1, height:2, background: i < cur ? STATUS_CONFIG[STEPS[i]].color : "#E5E5E5", margin:"0 2px", marginBottom:18, transition:"background .3s" }}/>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    );
  }

  if (loading) return (
    <div className="site-body page-content">
      <h1 style={{fontSize:24,fontWeight:700,marginBottom:24}}>{L.title}</h1>
      {[...Array(3)].map((_,i)=>(
        <div key={i} className="skel" style={{height:120,borderRadius:12,marginBottom:12}}/>
      ))}
    </div>
  );

  return (
    <div className="site-body page-content">
      <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:24}}>
        <button className="btn btn-gray btn-sm" onClick={()=>nav("/profile")}>← {lang==="ru"?"Назад":"Orqaga"}</button>
        <h1 style={{fontSize:24,fontWeight:700}}>{L.title}</h1>
        <span className="badge badge-p" style={{marginLeft:"auto"}}>{orders.length}</span>
      </div>

      {!orders.length ? (
        <div className="empty">
          <span className="empty-icon">🛍️</span>
          <div className="empty-title">{L.empty}</div>
          <div className="empty-sub">{L.emptySub}</div>
          <button className="btn btn-primary btn-lg" onClick={()=>nav("/catalog")}>{L.shop} →</button>
        </div>
      ) : (
        <div style={{display:"flex",flexDirection:"column",gap:16}}>
          {orders.map(o => {
            const cfg = STATUS_CONFIG[o.status] || STATUS_CONFIG.new;
            const isOpen = open === o.id;
            return (
              <div key={o.id} style={{background:"#fff",border:"1px solid var(--brd)",borderRadius:14,overflow:"hidden",boxShadow:"0 2px 8px rgba(0,0,0,.05)"}}>
                {/* HEADER */}
                <div style={{padding:"16px 20px",borderBottom:"1px solid var(--brd)",display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"}}>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:13,color:"var(--gray4)",marginBottom:2}}>
                      {L.order} #{o.id.slice(-8).toUpperCase()} · {fmt(o.createdAt)}
                    </div>
                    <div style={{fontSize:16,fontWeight:700,color:"var(--p)"}}>
                      {Number(o.total).toLocaleString()} so'm
                    </div>
                  </div>
                  <span style={{padding:"5px 14px",borderRadius:99,background:cfg.bg,color:cfg.color,fontSize:13,fontWeight:700,flexShrink:0}}>
                    {cfg.icon} {cfg[lang]}
                  </span>
                  <button className="btn btn-ghost btn-sm" onClick={()=>setOpen(isOpen?null:o.id)}>
                    {isOpen ? (lang==="ru"?"Скрыть":"Yopish") : L.details} {isOpen?"▲":"▼"}
                  </button>
                </div>

                {/* STATUS BAR — har doim ko'rinadi */}
                <div style={{padding:"12px 20px 8px"}}>
                  <StatusBar status={o.status||"new"}/>
                </div>

                {/* TOVARLAR PREVIEW */}
                <div style={{padding:"8px 20px",display:"flex",gap:8,overflowX:"auto",scrollbarWidth:"none"}}>
                  {(o.items||[]).map((item,i)=>(
                    <div key={i} style={{flexShrink:0,textAlign:"center",cursor:"pointer"}} onClick={()=>nav(`/product/${item.id}`)}>
                      <img src={item.img||item.image||`https://picsum.photos/seed/${item.id}/60/60`} alt={item.name}
                        style={{width:52,height:52,borderRadius:8,objectFit:"cover",background:"var(--gray1)",border:"1px solid var(--brd)"}}
                        onError={e=>{e.target.src=`https://picsum.photos/seed/${item.id}x/60/60`}}/>
                      <div style={{fontSize:11,color:"var(--gray4)",marginTop:3}}>×{item.qty}</div>
                    </div>
                  ))}
                </div>

                {/* DETAIL (ochilganda) */}
                {isOpen && (
                  <div style={{padding:"12px 20px 20px",borderTop:"1px solid var(--brd)"}}>
                    {/* TOVARLAR */}
                    <div style={{marginBottom:16}}>
                      <div style={{fontSize:13,fontWeight:600,color:"var(--gray4)",marginBottom:8,textTransform:"uppercase",letterSpacing:.5}}>{L.items}</div>
                      {(o.items||[]).map((item,i)=>(
                        <div key={i} style={{display:"flex",gap:12,alignItems:"center",padding:"8px 0",borderBottom:"1px solid var(--brd)"}}>
                          <img src={item.img||item.image||`https://picsum.photos/seed/${item.id}/48/48`} alt={item.name}
                            style={{width:48,height:48,borderRadius:8,objectFit:"cover",background:"var(--gray1)",flexShrink:0}}
                            onError={e=>{e.target.src=`https://picsum.photos/seed/${item.id}x/48/48`}}/>
                          <div style={{flex:1,minWidth:0}}>
                            <div style={{fontSize:13,fontWeight:500,marginBottom:2,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{item.name}</div>
                            <div style={{fontSize:12,color:"var(--gray4)"}}>×{item.qty} · {Number(item.price).toLocaleString()} so'm</div>
                          </div>
                          <div style={{fontSize:14,fontWeight:700,color:"var(--p)",flexShrink:0}}>{(item.price*item.qty).toLocaleString()}</div>
                        </div>
                      ))}
                    </div>

                    {/* INFO */}
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                      <div style={{background:"var(--gray1)",borderRadius:8,padding:"12px 14px"}}>
                        <div style={{fontSize:11,color:"var(--gray4)",fontWeight:600,marginBottom:4,textTransform:"uppercase"}}>{L.delivery}</div>
                        <div style={{fontSize:13,fontWeight:500}}>
                          {o.deliveryType==="delivery" ? `🚚 ${L.home}` : `🏪 ${L.pickup}`}
                        </div>
                        {o.address && <div style={{fontSize:12,color:"var(--gray4)",marginTop:2}}>📍 {o.address}</div>}
                      </div>
                      <div style={{background:"var(--gray1)",borderRadius:8,padding:"12px 14px"}}>
                        <div style={{fontSize:11,color:"var(--gray4)",fontWeight:600,marginBottom:4,textTransform:"uppercase"}}>{L.payment}</div>
                        <div style={{fontSize:13,fontWeight:500}}>
                          {o.payType==="card" ? `💳 ${L.card}` : `💵 ${L.cash}`}
                        </div>
                        <div style={{fontSize:13,fontWeight:700,color:"var(--p)",marginTop:4}}>{Number(o.total).toLocaleString()} so'm</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
