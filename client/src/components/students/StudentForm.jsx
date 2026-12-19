import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { studentFormSchema } from '../../schemas';
import {
  COURSES,
  DEPARTMENTS,
  GENDERS,
  SEMESTERS,
  STATUSES,
  YEARS,
} from '../../constants';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Textarea from '../ui/Textarea';
import Button from '../ui/Button';

const defaultValues = {
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  gender: 'Male',
  profileImage: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  postalCode: '',
  studentId: '',
  course: '',
  department: '',
  year: 1,
  semester: 1,
  enrollmentDate: new Date().toISOString().slice(0, 10),
  status: 'Active',
  guardianName: '',
  guardianPhone: '',
};

function toDateInput(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function StudentForm({
  initialData,
  onSubmit,
  onCancel,
  loading,
  submitLabel = 'Save Student',
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(studentFormSchema),
    defaultValues: initialData
      ? {
          ...defaultValues,
          ...initialData,
          dateOfBirth: toDateInput(initialData.dateOfBirth),
          enrollmentDate: toDateInput(initialData.enrollmentDate),
        }
      : defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <Section title="Personal Information">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="First Name"
            required
            error={errors.firstName?.message}
            {...register('firstName')}
          />
          <Input
            label="Last Name"
            required
            error={errors.lastName?.message}
            {...register('lastName')}
          />
          <Input
            label="Date of Birth"
            type="date"
            required
            error={errors.dateOfBirth?.message}
            {...register('dateOfBirth')}
          />
          <Select
            label="Gender"
            required
            error={errors.gender?.message}
            options={GENDERS}
            {...register('gender')}
          />
          <div className="sm:col-span-2">
            <Input
              label="Profile Image URL"
              placeholder="https://..."
              error={errors.profileImage?.message}
              {...register('profileImage')}
            />
          </div>
        </div>
      </Section>

      <Section title="Contact Information">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Email"
            type="email"
            required
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label="Phone"
            required
            error={errors.phone?.message}
            {...register('phone')}
          />
          <div className="sm:col-span-2">
            <Textarea
              label="Address"
              required
              error={errors.address?.message}
              {...register('address')}
            />
          </div>
          <Input
            label="City"
            required
            error={errors.city?.message}
            {...register('city')}
          />
          <Input
            label="State"
            required
            error={errors.state?.message}
            {...register('state')}
          />
          <Input
            label="Postal Code"
            required
            error={errors.postalCode?.message}
            {...register('postalCode')}
          />
        </div>
      </Section>

      <Section title="Academic Information">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Student ID"
            required
            error={errors.studentId?.message}
            {...register('studentId')}
          />
          <Select
            label="Course"
            required
            error={errors.course?.message}
            {...register('course')}
          >
            <option value="">Select course</option>
            {COURSES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
          <Select
            label="Department"
            required
            error={errors.department?.message}
            {...register('department')}
          >
            <option value="">Select department</option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </Select>
          <Select
            label="Year"
            required
            error={errors.year?.message}
            options={YEARS.map((y) => ({ value: y, label: `Year ${y}` }))}
            {...register('year')}
          />
          <Select
            label="Semester"
            required
            error={errors.semester?.message}
            options={SEMESTERS.map((s) => ({
              value: s,
              label: `Semester ${s}`,
            }))}
            {...register('semester')}
          />
          <Input
            label="Enrollment Date"
            type="date"
            required
            error={errors.enrollmentDate?.message}
            {...register('enrollmentDate')}
          />
          <Select
            label="Status"
            required
            error={errors.status?.message}
            options={STATUSES}
            {...register('status')}
          />
        </div>
      </Section>

      <Section title="Guardian Information">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Guardian Name"
            required
            error={errors.guardianName?.message}
            {...register('guardianName')}
          />
          <Input
            label="Guardian Phone"
            required
            error={errors.guardianPhone?.message}
            {...register('guardianPhone')}
          />
        </div>
      </Section>

      <div className="flex flex-col-reverse sm:flex-row gap-3 sm:justify-end pt-2">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button type="submit" loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

function Section({ title, children }) {
  return (
    <section className="rounded-xl border border-border bg-(--color-surface-elevated) p-5 sm:p-6">
      <h2 className="text-base font-semibold text-text mb-4">
        {title}
      </h2>
      {children}
    </section>
  );
}