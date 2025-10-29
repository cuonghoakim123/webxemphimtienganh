# 🔥 FIRESTORE SETUP - TIẾP THEO

## ✅ GOOD NEWS!
Firebase Authentication đã hoạt động! Lỗi `auth/email-already-in-use` chứng tỏ đăng ký đã chạy được.

## ❌ VẤN ĐỀ HIỆN TẠI:
Firestore Database chưa được tạo, nên không thể lưu thông tin user.

---

## 🚀 TẠO FIRESTORE DATABASE (2 PHÚT):

### Bước 1: Truy cập Firestore Console
🔗 **Link trực tiếp**: https://console.firebase.google.com/project/cuong-7f105/firestore

### Bước 2: Tạo Database
1. Click **"Create database"**
2. **Location**: Chọn `asia-southeast1 (Singapore)` - gần Việt Nam nhất
3. **Security rules**: Chọn **"Start in test mode"** 
   - ✅ Cho phép mọi người đọc/ghi (tạm thời)
   - ⚠️ Sau này sẽ deploy production rules
4. Click **"Enable"**
5. Chờ ~30 giây để database được tạo

### Bước 3: Tạo Storage (Bonus)
🔗 **Link**: https://console.firebase.google.com/project/cuong-7f105/storage

1. Click **"Get started"**
2. Chọn **"Start in test mode"**
3. Location: `asia-southeast1`
4. Click **"Done"**

---

## ✅ SAU KHI SETUP:

### Test lại Registration:
1. Mở http://localhost:3000/register
2. Dùng **email mới** (chưa đăng ký)
3. Điền form và submit
4. **Sẽ thành công!** ✨

### Kiểm tra data:
1. Vào Firestore Console
2. Collection: `users`
3. Sẽ thấy user document với thông tin bạn vừa đăng ký

---

## 🎯 CHECKLIST:

- [ ] Firestore Database created (test mode)
- [ ] Storage enabled (optional)
- [ ] Đăng ký với email mới thành công
- [ ] Thấy user data trong Firestore Console
- [ ] Đăng nhập thành công

---

## 💡 TẠI SAO LỖI `email-already-in-use`?

Vì bạn đã thử đăng ký email `cuong@gmail.com` (hoặc email khác) trước đó!

**Giải pháp**:
- Dùng email mới để test
- Hoặc xóa user cũ trong Authentication Console
- Hoặc dùng tính năng Login thay vì Register

---

## 🔒 SECURITY RULES (SAU NÀY):

Hiện tại đang dùng **test mode** = không bảo mật!

Khi deploy production, chạy:
```bash
firebase deploy --only firestore:rules
firebase deploy --only storage:rules
```

Sẽ áp dụng rules từ:
- `firestore.rules` - Chỉ owner mới sửa data của mình
- `storage.rules` - Admin upload, public read

---

**Tạo Firestore Database xong là DONE! 🚀**
