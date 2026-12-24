import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const ADMIN_CREDENTIALS = {
  login: 'S.Olmos1258',
  password: 'S.O.Sfrutsandveg'
};

const DEMO_CUSTOMER = {
  id: 'usr-1',
  name: 'Oltinbek Rahimov',
  email: 'oltinbek@gmail.com',
  phone: '+998 90 123 45 67',
  address: 'Toshkent, Yunusobod tumani, 14-mavze, 24-uy',
  role: 'customer',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
};

const DEMO_ADMIN = {
  id: 'admin-1',
  name: 'Olmos Admin',
  email: 'admin@olmos.uz',
  phone: '+998 71 200 45 45',
  role: 'admin',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
};

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('olmos_auth_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    try {
      const saved = localStorage.getItem('olmos_is_admin');
      return saved === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('olmos_auth_user', JSON.stringify(currentUser));
      setIsAdmin(currentUser.role === 'admin');
      localStorage.setItem('olmos_is_admin', currentUser.role === 'admin' ? 'true' : 'false');
    } else {
      localStorage.removeItem('olmos_auth_user');
      localStorage.removeItem('olmos_is_admin');
      setIsAdmin(false);
    }
  }, [currentUser]);

  // Login function
  const login = (emailOrPhone, password, asAdmin = false) => {
    const cleanInput = (emailOrPhone || '').trim();

    // Admin login
    if (
      asAdmin ||
      cleanInput.toLowerCase() === 's.olmos1258' ||
      cleanInput.toLowerCase() === 's.olmos1258@olmos.uz' ||
      cleanInput.toLowerCase() === 'admin@olmos.uz'
    ) {
      if (password === 'S.O.Sfrutsandveg' || password === 's.o.sfrutsandveg') {
        setCurrentUser(DEMO_ADMIN);
        setIsAdmin(true);
        return { success: true, user: DEMO_ADMIN };
      }
      return { success: false, error: 'Login yoki parol noto\'g\'ri' };
    }

    // Customer login
    const user = {
      id: `usr-${Date.now()}`,
      name: cleanInput.includes('@') ? cleanInput.split('@')[0] : 'Hurmatli Mijoz',
      email: cleanInput.includes('@') ? cleanInput : 'mijoz@olmos.uz',
      phone: cleanInput.includes('@') ? '+998 90 123 45 67' : cleanInput,
      address: 'Toshkent shahri',
      role: 'customer',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
    };

    setCurrentUser(user);
    setIsAdmin(false);
    return { success: true, user };
  };

  // Dedicated Admin Login with specific credentials
  const loginAdmin = (loginInput, passwordInput) => {
    const cleanUser = (loginInput || '').trim();
    const cleanPass = (passwordInput || '').trim();
    if (
      (cleanUser === 'S.Olmos1258' && cleanPass === 'S.O.Sfrutsandveg') ||
      (cleanUser.toLowerCase() === 's.olmos1258' && cleanPass === 's.o.sfrutsandveg')
    ) {
      setCurrentUser(DEMO_ADMIN);
      setIsAdmin(true);
      return { success: true, user: DEMO_ADMIN };
    }
    return { success: false, error: 'Login yoki parol noto\'g\'ri' };
  };

  // Quick Demo Logins for smooth evaluation
  const loginAsDemoCustomer = () => {
    setCurrentUser(DEMO_CUSTOMER);
    setIsAdmin(false);
  };

  const loginAsAdmin = () => {
    setCurrentUser(DEMO_ADMIN);
    setIsAdmin(true);
  };

  const register = (userData) => {
    const newUser = {
      id: `usr-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      address: userData.address || '',
      role: 'customer',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
    };
    setCurrentUser(newUser);
    setIsAdmin(false);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAdmin(false);
  };

  const updateProfile = (updates) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      isAdmin,
      login,
      loginAdmin,
      register,
      logout,
      updateProfile,
      loginAsDemoCustomer,
      loginAsAdmin
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
