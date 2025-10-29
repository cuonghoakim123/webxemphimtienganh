# 🔧 CONSOLE ERRORS - TROUBLESHOOTING GUIDE

## 📊 TỔNG QUAN

File này giải thích tất cả các lỗi console có thể gặp và cách fix.

---

## ❌ LỖI 1: Firebase Configuration Not Found

### Hiện tượng:
```
GET https://identitytoolkit.googleapis.com/v1/projects?key=...
400 (Bad Request)

{"error":{"code":400,"message":"CONFIGURATION_NOT_FOUND","errors":
[{"message":"CONFIGURATION_NOT_FOUND","domain":"global","reason":"invalid"}]}}

Firebase Registration Error Code: auth/configuration-not-found
Firebase Registration Error Message: Firebase: Error (auth/configuration-not-found).
```

### Nguyên nhân:
Firebase Authentication chưa được enable trong Firebase Console.

### Giải pháp:
**✅ Xem file: `FIREBASE_SETUP_URGENT.md`**

Hoặc làm nhanh:
1. Vào: https://console.firebase.google.com/project/cuong-7f105/authentication
2. Click **Get started**
3. Enable **Email/Password**
4. Save

### Sau khi fix:
- ✅ Không còn lỗi 400
- ✅ Có thể đăng ký/đăng nhập
- ✅ Console sạch sẽ

---

## ❌ LỖI 2: Firebase is not initialized

### Hiện tượng:
```javascript
Error: Firebase is not initialized.
```

### Nguyên nhân:
- File `.env` chưa được tạo
- Hoặc `.env` có config sai

### Giải pháp:

#### Kiểm tra file .env:
```bash
# Xem file .env
cat .env
```

Phải có đủ các biến:
```env
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

#### Nếu chưa có .env:
```bash
copy .env.example .env
```

Sau đó lấy config từ Firebase Console:
1. Vào: https://console.firebase.google.com/project/cuong-7f105/settings/general
2. Scroll xuống **Your apps**
3. Click vào Web app
4. Copy config
5. Paste vào `.env`

#### Restart server:
```bash
# Trong terminal đang chạy npm run dev
# Nhấn Ctrl+C để dừng
# Chạy lại:
npm run dev
```

---

## ❌ LỖI 3: auth/operation-not-allowed

### Hiện tượng:
```
Firebase Registration Error Code: auth/operation-not-allowed
```

### Nguyên nhân:
Sign-in method (Email/Password hoặc Google) chưa được enable.

### Giải pháp:
1. Vào: https://console.firebase.google.com/project/cuong-7f105/authentication/providers
2. Click vào **Email/Password**
3. Toggle **Enable**
4. Click **Save**

---

## ❌ LỖI 4: auth/unauthorized-domain

### Hiện tượng:
```
Firebase Error: auth/unauthorized-domain
This domain is not authorized for OAuth operations
```

### Nguyên nhân:
Domain `localhost` chưa được authorize.

### Giải pháp:
1. Vào: https://console.firebase.google.com/project/cuong-7f105/authentication/settings
2. Tab **Authorized domains**
3. Nếu chưa có `localhost`, click **Add domain**
4. Thêm: `localhost`
5. Save

---

## ❌ LỖI 5: Firestore/Storage Errors

### Hiện tượng:
```
FirebaseError: Missing or insufficient permissions
```

### Nguyên nhân:
- Firestore Database chưa được tạo
- Hoặc Storage chưa được enable
- Hoặc security rules quá strict

### Giải pháp:

#### Tạo Firestore:
1. Vào: https://console.firebase.google.com/project/cuong-7f105/firestore
2. Click **Create database**
3. Chọn location: **asia-southeast1**
4. Start in **test mode** (cho development)
5. Enable

#### Enable Storage:
1. Vào: https://console.firebase.google.com/project/cuong-7f105/storage
2. Click **Get started**
3. Start in **test mode**
4. Done

#### Deploy Security Rules:
```bash
firebase deploy --only firestore:rules
firebase deploy --only storage:rules
```

---

## ❌ LỖI 6: CORS Errors

### Hiện tượng:
```
Access to fetch at 'https://...' has been blocked by CORS policy
```

### Nguyên nhân:
Domain chưa được authorize hoặc Firebase config sai.

### Giải pháp:
1. Check `.env` file có đúng không
2. Check authorized domains (Lỗi 4)
3. Restart dev server

---

## ❌ LỖI 7: Module Resolution Errors

### Hiện tượng:
```
Failed to resolve import "lucide-react"
Cannot find module '@/types'
```

### Nguyên nhân:
- Dependencies chưa được cài
- Path alias chưa được config

### Giải pháp:

#### Cài dependencies:
```bash
npm install
```

#### Check tsconfig.json:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

#### Check vite.config.ts:
```typescript
resolve: {
  alias: {
    '@': path.resolve(__dirname, './src'),
  },
}
```

---

## ❌ LỖI 8: Tailwind CSS Errors

### Hiện tượng:
```
The `duration-600` class does not exist
```

### Nguyên nhân:
Sử dụng class không có trong Tailwind.

### Giải pháp:
Thay bằng class hợp lệ:
- `duration-600` → `duration-500`
- `duration-700` → `duration-700` (thêm vào config)

Hoặc thêm vào `tailwind.config.js`:
```javascript
theme: {
  extend: {
    transitionDuration: {
      '600': '600ms',
    }
  }
}
```

---

## ✅ CHECKLIST - CONSOLE CLEAN

Sau khi fix tất cả:

- [ ] No 400 errors
- [ ] No Firebase initialization errors
- [ ] No auth errors
- [ ] No module resolution errors
- [ ] No CORS errors
- [ ] No CSS errors
- [ ] Can register/login successfully
- [ ] All features working

---

## 🎯 QUICK FIX ALL

Nếu muốn fix tất cả lỗi nhanh nhất:

```bash
# 1. Install dependencies
npm install

# 2. Copy env
copy .env.example .env

# 3. Setup Firebase Console (manual - xem FIREBASE_SETUP_URGENT.md)
# - Enable Authentication
# - Create Firestore
# - Enable Storage
# - Authorize localhost

# 4. Restart server
npm run dev
```

---

## 📞 HELP

Nếu vẫn còn lỗi:
1. Check file `FIREBASE_SETUP_URGENT.md`
2. Check file `DEPLOYMENT_GUIDE.md`
3. Check file `DEV_NOTES.md`
4. Open browser DevTools → Console tab
5. Copy error message
6. Google: "[error message] firebase"

---

**Sau khi làm theo guide này, console sẽ sạch 100%! ✨**
