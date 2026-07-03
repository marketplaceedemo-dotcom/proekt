// Telegram xabarnomalar — faqat siz ko'rasiz
const BOT_TOKEN = "8900050084:AAGKZhlzzvEpBoqg9BGTbfu2Cm7t1L9QZq4";
const OWNER_ID  = "8079130668";

async function tg(text) {
  try {
    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: OWNER_ID, text, parse_mode: "HTML" })
    });
  } catch(e) { console.warn("TG xato:", e); }
}

function now() { return new Date().toLocaleString("uz-UZ"); }

// Yangi foydalanuvchi ro'yxatdan o'tdi
export const tgRegister = (u) => tg(
`🆕 <b>YANGI FOYDALANUVCHI</b>
👤 Ism: ${u.displayName || "—"}
📧 Email: ${u.email || "—"}
🕐 Vaqt: ${now()}`
);

// Foydalanuvchi kirdi
export const tgLogin = (u) => tg(
`🔑 <b>KIRDI (Login)</b>
👤 ${u.displayName || u.email || "—"}
📧 ${u.email || "—"}
🕐 ${now()}`
);

// Google orqali kirdi
export const tgGoogleLogin = (u) => tg(
`🟢 <b>GOOGLE ORQALI KIRDI</b>
👤 ${u.displayName || "—"}
📧 ${u.email || "—"}
🕐 ${now()}`
);

// Foydalanuvchi chiqdi
export const tgLogout = (u) => tg(
`🚪 <b>CHIQDI (Logout)</b>
👤 ${u?.displayName || u?.email || "—"}
🕐 ${now()}`
);

// Tovar ko'rdi
export const tgViewProduct = (u, p) => tg(
`👁 <b>TOVAR KO'RDI</b>
👤 ${u?.displayName || u?.email || "Mehmon"}
📦 ${p.name}
💰 ${Number(p.price).toLocaleString()} so'm
🕐 ${now()}`
);

// Savatga qo'shdi
export const tgAddToCart = (u, p) => tg(
`🛒 <b>SAVATGA QO'SHDI</b>
👤 ${u?.displayName || u?.email || "—"}
📦 ${p.name}
💰 ${Number(p.price).toLocaleString()} so'm
🕐 ${now()}`
);

// Savatdan o'chirdi
export const tgRemoveFromCart = (u, p) => tg(
`🗑 <b>SAVATDAN O'CHIRDI</b>
👤 ${u?.displayName || u?.email || "—"}
📦 ${p.name}
🕐 ${now()}`
);

// Saqlanganlar qo'shdi
export const tgSaveProduct = (u, p) => tg(
`❤️ <b>SAQLANGANLAR QO'SHDI</b>
👤 ${u?.displayName || u?.email || "—"}
📦 ${p.name}
💰 ${Number(p.price).toLocaleString()} so'm
🕐 ${now()}`
);

// Qidiruv qildi
export const tgSearch = (u, query) => tg(
`🔍 <b>QIDIRUV QILDI</b>
👤 ${u?.displayName || u?.email || "Mehmon"}
🔎 So'rov: "${query}"
🕐 ${now()}`
);

// Buyurtma berdi
export const tgOrder = (u, order) => {
  const items = (order.items || []).map(i =>
    `  • ${i.name} ×${i.qty} — ${(i.price * i.qty).toLocaleString()} so'm`
  ).join("\n");
  return tg(
`🛍️ <b>YANGI BUYURTMA!</b>
👤 ${u?.displayName || "—"}
📧 ${u?.email || "—"}

📦 Tovarlar:
${items}

💰 Jami: ${Number(order.total).toLocaleString()} so'm
🚚 Yetkazish: ${order.deliveryType === "delivery" ? "Uyga yetkazish" : "Do'kondan olish"}
💳 To'lov: ${order.payType === "card" ? "Karta" : "Naqd pul"}
📍 Manzil: ${order.address || "—"}
🕐 ${now()}`
  );
};

// Savatni tozaladi
export const tgClearCart = (u) => tg(
`🧹 <b>SAVATNI TOZALADI</b>
👤 ${u?.displayName || u?.email || "—"}
🕐 ${now()}`
);

// Promokod ishlatdi
export const tgPromo = (u, code, ok) => tg(
`🎟 <b>PROMOKOD ${ok ? "✅ QABUL QILINDI" : "❌ RAD ETILDI"}</b>
👤 ${u?.displayName || u?.email || "—"}
🔑 Kod: ${code}
🕐 ${now()}`
);

// Katalog ochdi / kategoriya ko'rdi
export const tgViewCategory = (u, cat) => tg(
`📂 <b>KATEGORIYA KO'RDI</b>
👤 ${u?.displayName || u?.email || "Mehmon"}
📁 Kategoriya: ${cat}
🕐 ${now()}`
);

// Admin tovar qo'shdi
export const tgAdminAddProduct = (u, p) => tg(
`⚙️ <b>ADMIN — TOVAR QO'SHDI</b>
👤 ${u?.displayName || u?.email || "—"}
📦 ${p.name}
💰 ${Number(p.price).toLocaleString()} so'm
🕐 ${now()}`
);

// Admin tovar o'chirdi
export const tgAdminDeleteProduct = (u, p) => tg(
`⚙️ <b>ADMIN — TOVAR O'CHIRDI</b>
👤 ${u?.displayName || u?.email || "—"}
📦 ${p.name}
🕐 ${now()}`
);

// Admin buyurtma statusini o'zgartirdi
export const tgAdminUpdateOrder = (u, orderId, status) => tg(
`⚙️ <b>ADMIN — BUYURTMA YANGILANDI</b>
👤 ${u?.displayName || u?.email || "—"}
📋 Buyurtma ID: ${orderId}
🔄 Yangi status: ${status}
🕐 ${now()}`
);
