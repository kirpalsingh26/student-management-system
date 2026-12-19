import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { loginSchema } from '../schemas';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../utils/cn';
import { easeOut, staggerContainer, staggerItem } from '../utils/motion';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', rememberMe: false },
  });

  const onSubmit = async (values) => {
    try {
      await login(values);
      toast.success('Login successful');
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(getErrorMessage(error, 'Invalid email or password'));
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
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          Sign in to continue to your dashboard.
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
            autoComplete="current-password"
            required
            error={errors.password?.message}
            {...register('password')}
          />
        </motion.div>

        <motion.div
          variants={staggerItem}
          className="flex items-center justify-between"
        >
          <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border-strong accent-brand-600"
              {...register('rememberMe')}
            />
            Remember me
          </label>
          <button
            type="button"
            className="text-sm text-brand-600 hover:text-brand-700 dark:text-brand-400 transition-colors"
            onClick={() => toast.info('Password reset coming soon')}
          >
            Forgot password?
          </button>
        </motion.div>

        <motion.div variants={staggerItem}>
          <Button type="submit" className="w-full" loading={isSubmitting}>
            Sign in
          </Button>
        </motion.div>
      </motion.form>

      <motion.p
        variants={staggerItem}
        className="mt-6 text-center text-sm text-text-secondary"
        transition={{ duration: 0.35, ease: easeOut }}
      >
        Don&apos;t have an account?{' '}
        <Link
          to="/register"
          className="font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400 transition-colors"
        >
          Create one
        </Link>
      </motion.p>
    </motion.div>
  );
}
