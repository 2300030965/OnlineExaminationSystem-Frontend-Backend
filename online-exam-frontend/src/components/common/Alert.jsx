import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';

const alertConfig = {
  success: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-800',
    icon: CheckCircle,
    iconColor: 'text-green-600',
  },
  error: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-800',
    icon: AlertCircle,
    iconColor: 'text-red-600',
  },
  warning: {
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    text: 'text-yellow-800',
    icon: AlertTriangle,
    iconColor: 'text-yellow-600',
  },
  info: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-800',
    icon: Info,
    iconColor: 'text-blue-600',
  },
};

export const Alert = ({
  type = 'info',
  message,
  title,
  onClose,
  dismissible = true,
  autoClose = false,
  duration = 5000,
}) => {
  const config = alertConfig[type];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`${config.bg} ${config.border} border rounded-lg p-4 flex gap-4 items-start mb-4`}
    >
      <Icon className={`${config.iconColor} flex-shrink-0 w-5 h-5 mt-0.5`} />
      <div className="flex-1">
        {title && <h3 className={`${config.text} font-semibold`}>{title}</h3>}
        <p className={`${config.text} text-sm ${title ? 'mt-1' : ''}`}>{message}</p>
      </div>
      {dismissible && (
        <button
          onClick={onClose}
          className={`${config.text} flex-shrink-0 hover:opacity-70 transition`}
        >
          <X size={18} />
        </button>
      )}
    </motion.div>
  );
};

export const AlertContainer = ({ alerts, removeAlert }) => {
  return (
    <div className="fixed top-4 right-4 z-50 max-w-md space-y-2">
      <AnimatePresence>
        {alerts.map((alert) => (
          <Alert
            key={alert.id}
            type={alert.type}
            title={alert.title}
            message={alert.message}
            onClose={() => removeAlert(alert.id)}
            dismissible={true}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
