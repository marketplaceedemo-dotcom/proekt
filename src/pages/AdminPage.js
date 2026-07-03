import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, orderBy, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Layout";
import { tgAdminAddProduct, tgAdminDeleteProduct, tgAdminUpdateOrder } from "../utils/telegram";
import { CATEGORIES } from "../utils/products";

export default function AdminPage() {
  const { t } = useTranslation();
  const nav = useNavigate();
  const { userData } = useAuth();
  const showToast = useToast();
  const [tab,      setTab]      = useState("products");
  const [products, setProducts] = useState([]);
  const [orders,   setOrders]   = useState([]);
  const [users,    setUsers]    = useState([]);
  const [modal,    setModal]    = useState(false);
  const [editing,  setEditing]  = useState(null);
  const [form,     setForm]     = useState(emptyForm());
  const [loading,  setLoading]  = useState(true);

  useEffect(() => { loadAll(); }, []);

  async function loadAll() {
    setLoading(true);
    try {
      const [ps,os,us] = await Promise.all([
        getDocs(query(collection(db,"products"),orderBy("createdAt","desc"))),
        getDocs(query(collection(db,"orders"),  orderBy("createdAt","desc"))),
        getDocs(query(collection(db,"users"),   orderBy("createdAt","desc"))),
      ]);
      setProducts(ps.docs.map(d=>({id:d.id,...d.data()})));
      setOrders(  os.docs.map(d=>({id:d.id,...d.data()})));
      setUsers(   us.docs.map(d=>({id:d.id,...d.data()})));
    } catch(e) { showToast("❌ "+e.message); }
    setLoading(false);
  }

  function emptyForm() { return {name:"",nameRu:"",price:"",oldPrice:"",cat:"phones",brand:"",img:"",description:""}; }

  async function saveProduct() {
    if (!form.name||!form.price) { showToast("❌ Nom va narx kiriting"); return; }
    const data = { name:form.name.trim(), nameRu:form.nameRu.trim(), price:Number(form.price), oldPrice:form.oldPrice?Number(form.oldPrice):null, cat:form.cat, brand:form.brand.trim(), img:form.img.trim(), description:form.description.trim(), rating:4.5, cnt:0 };
    try {
      if (editing) {
        await updateDoc(doc(db,"products",editing), data);
        showToast("✅ Yangilandi");
        tgAdminAddProduct(userData, {...data, name: data.name+" (yangilandi)"});
      } else {
        await addDoc(collection(db,"products"),{...data,createdAt:serverTimestamp()});
        showToast("✅ Qo'shildi");
        tgAdminAddProduct(userData, data);
      }
      setModal(false); loadAll();
    } catch(e) { showToast("❌ "+e.message); }
  }

  async function deleteProd(p) {
    if (!window.confirm(`"${p.name}" ni o'chirishni tasdiqlaysizmi?`)) return;
    try { await deleteDoc(doc(db,"products",p.id)); showToast("🗑️ O'chirildi"); tgAdminDeleteProduct(userData,p); loadAll(); }
    catch(e) { showToast("❌ "+e.message); }
  }

  async function updateStatus(id, status) {
    try {
      await updateDoc(doc(db,"orders",id), { status });
      showToast("✅ Status yangilandi");
      tgAdminUpdateOrder(userData, id, STATUS_LABELS[status]||status);
      loadAll();
    } catch(e) { showToast("❌ "+e.message); }
  }

  const STATUS_LABELS = {
    new:"Yangi 🆕", confirmed:"Tasdiqlandi ✅", preparing:"Tayyorlanmoqda 📦",
    shipping:"Yetkazilmoqda 🚚", delivered:"Yetkazildi 🎉", cancelled:"Bekor ❌"
  };
  const STATUS_COLORS = {
    new:"badge-p", confirmed:"badge-ok", preparing:"badge-warn",
    shipping:"badge-ok", delivered:"badge-ok", cancelled:"badge-err"
  };

  return (
    <div style={{minHeight:"100vh",background:"#f5f5f5"}}>
      <div className="admin-wrap">
        <div className="admin-hdr">
          <div>
            <div style={{fontSize:22,fontWeight:800}}>⚙️ Admin Panel</div>
            <div style={{fontSize:13,opacity:.8,marginTop:2}}>{userData?.displayName} · {userData?.email}</div>
          </div>
          <div style={{display:"flex",gap:10,alignItems:"center"}}>
            <button className="btn btn-sm" style={{background:"rgba(255,255,255,.2)",color:"#fff"}} onClick={loadAll}>↻ Yangilash</button>
            <button className="btn btn-sm" style={{background:"rgba(255,255,255,.15)",color:"#fff"}} onClick={()=>nav("/")}>← Saytga qaytish</button>
          </div>
        </div>

        {/* STATS */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:24}}>
          {[["📦 Tovarlar",products.length,"var(--p)"],["🛍️ Buyurtmalar",orders.length,"var(--ok)"],["👥 Foydalanuvchilar",users.length,"var(--acc)"]].map(([label,count,color])=>(
            <div key={label} className="card" style={{textAlign:"center",padding:20}}>
              <div style={{fontSize:32,fontWeight:800,color}}>{count}</div>
              <div style={{fontSize:14,color:"var(--gray4)",marginTop:4}}>{label}</div>
            </div>
          ))}
        </div>

        <div className="admin-tabs">
          <button className={`admin-tab ${tab==="products"?"active":""}`} onClick={()=>setTab("products")}>📦 Tovarlar ({products.length})</button>
          <button className={`admin-tab ${tab==="orders"?"active":""}`}   onClick={()=>setTab("orders")}>🛍️ Buyurtmalar ({orders.length})</button>
          <button className={`admin-tab ${tab==="users"?"active":""}`}    onClick={()=>setTab("users")}>👥 Foydalanuvchilar ({users.length})</button>
        </div>

        {/* PRODUCTS TAB */}
        {tab==="products" && (
          <div>
            <div style={{display:"flex",justifyContent:"flex-end",marginBottom:12}}>
              <button className="btn btn-primary" onClick={()=>{setEditing(null);setForm(emptyForm());setModal(true);}}>+ Tovar qo'shish</button>
            </div>
            <table className="data-table">
              <thead><tr><th>Rasm</th><th>Nomi</th><th>Narxi</th><th>Kategoriya</th><th>Brend</th><th>Amallar</th></tr></thead>
              <tbody>
                {products.map(p=>(
                  <tr key={p.id}>
                    <td><img className="table-img" src={p.img||p.image||`https://picsum.photos/seed/${p.id}/60/60`} alt="" onError={e=>{e.target.src=`https://picsum.photos/seed/${p.id}x/60/60`}}/></td>
                    <td style={{maxWidth:220,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.name}</td>
                    <td style={{fontWeight:600,color:"var(--p)",whiteSpace:"nowrap"}}>{Number(p.price).toLocaleString()} so'm</td>
                    <td><span className="badge badge-p">{p.cat||p.category||"—"}</span></td>
                    <td>{p.brand||"—"}</td>
                    <td>
                      <div style={{display:"flex",gap:6}}>
                        <button className="btn btn-xs btn-ghost" onClick={()=>{setEditing(p.id);setForm({name:p.name||"",nameRu:p.nameRu||"",price:p.price||"",oldPrice:p.oldPrice||"",cat:p.cat||p.category||"phones",brand:p.brand||"",img:p.img||p.image||"",description:p.description||""});setModal(true);}}>Tahrirlash</button>
                        <button className="btn btn-xs btn-err" onClick={()=>deleteProd(p)}>O'chirish</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!products.length && !loading && <div className="empty" style={{padding:40}}><div className="empty-sub">Tovarlar yo'q. Qo'shing!</div></div>}
          </div>
        )}

        {/* ORDERS TAB */}
        {tab==="orders" && (
          <div>
            {!orders.length && !loading && <div className="empty" style={{padding:40}}><div className="empty-sub">Buyurtmalar yo'q</div></div>}
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {orders.map(o=>(
                <div key={o.id} style={{background:"#fff",border:"1px solid var(--brd)",borderRadius:14,overflow:"hidden"}}>
                  {/* TOP */}
                  <div style={{padding:"14px 18px",background:"var(--gray1)",display:"flex",alignItems:"center",gap:12,flexWrap:"wrap",borderBottom:"1px solid var(--brd)"}}>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
                        <span style={{fontSize:13,fontWeight:700}}>#{o.id.slice(-8).toUpperCase()}</span>
                        <span style={{fontSize:12,color:"var(--gray4)"}}>{o.createdAt?.toDate?o.createdAt.toDate().toLocaleString("uz-UZ"):"—"}</span>
                      </div>
                      <div style={{display:"flex",alignItems:"center",gap:8,marginTop:4,flexWrap:"wrap"}}>
                        <span style={{fontSize:13,fontWeight:600,color:"var(--txt)"}}>👤 {o.userName||"—"}</span>
                        <span style={{fontSize:12,color:"var(--gray4)"}}>📧 {o.userEmail||"—"}</span>
                      </div>
                    </div>
                    <div style={{fontSize:18,fontWeight:800,color:"var(--p)",flexShrink:0}}>{Number(o.total).toLocaleString()} so'm</div>
                  </div>
                  {/* ITEMS */}
                  <div style={{padding:"10px 18px",display:"flex",gap:8,overflowX:"auto",scrollbarWidth:"none",borderBottom:"1px solid var(--brd)"}}>
                    {(o.items||[]).map((item,i)=>(
                      <div key={i} style={{flexShrink:0,display:"flex",alignItems:"center",gap:6,background:"var(--p2)",borderRadius:8,padding:"4px 10px"}}>
                        <span style={{fontSize:12,fontWeight:500,color:"var(--txt2)",maxWidth:120,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.name}</span>
                        <span style={{fontSize:11,color:"var(--gray4)"}}>×{item.qty}</span>
                      </div>
                    ))}
                  </div>
                  {/* BOTTOM */}
                  <div style={{padding:"12px 18px",display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"}}>
                    <div style={{display:"flex",gap:8,fontSize:13,color:"var(--gray4)"}}>
                      <span>{o.deliveryType==="delivery"?"🚚 Uyga":"🏪 Do'kondan"}</span>
                      <span>·</span>
                      <span>{o.payType==="card"?"💳 Karta":"💵 Naqd"}</span>
                      {o.address && <><span>·</span><span>📍 {o.address}</span></>}
                    </div>
                    <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:10}}>
                      <span className={`badge ${STATUS_COLORS[o.status]||"badge-p"}`}>{STATUS_LABELS[o.status||"new"]}</span>
                      <select value={o.status||"new"} onChange={e=>updateStatus(o.id,e.target.value)}
                        style={{padding:"6px 10px",borderRadius:8,border:"1.5px solid var(--brd)",fontSize:13,outline:"none",background:"#fff",cursor:"pointer"}}>
                        <option value="new">🆕 Yangi</option>
                        <option value="confirmed">✅ Tasdiqlandi</option>
                        <option value="preparing">📦 Tayyorlanmoqda</option>
                        <option value="shipping">🚚 Yetkazilmoqda</option>
                        <option value="delivered">🎉 Yetkazildi</option>
                        <option value="cancelled">❌ Bekor qilindi</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* USERS TAB */}
        {tab==="users" && (
          <table className="data-table">
            <thead><tr><th>Ism</th><th>Email</th><th>Rol</th><th>Ro'yxatdan o'tgan</th></tr></thead>
            <tbody>
              {users.map(u=>(
                <tr key={u.id}>
                  <td style={{fontWeight:600,display:"flex",alignItems:"center",gap:8}}>
                    {u.photoURL?<img src={u.photoURL} alt="" style={{width:32,height:32,borderRadius:"50%",objectFit:"cover"}}/>:<div style={{width:32,height:32,borderRadius:"50%",background:"var(--pl)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:"var(--p)",flexShrink:0}}>{(u.displayName||u.email||"U").slice(0,2).toUpperCase()}</div>}
                    {u.displayName||"—"}
                  </td>
                  <td>{u.email||"—"}</td>
                  <td><span className={`badge ${u.role==="admin"?"badge-err":"badge-p"}`}>{u.role||"user"}</span></td>
                  <td style={{fontSize:13,color:"var(--gray4)"}}>{u.createdAt?new Date(u.createdAt).toLocaleDateString("uz-UZ"):"—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* MODAL */}
      {modal && (
        <div className="modal-ov" onClick={e=>e.target===e.currentTarget&&setModal(false)}>
          <div className="modal">
            <div className="modal-title">{editing?"Tovarni tahrirlash":"Yangi tovar qo'shish"}</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
              <div className="inp-g" style={{gridColumn:"1/-1"}}><label className="inp-lbl">Nomi (O'zbekcha) *</label><input className="inp" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder="iPhone 15 Pro"/></div>
              <div className="inp-g" style={{gridColumn:"1/-1"}}><label className="inp-lbl">Nomi (Ruscha)</label><input className="inp" value={form.nameRu} onChange={e=>setForm(f=>({...f,nameRu:e.target.value}))} placeholder="iPhone 15 Pro (RU)"/></div>
              <div className="inp-g"><label className="inp-lbl">Narxi (so'm) *</label><input className="inp" type="number" value={form.price} onChange={e=>setForm(f=>({...f,price:e.target.value}))} placeholder="9850000"/></div>
              <div className="inp-g"><label className="inp-lbl">Eski narxi</label><input className="inp" type="number" value={form.oldPrice} onChange={e=>setForm(f=>({...f,oldPrice:e.target.value}))} placeholder="11000000"/></div>
              <div className="inp-g"><label className="inp-lbl">Kategoriya</label><select className="inp" value={form.cat} onChange={e=>setForm(f=>({...f,cat:e.target.value}))}>{CATEGORIES.filter(c=>c.id!=="all").map(c=><option key={c.id} value={c.id}>{c.icon} {c.id}</option>)}</select></div>
              <div className="inp-g"><label className="inp-lbl">Brend</label><input className="inp" value={form.brand} onChange={e=>setForm(f=>({...f,brand:e.target.value}))} placeholder="Apple"/></div>
              <div className="inp-g" style={{gridColumn:"1/-1"}}><label className="inp-lbl">Rasm URL</label><input className="inp" value={form.img} onChange={e=>setForm(f=>({...f,img:e.target.value}))} placeholder="https://..."/></div>
              {form.img && <div style={{gridColumn:"1/-1"}}><img src={form.img} alt="" style={{width:"100%",height:140,objectFit:"cover",borderRadius:8}} onError={e=>{e.target.style.display="none"}}/></div>}
              <div className="inp-g" style={{gridColumn:"1/-1"}}><label className="inp-lbl">Tavsif</label><textarea className="inp" value={form.description} onChange={e=>setForm(f=>({...f,description:e.target.value}))} rows={3} placeholder="Tovar haqida..." style={{resize:"vertical"}}/></div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:4}}>
              <button className="btn btn-gray btn-full" onClick={()=>setModal(false)}>Bekor qilish</button>
              <button className="btn btn-primary btn-full" onClick={saveProduct}>Saqlash</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
