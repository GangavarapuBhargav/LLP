import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';

// Pages
import LandingPage from './pages/public/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import StudentDashboard from './pages/student/StudentDashboard';
import LessonPlayerPage from './pages/student/LessonPlayerPage';
import LiveClassRoomPage from './pages/student/LiveClassRoomPage';
import QuizTakePage from './pages/student/QuizTakePage';
import CertificatesPage from './pages/student/CertificatesPage';
import CertificateViewPage from './pages/student/CertificateViewPage';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import CourseCreatorPage from './pages/teacher/CourseCreatorPage';
import AdminDashboard from './pages/admin/AdminDashboard';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/courses" element={<LandingPage />} />
            <Route path="/live-classes" element={<LandingPage />} />
            <Route path="/auth/login" element={<LoginPage />} />
            <Route path="/auth/register" element={<RegisterPage />} />

            {/* Student Routes */}
            <Route path="/student" element={<StudentDashboard />} />
            <Route path="/student/my-learning" element={<StudentDashboard />} />
            <Route path="/student/live-classes" element={<StudentDashboard />} />
            <Route path="/student/lessons/:slug" element={<LessonPlayerPage />} />
            <Route path="/student/live-classes/room/:id" element={<LiveClassRoomPage />} />
            <Route path="/student/quizzes/:id" element={<QuizTakePage />} />
            <Route path="/student/certificates" element={<CertificatesPage />} />
            <Route path="/student/certificates/view/:code" element={<CertificateViewPage />} />

            {/* Teacher Routes */}
            <Route path="/teacher" element={<TeacherDashboard />} />
            <Route path="/teacher/create-course" element={<CourseCreatorPage />} />
            <Route path="/teacher/schedule-class" element={<TeacherDashboard />} />
            <Route path="/teacher/courses" element={<TeacherDashboard />} />
            <Route path="/teacher/students" element={<TeacherDashboard />} />
            <Route path="/teacher/quizzes" element={<TeacherDashboard />} />
            <Route path="/teacher/assignments" element={<TeacherDashboard />} />
            <Route path="/teacher/settings" element={<TeacherDashboard />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/*" element={<AdminDashboard />} />

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
