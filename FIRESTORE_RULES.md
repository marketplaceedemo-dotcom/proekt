# Firestore Rules

Firebase Console → Firestore Database → Rules ga boring va quyidagini joylashtiring:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Foydalanuvchilar o'z ma'lumotlarini o'qiy/yoza oladi
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }

    // Savatcha — faqat o'zining
    match /carts/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // Buyurtmalar — o'zi yoza oladi, o'qiy oladi
    match /orders/{orderId} {
      allow create: if request.auth != null;
      allow read: if request.auth != null &&
        (resource.data.userId == request.auth.uid || 
         request.auth.token.email in ["marketplaceedemo@gmail.com"]);
      allow update: if request.auth != null &&
        request.auth.token.email in ["marketplaceedemo@gmail.com"];
    }

    // Tovarlar — hamma o'qiy oladi, faqat admin yoza oladi
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null &&
        request.auth.token.email in ["marketplaceedemo@gmail.com"];
    }

    // Izohlar — hamma o'qiy oladi, login qilganlar yoza oladi
    match /reviews/{reviewId} {
      allow read: if true;
      allow create: if request.auth != null;
    }
  }
}
```

## Qo'llash:
1. Firebase Console → Firestore Database → Rules
2. Yuqoridagi kodni joylashtiring
3. "Publish" tugmasini bosing
