# ExamHub - Online Examination System Frontend

A modern, responsive, and feature-rich React.js frontend for a complete online examination platform. Built with Vite, Tailwind CSS, and modern web technologies.

## 🚀 Features

### Student Features
- **Landing Page**: Beautiful introduction with features and testimonials
- **User Authentication**: Secure login and registration system
- **Dashboard**: View available exams, completed exams, and statistics
- **Exam Interface**: Interactive exam with timer, question navigation, and progress tracking
- **Results Analysis**: Detailed results with charts and performance metrics
- **Profile Management**: Edit profile, change password, view statistics

### Admin Features
- **Admin Dashboard**: Overview of system statistics and analytics
- **Student Management**: View and manage students
- **Exam Management**: Create, edit, and manage exams
- **Analytics Dashboard**: Charts for enrollments and score distribution

### Technical Features
- ✅ Responsive Design (Mobile, Tablet, Desktop)
- ✅ Dark Mode Toggle
- ✅ Smooth Animations (Framer Motion)
- ✅ Protected Routes (Student & Admin)
- ✅ Context API for State Management
- ✅ API Integration Ready (Axios)
- ✅ Dummy Data for Testing
- ✅ Modern UI/UX with Tailwind CSS
- ✅ Recharts for Data Visualization

## 📋 Technology Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: Context API
- **HTTP Client**: Axios
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **CSS Compilation**: PostCSS & Autoprefixer

## 📂 Project Structure

```
src/
├── components/
│   ├── common/              # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ExamCard.jsx
│   │   ├── ResultCard.jsx
│   │   ├── Modal.jsx
│   │   ├── Alert.jsx
│   │   └── LoadingSpinner.jsx
│   ├── layouts/             # Layout components
│   │   ├── MainLayout.jsx
│   │   └── DashboardLayout.jsx
│   └── index.js
├── pages/                   # Page components
│   ├── LandingPage.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── StudentDashboard.jsx
│   ├── ExamInterfacePage.jsx
│   ├── ResultPage.jsx
│   ├── ProfilePage.jsx
│   └── AdminDashboard.jsx
├── context/                 # Context API
│   └── AuthContext.jsx
├── services/                # API Services
│   └── api.js
├── hooks/                   # Custom hooks
├── utils/                   # Utility functions
│   ├── helpers.js
│   ├── dummyData.js
│   └── ProtectedRoute.jsx
├── assets/                  # Static assets
│   └── images/
├── App.jsx
├── main.jsx
├── index.css
└── vite.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to project directory**
```bash
cd online-exam-frontend
```

2. **Install dependencies**
```bash
npm install --legacy-peer-deps
```

3. **Create environment file**
```bash
cp .env.example .env
```

4. **Configure API URL** (Update .env if needed)
```
VITE_API_URL=http://localhost:8080/api
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🔑 Demo Credentials

### Student Login
- **Email**: demo@example.com
- **Password**: Any password

### Admin Login
- **Email**: admin@example.com
- **Password**: Any password

## 📖 Page Routes

| Route | Page | Access |
|-------|------|--------|
| `/` | Landing Page | Public |
| `/login` | Login Page | Guest |
| `/register` | Registration Page | Guest |
| `/dashboard` | Student Dashboard | Protected |
| `/exam/:examId` | Exam Interface | Protected |
| `/result/:resultId` | Result Page | Protected |
| `/profile` | User Profile | Protected |
| `/admin/dashboard` | Admin Dashboard | Admin Only |

## 🎨 Design Highlights

### Color Scheme
- **Primary**: `#4a3dff` (Blue-Purple)
- **Secondary**: `#9854ff` (Purple)
- **Success**: `#10b981` (Green)
- **Error**: `#ef4444` (Red)

### Typography
- **Font Family**: System UI fonts for optimal performance
- **Responsive**: Font sizes scale with viewport

### Components
- **Cards**: Elevated with shadows and hover effects
- **Buttons**: Gradient backgrounds with smooth transitions
- **Forms**: Accessible with focus states
- **Charts**: Interactive with tooltips

## 🔧 Configuration

### Tailwind CSS
Configured in `tailwind.config.js` with custom theme extensions:
- Custom gradient backgrounds
- Custom animations (float, pulse-glow)
- Extended color palette

### Vite Configuration
Configured in `vite.config.js` with React plugin for JSX support

## 📡 API Integration

The project uses Axios for API calls. All API endpoints are defined in `src/services/api.js`:

```javascript
// Example API call
import { studentService } from './services/api';

const exams = await studentService.getExams();
```

### Authentication
Includes automatic JWT token handling:
- Tokens stored in localStorage
- Automatic token injection in request headers
- 401 error handling with auto-logout

## 🎯 Key Features Implementation

### Protected Routes
```javascript
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <StudentDashboard />
    </ProtectedRoute>
  }
/>
```

### Context API Usage
```javascript
import { useAuth } from './context/AuthContext';

const { user, login, logout } = useAuth();
```

### Animations
```javascript
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

## 🚀 Production Best Practices

1. **Environment Variables**: Use `.env` files for configuration
2. **Error Handling**: All API calls include error handling
3. **Loading States**: Spinners and loading indicators
4. **Responsive Design**: Mobile-first approach
5. **Accessibility**: Semantic HTML and ARIA labels
6. **Performance**: Code splitting with React Router lazy loading

## 🧪 Testing with Dummy Data

The application comes with dummy data for testing without a backend:

- **Students**: 3 sample students
- **Exams**: 3 sample exams with questions
- **Results**: 2 sample exam results
- **Admin Stats**: Complete dashboard statistics

All dummy data is imported from `src/utils/dummyData.js`

## 🔍 Debugging

### Enable Redux DevTools
The application uses Context API, which can be debugged using React DevTools browser extension.

### Console Logs
Check browser console for detailed error messages and API responses.

## 📝 Code Style

- **Naming**: camelCase for variables/functions, PascalCase for components
- **Imports**: Absolute imports preferred
- **Components**: Functional components with hooks
- **Styles**: Tailwind CSS classes

## 🤝 Contributing

1. Follow the project structure
2. Use meaningful commit messages
3. Test all changes locally
4. Ensure responsive design

## 📄 License

This project is provided as-is for educational purposes.

## 🆘 Support

For issues or questions:
1. Check the [Tailwind CSS docs](https://tailwindcss.com)
2. Check the [React Router docs](https://reactrouter.com)
3. Check the [Framer Motion docs](https://www.framer.com/motion)

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)
- [Framer Motion](https://www.framer.com/motion)
- [React Router](https://reactrouter.com)

---

**Ready to connect with a Spring Boot backend!**
