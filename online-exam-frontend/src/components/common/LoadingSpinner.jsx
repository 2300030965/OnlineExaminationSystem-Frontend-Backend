import { motion } from 'framer-motion';
import { Loader } from 'lucide-react';

export const LoadingSpinner = ({ fullScreen = false, message = 'Loading...' }) => {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        >
          <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
            <Loader className="w-12 h-12 text-primary-600 mx-auto animate-spin" />
            <p className="mt-4 text-gray-600 font-medium">{message}</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-8">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      >
        <Loader className="w-8 h-8 text-primary-600" />
      </motion.div>
      {message && <span className="ml-3 text-gray-600">{message}</span>}
    </div>
  );
};
