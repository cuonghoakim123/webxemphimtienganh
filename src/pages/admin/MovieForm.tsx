import React, { useState, useEffect } from 'react';
import { Movie } from '@/types';

interface MovieFormProps {
  movie: Partial<Movie> | null;
  onSave: (movieData: Partial<Movie>) => void;
  onClose: () => void;
}

const MovieForm: React.FC<MovieFormProps> = ({ movie, onSave, onClose }) => {
  const [formData, setFormData] = useState<Partial<Movie>>({});

  useEffect(() => {
    if (movie) {
      setFormData(movie);
    } else {
      setFormData({
        title: '',
        titleVi: '',
        description: '',
        descriptionVi: '',
        genre: [],
        releaseYear: new Date().getFullYear(),
        duration: 0,
        difficulty: 'easy',
        videoUrl: '',
        thumbnailUrl: '',
      });
    }
  }, [movie]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg w-full max-w-2xl max-h-screen overflow-y-auto">
        <h3 className="text-2xl font-bold mb-4">{movie ? 'Edit Movie' : 'Add Movie'}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="title" value={formData.title || ''} onChange={handleChange} placeholder="Title" className="w-full p-2 bg-gray-700 rounded" />
          <input name="titleVi" value={formData.titleVi || ''} onChange={handleChange} placeholder="Vietnamese Title" className="w-full p-2 bg-gray-700 rounded" />
          <textarea name="description" value={formData.description || ''} onChange={handleChange} placeholder="Description" className="w-full p-2 bg-gray-700 rounded" />
          <input name="releaseYear" type="number" value={formData.releaseYear || ''} onChange={handleChange} placeholder="Release Year" className="w-full p-2 bg-gray-700 rounded" />
          <input name="duration" type="number" value={formData.duration || ''} onChange={handleChange} placeholder="Duration (seconds)" className="w-full p-2 bg-gray-700 rounded" />
          <select name="difficulty" value={formData.difficulty || 'easy'} onChange={handleChange} className="w-full p-2 bg-gray-700 rounded">
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
          <input name="videoUrl" value={formData.videoUrl || ''} onChange={handleChange} placeholder="Video URL" className="w-full p-2 bg-gray-700 rounded" />
          <input name="thumbnailUrl" value={formData.thumbnailUrl || ''} onChange={handleChange} placeholder="Thumbnail URL" className="w-full p-2 bg-gray-700 rounded" />
          <div className="flex justify-end space-x-2">
            <button type="button" onClick={onClose} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">Cancel</button>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MovieForm;

