import { Link, useSearchParams } from 'react-router';
import { useMutation } from '@tanstack/react-query';
import { verifyEmail } from '../api/auth';

function VerifyEmailPage() {
  const [searchParams] = useSearchParams();

  const email = searchParams.get('email');
  const token = searchParams.get('token');

  const mutation = useMutation({
    mutationFn: verifyEmail,
  });

  if (!email || !token) {
    return <p>Invalid verification link</p>;
  }

  if (mutation.isSuccess) {
    return (
      <>
        <p>Email verified successfully!</p>
        <Link to="/login">Login</Link>
      </>
    );
  }

  return (
    <section>
      <h1>Verify Email</h1>

      <button
        disabled={mutation.isPending}
        onClick={() =>
          mutation.mutate({
            email,
            verificationToken: token,
          })
        }
      >
        {mutation.isPending ? 'Verifying...' : 'Verify Email'}
      </button>

      {mutation.isError && <p role="alert">{mutation.error.message}</p>}
    </section>
  );
}

export default VerifyEmailPage;
