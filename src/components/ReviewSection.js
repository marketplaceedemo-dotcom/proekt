import React, { useState, useEffect } from "react";
import { collection, query, where, orderBy, getDocs, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

export default function ReviewSection({ productId, lang }) {
  const { user, userData } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating,  setRating]  = useState(5);
  const [text,    setText]    = useState("");
  const [sending, setSending] = useState(false);
  const [sent,    setSent]    = useState(false);
  const [hover,   setHover]   = useState(0);

  const L = lang === "ru" ? {
    title:"Отзывы покупателей", noReviews:"Пока нет отзывов. Будьте первым!",
    your:"Ваш отзыв", placeholder:"Поделитесь своим мнением о товаре...",
    send:"Отправить отзыв", sending:"Отправка...", sent:"Отзыв отправлен! Спасибо.",
    login:"Войдите чтобы оставить отзыв", avg:"Средняя оценка",
    verified:"Проверенный покупатель"
  } : {
    title:"Xaridorlar izohlari", noReviews:"Hali izoh yo'q. Birinchi bo'ling!",
    your:"Sizning izohingiz", placeholder:"Tovar haqida fikringizni yozing...",
    send:"Izoh yuborish", sending:"Yuborilmoqda...", sent:"Izoh yuborildi! Rahmat.",
    login:"Izoh yozish uchun kiring", avg:"O'rtacha baho",
    verified:"Tasdiqlangan xaridor"
  };

  useEffect(() => { loadReviews(); }, [productId]);

  async function loadReviews() {
    setLoading(true);
    try {
      const q = query(
        collection(db, "reviews"),
        where("productId", "==", productId),
        orderBy("createdAt", "desc")
      );
      const snap = await getDocs(q);
      setReviews(snap.docs.map(d => ({ id:d.id, ...d.data() })));
    } catch(e) { console.error(e); }
    setLoading(false);
  }

  async function submitReview() {
    if (!text.trim() || sending) return;
    setSending(true);
    try {
      await addDoc(collection(db, "reviews"), {
        productId,
        userId:      user.uid,
        userName:    userData?.displayName || user.email || "Foydalanuvchi",
        userEmail:   user.email || "",
        rating,
        text:        text.trim(),
        createdAt:   serverTimestamp(),
        verified:    true,
      });
      setText("");
      setRating(5);
      setSent(true);
      setTimeout(() => setSent(false), 3000);
      loadReviews();
    } catch(e) { console.error(e); }
    setSending(false);
  }

  const avg = reviews.length
    ? (reviews.reduce((s,r) => s + (r.rating||5), 0) / reviews.length).toFixed(1)
    : null;

  const dist = [5,4,3,2,1].map(n => ({
    n, count: reviews.filter(r => r.rating === n).length,
    pct: reviews.length ? Math.round(reviews.filter(r=>r.rating===n).length / reviews.length * 100) : 0
  }));

  function Stars({ val, size=16, interactive=false, onSet, onHover, onLeave }) {
    return (
      <div style={{display:"flex",gap:2}}>
        {[1,2,3,4,5].map(n => (
          <span key={n}
            style={{fontSize:size,cursor:interactive?"pointer":"default",color: n<=val?"#FFB800":"#E0E0E0",transition:"color .1s"}}
            onClick={()=>interactive&&onSet&&onSet(n)}
            onMouseEnter={()=>interactive&&onHover&&onHover(n)}
            onMouseLeave={()=>interactive&&onLeave&&onLeave()}
          >★</span>
        ))}
      </div>
    );
  }

  function fmt(ts) {
    if (!ts) return "";
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleDateString(lang==="ru"?"ru-RU":"uz-UZ", { day:"2-digit", month:"long", year:"numeric" });
  }

  return (
    <div style={{marginTop:40}}>
      <h2 style={{fontSize:20,fontWeight:700,marginBottom:20}}>{L.title}</h2>

      {/* SUMMARY */}
      {reviews.length > 0 && (
        <div style={{display:"grid",gridTemplateColumns:"auto 1fr",gap:24,background:"#fff",border:"1px solid var(--brd)",borderRadius:14,padding:20,marginBottom:24,alignItems:"center"}}>
          <div style={{textAlign:"center",paddingRight:24,borderRight:"1px solid var(--brd)"}}>
            <div style={{fontSize:56,fontWeight:900,color:"var(--txt)",lineHeight:1}}>{avg}</div>
            <Stars val={Math.round(avg)} size={20}/>
            <div style={{fontSize:13,color:"var(--gray4)",marginTop:4}}>{reviews.length} {lang==="ru"?"отзывов":"ta izoh"}</div>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            {dist.map(d => (
              <div key={d.n} style={{display:"flex",alignItems:"center",gap:8}}>
                <span style={{fontSize:13,color:"var(--gray4)",width:8,textAlign:"right"}}>{d.n}</span>
                <span style={{color:"#FFB800",fontSize:14}}>★</span>
                <div style={{flex:1,height:8,background:"var(--gray2)",borderRadius:99,overflow:"hidden"}}>
                  <div style={{width:`${d.pct}%`,height:"100%",background:"#FFB800",borderRadius:99,transition:"width .4s"}}/>
                </div>
                <span style={{fontSize:12,color:"var(--gray4)",width:24,textAlign:"right"}}>{d.count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* WRITE REVIEW */}
      <div style={{background:"var(--p2)",border:"1px solid var(--brd)",borderRadius:14,padding:20,marginBottom:24}}>
        <div style={{fontSize:15,fontWeight:700,marginBottom:14}}>{L.your}</div>
        {!user ? (
          <div style={{fontSize:14,color:"var(--gray4)",display:"flex",alignItems:"center",gap:8}}>
            🔒 {L.login}
          </div>
        ) : sent ? (
          <div style={{fontSize:14,color:"var(--ok)",fontWeight:600,display:"flex",alignItems:"center",gap:8}}>
            ✅ {L.sent}
          </div>
        ) : (
          <>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
              <span style={{fontSize:14,color:"var(--gray4)"}}>
                {lang==="ru"?"Оценка:":"Baho:"}
              </span>
              <Stars
                val={hover||rating} size={28} interactive
                onSet={setRating}
                onHover={setHover}
                onLeave={()=>setHover(0)}
              />
              <span style={{fontSize:14,fontWeight:700,color:"#FFB800"}}>{hover||rating}/5</span>
            </div>
            <textarea
              value={text}
              onChange={e=>setText(e.target.value)}
              placeholder={L.placeholder}
              rows={3}
              style={{width:"100%",padding:"12px 14px",border:"1.5px solid var(--brd)",borderRadius:8,fontSize:14,fontFamily:"inherit",resize:"vertical",outline:"none"}}
              onFocus={e=>e.target.style.borderColor="var(--p)"}
              onBlur={e=>e.target.style.borderColor="var(--brd)"}
            />
            <button className="btn btn-primary" style={{marginTop:10}} onClick={submitReview} disabled={sending||!text.trim()}>
              {sending ? L.sending : L.send}
            </button>
          </>
        )}
      </div>

      {/* REVIEWS LIST */}
      {loading ? (
        <div>{[...Array(2)].map((_,i)=><div key={i} className="skel" style={{height:80,borderRadius:10,marginBottom:10}}/>)}</div>
      ) : reviews.length === 0 ? (
        <div style={{textAlign:"center",padding:"40px 20px",color:"var(--gray4)",background:"#fff",border:"1px solid var(--brd)",borderRadius:14}}>
          <div style={{fontSize:40,marginBottom:10}}>💬</div>
          <div style={{fontSize:15,fontWeight:500,color:"var(--txt2)"}}>{L.noReviews}</div>
        </div>
      ) : (
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {reviews.map(r => (
            <div key={r.id} style={{background:"#fff",border:"1px solid var(--brd)",borderRadius:14,padding:"16px 20px"}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                <div style={{width:38,height:38,borderRadius:"50%",background:"var(--pl)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:700,color:"var(--p)",flexShrink:0}}>
                  {(r.userName||"U").slice(0,2).toUpperCase()}
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
                    <span style={{fontSize:14,fontWeight:600}}>{r.userName}</span>
                    {r.verified && (
                      <span style={{fontSize:11,background:"#DCFCE7",color:"#16A34A",padding:"1px 8px",borderRadius:99,fontWeight:600}}>
                        ✓ {L.verified}
                      </span>
                    )}
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginTop:2}}>
                    <Stars val={r.rating||5} size={13}/>
                    <span style={{fontSize:12,color:"var(--gray4)"}}>{fmt(r.createdAt)}</span>
                  </div>
                </div>
              </div>
              <p style={{fontSize:14,color:"var(--txt2)",lineHeight:1.6,margin:0}}>{r.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
