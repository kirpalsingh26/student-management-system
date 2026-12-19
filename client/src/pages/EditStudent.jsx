import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { studentsApi } from '../services/api';
import { getErrorMessage } from '../utils/cn';
import StudentForm from '../components/students/StudentForm';
import { ProfileSkeleton } from '../components/ui/Skeleton';

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['student', id],
    queryFn: async () => {
      const res = await studentsApi.getById(id);
      return res.data.data.student;
    },
  });

  const mutation = useMutation({
    mutationFn: (payload) => studentsApi.update(id, payload),
    onSuccess: () => {
      toast.success('Student updated successfully.');
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['student', id] });
      queryClient.invalidateQueries({ queryKey: ['dashboardStats'] });
      navigate(`/students/${id}`);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Failed to update student'));
    },
  });

  if (isLoading) return <ProfileSkeleton />;
  if (isError || !data) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        Student not found.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Edit Student
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Update information for {data.firstName} {data.lastName}.
        </p>
      </div>
      <StudentForm
        initialData={data}
        onSubmit={(values) => mutation.mutate(values)}
        onCancel={() => navigate(`/students/${id}`)}
        loading={mutation.isPending}
        submitLabel="Save Changes"
      />
    </div>
  );
}