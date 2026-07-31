import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Clock, BookOpen, Award, TrendingUp } from 'lucide-react';
import { MainLayout } from '../components/layouts/MainLayout';
import { ExamCard } from '../components/common/ExamCard';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import { dummyExams, dummyResults } from '../utils/dummyData';

const StudentDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [exams, setExams] = useState([]);
  const [results, setResults] = useState([]);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setExams(dummyExams);
      setResults(dummyResults);
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleStartExam = (examId) => {
    navigate(`/exam/${examId}`);
  };

  const stats = [
    {
      icon: <Award size={28} />,
      label: 'Total Exams',
      value: exams.length,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      icon: <BookOpen size={28} />,
      label: 'Completed',
      value: results.length,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      icon: <TrendingUp size={28} />,
      label: 'Average Score',
      value: results.length > 0 ? Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / results.length) + '%' : 'N/A',
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
    {
      icon: <Clock size={28} />,
      label: 'Time Spent',
      value: results.length > 0 ? results.reduce((sum, r) => sum + r.timeTaken, 0) + ' min' : '0 min',
      color: 'text-orange-600',
      bg: 'bg-orange-50',
    },
  ];

  if (isLoading) {
    return <MainLayout><LoadingSpinner fullScreen={false} /></MainLayout>;
  }

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-primary text-white rounded-2xl p-8 md:p-12 mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome Back, {user?.name || 'Student'}! 👋
          </h1>
          <p className="text-lg text-gray-100 max-w-2xl">
            {results.length === 0
              ? '🚀 Start your exam today! Choose from our available exams and test your knowledge.'
              : `Great progress! You've completed ${results.length} exams so far. Keep learning!`}
          </p>
        </motion.div>

        {/* Statistics Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`${stat.bg} rounded-2xl p-6 border border-gray-200`}
            >
              <div className={`${stat.color} mb-4`}>{stat.icon}</div>
              <p className="text-gray-600 text-sm font-medium mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Available Exams Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Available Exams</h2>
            <p className="text-gray-600">Choose an exam and start testing your knowledge</p>
          </div>

          {exams.length === 0 ? (
            <div className="text-center py-12 card">
              <BookOpen size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600">No exams available right now</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {exams.map((exam, index) => (
                <motion.div
                  key={exam.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <ExamCard exam={exam} onStartExam={handleStartExam} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Completed Exams Section */}
        {results.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-20"
          >
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Recent Results</h2>
              <p className="text-gray-600">Your completed exams and scores</p>
            </div>

            <div className="space-y-4">
              {results.map((result, index) => (
                <motion.div
                  key={result.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="card p-6"
                >
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{result.examTitle}</h3>
                      <p className="text-sm text-gray-600">
                        {new Date(result.completedAt).toLocaleDateString()} • {result.timeTaken} minutes
                      </p>
                    </div>
                    <div className="flex items-center gap-8">
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Score</p>
                        <p className={`text-3xl font-bold ${result.percentage >= 60 ? 'text-green-600' : 'text-red-600'}`}>
                          {result.percentage}%
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Result</p>
                        <p className={`font-bold ${result.status === 'passed' ? 'text-green-600' : 'text-red-600'}`}>
                          {result.status === 'passed' ? '✓ Passed' : '✗ Failed'}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </MainLayout>
  );
};

export default StudentDashboard;
