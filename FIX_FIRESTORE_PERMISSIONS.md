# 🚨 FIX FIRESTORE PERMISSIONS ERROR

## ❌ LỖI HIỆN TẠI:

```
Write error: FirebaseError: Missing or insufficient permissions
Read error: FirebaseError: Missing or insufficient permissions  
Users error: FirebaseError: Missing or insufficient permissions
```

## 🎯 NGUYÊN NHÂN:

**Firestore Database chưa được tạo hoặc rules quá strict!**

---

## ✅ GIẢI PHÁP - CHỌN 1 TRONG 2:

### 🔥 Option 1: Tạo Firestore Database (KHUYÊN DÙNG)

#### Bước 1: Truy cập Firestore Console
```
https://console.firebase.google.com/project/cuong-7f105/firestore
```

#### Bước 2: Tạo Database
1. Click **"Create database"** (hoặc "Get started")
2. **Database ID**: `(default)`
3. **Location**: Chọn `asia-southeast1` (Singapore - gần VN)
4. Click **Next**

#### Bước 3: Security Rules
**QUAN TRỌNG**: Chọn **"Start in test mode"**

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true; // Test mode - cho phép tất cả
    }
  }
}
```

5. Click **"Enable"**
6. Chờ 30-60 giây để database được tạo

#### Bước 4: Test lại
1. Reload page: http://localhost:3000/test-firestore
2. Click **"Test Write"**
3. Kết quả: ✅ **"Write thành công!"**

---

### 🔒 Option 2: Deploy Production Rules (Sau này)

Khi sẵn sàng deploy production, dùng rules an toàn hơn:

```bash
firebase deploy --only firestore:rules
```

File `firestore.rules` đã có sẵn với rules:
- ✅ Public read cho movies/subtitles
- ✅ Authenticated users có thể write
- ✅ Users chỉ edit data của mình

---

## 🔍 CHECK STATUS:

### Kiểm tra Firestore đã tạo chưa:

1. **Vào Console**:
   ```
   https://console.firebase.google.com/project/cuong-7f105/firestore
   ```

2. **Xem Database**:
   - Nếu thấy **"Create database"** button → Chưa có database → **Cần tạo**
   - Nếu thấy collections (test, users, etc.) → Đã có database → **OK**

3. **Check Rules**:
   - Click tab **"Rules"**
   - Nếu có `allow read, write: if true;` → Test mode → **OK cho dev**
   - Nếu có rules phức tạp → Production mode → Cần switch về test mode tạm thời

---

## 🎯 QUICK FIX (30 GIÂY):

### Nếu Firestore chưa được tạo:

```
1. Vào: https://console.firebase.google.com/project/cuong-7f105/firestore
2. Click: "Create database"
3. Chọn: "asia-southeast1"
4. Chọn: "Start in test mode" ← QUAN TRỌNG!
5. Click: "Enable"
6. Reload: http://localhost:3000/test-firestore
7. Test: Click "Test Write"
8. Kết quả: ✅ Thành công!
```

---

## 📋 CHECKLIST:

- [ ] Vào Firestore Console
- [ ] Click "Create database" 
- [ ] Chọn location: asia-southeast1
- [ ] Chọn "Start in test mode"
- [ ] Click "Enable"
- [ ] Chờ database được tạo (~30s)
- [ ] Reload test page
- [ ] Test Write thành công
- [ ] Test Read thành công
- [ ] Test Users thành công

---

## ⚠️ LƯU Ý:

### Test Mode vs Production Mode:

**Test Mode** (đang cần):
```
allow read, write: if true;
```
- ✅ Tốt cho development
- ✅ Không cần authentication để test
- ❌ KHÔNG an toàn cho production

**Production Mode** (sau này):
```
allow read, write: if request.auth != null;
```
- ✅ An toàn
- ✅ Chỉ authenticated users
- ✅ Deploy với `firebase deploy --only firestore:rules`

---

## 🚀 SAU KHI FIX:

### Test Page sẽ hoạt động:
- ✅ Test Write → Success
- ✅ Test Read → Hiển thị data
- ✅ Test Users → Hiển thị users

### Registration sẽ hoạt động:
- ✅ Đăng ký thành công
- ✅ User data lưu vào Firestore
- ✅ Xem được trong Console

### All Features:
- ✅ Login/Logout
- ✅ Profile
- ✅ Vocabulary
- ✅ Watchlist
- ✅ Comments

---

## 🆘 NẾU VẪN LỖI:

### Sau khi tạo database mà vẫn lỗi:

1. **Check Rules**:
   ```
   Vào: Firestore → Tab "Rules"
   Đảm bảo có: allow read, write: if true;
   ```

2. **Restart Dev Server**:
   ```bash
   # Trong terminal, nhấn Ctrl+C
   npm run dev
   ```

3. **Hard Reload Browser**:
   ```
   Ctrl + Shift + R (Windows)
   Cmd + Shift + R (Mac)
   ```

4. **Check Console Logs**:
   ```
   F12 → Console tab
   Xem error message chi tiết
   ```

---

**TÓM LẠI**: Vào Firestore Console → Create database → Test mode → Enable → DONE! ✨
