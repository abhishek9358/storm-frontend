import React from 'react';
import { Outlet, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { toggleSidebar } from '../store/slices/uiSlice';
import { Button } from '../components/ui/button';
import { Menu, Home, FileText, Zap, Link2, Hash, AlertCircle, Settings, LogOut, ChevronLeft } from 'lucide-react';
import { cn } from '../lib/utils';

export default function AppLayout() {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { sidebarOpen, currentProject } = useSelector((state) => state.ui);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const navItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: FileText, label: 'Pages', path: `/projects/${currentProject}/pages`, disabled: !currentProject },
    { icon: Zap, label: 'Opportunities', path: `/projects/${currentProject}/opportunities`, disabled: !currentProject },
    { icon: Link2, label: 'Links', path: `/projects/${currentProject}/links`, disabled: !currentProject },
    { icon: Hash, label: 'Anchors', path: `/projects/${currentProject}/anchors`, disabled: !currentProject },
    { icon: AlertCircle, label: 'Issues', path: `/projects/${currentProject}/issues`, disabled: !currentProject },
    { icon: Settings, label: 'Settings', path: `/projects/${currentProject}/settings`, disabled: !currentProject },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-screen bg-white border-r border-gray-200 transition-all duration-300",
          sidebarOpen ? "w-64" : "w-20"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          {sidebarOpen && (
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              LinkStorm
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => dispatch(toggleSidebar())}
            className="ml-auto"
          >
            {sidebarOpen ? <ChevronLeft className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
            
            return (
              <Button
                key={item.path}
                variant={isActive ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start",
                  !sidebarOpen && "justify-center px-2"
                )}
                onClick={() => !item.disabled && navigate(item.path)}
                disabled={item.disabled}
              >
                <Icon className={cn("h-5 w-5", sidebarOpen && "mr-3")} />
                {sidebarOpen && <span>{item.label}</span>}
              </Button>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <Button
            variant="ghost"
            className={cn(
              "w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50",
              !sidebarOpen && "justify-center px-2"
            )}
            onClick={handleLogout}
          >
            <LogOut className={cn("h-5 w-5", sidebarOpen && "mr-3")} />
            {sidebarOpen && <span>Logout</span>}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className={cn(
          "transition-all duration-300",
          sidebarOpen ? "ml-64" : "ml-20"
        )}
      >
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
