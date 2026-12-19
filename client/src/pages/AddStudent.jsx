import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { studentsApi } from '../services/api';
import { getErrorMessage } from '../utils/cn';
import StudentForm from '../components/students/StudentForm';

export default function AddStudent() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (payload) => studentsApi.create(payload),
    onSuccess: (res) => {
      toast.success('Student added successfully.');
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['dashboardStats'] });
      navigate(`/students/${res.data.data.student._id}`);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Failed to add student'));
    },
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Add Student
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Create a complete student profile with academic and contact details.
        </p>
      </div>
      <StudentForm
        onSubmit={(values) => mutation.mutate(values)}
        onCancel={() => navigate('/students')}
        loading={mutation.isPending}
        submitLabel="Save Student"
      />
    </div>
  );
}