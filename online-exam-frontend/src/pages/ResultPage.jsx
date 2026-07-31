import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, ArrowLeft, BarChart3, Award, Clock, BookOpen } from 'lucide-react';
import { MainLayout } from '../components/layouts/MainLayout';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { dummyResults } from '../utils/dummyData';

const ResultPage = () => {
  const { resultId } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const foundResult = dummyResults.find(r => r.id === parseInt(resultId));
      if (foundResult) {
        setResult(foundResult);
      }
      setIsLoading(false);
    }, 800);
  }, [resultId]);

  if (isLoading) {
    return <MainLayout><LoadingSpinner fullScreen={false} /></MainLayout>;
  }

  if (!result) {
    return (
      <MainLayout>
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <XCircle size={48} className="mx-auto text-red-600 mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Result Not Found</h1>
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-primary"
          >
            Back to Dashboard
          </button>
        </div>
      </MainLayout>
    );
  }

  const isPassed = result.percentage >= 60;
  const chartData = [
    { name: 'Correct', value: result.correctAnswers, fill: '#10b981' },
    { name: 'Incorrect', value: result.totalQuestions - result.correctAnswers, fill: '#ef4444' },
  ];

  const performanceData = [
    { category: 'Correct', value: result.correctAnswers },
    { category: 'Incorrect', value: result.totalQuestions - result.correctAnswers },
  ];

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold mb-8"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        {/* Result Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`card rounded-2xl p-8 mb-8 text-center ${isPassed ? 'border-t-4 border-green-600' : 'border-t-4 border-red-600'}`}
        >
          <div className="flex justify-center mb-6">
            {isPassed ? (
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.8 }}
              >
                <CheckCircle size={80} className="text-green-600" />
              </motion.div>
            ) : (
              <motion.div
                animate={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.6 }}
              >
                <XCircle size={80} className="text-red-600" />
              </motion.div>
            )}
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {isPassed ? '🎉 Congratulations!' : 'Result'}
          </h1>
          <p className={`text-xl font-semibold ${isPassed ? 'text-green-600' : 'text-red-600'} mb-2`}>
            {isPassed ? 'You Passed!' : 'You Did Not Pass'}
          </p>
          <p className="text-gray-600 mb-8">
            {result.examTitle}
          </p>

          {/* Score Display */}
          <div className="flex justify-center items-end gap-4 mb-8">
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-2">Your Score</p>
              <p className={`text-6xl font-bold ${isPassed ? 'text-green-600' : 'text-red-600'}`}>
                {result.percentage}
                <span className="text-3xl">%</span>
              </p>
            </div>
            <div className="text-center pb-4">
              <p className="text-gray-600 text-sm">Marks</p>
              <p className="text-2xl font-bold text-gray-900">
                {result.score}/{result.totalMarks}
              </p>
            </div>
          </div>

          {isPassed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-green-50 border border-green-200 p-4 rounded-lg"
            >
              <p className="text-green-700 font-semibold">
                ✓ You have passed the exam!
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-4 gap-4 mb-8"
        >
          <div className="card p-6 text-center">
            <BookOpen className="mx-auto text-blue-600 mb-3" size={28} />
            <p className="text-gray-600 text-sm font-medium mb-1">Total Questions</p>
            <p className="text-3xl font-bold text-gray-900">{result.totalQuestions}</p>
          </div>

          <div className="card p-6 text-center">
            <CheckCircle className="mx-auto text-green-600 mb-3" size={28} />
            <p className="text-gray-600 text-sm font-medium mb-1">Correct Answers</p>
            <p className="text-3xl font-bold text-gray-900">{result.correctAnswers}</p>
          </div>

          <div className="card p-6 text-center">
            <XCircle className="mx-auto text-red-600 mb-3" size={28} />
            <p className="text-gray-600 text-sm font-medium mb-1">Incorrect Answers</p>
            <p className="text-3xl font-bold text-gray-900">{result.totalQuestions - result.correctAnswers}</p>
          </div>

          <div className="card p-6 text-center">
            <Clock className="mx-auto text-orange-600 mb-3" size={28} />
            <p className="text-gray-600 text-sm font-medium mb-1">Time Taken</p>
            <p className="text-3xl font-bold text-gray-900">{result.timeTaken}m</p>
          </div>
        </motion.div>

        {/* Charts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid md:grid-cols-2 gap-8 mb-8"
        >
          {/* Pie Chart */}
          <div className="card p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Answer Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart */}
          <div className="card p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Performance</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#4a3dff" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Feedback Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card p-8 mb-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Performance Summary</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <Award className="text-primary-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Overall Performance</h4>
                <p className="text-gray-600">
                  {isPassed
                    ? `Excellent performance! You answered ${result.correctAnswers} out of ${result.totalQuestions} questions correctly.`
                    : `You need to improve. You answered ${result.correctAnswers} out of ${result.totalQuestions} questions correctly. Try again!`}
                </p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <h4 className="font-semibold text-gray-900 mb-2">Recommended Actions</h4>
              {isPassed ? (
                <ul className="space-y-2 text-gray-600">
                  <li>✓ Great job! Consider attempting another exam.</li>
                  <li>✓ Review your answers to understand concepts better.</li>
                  <li>✓ Share your success with others in the community.</li>
                </ul>
              ) : (
                <ul className="space-y-2 text-gray-600">
                  <li>• Review the topics you struggled with.</li>
                  <li>• Practice more questions on these topics.</li>
                  <li>• Consider retaking this exam after preparation.</li>
                </ul>
              )}
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button
            onClick={() => navigate('/dashboard')}
            className="flex-1 btn-primary text-center"
          >
            Back to Dashboard
          </button>
          {!isPassed && (
            <button
              className="flex-1 btn-outline text-center"
            >
              Retake Exam
            </button>
          )}
        </motion.div>
      </div>
    </MainLayout>
  );
};

export default ResultPage;
