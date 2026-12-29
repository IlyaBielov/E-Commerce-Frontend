import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { forgotPassword } from '../api/auth';

function ForgotPasswordPage() {
  const { register, handleSubmit } = useForm<{
    email: string;
  }>();

  const mutation = useMutation({
    mutationFn: forgotPassword,
  });

  return (
    <form onSubmit={handleSubmit(data => mutation.mutate(data.email))}>
      <h1>Forgot Password</h1>

      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        required
        {...register('email')}
      />

      <button disabled={mutation.isPending}>Send reset link</button>

      {mutation.isSuccess && <p>{mutation.data.msg}</p>}
      {mutation.isError && <p role="alert">{mutation.error.message}</p>}
    </form>
  );
}

export default ForgotPasswordPage;
