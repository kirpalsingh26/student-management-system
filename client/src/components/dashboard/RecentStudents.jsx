import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import Card, { CardContent, CardHeader, CardTitle } from '../ui/Card';
import { formatDate } from '../../utils/cn';
import { STATUS_COLORS } from '../../constants';
import { staggerContainer, staggerItem } from '../../utils/motion';

export default function RecentStudents({ students = [] }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-3">
        <div>
          <CardTitle>Recent Students</CardTitle>
          <p className="text-sm text-text-muted mt-0.5">
            Latest additions to your records
          </p>
        </div>
        <Link
          to="/students"
          className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400 group"
        >
          View all{' '}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </CardHeader>
      <CardContent>
        {students.length === 0 ? (
          <p className="text-sm text-text-muted py-6 text-center">
            No students yet. Add your first student to get started.
          </p>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="space-y-1.5"
          >
            {students.map((student) => (
              <motion.div key={student._id} variants={staggerItem}>
                <Link
                  to={`/students/${student._id}`}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-muted transition-colors duration-200 group"
                >
                  <Avatar
                    name={`${student.firstName} ${student.lastName}`}
                    src={student.profileImage}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate group-hover:text-brand-700 dark:group-hover:text-brand-300 transition-colors">
                      {student.firstName} {student.lastName}
                    </p>
                    <p className="text-xs text-text-muted truncate">
                      {student.studentId} · {student.course}
                    </p>
                  </div>
                  <div className="hidden sm:flex flex-col items-end gap-1">
                    <Badge variant={STATUS_COLORS[student.status] || 'default'}>
                      {student.status}
                    </Badge>
                    <span className="text-[11px] text-text-muted">
                      {formatDate(student.enrollmentDate)}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
