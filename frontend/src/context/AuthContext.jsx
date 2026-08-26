import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const MOCK_USERS = {
  student: {
    id: 1,
    name: 'Bhargav Gangavarapu',
    email: 'bhargav@lingora.com',
    role: 'student',
    profile_picture: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    streak: 7,
    learningTimeMinutes: 285,
    completedLessons: 24,
    targetLanguage: 'German',
    level: 'Intermediate (B1)'
  },
  teacher: {
    id: 2,
    name: 'Dr. Elena Rostova',
    email: 'elena.rostova@lingora.com',
    role: 'teacher',
    is_approved: true,
    profile_picture: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
    specialty: 'German & Linguistics',
    rating: 4.95,
    studentsCount: 1420
  },
  admin: {
    id: 3,
    name: 'Sarah Chen (Admin)',
    email: 'admin@lingora.com',
    role: 'admin',
    profile_picture: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250',
    managedUsersCount: 15420
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('lingora-user');
    return saved ? JSON.parse(saved) : MOCK_USERS.student;
  });

  const [token, setToken] = useState(() => localStorage.getItem('lingora-jwt') || 'mock-jwt-token-active');
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Upcoming Live German Session', time: 'In 30 mins', read: false, type: 'live' },
    { id: 2, title: 'Assignment Graded: Essay #3', time: '2 hours ago', read: false, type: 'assignment' },
    { id: 3, title: 'New Badge Unlocked: 7-Day Streak!', time: 'Yesterday', read: true, type: 'achievement' }
  ]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('lingora-user', JSON.stringify(user));
    } else {
      localStorage.removeItem('lingora-user');
    }
  }, [user]);

  const login = (email, password, role = 'student') => {
    const targetUser = MOCK_USERS[role] || {
      id: Date.now(),
      name: email.split('@')[0],
      email,
      role,
      profile_picture: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250'
    };
    setUser(targetUser);
    setToken('jwt-access-token-' + Date.now());
    localStorage.setItem('lingora-jwt', 'jwt-access-token-' + Date.now());
    return targetUser;
  };

  const register = (userData) => {
    const newUser = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      role: userData.role || 'student',
      is_approved: userData.role === 'teacher' ? false : true,
      profile_picture: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250',
      streak: 1,
      learningTimeMinutes: 0,
      completedLessons: 0
    };
    setUser(newUser);
    setToken('jwt-access-token-' + Date.now());
    return newUser;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('lingora-user');
    localStorage.removeItem('lingora-jwt');
  };

  const switchRole = (role) => {
    if (MOCK_USERS[role]) {
      setUser(MOCK_USERS[role]);
    }
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      login,
      register,
      logout,
      switchRole,
      notifications,
      markNotificationRead,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
