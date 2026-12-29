import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router';
import { getCurrentUser, logout } from '../api/auth';

function ProfilePage() {
  const {
    data: user,
    isPending,
    isError,
  } = useQuery({
    queryKey: ['currentUser'],
    queryFn: getCurrentUser,
    retry: false,
  });

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const logoutMutation = useMutation({
    mutationFn: logout,

    onSuccess: async () => {
      await queryClient.cancelQueries({
        queryKey: ['currentUser'],
      });

      queryClient.removeQueries({
        queryKey: ['currentUser'],
      });

      navigate('/login', { replace: true });
    },
  });

  if (isPending) {
    return <p>Loading profile...</p>;
  }

  if (isError) {
    return (
      <div>
        <p>Unable to load profile</p>
        <Link to="/login">Login</Link>
      </div>
    );
  }

  return (
    <section>
      <Link to="/">Home</Link>

      <h1>Profile</h1>
      <p>Name: {user.name}</p>
      <p>Role: {user.role}</p>

      <button
        type="button"
        disabled={logoutMutation.isPending}
        onClick={() => logoutMutation.mutate()}
      >
        {logoutMutation.isPending ? '...' : 'Logout'}
      </button>

      {logoutMutation.isError && <p role="alert">{logoutMutation.error.message}</p>}
    </section>
  );
}

export default ProfilePage;
