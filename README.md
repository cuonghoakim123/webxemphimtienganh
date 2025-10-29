# Web Xem Phim Tiếng Anh 🎬📚

Hệ thống web xem phim trực tuyến với phụ đề song ngữ, tích hợp tính năng học tiếng Anh thông minh.

## 🚀 Tính năng chính

### 1. Xem phim với phụ đề song ngữ
- Hiển thị phụ đề tiếng Anh và tiếng Việt đồng thời
- Tự động đồng bộ phụ đề với video
- Tùy chỉnh kích thước, màu sắc, vị trí phụ đề

### 2. Tra từ điển trực tiếp
- Click vào từ trong phụ đề để tra nghĩa
- Hiển thị phiên âm, định nghĩa, ví dụ
- Lưu từ vựng vào danh sách cá nhân

### 3. Luyện nghe thông minh
- Lặp lại câu thoại nhiều lần
- Điều chỉnh tốc độ phát
- Đánh dấu câu khó để ôn tập

### 4. Quản lý học tập
- Lưu lịch sử xem phim
- Danh sách phim yêu thích (Watchlist)
- Theo dõi tiến độ học từ vựng
- Flashcard ôn tập từ vựng

### 5. Tương tác cộng đồng
- Bình luận và thảo luận về phim
- Đánh giá phim (Rating)
- Chia sẻ từ vựng học được

### 6. Gợi ý thông minh
- Gợi ý phim dựa trên lịch sử xem
- Gợi ý phim theo thể loại yêu thích
- Phim phù hợp với trình độ tiếng Anh

## 🛠️ Công nghệ sử dụng

### Frontend
- **React 18** + **TypeScript**
- **Vite** - Build tool siêu nhanh
- **Tailwind CSS** + **Material-UI** - UI Framework
- **Video.js** - Video player
- **Zustand** - State management
- **React Router** - Routing

### Backend & Database
- **Firebase Authentication** - Đăng ký/Đăng nhập
- **Firebase Firestore** - NoSQL Database
- **Firebase Storage** - Lưu trữ video và phụ đề
- **Firebase Hosting** - Deploy website

## 📦 Cấu trúc Database (Firestore)

### Collections

#### 1. **users**
```typescript
{
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  favoriteGenres: string[];
  createdAt: Timestamp;
  lastActive: Timestamp;
}
```

#### 2. **movies**
```typescript
{
  id: string;
  title: string;
  titleVi: string;
  description: string;
  descriptionVi: string;
  genre: string[];
  releaseYear: number;
  duration: number; // seconds
  rating: number;
  ratingCount: number;
  difficulty: 'easy' | 'medium' | 'hard';
  videoUrl: string;
  thumbnailUrl: string;
  trailerUrl?: string;
  director: string;
  cast: string[];
  createdAt: Timestamp;
  views: number;
}
```

#### 3. **subtitles**
```typescript
{
  id: string;
  movieId: string;
  language: 'en' | 'vi';
  fileUrl: string;
  format: 'vtt' | 'srt';
  createdAt: Timestamp;
}
```

#### 4. **comments**
```typescript
{
  id: string;
  movieId: string;
  userId: string;
  userName: string;
  userPhoto?: string;
  content: string;
  rating?: number;
  createdAt: Timestamp;
  likes: number;
  replies?: Comment[];
}
```

#### 5. **vocabulary**
```typescript
{
  id: string;
  userId: string;
  word: string;
  definition: string;
  example: string;
  movieId: string;
  movieTitle: string;
  timestamp: number; // video timestamp
  phonetic?: string;
  audioUrl?: string;
  learned: boolean;
  reviewCount: number;
  nextReview: Timestamp;
  createdAt: Timestamp;
}
```

#### 6. **watchHistory**
```typescript
{
  id: string;
  userId: string;
  movieId: string;
  progress: number; // seconds
  completed: boolean;
  lastWatched: Timestamp;
}
```

#### 7. **watchlist**
```typescript
{
  id: string;
  userId: string;
  movieId: string;
  addedAt: Timestamp;
}
```

## 🚦 Cài đặt và chạy dự án

### ⚡ Quick Start (5 phút)

```bash
# 1. Cài đặt dependencies
cd c:\laragon\www\webxemphimtienganh
npm install

# 2. Copy và cấu hình environment
copy .env.example .env
# Mở .env và điền thông tin Firebase (xem DEPLOYMENT_GUIDE.md)

# 3. Chạy development server
npm run dev
```

Truy cập: **http://localhost:3000**

### 📚 Hướng dẫn chi tiết

- **[QUICK_START.md](QUICK_START.md)** - Bắt đầu nhanh trong 5 phút
- **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** - Hướng dẫn setup Firebase và deploy
- **[TECHNICAL_DOCS.md](TECHNICAL_DOCS.md)** - Tài liệu kỹ thuật chi tiết
- **[DEV_NOTES.md](DEV_NOTES.md)** - Ghi chú phát triển

### 🔧 Commands

```bash
npm run dev       # Chạy dev server (port 3000)
npm run build     # Build production
npm run preview   # Preview production build
npm run lint      # Check code quality
npm run deploy    # Deploy lên Firebase Hosting
```

## 📁 Cấu trúc thư mục

```
src/
├── components/          # Reusable components
│   ├── auth/           # Authentication components
│   ├── common/         # Common components (Button, Modal, etc)
│   ├── layout/         # Layout components (Header, Footer, Sidebar)
│   ├── movie/          # Movie-related components
│   ├── player/         # Video player components
│   └── vocabulary/     # Vocabulary components
├── pages/              # Page components
│   ├── Home.tsx
│   ├── MovieDetail.tsx
│   ├── Watch.tsx
│   ├── Profile.tsx
│   ├── Vocabulary.tsx
│   └── Admin.tsx
├── services/           # Firebase services
│   ├── firebase.ts
│   ├── auth.service.ts
│   ├── movie.service.ts
│   ├── comment.service.ts
│   └── vocabulary.service.ts
├── store/              # Zustand stores
│   ├── authStore.ts
│   ├── movieStore.ts
│   └── vocabularyStore.ts
├── types/              # TypeScript types
│   └── index.ts
├── utils/              # Utility functions
│   ├── dictionary.ts
│   ├── subtitle.ts
│   └── helpers.ts
├── hooks/              # Custom React hooks
│   └── useAuth.ts
├── styles/             # Global styles
│   └── index.css
├── App.tsx
└── main.tsx
```

## 🎯 Roadmap phát triển

- [x] Setup project structure
- [ ] Xây dựng Authentication system
- [ ] Thiết kế UI/UX responsive
- [ ] Tích hợp video player với phụ đề
- [ ] Phát triển tính năng tra từ điển
- [ ] Xây dựng hệ thống bình luận
- [ ] Phát triển tính năng học từ vựng
- [ ] Implement recommendation system
- [ ] Deploy lên Firebase Hosting
- [ ] Testing và optimization

## 📝 License

MIT License - Tự do sử dụng cho mục đích học tập và thương mại.

## 👥 Đóng góp

Mọi đóng góp đều được chào đón! Hãy tạo Pull Request hoặc Issue.

---

**Happy Coding! 🚀**
