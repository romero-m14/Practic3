import { useContext } from 'react';
import UserContext from '../contexts/UserContext'; 

const Header = () => {
  const { user, logout } = useContext(UserContext);

  return (
    <header className="w-full bg-white border-b border-slate-100 px-6 py-3 flex items-center justify-between text-slate-900">
      <div className="flex items-center gap-2">
        <div className="bg-indigo-600 text-white p-1.5 rounded-lg font-bold text-sm">S</div>
        <span className="font-bold text-sm tracking-tight">SaaS Dash</span>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-right">
          <div>
            <p className="text-xs font-bold">{user?.name}</p>
            <p className="text-[10px] text-slate-400">{user?.role}</p>
          </div>
          <img src={user?.avatar} alt="Avatar" className="w-8 h-8 rounded-full border" />
        </div>
        <button onClick={logout} className="text-xs font-semibold text-slate-500 hover:text-slate-800 border rounded-lg px-3 py-1.5 transition">
          Log Out
        </button>
      </div>
    </header>
  );
};

export default Header;