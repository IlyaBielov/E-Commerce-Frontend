import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { resetPassword } from '../api/auth';
import { useNavigate, useSearchParams } from 'react-router';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
  password: z
    .string()
    .min(6, 'Minimum 6 characters')
    .refine(value => new TextEncoder().encode(value).length <= 72, 'Maximum 72 bytes'),
});

function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const email = searchParams.get('email');
  const token = searchParams.get('token');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
  });

  const mutation = useMutation({
    mutationFn: resetPassword,

    onSuccess: () => {
      queryClient.removeQueries({
        queryKey: ['currentUser'],
      });

      navigate('/login', { replace: true });
    },
  });

  function onSubmit(data: { password: string }) {
    if (!email || !token) return;

    mutation.mutate({
      email,
      token,
      password: data.password,
    });
  }

  if (!email || !token) {
    return <p>Invalid reset link</p>;
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <h1>Reset password</h1>

      <label htmlFor="password">New password</label>

      <input
        id="password"
        type="password"
        autoComplete="new-password"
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

      <button
        type="submit"
        disabled={mutation.isPending}
      >
        {mutation.isPending ? 'Saving...' : 'Reset password'}
      </button>

      {mutation.isError && <p role="alert">{mutation.error.message}</p>}
    </form>
  );
}

export default ResetPasswordPage;
