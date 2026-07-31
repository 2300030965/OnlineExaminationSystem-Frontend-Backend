import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Plus, Save, Cancel, BookOpen } from 'lucide-react';
import { MainLayout } from '../components/layouts/MainLayout';
import { Modal } from '../components/common/Modal';

const CreateExamPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: 60,
    totalQuestions: 20,
    passingScore: 60,
    category: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showQuestionsModal, setShowQuestionsModal] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'title' || name === 'description' || name === 'category'
        ? value
        : parseInt(value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title || !formData.description || !formData.category) {
      setError('Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setShowQuestionsModal(true);
    }, 1500);
  };

  const handleCreateExam = () => {
    navigate('/admin/dashboard');
  };

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-8"
        >
          <div className="flex items-center gap-3 mb-8">
            <BookOpen className="text-primary-600" size={32} />
            <h1 className="text-3xl font-bold text-gray-900">Create New Exam</h1>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Exam Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Mathematics Advanced"
                className="input-field"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter exam description"
                rows="4"
                className="input-field"
                required
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="">Select Category</option>
                <option value="Mathematics">Mathematics</option>
                <option value="English">English</option>
                <option value="Science">Science</option>
                <option value="History">History</option>
                <option value="Geography">Geography</option>
              </select>
            </div>

            {/* Duration */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Duration (minutes)
                </label>
                <input
                  type="number"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  min="5"
                  max="480"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Total Questions
                </label>
                <input
                  type="number"
                  name="totalQuestions"
                  value={formData.totalQuestions}
                  onChange={handleChange}
                  min="1"
                  max="500"
                  className="input-field"
                />
              </div>
            </div>

            {/* Passing Score */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Passing Score (%)
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  name="passingScore"
                  value={formData.passingScore}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-2xl font-bold text-primary-600 min-w-fit">
                  {formData.passingScore}%
                </span>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4">Exam Summary</h3>
              <div className="space-y-2 text-sm">
                <p><strong>Title:</strong> {formData.title || 'Not specified'}</p>
                <p><strong>Category:</strong> {formData.category || 'Not selected'}</p>
                <p><strong>Duration:</strong> {formData.duration} minutes</p>
                <p><strong>Questions:</strong> {formData.totalQuestions}</p>
                <p><strong>Passing Score:</strong> {formData.passingScore}%</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-6">
              <button
                type="button"
                onClick={() => navigate('/admin/dashboard')}
                className="flex-1 btn-outline text-center flex items-center justify-center gap-2"
              >
                <Cancel size={20} />
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 btn-primary text-center flex items-center justify-center gap-2 disabled:opacity-70"
              >
                <Save size={20} />
                {isLoading ? 'Creating...' : 'Create Exam'}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Modal for Adding Questions */}
        <Modal
          isOpen={showQuestionsModal}
          title="Add Questions to Exam"
          onClose={() => setShowQuestionsModal(false)}
          size="md"
        >
          <div className="space-y-4">
            <p className="text-gray-700">
              Your exam "{formData.title}" has been created successfully!
            </p>
            <p className="text-gray-600 text-sm">
              Now you can add questions to this exam. Choose how you'd like to proceed:
            </p>
            <div className="space-y-3 mt-6">
              <button className="w-full btn-primary text-center">
                Add Questions Manually
              </button>
              <button className="w-full btn-outline text-center">
                Upload Questions (CSV)
              </button>
              <button
                onClick={handleCreateExam}
                className="w-full btn-outline text-center"
              >
                Done for Now
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </MainLayout>
  );
};

export default CreateExamPage;
