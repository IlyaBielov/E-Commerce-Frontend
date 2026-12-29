import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const registerSchema = z.object({
  name: z.string().trim().min(3).max(50),
  email: z.email('Invalid email'),
  password: z
    .string()
    .min(6, 'Minimum 6 characters')
    .refine(value => new TextEncoder().encode(value).length <= 72, 'Maximum 72 bytes'),
});

type RegisterForm = z.infer<typeof registerSchema>;

function RegisterPage() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(data: RegisterForm) {
    try {
      const response = await fetch('/api/v1/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setError('root', { message: result.msg });
        return;
      }

      reset();
      alert(result.msg);
    } catch {
      setError('root', { message: 'Server unavailable' });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <h1>Register</h1>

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

      <label htmlFor="name">Name</label>
      <input
        id="name"
        type="text"
        autoComplete="name"
        {...register('name')}
        aria-invalid={!!errors.name}
        aria-describedby="name-error"
      />

      <p
        id="name-error"
        role="alert"
      >
        {errors.name?.message}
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

      {errors.root && <p role="alert">{errors.root.message}</p>}

      <button
        type="button"
        onClick={() => reset()}
        disabled={isSubmitting}
      >
        Reset
      </button>

      <button
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Registering...' : 'Register'}
      </button>
    </form>
  );
}

export default RegisterPage;
