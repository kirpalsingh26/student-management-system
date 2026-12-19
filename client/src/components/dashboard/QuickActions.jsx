import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, User, UserPlus, Users } from 'lucide-react';
import { easeOut, springSoft } from '../../utils/motion';

const actions = [
  {
    label: 'Add Student',
    description: 'Create a new student record',
    icon: UserPlus,
    to: '/students/add',
    accent: 'bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-300',
  },
  {
    label: 'View Students',
    description: 'Browse all student records',
    icon: Users,
    to: '/students',
    accent:
      'bg-sky-50 text-sky-600 dark:bg-sky-950/40 dark:text-sky-300',
  },
  {
    label: 'My Profile',
    description: 'Update your account details',
    icon: User,
    to: '/profile',
    accent:
      'bg-teal-50 text-teal-600 dark:bg-teal-950/40 dark:text-teal-300',
  },
];

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {actions.map((action, index) => (
        <motion.button
          key={action.label}
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 + index * 0.06, duration: 0.35, ease: easeOut }}
          whileHover={{ y: -3, scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate(action.to)}
          className="group relative flex items-start gap-3 p-4 rounded-[16px] border border-border bg-(--color-surface-elevated) text-left hover:shadow-(--shadow-md) hover:border-brand-200/70 dark:hover:border-brand-800 transition-all duration-300 overflow-hidden"
        >
          <div
            className={`h-10 w-10 rounded-[12px] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${action.accent}`}
          >
            <action.icon className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1 pr-5">
            <p className="text-sm font-semibold text-text">
              {action.label}
            </p>
            <p className="text-xs text-text-muted mt-0.5">
              {action.description}
            </p>
          </div>
          <motion.span
            initial={{ opacity: 0, x: -4 }}
            whileHover={{ opacity: 1 }}
            transition={springSoft}
            className="absolute top-3.5 right-3.5 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ArrowUpRight className="h-4 w-4" />
          </motion.span>
        </motion.button>
      ))}
    </div>
  );
}
