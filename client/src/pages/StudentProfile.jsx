import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { studentsApi } from '../services/api';
import { formatDate, getErrorMessage } from '../utils/cn';
import { STATUS_COLORS } from '../constants';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card, { CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { ProfileSkeleton } from '../components/ui/Skeleton';

export default function StudentProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const { data: student, isLoading, isError } = useQuery({
    queryKey: ['student', id],
    queryFn: async () => {
      const res = await studentsApi.getById(id);
      return res.data.data.student;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => studentsApi.remove(id),
    onSuccess: () => {
      toast.success('Student deleted successfully.');
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['dashboardStats'] });
      navigate('/students');
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Failed to delete student'));
    },
  });

  if (isLoading) return <ProfileSkeleton />;
  if (isError || !student) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        Student not found.
      </div>
    );
  }

  const name = `${student.firstName} ${student.lastName}`;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[20px] border border-border bg-(--color-surface-elevated) p-6 sm:p-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <Avatar name={name} src={student.profileImage} size="xl" />
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight truncate">
                {name}
              </h1>
              <Badge variant={STATUS_COLORS[student.status] || 'default'}>
                {student.status}
              </Badge>
            </div>
            <p className="mt-1 text-sm text-text-secondary">
              {student.studentId} · {student.course} · {student.department}
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => navigate(`/students/${id}/edit`)}
            >
              <Pencil className="h-4 w-4" /> Edit
            </Button>
            <Button variant="danger" onClick={() => setConfirmOpen(true)}>
              <Trash2 className="h-4 w-4" /> Delete
            </Button>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <InfoCard title="Personal Information">
          <InfoRow label="Date of Birth" value={formatDate(student.dateOfBirth)} />
          <InfoRow label="Gender" value={student.gender} />
        </InfoCard>
        <InfoCard title="Contact Information">
          <InfoRow label="Email" value={student.email} />
          <InfoRow label="Phone" value={student.phone} />
          <InfoRow label="Address" value={student.address} />
          <InfoRow
            label="Location"
            value={`${student.city}, ${student.state} ${student.postalCode}`}
          />
        </InfoCard>
        <InfoCard title="Academic Information">
          <InfoRow label="Student ID" value={student.studentId} />
          <InfoRow label="Course" value={student.course} />
          <InfoRow label="Department" value={student.department} />
          <InfoRow label="Year" value={student.year} />
          <InfoRow label="Semester" value={student.semester} />
          <InfoRow
            label="Enrollment Date"
            value={formatDate(student.enrollmentDate)}
          />
          <InfoRow label="Status" value={student.status} />
        </InfoCard>
        <InfoCard title="Guardian Information">
          <InfoRow label="Guardian Name" value={student.guardianName} />
          <InfoRow label="Guardian Phone" value={student.guardianPhone} />
        </InfoCard>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => deleteMutation.mutate()}
        title="Delete Student?"
        message="Are you sure you want to delete this student? This action cannot be undone."
        confirmLabel="Delete Student"
        destructive
        loading={deleteMutation.isPending}
      />
    </div>
  );
}

function InfoCard({ title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">{children}</CardContent>
      </Card>
    </motion.div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 py-2 border-b border-border last:border-0">
      <span className="text-sm text-text-muted">{label}</span>
      <span className="text-sm font-medium text-text sm:text-right max-w-xs">
        {value || '—'}
      </span>
    </div>
  );
}