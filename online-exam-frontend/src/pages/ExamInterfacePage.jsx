import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Send, AlertCircle } from 'lucide-react';
import { MainLayout } from '../components/layouts/MainLayout';
import { Modal } from '../components/common/Modal';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { formatTimeRemaining } from '../utils/helpers';
import { dummyExams, dummyQuestions } from '../utils/dummyData';

const ExamInterfacePage = () => {
  const { examId } = useParams();
  const navigate = useNavigate();

  const [exam, setExam] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Load exam and questions
    const foundExam = dummyExams.find(e => e.id === parseInt(examId));
    if (foundExam) {
      setExam(foundExam);
      setTimeRemaining(foundExam.duration * 60);
      const examQuestions = dummyQuestions.filter(q => q.examId === foundExam.id);
      setQuestions(examQuestions);
    }
    setIsLoading(false);
  }, [examId]);

  // Timer countdown
  useEffect(() => {
    if (timeRemaining <= 0 || !exam) return;

    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [exam]);

  const handleAnswerSelect = (option) => {
    setAnswers(prev => ({
      ...prev,
      [questions[currentQuestion].id]: option,
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleQuestionSelect = (index) => {
    setCurrentQuestion(index);
  };

  const handleSubmitExam = async () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      navigate(`/result/${examId}`, { state: { answers } });
    }, 1500);
  };

  const isTimeWarning = timeRemaining < 300; // Less than 5 minutes

  if (isLoading) {
    return <MainLayout><LoadingSpinner fullScreen={false} /></MainLayout>;
  }

  if (!exam || questions.length === 0) {
    return (
      <MainLayout>
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <AlertCircle size={48} className="mx-auto text-red-600 mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Exam Not Found</h1>
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-primary mt-4"
          >
            Back to Dashboard
          </button>
        </div>
      </MainLayout>
    );
  }

  const currentQ = questions[currentQuestion];
  const answeredQuestions = Object.keys(answers).length;
  const totalQuestions = questions.length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className={`sticky top-0 z-40 ${isTimeWarning ? 'bg-red-50 border-b border-red-200' : 'bg-white border-b border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900">{exam.title}</h1>
              <p className="text-sm text-gray-600">Question {currentQuestion + 1} of {totalQuestions}</p>
            </div>

            {/* Timer */}
            <div className={`text-center px-6 py-3 rounded-lg ${isTimeWarning ? 'bg-red-100' : 'bg-blue-100'}`}>
              <p className="text-xs font-semibold text-gray-600 mb-1">Time Remaining</p>
              <p className={`text-3xl font-bold font-mono ${isTimeWarning ? 'text-red-600' : 'text-blue-600'}`}>
                {formatTimeRemaining(timeRemaining)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Question Panel */}
          <div className="lg:col-span-3">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-8"
            >
              {/* Question */}
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                {currentQ.question}
              </h2>

              {/* Options */}
              <div className="space-y-4 mb-8">
                {currentQ.options.map((option, index) => (
                  <motion.label
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className={`flex items-center p-5 rounded-lg border-2 cursor-pointer transition ${
                      answers[currentQ.id] === option
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="answer"
                      value={option}
                      checked={answers[currentQ.id] === option}
                      onChange={() => handleAnswerSelect(option)}
                      className="w-5 h-5 text-primary-600 cursor-pointer"
                    />
                    <span className="ml-4 text-lg font-medium text-gray-900">{option}</span>
                  </motion.label>
                ))}
              </div>

              {/* Marks */}
              <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-700 mb-8">
                <strong>Marks: {currentQ.marks}</strong>
              </div>

              {/* Navigation Buttons */}
              <div className="flex gap-4 pt-8 border-t border-gray-200">
                <button
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  className="flex items-center gap-2 px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  <ChevronLeft size={20} />
                  Previous
                </button>

                {currentQuestion === totalQuestions - 1 ? (
                  <button
                    onClick={() => setShowSubmitModal(true)}
                    className="flex items-center gap-2 px-6 py-3 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition ml-auto"
                  >
                    <Send size={20} />
                    Submit Exam
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-600 text-white font-medium hover:bg-primary-700 transition ml-auto"
                  >
                    Next
                    <ChevronRight size={20} />
                  </button>
                )}
              </div>
            </motion.div>
          </div>

          {/* Question Navigator */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-900 mb-4">Questions</h3>
            <div className="mb-6 pb-6 border-b border-gray-200">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-green-600"></div>
                <span className="text-gray-600">{answeredQuestions} Answered</span>
              </div>
              <div className="flex items-center gap-2 text-sm mt-2">
                <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                <span className="text-gray-600">{totalQuestions - answeredQuestions} Unanswered</span>
              </div>
            </div>

            {/* Question Grid */}
            <div className="grid grid-cols-4 gap-2">
              {questions.map((question, index) => (
                <motion.button
                  key={question.id}
                  whileHover={{ scale: 1.1 }}
                  onClick={() => handleQuestionSelect(index)}
                  className={`aspect-square rounded-lg font-semibold text-sm transition ${
                    index === currentQuestion
                      ? 'bg-primary-600 text-white ring-2 ring-primary-300'
                      : answers[question.id]
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  title={`Question ${index + 1}`}
                >
                  {index + 1}
                </motion.button>
              ))}
            </div>

            {/* Progress Bar */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-xs font-semibold text-gray-600 mb-2">Progress</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(answeredQuestions / totalQuestions) * 100}%` }}
                  transition={{ duration: 0.3 }}
                  className="h-2 bg-green-600 rounded-full"
                />
              </div>
              <p className="text-xs text-gray-600 mt-2 text-center">
                {Math.round((answeredQuestions / totalQuestions) * 100)}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Modal */}
      <Modal
        isOpen={showSubmitModal}
        title="Submit Exam?"
        onClose={() => setShowSubmitModal(false)}
        size="md"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            You are about to submit your exam. <strong>You cannot redo it once submitted.</strong>
          </p>
          <div className="space-y-2 bg-yellow-50 p-4 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Total Questions:</strong> {totalQuestions}
            </p>
            <p className="text-sm text-yellow-800">
              <strong>Answered:</strong> {answeredQuestions}
            </p>
            <p className="text-sm text-yellow-800">
              <strong>Unanswered:</strong> {totalQuestions - answeredQuestions}
            </p>
          </div>
          <p className="text-gray-700">Are you sure you want to submit?</p>
          <div className="flex gap-4 mt-6">
            <button
              onClick={() => setShowSubmitModal(false)}
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition"
            >
              Continue Exam
            </button>
            <button
              onClick={handleSubmitExam}
              disabled={isSubmitting}
              className="flex-1 px-4 py-3 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 disabled:opacity-70 transition"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Exam'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ExamInterfacePage;
