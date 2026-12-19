import { motion } from 'framer-motion';
import { MoreHorizontal, Eye, Pencil, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import Dropdown, { DropdownItem } from '../ui/Dropdown';
import { formatDate } from '../../utils/cn';
import { STATUS_COLORS } from '../../constants';
import { easeOut } from '../../utils/motion';

export default function StudentTable({ students, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="hidden md:block overflow-x-auto rounded-xl border border-border bg-(--color-surface-elevated) shadow-(--shadow-sm)">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-text-muted bg-surface-muted/50">
            <th className="px-4 py-3.5 font-medium">Student</th>
            <th className="px-4 py-3.5 font-medium">Student ID</th>
            <th className="px-4 py-3.5 font-medium">Email</th>
            <th className="px-4 py-3.5 font-medium">Course</th>
            <th className="px-4 py-3.5 font-medium">Department</th>
            <th className="px-4 py-3.5 font-medium">Year</th>
            <th className="px-4 py-3.5 font-medium">Status</th>
            <th className="px-4 py-3.5 font-medium">Enrollment</th>
            <th className="px-4 py-3.5 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => {
            const name = `${student.firstName} ${student.lastName}`;
            return (
              <motion.tr
                key={student._id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: Math.min(index * 0.03, 0.3),
                  duration: 0.28,
                  ease: easeOut,
                }}
                className="border-b border-border last:border-0 hover:bg-surface-muted transition-colors duration-200"
              >
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <Avatar name={name} src={student.profileImage} size="sm" />
                    <span className="font-medium text-text">
                      {name}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-text-secondary">
                  {student.studentId}
                </td>
                <td className="px-4 py-3.5 text-text-secondary">
                  {student.email}
                </td>
                <td className="px-4 py-3.5 text-text-secondary">
                  {student.course}
                </td>
                <td className="px-4 py-3.5 text-text-secondary">
                  {student.department}
                </td>
                <td className="px-4 py-3.5 text-text-secondary">
                  {student.year}
                </td>
                <td className="px-4 py-3.5">
                  <Badge variant={STATUS_COLORS[student.status] || 'default'}>
                    {student.status}
                  </Badge>
                </td>
                <td className="px-4 py-3.5 text-text-secondary">
                  {formatDate(student.enrollmentDate)}
                </td>
                <td className="px-4 py-3.5 text-right">
                  <Dropdown
                    align="right"
                    trigger={
                      <button
                        type="button"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-border transition-colors"
                        aria-label="Student actions"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    }
                  >
                    <DropdownItem
                      onClick={() => navigate(`/students/${student._id}`)}
                    >
                      <Eye className="h-4 w-4" /> View
                    </DropdownItem>
                    <DropdownItem
                      onClick={() =>
                        navigate(`/students/${student._id}/edit`)
                      }
                    >
                      <Pencil className="h-4 w-4" /> Edit
                    </DropdownItem>
                    <DropdownItem onClick={() => onDelete(student)} danger>
                      <Trash2 className="h-4 w-4" /> Delete
                    </DropdownItem>
                  </Dropdown>
                </td>
              </motion.tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
