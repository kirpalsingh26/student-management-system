import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Plus, Users } from 'lucide-react';
import { toast } from 'sonner';
import { studentsApi } from '../services/api';
import { useDebounce } from '../hooks/useDebounce';
import { getErrorMessage } from '../utils/cn';
import { staggerContainer, staggerItem } from '../utils/motion';
import Button from '../components/ui/Button';
import SearchBar from '../components/ui/SearchBar';
import Pagination from '../components/ui/Pagination';
import EmptyState from '../components/ui/EmptyState';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { TableSkeleton } from '../components/ui/Skeleton';
import StudentTable from '../components/students/StudentTable';
import StudentCards from '../components/students/StudentCards';
import StudentFilters from '../components/students/StudentFilters';

export default function Students() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    department: 'All',
    course: 'All',
    year: 'All',
    semester: 'All',
    gender: 'All',
    status: 'All',
    sort: 'enrollmentDate-desc',
  });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const debouncedSearch = useDebounce(search, 400);

  const { data, isLoading, isFetching, isError } = useQuery({
    queryKey: ['students', page, debouncedSearch, filters],
    queryFn: async () => {
      const res = await studentsApi.getAll({
        page,
        limit: 10,
        search: debouncedSearch || undefined,
        department: filters.department,
        course: filters.course,
        year: filters.year,
        semester: filters.semester,
        gender: filters.gender,
        status: filters.status,
        sort: filters.sort,
      });
      return res.data.data;
    },
    placeholderData: (prev) => prev,
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => studentsApi.remove(id),
    onSuccess: () => {
      toast.success('Student deleted successfully.');
      setDeleteTarget(null);
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['dashboardStats'] });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Failed to delete student'));
    },
  });

  const students = data?.students || [];
  const totalPages = data?.totalPages || 1;

  return (
    <motion.div
      className="space-y-6 max-w-7xl mx-auto"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      <motion.div
        variants={staggerItem}
        className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Students
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage and organize all student records.
          </p>
        </div>
        <Button onClick={() => navigate('/students/add')}>
          <Plus className="h-4 w-4" />
          Add Student
        </Button>
      </motion.div>

      <motion.div variants={staggerItem} className="space-y-4">
        <SearchBar
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          placeholder="Search by name, ID, email, or phone..."
        />
        <StudentFilters
          filters={filters}
          onChange={(next) => {
            setFilters(next);
            setPage(1);
          }}
        />
      </motion.div>

      {isLoading ? (
        <TableSkeleton rows={6} />
      ) : isError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/20 p-6 text-sm text-red-700 dark:text-red-300">
          Failed to load students. Please try again.
        </div>
      ) : students.length === 0 ? (
        <div className="rounded-xl border border-border bg-(--color-surface-elevated)">
          <EmptyState
            icon={Users}
            title="No students found"
            description="Try changing your filters or add your first student."
            actionLabel="+ Add Student"
            onAction={() => navigate('/students/add')}
          />
        </div>
      ) : (
        <>
          <div className={isFetching ? 'opacity-70 transition-opacity' : ''}>
            <StudentTable
              students={students}
              onDelete={setDeleteTarget}
            />
            <StudentCards
              students={students}
              onDelete={setDeleteTarget}
            />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-sm text-text-muted text-center sm:text-left">
              Showing {students.length} of {data.totalStudents} students
            </p>
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </div>
        </>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteMutation.mutate(deleteTarget._id)}
        title="Delete Student?"
        message="Are you sure you want to delete this student? This action cannot be undone."
        confirmLabel="Delete Student"
        destructive
        loading={deleteMutation.isPending}
      />
    </motion.div>
  );
}