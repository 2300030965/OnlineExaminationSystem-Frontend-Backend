import { motion } from 'framer-motion';
import { BarChart3, CheckCircle, XCircle } from 'lucide-react';
import { getScoreColor, getScoreStatus, calculatePercentage } from '../../utils/helpers';
import { Link } from 'react-router-dom';

export const ResultCard = ({ result }) => {
  const percentage = calculatePercentage(result.correctAnswers, result.totalQuestions);
  const isPassed = percentage >= result.passingScore || result.status === 'passed';

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="card p-6"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 mb-1">
            {result.examTitle}
          </h3>
          <p className="text-sm text-gray-500">
            Completed on {new Date(result.completedAt).toLocaleDateString()}
          </p>
        </div>
        <div className={`${isPassed ? 'text-green-600' : 'text-red-600'}`}>
          {isPassed ? <CheckCircle size={24} /> : <XCircle size={24} />}
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600 text-sm font-medium">Score</span>
            <span className={`text-2xl font-bold ${getScoreColor(percentage)}`}>
              {percentage}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className={`h-2 rounded-full ${isPassed ? 'bg-green-600' : 'bg-red-600'}`}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-gray-600 text-xs font-medium mb-1">Correct</p>
            <p className="text-2xl font-bold text-green-600">
              {result.correctAnswers}/{result.totalQuestions}
            </p>
          </div>
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-gray-600 text-xs font-medium mb-1">Status</p>
            <p className={`text-lg font-bold ${isPassed ? 'text-green-600' : 'text-red-600'}`}>
              {isPassed ? 'Passed' : 'Failed'}
            </p>
          </div>
        </div>

        <Link
          to={`/result/${result.id}`}
          className="w-full btn-outline text-center block"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
};
