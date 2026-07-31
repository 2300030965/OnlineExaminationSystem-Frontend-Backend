import { motion } from 'framer-motion';
import { Clock, BookOpen, BarChart3, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatMinutesToTime } from '../../utils/helpers';

export const ExamCard = ({ exam, onStartExam }) => {
  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'upcoming':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="card overflow-hidden group cursor-pointer"
    >
      <div className="relative h-32 bg-gradient-primary flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20 group-hover:scale-110 transition-transform duration-300">
          <BookOpen size={64} className="text-white mx-auto mt-4" />
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-bold text-gray-900 flex-1 group-hover:text-primary-600 transition">
            {exam.title}
          </h3>
          <span className={`text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ${getStatusBadgeColor(exam.status)}`}>
            {exam.status}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {exam.description}
        </p>

        <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <Clock size={16} />
            <span>{exam.duration} mins</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <BookOpen size={16} />
            <span>{exam.totalQuestions} Qs</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <BarChart3 size={16} />
            <span>{exam.passingScore}%</span>
          </div>
        </div>

        <button
          onClick={() => onStartExam?.(exam.id)}
          className="w-full btn-primary flex items-center justify-center gap-2 group/btn"
        >
          Start Exam
          <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition" />
        </button>
      </div>
    </motion.div>
  );
};
