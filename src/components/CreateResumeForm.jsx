import React, { useState } from 'react';
import { Input } from './Inputs';
import { useNavigate } from 'react-router-dom';
import { axiosInstance } from '../utils/axiosInstance';
import { API_PATHS } from '../utils/apiPaths';

const CreateResumeForm = ({ onClose, onSuccess }) => {
  const [title, setTitle] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCreateResume = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError('Please enter a resume title');
      return;
    }

    setError('');
    setLoading(true);

    // 👇 Immediately close the modal (for instant undisplay)
    if (onClose) onClose();

    try {
      const response = await axiosInstance.post(API_PATHS.RESUME.CREATE, { title });
      const newResume = response.data;

      if (newResume?._id) {
        // inform parent to refresh resumes
        if (onSuccess) onSuccess(newResume);

        // navigate to edit page
        navigate(`/resume/${newResume._id}`);
      }
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.message ||
          'Something went wrong. Please try again later.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md p-8 bg-white rounded-2xl border border-gray-100 shadow-lg">
      <h3 className="text-2xl font-bold text-gray-900 mb-2">Create New Resume</h3>
      <p className="text-gray-600 mb-8">
        Give your resume a title to get started. You can customize everything later.
      </p>

      <form onSubmit={handleCreateResume}>
        <Input
          value={title}
          onChange={({ target }) => setTitle(target.value)}
          label="Resume Title"
          placeholder="e.g. Ram - Software Engineer"
          type="text"
        />
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-black rounded-2xl hover:scale-105 hover:shadow-xl hover:shadow-rose-200 transition-all"
        >
          {loading ? 'Creating...' : 'Create Resume'}
        </button>
      </form>
    </div>
  );
};

export default CreateResumeForm;
