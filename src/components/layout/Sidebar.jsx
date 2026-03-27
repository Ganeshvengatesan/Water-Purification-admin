import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Layers, 
  Settings, 
  LogOut,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { authApi } from '../../services/api';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await authApi.logout();
      localStorage.removeItem('adminUser');
      localStorage.removeItem('adminToken');
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
      // Still clear local storage and navigate as fallback
      localStorage.removeItem('adminUser');
      localStorage.removeItem('adminToken');
      navigate('/login');
    }
  };

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Package, label: 'Products', path: '/products' },
    { icon: Layers, label: 'Categories', path: '/categories' },
    { icon: ShoppingCart, label: 'Orders', path: '/orders' },
    { icon: Users, label: 'Customers', path: '/customers' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-screen sticky top-0 flex flex-col">
      <div className="p-6">
        <div className="flex items-center gap-3 px-2 mb-10">
          <div className="w-10 h-10 bg-water-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-water-200">
            <TrendingUp size={24} />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-800 tracking-tight">ADMIN</h1>
            <p className="text-[10px] font-bold text-water-600 tracking-widest uppercase -mt-1">Control Panel</p>
          </div>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) => `
                flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 group
                ${isActive 
                  ? 'bg-water-50 text-water-600 shadow-sm' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}
              `}
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-3">
                    <item.icon size={20} className={`transition-colors ${isActive ? 'text-water-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                    <span className="text-[15px] font-semibold">{item.label}</span>
                  </div>
                  <ChevronRight size={14} className={`opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0 ${isActive ? 'opacity-100 translate-x-0' : ''}`} />
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-slate-50">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all font-semibold"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
