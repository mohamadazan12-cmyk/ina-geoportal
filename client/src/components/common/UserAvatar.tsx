import React, { useEffect, useState } from 'react';

interface UserAvatarProps {
  name?: string | null;
  avatarUrl?: string | null;
  className?: string;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({ name, avatarUrl, className = 'w-8 h-8' }) => {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [avatarUrl]);

  const initial = name?.trim().charAt(0).toUpperCase() || 'U';
  const baseClass = `${className} rounded-full shrink-0`;

  if (avatarUrl && !imageFailed) {
    return (
      <img
        src={avatarUrl}
        alt={name ? `Foto profil ${name}` : 'Foto profil'}
        className={`${baseClass} object-cover bg-[#1A3BAF]`}
        onError={() => setImageFailed(true)}
      />
    );
  }

  return (
    <span
      role="img"
      aria-label={name ? `Profil ${name}` : 'Profil pengguna'}
      className={`${baseClass} bg-[#1A3BAF] text-white inline-flex items-center justify-center font-bold`}
    >
      {initial}
    </span>
  );
};
