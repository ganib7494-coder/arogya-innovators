import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const memberData = localStorage.getItem('member');

    if (token && memberData) {
      setMember(JSON.parse(memberData));
    }

    setLoading(false);
  }, []);

  const login = (token, memberData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('member', JSON.stringify(memberData));
    setMember(memberData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('member');
    setMember(null);
  };

  const value = {
    member,
    login,
    logout,
    isAuthenticated: !!member,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
