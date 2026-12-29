export type LoginData = {
  email: string;
  password: string;
};

export type User = {
  userId: string;
  name: string;
  role: 'admin' | 'user';
};

export async function login(data: LoginData): Promise<User> {
  const response = await fetch('/api/v1/auth/login', {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.msg);
  }

  return result.user;
}

export async function getCurrentUser(): Promise<User> {
  const response = await fetch('/api/v1/users/showMe', {
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error('Not authenticated');
  }

  const result = await response.json();

  return result.user;
}

export async function verifyEmail(data: { email: string; verificationToken: string }) {
  const response = await fetch('/api/v1/auth/verify-email', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.msg);
  }

  return result;
}

export async function logout(): Promise<void> {
  const response = await fetch('/api/v1/auth/logout', {
    method: 'DELETE',
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error('Logout failed');
  }
}

async function postAuth(endpoint: string, data: Record<string, string>): Promise<{ msg: string }> {
  const response = await fetch(`/api/v1/auth/${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.msg);
  }

  return result;
}

export function forgotPassword(email: string) {
  return postAuth('forgot-password', { email });
}

export function resetPassword(data: { email: string; token: string; password: string }) {
  return postAuth('reset-password', data);
}
