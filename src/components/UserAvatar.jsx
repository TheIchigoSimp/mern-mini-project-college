import { getAvatarColor } from '../lib/utils';

export default function UserAvatar({ user, size = 'md' }) {
  const sizes = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-16 h-16 text-xl',
    xl: 'w-24 h-24 text-3xl',
  };

  if (user?.profilePic) {
    return (
      <img
        src={user.profilePic}
        alt={user.username}
        className={`${sizes[size]} rounded-sm object-cover bg-surface-container`}
      />
    );
  }

  const initial = (user?.displayName || user?.username || '?')[0].toUpperCase();
  const color = getAvatarColor(user?.username || 'default');

  return (
    <div
      className={`${sizes[size]} rounded-sm flex items-center justify-center font-mono font-semibold`}
      style={{ backgroundColor: color + '20', color }}
    >
      {initial}
    </div>
  );
}
