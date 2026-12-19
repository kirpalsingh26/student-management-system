import { NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  UserPlus,
  User,
  Settings,
  LogOut,
  GraduationCap,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../ui/Avatar';
import { cn } from '../../utils/cn';
import { springSoft } from '../../utils/motion';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/students', label: 'Students', icon: Users },
  { to: '/students/add', label: 'Add Student', icon: UserPlus },
  { to: '/profile', label: 'Profile', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-5 h-16 border-b border-border">
        <div className="flex items-center gap-2.5">
          <motion.div
            whileHover={{ rotate: -8, scale: 1.05 }}
            transition={springSoft}
            className="h-9 w-9 rounded-[12px] bg-brand-600 flex items-center justify-center shadow-(--shadow-glow)"
          >
            <GraduationCap className="h-5 w-5 text-white" />
          </motion.div>
          <div>
            <p className="text-sm font-bold tracking-tight text-text">
              EduManage
            </p>
            <p className="text-[10px] text-text-muted uppercase tracking-wider">
              Student OS
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="lg:hidden h-9 w-9 rounded-md flex items-center justify-center hover:bg-surface-muted interactive-press"
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item, index) => (
          <motion.div
            key={item.to}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.04 * index, duration: 0.3 }}
          >
            <NavLink
              to={item.to}
              end={item.to === '/students'}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'relative flex items-center gap-3 px-3.5 h-11 rounded-[12px] text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'text-brand-700 bg-brand-50 dark:text-brand-300 dark:bg-brand-950/40 shadow-[inset_0_0_0_1px_rgba(37,99,235,0.12)]'
                    : 'text-text-secondary hover:bg-surface-muted hover:text-text'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="sidebar-active"
                      transition={springSoft}
                      className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full bg-brand-600 dark:bg-brand-400"
                    />
                  )}
                  <item.icon
                    className={cn(
                      'h-4.5 w-4.5 shrink-0 transition-transform duration-200',
                      isActive && 'scale-110'
                    )}
                  />
                  {item.label}
                </>
              )}
            </NavLink>
          </motion.div>
        ))}
      </nav>

      <div className="p-3 border-t border-border">
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-surface-muted mb-2"
        >
          <Avatar name={user?.name} src={user?.profileImage} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium truncate text-text">
              {user?.name}
            </p>
            <p className="text-xs truncate text-text-muted">
              {user?.email}
            </p>
          </div>
        </motion.div>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 h-11 rounded-[12px] text-sm font-medium text-text-secondary hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 transition-colors interactive-press"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex w-65 shrink-0 flex-col border-r border-border bg-(--color-surface-elevated)/95 backdrop-blur-sm fixed inset-y-0 left-0 z-30">
        {content}
      </aside>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] lg:hidden"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: -300, opacity: 0.8 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0.8 }}
              transition={springSoft}
              className="fixed inset-y-0 left-0 z-50 w-70 bg-(--color-surface-elevated) border-r border-border shadow-(--shadow-lg) lg:hidden"
            >
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
