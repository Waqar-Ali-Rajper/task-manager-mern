import { LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-card border-b border-slate-700/50 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo/Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <span className="text-white font-bold text-xl">T</span>
          </div>
          <div>
            <h1 className="text-xl font-bold gradient-text-blue">Task Manager</h1>
            <p className="text-xs text-slate-400">Organize your work</p>
          </div>
        </div>

        {/* User Menu */}
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-white">{user?.name}</p>
            <p className="text-xs text-slate-400">{user?.email}</p>
          </div>
          
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors">
              <User className="w-5 h-5 text-slate-300" />
            </button>
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-red-500/10 rounded-lg transition-colors group"
            >
              <LogOut className="w-5 h-5 text-slate-300 group-hover:text-red-400" />
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;