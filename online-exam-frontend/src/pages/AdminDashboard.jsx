import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, TrendingUp, Activity, BarChart3, PlusCircle } from 'lucide-react';
import { MainLayout } from '../components/layouts/MainLayout';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { dummyAdminStats, dummyStudents, dummyExams } from '../utils/dummyData';

const AdminDashboard = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState(dummyAdminStats);
  const [students, setStudents] = useState([]);
  const [exams, setExams] = useState([]);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setStudents(dummyStudents);
      setExams(dummyExams);
      setIsLoading(false);
    }, 1000);
  }, []);

  if (isLoading) {
    return <MainLayout><LoadingSpinner fullScreen={false} /></MainLayout>;
  }

  const statCards = [
    {
      icon: <Users size={32} />,
      label: 'Total Students',
      value: stats.totalStudents,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      borderColor: 'border-blue-200',
    },
    {
      icon: <BookOpen size={32} />,
      label: 'Total Exams',
      value: stats.totalExams,
      color: 'text-green-600',
      bg: 'bg-green-50',
      borderColor: 'border-green-200',
    },
    {
      icon: <Activity size={32} />,
      label: 'Active Exams',
      value: stats.activeExams,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      borderColor: 'border-purple-200',
    },
    {
      icon: <TrendingUp size={32} />,
      label: 'Pass Rate',
      value: `${stats.passRate}%`,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
      borderColor: 'border-orange-200',
    },
  ];

  const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#3b82f6'];

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Monitor and manage your examination system</p>
        </motion.div>

        {/* Statistics Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {statCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`card border-2 ${card.borderColor} p-6`}
            >
              <div className={`${card.bg} ${card.color} w-14 h-14 rounded-lg flex items-center justify-center mb-4`}>
                {card.icon}
              </div>
              <p className="text-gray-600 text-sm font-medium mb-2">{card.label}</p>
              <p className="text-4xl font-bold text-gray-900">{card.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid lg:grid-cols-2 gap-8 mb-12"
        >
          {/* Enrollment Trend */}
          <div className="card p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Monthly Enrollments</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={stats.monthlyEnrollments}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="enrollments"
                  stroke="#4a3dff"
                  strokeWidth={2}
                  dot={{ fill: '#4a3dff', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Score Distribution */}
          <div className="card p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Score Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stats.scoreDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#4a3dff" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Students Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card p-6 mb-12"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-900">Recent Students</h3>
            <button className="btn-primary text-sm flex items-center gap-2">
              <PlusCircle size={18} />
              Add Student
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Exams</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Avg Score</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, index) => (
                  <motion.tr
                    key={student.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 + index * 0.05 }}
                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                  >
                    <td className="py-4 px-4 text-gray-900 font-medium">{student.name}</td>
                    <td className="py-4 px-4 text-gray-600">{student.email}</td>
                    <td className="py-4 px-4">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                        {student.completedExams}/{student.totalExams}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-semibold text-primary-600">{student.averageScore}%</td>
                    <td className="py-4 px-4">
                      <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                        View Details
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Exams Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="card p-6"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-900">Recent Exams</h3>
            <button className="btn-primary text-sm flex items-center gap-2">
              <PlusCircle size={18} />
              Create Exam
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Exam Title</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Questions</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Duration</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {exams.map((exam, index) => (
                  <motion.tr
                    key={exam.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 + index * 0.05 }}
                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                  >
                    <td className="py-4 px-4 text-gray-900 font-medium">{exam.title}</td>
                    <td className="py-4 px-4 text-gray-600">{exam.totalQuestions}</td>
                    <td className="py-4 px-4 text-gray-600">{exam.duration} mins</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        exam.status === 'active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {exam.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 space-x-3">
                      <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                        Edit
                      </button>
                      <button className="text-red-600 hover:text-red-700 font-medium text-sm">
                        Delete
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </MainLayout>
  );
};

export default AdminDashboard;
