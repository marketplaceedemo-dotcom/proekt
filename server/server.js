require("dotenv").config();
const express    = require("express");
const nodemailer = require("nodemailer");
const cors       = require("cors");

const app  = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// ═══════════════════════════════════════════════
// NODEMAILER SOZLASH
// Gmail App Password olish:
// 1. Google Account > Security > 2-Step Verification (yoqing)
// 2. Security > App passwords > Other > "UzumMarket"
// 3. 16 ta belgili parol oling — .env fayliga yozing
// ═══════════════════════════════════════════════
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

// Test connection on start
transporter.verify((err, success) => {
  if (err) console.error("❌ Email server xato:", err.message);
  else     console.log("✅ Email server tayyor!");
});

// ── YANGI RO'YXATDAN O'TISH ──────────────────
app.post("/api/email/register", async (req, res) => {
  const { name, email } = req.body;
  try {
    // Foydalanuvchiga xabar
    await transporter.sendMail({
      from:    `"UzumMarket" <${process.env.MAIL_USER}>`,
      to:      email,
      subject: "UzumMarket'ga xush kelibsiz! 🎉",
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
          <div style="background:linear-gradient(135deg,#7B2FBE,#5A1F8F);padding:32px;text-align:center;border-radius:12px 12px 0 0">
            <h1 style="color:#fff;margin:0;font-size:28px">uzum<span style="color:#FFB800">market</span></h1>
          </div>
          <div style="background:#fff;padding:32px;border:1px solid #e8e8e8;border-top:none">
            <h2 style="color:#212121">Assalomu alaykum, ${name || "Foydalanuvchi"}! 👋</h2>
            <p style="color:#616161;font-size:15px;line-height:1.6">
              UzumMarket'ga muvaffaqiyatli ro'yxatdan o'tdingiz.<br>
              Endi minglab tovarlar orasidan xohlagan narsangizni sotib olishingiz mumkin!
            </p>
            <div style="background:#f8f3ff;border-radius:8px;padding:20px;margin:20px 0">
              <p style="margin:0;color:#7B2FBE;font-weight:bold">🎁 Birinchi buyurtmangizga 10% chegirma!</p>
              <p style="margin:8px 0 0;color:#616161;font-size:14px">Promokod: <b>UZUM10</b></p>
            </div>
            <a href="http://localhost:3000" style="display:inline-block;background:#7B2FBE;color:#fff;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:bold;margin-top:8px">
              Xarid qilishni boshlash →
            </a>
          </div>
          <div style="background:#f5f5f5;padding:16px;text-align:center;border-radius:0 0 12px 12px">
            <p style="color:#9e9e9e;font-size:12px;margin:0">© 2024 UzumMarket. Barcha huquqlar himoyalangan.</p>
          </div>
        </div>
      `
    });

    // Adminga xabar
    await transporter.sendMail({
      from:    `"UzumMarket Bot" <${process.env.MAIL_USER}>`,
      to:      process.env.ADMIN_EMAIL,
      subject: `🆕 Yangi foydalanuvchi: ${name || email}`,
      html: `
        <h3>Yangi ro'yxatdan o'tish</h3>
        <p><b>Ism:</b> ${name || "—"}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Vaqt:</b> ${new Date().toLocaleString("uz-UZ")}</p>
      `
    });

    res.json({ ok: true });
  } catch(e) {
    console.error("Register email xato:", e.message);
    res.status(500).json({ ok: false, error: e.message });
  }
});

// ── BUYURTMA TASDIQLASH ──────────────────────
app.post("/api/email/order", async (req, res) => {
  const { order, user } = req.body;
  if (!order || !user) return res.status(400).json({ ok: false, error: "Ma'lumot yetishmayapti" });

  const itemsHtml = (order.items || []).map(i =>
    `<tr>
      <td style="padding:8px;border-bottom:1px solid #eee">${i.name}</td>
      <td style="padding:8px;border-bottom:1px solid #eee;text-align:center">${i.qty}</td>
      <td style="padding:8px;border-bottom:1px solid #eee;text-align:right">${(i.price*i.qty).toLocaleString()} so'm</td>
    </tr>`
  ).join("");

  try {
    // Mijozga buyurtma tasdiqi
    if (user.email) {
      await transporter.sendMail({
        from:    `"UzumMarket" <${process.env.MAIL_USER}>`,
        to:      user.email,
        subject: `✅ Buyurtmangiz qabul qilindi — ${Number(order.total).toLocaleString()} so'm`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
            <div style="background:linear-gradient(135deg,#7B2FBE,#5A1F8F);padding:32px;text-align:center;border-radius:12px 12px 0 0">
              <h1 style="color:#fff;margin:0;font-size:24px">✅ Buyurtma qabul qilindi!</h1>
            </div>
            <div style="background:#fff;padding:32px;border:1px solid #e8e8e8;border-top:none">
              <p style="color:#616161">Hurmatli <b>${user.displayName || user.email}</b>,</p>
              <p style="color:#616161">Buyurtmangiz muvaffaqiyatli qabul qilindi. Tez orada siz bilan bog'lanamiz.</p>

              <h3 style="color:#212121;margin:24px 0 12px">Buyurtma tarkibi:</h3>
              <table style="width:100%;border-collapse:collapse">
                <thead>
                  <tr style="background:#f8f3ff">
                    <th style="padding:10px;text-align:left;font-size:13px;color:#7B2FBE">Tovar</th>
                    <th style="padding:10px;text-align:center;font-size:13px;color:#7B2FBE">Miqdor</th>
                    <th style="padding:10px;text-align:right;font-size:13px;color:#7B2FBE">Narx</th>
                  </tr>
                </thead>
                <tbody>${itemsHtml}</tbody>
                <tfoot>
                  <tr>
                    <td colspan="2" style="padding:12px;font-weight:bold;color:#212121">Jami:</td>
                    <td style="padding:12px;font-weight:bold;color:#7B2FBE;text-align:right">${Number(order.total).toLocaleString()} so'm</td>
                  </tr>
                </tfoot>
              </table>

              <div style="background:#f8f3ff;border-radius:8px;padding:16px;margin:20px 0">
                <p style="margin:0;font-size:14px;color:#616161">
                  🚚 <b>Yetkazish:</b> ${order.deliveryType === "delivery" ? "Uyga yetkazish (1-3 kun)" : "Do'kondan olish"}<br>
                  💳 <b>To'lov:</b> ${order.payType === "card" ? "Karta bilan" : "Naqd pul"}<br>
                  ${order.address ? `📍 <b>Manzil:</b> ${order.address}` : ""}
                </p>
              </div>
            </div>
            <div style="background:#f5f5f5;padding:16px;text-align:center;border-radius:0 0 12px 12px">
              <p style="color:#9e9e9e;font-size:12px;margin:0">© 2024 UzumMarket</p>
            </div>
          </div>
        `
      });
    }

    // Adminga buyurtma xabari
    await transporter.sendMail({
      from:    `"UzumMarket Bot" <${process.env.MAIL_USER}>`,
      to:      process.env.ADMIN_EMAIL,
      subject: `🛍️ Yangi buyurtma — ${Number(order.total).toLocaleString()} so'm`,
      html: `
        <h3>Yangi buyurtma!</h3>
        <p><b>Mijoz:</b> ${user.displayName || "—"}</p>
        <p><b>Email:</b> ${user.email || "—"}</p>
        <p><b>Jami:</b> ${Number(order.total).toLocaleString()} so'm</p>
        <p><b>Yetkazish:</b> ${order.deliveryType === "delivery" ? "Uyga" : "Filialdan"}</p>
        <p><b>To'lov:</b> ${order.payType === "card" ? "Karta" : "Naqd"}</p>
        <p><b>Manzil:</b> ${order.address || "—"}</p>
        <h4>Tovarlar:</h4>
        <ul>${(order.items||[]).map(i=>`<li>${i.name} × ${i.qty} — ${(i.price*i.qty).toLocaleString()} so'm</li>`).join("")}</ul>
        <p><b>Vaqt:</b> ${new Date().toLocaleString("uz-UZ")}</p>
      `
    });

    res.json({ ok: true });
  } catch(e) {
    console.error("Order email xato:", e.message);
    res.status(500).json({ ok: false, error: e.message });
  }
});

// Health check
app.get("/", (req, res) => res.json({ status: "UzumMarket Email Server ishlayapti ✅" }));

app.listen(PORT, () => {
  console.log(`\n🚀 Email server: http://localhost:${PORT}`);
  console.log(`📧 Email: ${process.env.MAIL_USER || "⚠️ MAIL_USER sozlanmagan!"}`);
});
