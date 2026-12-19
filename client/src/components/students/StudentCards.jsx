import { motion } from 'framer-motion';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import { STATUS_COLORS } from '../../constants';
import { easeOut, springSoft } from '../../utils/motion';

export default function StudentCards({ students, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="md:hidden space-y-3">
      {students.map((student, index) => {
        const name = `${student.firstName} ${student.lastName}`;
        return (
          <motion.div
            key={student._id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04, duration: 0.32, ease: easeOut }}
            whileHover={{ y: -2 }}
            className="rounded-xl border border-border bg-(--color-surface-elevated) p-4 shadow-(--shadow-sm) hover:shadow-(--shadow-md) transition-shadow duration-300"
          >
            <div className="flex items-start gap-3">
              <Avatar name={name} src={student.profileImage} />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-text truncate">
                      {name}
                    </p>
                    <p className="text-xs text-text-muted mt-0.5">
                      {student.studentId}
                    </p>
                  </div>
                  <Badge variant={STATUS_COLORS[student.status] || 'default'}>
                    {student.status}
                  </Badge>
                </div>
                <p className="text-sm text-text-secondary mt-2">
                  {student.course}
                </p>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <ActionButton
                label="View"
                icon={Eye}
                onClick={() => navigate(`/students/${student._id}`)}
              />
              <ActionButton
                label="Edit"
                icon={Pencil}
                onClick={() => navigate(`/students/${student._id}/edit`)}
              />
              <ActionButton
                label="Delete"
                icon={Trash2}
                danger
                onClick={() => onDelete(student)}
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function ActionButton({ label, icon: Icon, onClick, danger }) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.96 }}
      transition={springSoft}
      onClick={onClick}
      className={`flex-1 h-10 rounded-[12px] text-sm font-medium inline-flex items-center justify-center gap-1.5 border transition-colors ${
        danger
          ? 'border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950/30'
          : 'border-border text-text-secondary hover:bg-surface-muted'
      }`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </motion.button>
  );
}
