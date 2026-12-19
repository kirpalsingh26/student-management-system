import { Outlet, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { GraduationCap, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { easeOut, springSoft } from '../utils/motion';

const highlights = [
  { icon: Users, text: 'Centralized student records' },
  { icon: ShieldCheck, text: 'Secure role-based access' },
  { icon: Sparkles, text: 'Clean insights at a glance' },
];

export default function AuthLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-[46%] relative overflow-hidden bg-[#07090f] text-white">
        <div className="absolute inset-0">
          <div
            className="absolute -top-24 -left-16 h-80 w-80 rounded-full bg-brand-600/30 blur-3xl animate-float"
            aria-hidden
          />
          <div
            className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl animate-float-delayed"
            aria-hidden
          />
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              maskImage:
                'radial-gradient(ellipse at center, black 20%, transparent 75%)',
            }}
            aria-hidden
          />
        </div>

        <div className="relative z-10 flex flex-col justify-between p-10 xl:p-12 w-full">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: easeOut }}
          >
            <Link to="/" className="inline-flex items-center gap-3 group">
              <motion.div
                whileHover={{ rotate: -6, scale: 1.05 }}
                transition={springSoft}
                className="h-10 w-10 rounded-[12px] bg-brand-600 flex items-center justify-center shadow-(--shadow-glow)"
              >
                <GraduationCap className="h-5 w-5 text-white" />
              </motion.div>
              <span className="text-lg font-bold tracking-tight group-hover:text-white/90 transition-colors">
                EduManage
              </span>
            </Link>
          </motion.div>

          <div className="max-w-md">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: easeOut }}
              className="text-4xl xl:text-[2.75rem] font-bold tracking-tight leading-[1.15]"
            >
              Manage students with clarity and confidence.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: easeOut }}
              className="mt-4 text-white/60 leading-relaxed"
            >
              A modern student management platform built for institutions that
              care about experience as much as data.
            </motion.p>

            <ul className="mt-8 space-y-3">
              {highlights.map((item, i) => (
                <motion.li
                  key={item.text}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.28 + i * 0.08,
                    ease: easeOut,
                  }}
                  className="flex items-center gap-3 text-sm text-white/75"
                >
                  <span className="h-9 w-9 rounded-[11px] bg-white/8 border border-white/10 flex items-center justify-center">
                    <item.icon className="h-4 w-4 text-brand-300" />
                  </span>
                  {item.text}
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="text-sm text-white/35"
          >
            © {new Date().getFullYear()} EduManage
          </motion.p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 relative overflow-hidden bg-(--color-surface)">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 60% 40% at 80% 10%, color-mix(in srgb, var(--color-brand-500) 10%, transparent), transparent 60%)',
          }}
          aria-hidden
        />
        <div className="relative w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <div className="h-9 w-9 rounded-[12px] bg-brand-600 flex items-center justify-center shadow-(--shadow-glow)">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold">EduManage</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
              transition={{ duration: 0.32, ease: easeOut }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
