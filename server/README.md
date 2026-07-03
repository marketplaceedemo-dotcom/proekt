# UzumMarket Email Server

## Ishga tushirish

### 1. Papkaga kiring
```bash
cd server
```

### 2. Paketlarni o'rnating
```bash
npm install
```

### 3. .env fayl yarating
```bash
cp .env.example .env
```

### 4. .env faylini to'ldiring
```
MAIL_USER=sizning@gmail.com
MAIL_PASS=xxxx xxxx xxxx xxxx
ADMIN_EMAIL=sizning@gmail.com
PORT=3001
```

### Gmail App Password olish:
1. **Google Account** ga kiring: https://myaccount.google.com
2. **Security** → **2-Step Verification** → Yoqing
3. **Security** → **App passwords** ga kiring
4. **Select app** → "Other (Custom name)" → "UzumMarket" yozing
5. **Generate** → 16 ta belgili parol oling
6. Bu parolni `MAIL_PASS` ga yozing (bo'sh joysiz: `xxxxxxxxxxxx`)

### 5. Serverni ishga tushiring
```bash
npm start
# yoki development uchun:
npm run dev
```

### 6. React ilovani boshqa terminalda ishga tushiring
```bash
cd ..
npm start
```

## Email server nima qiladi?

| Holat | Kim oladi |
|-------|-----------|
| Yangi ro'yxatdan o'tish | Foydalanuvchi + Admin |
| Yangi buyurtma | Foydalanuvchi + Admin |

## Ishlamasa nima qilish?

1. Gmail 2FA yoqilganligini tekshiring
2. App Password to'g'ri kiritilganligini tekshiring (bo'sh joysiz)
3. `npm start` dan keyin `✅ Email server tayyor!` chiqishini kuting
