import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar';
import { pageTransition, springSoft } from '../utils/motion';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen app-bg">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-65 min-h-screen flex flex-col">
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          transition={springSoft}
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden fixed top-4 left-4 z-20 h-10 w-10 rounded-[12px] flex items-center justify-center border border-border bg-(--color-surface-elevated) shadow-(--shadow-sm) hover:bg-surface-muted transition-colors"
          aria-label="Open sidebar"
        >
          <Menu className="h-4.5 w-4.5" />
        </motion.button>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pt-16 lg:pt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={pageTransition.initial}
              animate={pageTransition.animate}
              exit={pageTransition.exit}
              transition={pageTransition.transition}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
