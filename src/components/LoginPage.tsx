import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { login } from '../api/auth.ts';
import { Link, useNavigate } from 'react-router';

const loginSchema = z.object({
  email: z.email('Invalid email'),
  password: z
    .string()
    .min(6, 'Minimum 6 characters')
    .refine(value => new TextEncoder().encode(value).length <= 72, 'Maximum 72 bytes'),
});

type LoginForm = z.infer<typeof loginSchema>;

function LoginPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: login,

    onSuccess: user => {
      queryClient.setQueryData(['currentUser'], user);
      navigate('/profile');
    },
  });

  return (
    <form
      onSubmit={handleSubmit(data => loginMutation.mutate(data))}
      noValidate
    >
      <h1>Login</h1>

      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        autoComplete="email"
        {...register('email')}
        aria-invalid={!!errors.email}
        aria-describedby="email-error"
      />

      <p
        id="email-error"
        role="alert"
      >
        {errors.email?.message}
      </p>

      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        autoComplete="password"
        {...register('password')}
        aria-invalid={!!errors.password}
        aria-describedby="password-error"
      />

      <p
        id="password-error"
        role="alert"
      >
        {errors.password?.message}
      </p>

      {loginMutation.isError && <p role="alert">{loginMutation.error.message}</p>}
      {loginMutation.isSuccess && <p>Welcome, {loginMutation.data.name}!</p>}

      <button
        type="button"
        onClick={() => reset()}
        disabled={loginMutation.isPending}
      >
        Reset
      </button>

      <button
        type="submit"
        disabled={loginMutation.isPending}
      >
        {loginMutation.isPending ? 'Logging in...' : 'Login'}
      </button>

      <Link to="/forgot-password">Forgot password?</Link>
    </form>
  );
}

export default LoginPage;
