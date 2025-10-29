import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useMovieStore } from '@/store/movieStore';
import { Movie } from '@/types';
import { PlayCircle, Star, Clock } from 'lucide-react';
import { formatDuration } from '@/utils/helpers';

const Home: React.FC = () => {
  const { featuredMovies, trendingMovies, fetchFeaturedMovies, fetchTrendingMovies } = useMovieStore();

  useEffect(() => {
    fetchFeaturedMovies();
    fetchTrendingMovies();
  }, [fetchFeaturedMovies, fetchTrendingMovies]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-r from-blue-900 to-purple-900">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative container-custom h-full flex flex-col justify-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Học Tiếng Anh <br />
            Qua Phim Ảnh
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl">
            Xem phim với phụ đề song ngữ, tra từ điển trực tiếp, và luyện nghe hiệu quả
          </p>
          <div className="flex gap-4">
            <Link to="/movie/1" className="btn-primary inline-flex items-center gap-2">
              <PlayCircle size={24} />
              Bắt Đầu Xem
            </Link>
            <Link to="/register" className="btn-secondary">
              Đăng Ký Miễn Phí
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Movies */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-8">Phim Nổi Bật</h2>
          <div className="movie-grid">
            {featuredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Movies */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-8">Đang Thịnh Hành</h2>
          <div className="movie-grid">
            {trendingMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">Tính Năng Nổi Bật</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              title="Phụ Đề Song Ngữ"
              description="Hiển thị cả tiếng Anh và tiếng Việt, giúp bạn học từ vựng trong ngữ cảnh"
              icon="📚"
            />
            <FeatureCard
              title="Tra Từ Điển"
              description="Click vào từ để tra nghĩa ngay lập tức, lưu vào danh sách học tập"
              icon="📖"
            />
            <FeatureCard
              title="Luyện Nghe"
              description="Lặp lại câu thoại, điều chỉnh tốc độ phát để luyện nghe hiệu quả"
              icon="🎧"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

// Movie Card Component
const MovieCard: React.FC<{ movie: Movie }> = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.id}`} className="group">
      <div className="bg-white rounded-lg overflow-hidden shadow-md card-hover">
        <div className="relative aspect-[2/3]">
          <img
            src={movie.thumbnailUrl}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-60 transition-opacity flex items-center justify-center">
            <PlayCircle size={48} className="text-white" />
          </div>
          <div className="absolute top-2 right-2">
            <span className={`badge ${getDifficultyColor(movie.difficulty)}`}>
              {movie.difficulty}
            </span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-1">{movie.title}</h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{movie.description}</p>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Star size={16} className="text-yellow-400 fill-yellow-400" />
              <span>{movie.rating.toFixed(1)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={16} />
              <span>{formatDuration(movie.duration)}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

// Feature Card Component
const FeatureCard: React.FC<{ title: string; description: string; icon: string }> = ({
  title,
  description,
  icon,
}) => {
  return (
    <div className="text-center p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

const getDifficultyColor = (difficulty: string): string => {
  switch (difficulty) {
    case 'easy':
      return 'bg-green-100 text-green-800';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800';
    case 'hard':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export default Home;
