import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  UserCheck,
  UserMinus,
  Users,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { dashboardApi } from '../services/api';
import { getGreeting } from '../utils/cn';
import { easeOut, staggerContainer, staggerItem } from '../utils/motion';
import StatCard from '../components/dashboard/StatCard';
import {
  DepartmentChart,
  EnrollmentChart,
  StatusChart,
} from '../components/dashboard/Charts';
import RecentStudents from '../components/dashboard/RecentStudents';
import QuickActions from '../components/dashboard/QuickActions';
import {
  ChartSkeleton,
  StatCardSkeleton,
  TableSkeleton,
} from '../components/ui/Skeleton';

export default function Dashboard() {
  const { user } = useAuth();
  const { data, isLoading, isError } = useQuery({
    queryKey: ['dashboardStats'],
    queryFn: async () => {
      const res = await dashboardApi.getStats();
      return res.data.data;
    },
  });

  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <motion.div
      className="space-y-6 max-w-7xl mx-auto"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      <motion.div variants={staggerItem}>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text">
          {getGreeting()}, {firstName}
          <motion.span
            className="inline-block ml-1.5"
            animate={{ rotate: [0, 18, -8, 14, 0] }}
            transition={{ duration: 1.2, delay: 0.4, ease: easeOut }}
            style={{ originX: 0.7, originY: 0.7 }}
          >
            👋
          </motion.span>
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Here&apos;s what&apos;s happening with your students today.
        </p>
      </motion.div>

      <motion.div variants={staggerItem}>
        <QuickActions />
      </motion.div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <StatCardSkeleton key={i} />
          ))}
        </div>
      ) : isError ? (
        <motion.div
          variants={staggerItem}
          className="rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-900 p-5 text-sm text-red-700 dark:text-red-300"
        >
          Failed to load dashboard statistics. Please try again.
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            label="Total Students"
            value={data.stats.totalStudents}
            icon={Users}
            index={0}
            accent="brand"
          />
          <StatCard
            label="Active Students"
            value={data.stats.activeStudents}
            icon={UserCheck}
            change={data.stats.activePercentage}
            index={1}
            accent="success"
          />
          <StatCard
            label="Inactive Students"
            value={data.stats.inactiveStudents}
            icon={UserMinus}
            change={data.stats.inactivePercentage}
            index={2}
            accent="warning"
          />
          <StatCard
            label="Graduated"
            value={data.stats.graduatedStudents}
            icon={GraduationCap}
            change={data.stats.graduatedPercentage}
            index={3}
            accent="muted"
          />
        </div>
      )}

      <motion.div
        variants={staggerItem}
        className="grid grid-cols-1 xl:grid-cols-3 gap-4"
      >
        <div className="xl:col-span-2">
          {isLoading ? (
            <ChartSkeleton />
          ) : (
            <EnrollmentChart data={data?.enrollmentOverTime} />
          )}
        </div>
        <div>
          {isLoading ? (
            <ChartSkeleton />
          ) : (
            <DepartmentChart data={data?.departmentDistribution} />
          )}
        </div>
      </motion.div>

      <motion.div
        variants={staggerItem}
        className="grid grid-cols-1 xl:grid-cols-3 gap-4"
      >
        <div>
          {isLoading ? (
            <ChartSkeleton />
          ) : (
            <StatusChart data={data?.statusDistribution} />
          )}
        </div>
        <div className="xl:col-span-2">
          {isLoading ? (
            <TableSkeleton rows={5} />
          ) : (
            <RecentStudents students={data?.recentStudents} />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
