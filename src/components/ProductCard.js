import React from "react";
import { useTranslation } from "react-i18next";

export default function ProductCard({ product:p, isSaved, inCart, onCart, onSave, onClick, lang }) {
  const { t } = useTranslation();
  const disc = p.oldPrice ? Math.round((1-p.price/p.oldPrice)*100) : 0;
  const stars = Math.round(p.rating||4);
  const name = (lang==="ru" && p.nameRu) ? p.nameRu : p.name;

  return (
    <div className="pcard" onClick={onClick}>
      {disc>0 && <div className="disc-tag">-{disc}%</div>}
      <div className="pcard-img-wrap">
        <img className="pcard-img" src={p.img||p.image||`https://picsum.photos/seed/${p.id}/300/300`} alt={name} loading="lazy"
          onError={e=>{e.target.src=`https://picsum.photos/seed/${p.id}x/300/300`}}/>
      </div>
      <div className="pcard-body">
        {p.brand && <div className="pcard-brand">{p.brand}</div>}
        <div className="pcard-name">{name}</div>
        <div style={{display:"flex",alignItems:"baseline",flexWrap:"wrap",gap:4}}>
          <span className="pcard-price">{Number(p.price).toLocaleString()} so'm</span>
          {p.oldPrice && <span className="pcard-old">{Number(p.oldPrice).toLocaleString()}</span>}
        </div>
        <div className="pcard-rating">
          <span className="stars">{"★".repeat(stars)}{"☆".repeat(5-stars)}</span>
          <span style={{marginLeft:4}}>{p.rating||"4.5"}</span>
          <span style={{color:"var(--gray4)",marginLeft:4}}>({p.cnt||p.ratingCount||0})</span>
        </div>
        <div className="pcard-actions">
          <button className={`pcard-cart ${inCart?"in":"add"}`} onClick={onCart}>
            {inCart ? "✓ "+t("inCart") : t("addToCart")}
          </button>
          <button className={`pcard-wish ${isSaved?"active":""}`} onClick={onSave}>
            <svg width="16" height="16" fill={isSaved?"#DC2626":"none"} stroke={isSaved?"#DC2626":"#9E9E9E"} strokeWidth="2" viewBox="0 0 24 24">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
