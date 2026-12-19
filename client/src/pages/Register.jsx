import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { registerSchema } from '../schemas';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../utils/cn';
import { staggerContainer, staggerItem } from '../utils/motion';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function Register() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (values) => {
    try {
      await registerUser(values);
      toast.success('Registration successful. Please log in.');
      navigate('/login');
    } catch (error) {
      toast.error(getErrorMessage(error, 'Registration failed'));
    }
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      <motion.div variants={staggerItem}>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text">
          Create account
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          Start managing students in minutes.
        </p>
      </motion.div>

      <motion.form
        variants={staggerContainer}
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 space-y-4"
        noValidate
      >
        <motion.div variants={staggerItem}>
          <Input
            label="Full Name"
            required
            error={errors.name?.message}
            {...register('name')}
          />
        </motion.div>
        <motion.div variants={staggerItem}>
          <Input
            label="Email"
            type="email"
            autoComplete="email"
            required
            error={errors.email?.message}
            {...register('email')}
          />
        </motion.div>
        <motion.div variants={staggerItem}>
          <Input
            label="Password"
            type="password"
            autoComplete="new-password"
            required
            error={errors.password?.message}
            {...register('password')}
          />
        </motion.div>
        <motion.div variants={staggerItem}>
          <Input
            label="Confirm Password"
            type="password"
            autoComplete="new-password"
            required
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />
        </motion.div>

        <motion.div variants={staggerItem}>
          <Button type="submit" className="w-full" loading={isSubmitting}>
            Create account
          </Button>
        </motion.div>
      </motion.form>

      <motion.p
        variants={staggerItem}
        className="mt-6 text-center text-sm text-text-secondary"
      >
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400 transition-colors"
        >
          Sign in
        </Link>
      </motion.p>
    </motion.div>
  );
}
