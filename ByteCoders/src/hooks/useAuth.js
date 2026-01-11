import { useState } from 'react';

export const useAuth = () => {
  const [currentUser, setCurrentUser] = useState(null);

  const login = (username, role = 'student') => {
    setCurrentUser({
      id: `user_${username}`,
      username,
      role
    });
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return {
    currentUser,
    login,
    logout
  };
};