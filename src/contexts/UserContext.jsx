import { createContext, useState } from 'react';

const UserContext = createContext();
export default UserContext;

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');

  const login = (email) => {
    setUser({
      name: 'Alex Johansson',
      email: email,
      role: 'Administrator',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
      /* id alex.j@saas-dash.com , password 123456 */
    });
    return true;
  };

  const logout = () => setUser(null);

  return (
    <UserContext.Provider value={{ user, setUser, theme, setTheme, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};