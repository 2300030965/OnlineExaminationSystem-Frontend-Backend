import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MainLayout } from '../components/layouts/MainLayout';
import { ArrowRight, Zap, Users, BarChart3, Lock, Trophy, Smartphone, Lightbulb } from 'lucide-react';
import { dummyExams } from '../utils/dummyData';

const LandingPage = () => {
  const features = [
    {
      icon: <Zap size={32} />,
      title: 'Lightning Fast',
      description: 'Experience blazing fast exam loading and performance',
    },
    {
      icon: <Lock size={32} />,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security for your data and exams',
    },
    {
      icon: <BarChart3 size={32} />,
      title: 'Detailed Analytics',
      description: 'Get insights into performance with detailed analytics',
    },
    {
      icon: <Users size={32} />,
      title: 'Collaborative',
      description: 'Manage multiple exams and students effortlessly',
    },
    {
      icon: <Smartphone size={32} />,
      title: 'Mobile Friendly',
      description: 'Take exams on any device, anywhere, anytime',
    },
    {
      icon: <Trophy size={32} />,
      title: 'Certificates',
      description: 'Get recognized with digital certificates',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Teacher',
      content: 'ExamHub has revolutionized the way I conduct online tests. Highly recommended!',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    },
    {
      name: 'Mike Chen',
      role: 'Student',
      content: 'The platform is intuitive and the exam experience is smooth. Great job!',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Administrator',
      content: 'Managing multiple exams and students has never been easier.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    },
  ];

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative bg-gradient-light py-20 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                The Future of  <span className="bg-gradient-primary bg-clip-text text-transparent">Online Exams</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Create, conduct, and evaluate exams with ExamHub. A comprehensive platform designed for educators and students.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/register" className="btn-primary flex items-center justify-center gap-2">
                  Get Started
                  <ArrowRight size={20} />
                </Link>
                <Link to="/login" className="btn-outline text-center">
                  Sign In
                </Link>
              </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden md:block"
            >
              <div className="bg-gradient-primary rounded-2xl p-8 shadow-2xl">
                <div className="bg-white rounded-lg p-6 shadow-lg">
                  <div className="space-y-4">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="h-24 bg-primary-100 rounded"></div>
                      <div className="h-24 bg-secondary-100 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Powerful Features</h2>
            <p className="section-subtitle">Everything you need for online examinations</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-8 text-center hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-light rounded-lg flex items-center justify-center text-primary-600">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Exams Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Available Exams</h2>
            <p className="section-subtitle">Start your learning journey today</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {dummyExams.slice(0, 3).map((exam, index) => (
              <motion.div
                key={exam.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-8"
              >
                <div className="h-16 w-16 bg-gradient-primary rounded-lg flex items-center justify-center text-white mb-4 text-2xl font-bold">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{exam.title}</h3>
                <p className="text-gray-600 mb-6">{exam.description}</p>
                <Link to="/login" className="btn-outline text-center block">
                  Start Exam
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title">What Users Say</h2>
            <p className="section-subtitle">Real feedback from our community</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-8"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.content}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-gray-100 mb-8">Join thousands of educators and students using ExamHub</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="px-8 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition inline-block"
              >
                Create Account
              </Link>
              <Link
                to="/login"
                className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:bg-opacity-10 transition inline-block"
              >
                Sign In
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </MainLayout>
  );
};

export default LandingPage;
