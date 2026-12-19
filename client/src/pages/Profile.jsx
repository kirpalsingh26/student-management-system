import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext';
import { usersApi } from '../services/api';
import { changePasswordSchema, profileSchema } from '../schemas';
import { formatDate, getErrorMessage } from '../utils/cn';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card, { CardContent, CardHeader, CardTitle } from '../components/ui/Card';

export default function Profile() {
  const { user, updateUser } = useAuth();

  const profileForm = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      profileImage: user?.profileImage || '',
    },
  });

  const passwordForm = useForm({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const profileMutation = useMutation({
    mutationFn: (payload) => usersApi.updateProfile(payload),
    onSuccess: (res) => {
      updateUser(res.data.data.user);
      toast.success('Profile updated successfully.');
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Failed to update profile'));
    },
  });

  const passwordMutation = useMutation({
    mutationFn: (payload) => usersApi.changePassword(payload),
    onSuccess: () => {
      toast.success('Password changed successfully.');
      passwordForm.reset();
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, 'Failed to change password'));
    },
  });

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Profile</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Manage your account information and security.
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <Avatar
              name={user?.name}
              src={profileForm.watch('profileImage') || user?.profileImage}
              size="xl"
            />
            <div className="text-center sm:text-left">
              <h2 className="text-xl font-semibold">{user?.name}</h2>
              <p className="text-sm text-text-secondary mt-1">
                {user?.email}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 justify-center sm:justify-start">
                <Badge variant="brand">{user?.role}</Badge>
                <Badge>Joined {formatDate(user?.createdAt)}</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Edit Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={profileForm.handleSubmit((values) =>
              profileMutation.mutate(values)
            )}
            className="space-y-4"
            noValidate
          >
            <Input
              label="Full Name"
              required
              error={profileForm.formState.errors.name?.message}
              {...profileForm.register('name')}
            />
            <Input
              label="Profile Image URL"
              placeholder="https://..."
              error={profileForm.formState.errors.profileImage?.message}
              {...profileForm.register('profileImage')}
            />
            <div className="flex justify-end">
              <Button type="submit" loading={profileMutation.isPending}>
                Save Changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Change Password</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={passwordForm.handleSubmit((values) =>
              passwordMutation.mutate(values)
            )}
            className="space-y-4"
            noValidate
          >
            <Input
              label="Current Password"
              type="password"
              required
              error={passwordForm.formState.errors.currentPassword?.message}
              {...passwordForm.register('currentPassword')}
            />
            <Input
              label="New Password"
              type="password"
              required
              error={passwordForm.formState.errors.newPassword?.message}
              {...passwordForm.register('newPassword')}
            />
            <Input
              label="Confirm New Password"
              type="password"
              required
              error={passwordForm.formState.errors.confirmPassword?.message}
              {...passwordForm.register('confirmPassword')}
            />
            <div className="flex justify-end">
              <Button type="submit" loading={passwordMutation.isPending}>
                Update Password
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}