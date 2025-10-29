import React, { useEffect, useState } from 'react';
import { Movie } from '@/types';
import MovieForm from './MovieForm';
import { useAdminStore } from '@/store/adminStore';

const MovieManagement: React.FC = () => {
    const { movies, loading, error, fetchMovies, addMovie, updateMovie, deleteMovie } = useAdminStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Partial<Movie> | null>(null);

  const handleOpenModal = (movie: Partial<Movie> | null = null) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMovie(null);
  };

    const handleSaveMovie = async (movieData: Partial<Movie>) => {
    if (selectedMovie && selectedMovie.id) {
      await updateMovie(selectedMovie.id, movieData);
    } else {
      await addMovie(movieData as Omit<Movie, 'id'>);
    }
    handleCloseModal();
  };

  const handleDeleteMovie = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      await deleteMovie(id);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  if (loading) {
    return <div>Loading movies...</div>;
  }

  if (error) {
    return <div className="text-red-500">Error: {error}</div>;
  }

    return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Movie Management</h1>
        <button onClick={() => handleOpenModal()} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Add Movie
        </button>
      </div>
      <div className="bg-gray-800 rounded-lg shadow-lg p-6">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="p-4">Title</th>
              <th className="p-4">Release Year</th>
              <th className="p-4">Difficulty</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {movies.map((movie) => (
              <tr key={movie.id} className="border-b border-gray-700 hover:bg-gray-700">
                <td className="p-4">{movie.title}</td>
                <td className="p-4">{movie.releaseYear}</td>
                <td className="p-4">{movie.difficulty}</td>
                <td className="p-4">
                  <button onClick={() => handleOpenModal(movie)} className="text-blue-500 hover:underline mr-4">Edit</button>
                  <button onClick={() => handleDeleteMovie(movie.id)} className="text-red-500 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <MovieForm
          movie={selectedMovie}
          onSave={handleSaveMovie}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default MovieManagement;

