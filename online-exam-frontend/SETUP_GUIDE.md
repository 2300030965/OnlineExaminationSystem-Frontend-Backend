# ExamHub Frontend - Setup & Deployment Guide

## Quick Start

### 1. Prerequisites
- Node.js v16+ installed
- npm or yarn package manager
- Git (optional, for version control)

### 2. Installation Steps

```bash
# Navigate to project directory
cd online-exam-frontend

# Install dependencies with legacy peer deps flag
npm install --legacy-peer-deps

# Copy environment file
cp .env.example .env

# Start development server
npm run dev
```

### 3. Access the Application

Open your browser and navigate to:
```
http://localhost:5174
```

## 🔐 Authentication

### Test Credentials

**Student Account:**
- Email: `demo@example.com`
- Password: Any password (can type anything)
- Access: Dashboard → Exams → Results → Profile

**Admin Account:**
- Email: `admin@example.com`
- Password: Any password (can type anything)
- Access: Admin Dashboard → Stats → Analytics

## 📚 Project Pages

### Public Pages
- **Landing Page** (`/`): Introduction and features
- **Login** (`/login`): Student and admin login
- **Register** (`/register`): New student registration

### Student Pages (Protected)
- **Dashboard** (`/dashboard`): View exams and statistics
- **Exam Interface** (`/exam/:examId`): Take an exam
- **Results** (`/result/:resultId`): View exam results
- **Profile** (`/profile`): Manage profile and password

### Admin Pages (Protected)
- **Admin Dashboard** (`/admin/dashboard`): System overview and analytics

## 🎨 Customization

### Change Primary Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    600: '#YOUR_COLOR_HERE',
    // ... other shades
  }
}
```

### Modify API Endpoints

Edit `.env`:
```
VITE_API_URL=http://your-backend-url/api
```

Or update `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://your-api:8080/api';
```

### Replace Dummy Data

1. Remove dummy data imports from pages
2. Update API calls in `src/services/api.js`
3. Ensure backend endpoints match the service definitions

## 🚀 Building for Production

```bash
# Build optimized production bundle
npm run build

# Preview production build locally
npm run preview
```

Output will be in the `dist/` directory, ready to deploy.

## 📦 Deployment Options

### 1. Vercel (Recommended for Vite projects)
```bash
npm i -g vercel
vercel
```

### 2. Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### 3. Traditional Web Server (Nginx/Apache)
1. Build: `npm run build`
2. Copy `dist/` folder to web server
3. Configure server to serve `index.html` for all routes

### 4. Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY . .
RUN npm run build
EXPOSE 5174
CMD ["npm", "run", "preview"]
```

## 🔗 Connecting to Backend

### Update API Service

Edit `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://your-spring-boot-url/api';

// Define your endpoints
export const studentService = {
  getExams: () => api.get('/exams'),
  submitExam: (examId, answers) => api.post(`/exams/${examId}/submit`, { answers }),
  // ... other endpoints
};
```

### Environment Variables

Create `.env.local` for local development:
```
VITE_API_URL=http://localhost:8080/api
VITE_ENV=development
```

Create `.env.production` for production:
```
VITE_API_URL=https://api.yourdomain.com/api
VITE_ENV=production
```

## 🧪 Testing

### Test with Dummy Data
The app comes with sample data in `src/utils/dummyData.js`:
- Sample exams and questions
- Sample results and students
- Admin dashboard statistics

### Manual Testing Checklist
- [ ] Login with both student and admin accounts
- [ ] Navigate through all pages
- [ ] Test exam functionality (timer, navigation, submit)
- [ ] Check responsive design on mobile devices
- [ ] Verify dark mode toggle works
- [ ] Test logout functionality

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5174
lsof -ti:5174 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :5174    # Windows (find PID and kill)
```

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Hot Module Replacement (HMR) Not Working
Restart the dev server:
```bash
npm run dev
```

### Build Size Too Large
Check bundle analyzer:
```bash
# Add analysis script to package.json
npm run build -- --analyze
```

## 📊 Performance Optimization

### Code Splitting
Routes are automatically code-split by React Router.

### Image Optimization
- Use WebP format when possible
- Compress images before adding to project
- Use lazy loading for images

### Bundle Size
Monitor bundle size:
```bash
npm run build
# Check dist folder size
```

## 🔐 Security Notes

1. **Never commit .env files** with sensitive data
2. **Use environment variables** for API keys
3. **HTTPS only** in production
4. **Validate all inputs** on frontend
5. **Use CSP headers** to prevent XSS attacks

## 📝 Development Workflow

```bash
# 1. Create feature branch
git checkout -b feature/your-feature

# 2. Develop and test locally
npm run dev

# 3. Build and test production build
npm run build
npm run preview

# 4. Commit changes
git add .
git commit -m "feat: add your feature"

# 5. Push to repository
git push origin feature/your-feature
```

## 🔧 Environment Setup

### Required Global Software
- Node.js 16+ (check with `node --version`)
- npm 7+ (includes in Node.js)

### Optional Tools
- VS Code with extensions:
  - ES7+ React/Redux/React-Native snippets
  - Tailwind CSS IntelliSense
  - Prettier - Code formatter
  - ESLint
  - Thunder Client (for API testing)

## 📚 Documentation Links

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Docs](https://vite.dev/guide/)
- [React Router Docs](https://reactrouter.com/docs)
- [Framer Motion](https://www.framer.com/motion/)

## 💡 Tips & Tricks

### Hot Reload Configuration
Ensure `vite.config.js` has HMR enabled:
```javascript
export default defineConfig({
  server: {
    hmr: true,
  }
})
```

### Development Extensions
For better development experience, install:
- React Developer Tools
- Redux DevTools (for debugging)
- Axios DevTools

### Database-like Testing
Use `localStorage` to simulate data persistence during dev:
```javascript
localStorage.setItem('key', JSON.stringify(data));
const retrieved = JSON.parse(localStorage.getItem('key'));
```

## 🚀 Scaling for Production

When ready to scale:
1. Implement proper error logging (Sentry)
2. Add analytics (Google Analytics)
3. Set up CDN for assets
4. Implement caching strategies
5. Use service workers for offline support
6. Add monitoring and alerting

## 📞 Support

For detailed documentation, see `DOCUMENTATION.md`

---

**Last Updated**: 2024
**Version**: 1.0.0
