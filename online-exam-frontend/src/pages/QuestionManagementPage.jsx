import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Upload, Search } from 'lucide-react';
import { MainLayout } from '../components/layouts/MainLayout';
import { Modal } from '../components/common/Modal';
import { dummyQuestions } from '../utils/dummyData';

const QuestionManagementPage = () => {
  const [questions, setQuestions] = useState(dummyQuestions);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [formData, setFormData] = useState({
    question: '',
    options: ['', '', '', ''],
    correctAnswer: '',
    marks: 5,
  });

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredQuestions = questions.filter(q =>
    q.question.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddQuestion = () => {
    if (formData.question && formData.correctAnswer && formData.options.every(o => o)) {
      const newQuestion = {
        id: Math.max(...questions.map(q => q.id)) + 1,
        examId: 1,
        question: formData.question,
        type: 'mcq',
        options: formData.options,
        correctAnswer: formData.correctAnswer,
        marks: formData.marks,
      };
      setQuestions([...questions, newQuestion]);
      setFormData({
        question: '',
        options: ['', '', '', ''],
        correctAnswer: '',
        marks: 5,
      });
      setShowAddModal(false);
    }
  };

  const handleDeleteQuestion = (id) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData({ ...formData, options: newOptions });
  };

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Question Management</h1>
          <p className="text-gray-600">Manage questions for your exams</p>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="input-field pl-10 w-full"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4 w-full md:w-auto">
              <button
                onClick={() => setShowAddModal(true)}
                className="flex-1 md:flex-none btn-primary flex items-center justify-center gap-2"
              >
                <Plus size={20} />
                Add Question
              </button>
              <button
                onClick={() => setShowUploadModal(true)}
                className="flex-1 md:flex-none btn-secondary flex items-center justify-center gap-2"
              >
                <Upload size={20} />
                Upload CSV
              </button>
            </div>
          </div>
        </motion.div>

        {/* Questions List */}
        <div className="space-y-4">
          {filteredQuestions.length === 0 ? (
            <div className="text-center py-12 card">
              <p className="text-gray-600">No questions found</p>
            </div>
          ) : (
            filteredQuestions.map((question, index) => (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="card p-6"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 mb-3">
                      Q{index + 1}. {question.question}
                    </h3>
                    <div className="space-y-2">
                      {question.options.map((option, idx) => (
                        <div
                          key={idx}
                          className={`p-3 rounded-lg ${
                            option === question.correctAnswer
                              ? 'bg-green-50 border border-green-200'
                              : 'bg-gray-50 border border-gray-200'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-semibold ${
                              option === question.correctAnswer
                                ? 'border-green-600 bg-green-600 text-white'
                                : 'border-gray-300 text-gray-600'
                            }`}>
                              {String.fromCharCode(65 + idx)}
                            </div>
                            <span className={option === question.correctAnswer ? 'font-semibold text-green-700' : 'text-gray-700'}>
                              {option}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Question Info */}
                  <div className="flex flex-col items-end gap-3">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      {question.marks} marks
                    </span>
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-blue-50 rounded-lg transition text-blue-600">
                        <Edit size={20} />
                      </button>
                      <button
                        onClick={() => handleDeleteQuestion(question.id)}
                        className="p-2 hover:bg-red-50 rounded-lg transition text-red-600"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Add Question Modal */}
        <Modal
          isOpen={showAddModal}
          title="Add New Question"
          onClose={() => setShowAddModal(false)}
          size="2xl"
        >
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Question *
              </label>
              <textarea
                value={formData.question}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                placeholder="Enter the question"
                rows="3"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Options *
              </label>
              <div className="space-y-3">
                {formData.options.map((option, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center font-semibold text-gray-600">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => handleOptionChange(idx, e.target.value)}
                      placeholder={`Option ${idx + 1}`}
                      className="input-field flex-1"
                    />
                    <input
                      type="radio"
                      name="correctAnswer"
                      checked={option === formData.correctAnswer}
                      onChange={() => setFormData({ ...formData, correctAnswer: option })}
                      className="w-5 h-5 cursor-pointer"
                    />
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-600 mt-2">Select the correct option</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Marks
              </label>
              <input
                type="number"
                value={formData.marks}
                onChange={(e) => setFormData({ ...formData, marks: parseInt(e.target.value) })}
                min="1"
                max="100"
                className="input-field"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 btn-outline"
              >
                Cancel
              </button>
              <button
                onClick={handleAddQuestion}
                className="flex-1 btn-primary"
              >
                Add Question
              </button>
            </div>
          </div>
        </Modal>

        {/* Upload Modal */}
        <Modal
          isOpen={showUploadModal}
          title="Upload Questions (CSV)"
          onClose={() => setShowUploadModal(false)}
          size="md"
        >
          <div className="space-y-4">
            <p className="text-gray-700">
              Upload a CSV file with questions. Format should be:
            </p>
            <div className="bg-gray-50 p-4 rounded-lg font-mono text-xs overflow-x-auto">
              <p>Question,OptionA,OptionB,OptionC,OptionD,CorrectAnswer,Marks</p>
              <p>What is 2+2?,3,4,5,6,4,5</p>
            </div>
            <input
              type="file"
              accept=".csv"
              className="input-field"
            />
            <div className="flex gap-4 pt-4">
              <button
                onClick={() => setShowUploadModal(false)}
                className="flex-1 btn-outline"
              >
                Cancel
              </button>
              <button className="flex-1 btn-primary">
                Upload
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </MainLayout>
  );
};

export default QuestionManagementPage;
