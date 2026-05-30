// Display formatting helpers.

export function formatPrice(value: number): string {
  return '$' + value.toFixed(2);
}

// Compact relative time, e.g. "now", "5m", "3h", "2d", else a date.
export function timeAgo(ms: number | null): string {
  if (!ms) return '';
  const diff = Date.now() - ms;
  const sec = Math.floor(diff / 1000);
  if (sec < 60) return 'now';
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min}m`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h`;
  const day = Math.floor(hr / 24);
  if (day < 7) return `${day}d`;
  return new Date(ms).toLocaleDateString();
}

// Clock time for chat bubbles, e.g. "14:05".
export function clockTime(ms: number | null): string {
  if (!ms) return '';
  const d = new Date(ms);
  const h = d.getHours().toString().padStart(2, '0');
  const m = d.getMinutes().toString().padStart(2, '0');
  return `${h}:${m}`;
}

// Deterministic 1:1 chat id from two uids so both users resolve the same doc.
export function chatIdFor(a: string, b: string): string {
  return [a, b].sort().join('_');
}

// Map a Firebase auth error code to a friendly message.
export function authErrorMessage(code: string): string {
  switch (code) {
    case 'auth/invalid-email':
      return 'That email address looks invalid.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email or password.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/weak-password':
      return 'Please choose a stronger password.';
    case 'auth/network-request-failed':
      return 'Network error. Check your connection and try again.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later.';
    default:
      return `Something went wrong: ${code || 'Unknown Error'}`;
  }
}
