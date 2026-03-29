"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { clearAuthData, getAuthToken } from '@/lib/api';

export default function ProfileButton() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    setToken(getAuthToken());
  }, []);

  const toggleMenu = () => setIsMenuOpen((previous) => !previous);

  const handleSignIn = () => {
    setIsMenuOpen(false);
    router.push('/auth');
  };

  const handleSignOut = () => {
    clearAuthData();
    setToken(null);
    setIsMenuOpen(false);
    router.push('/auth');
  };

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={toggleMenu}
        className="flex items-center justify-center h-10 w-10 rounded-full bg-white/10 border border-white/15 text-white hover:bg-white/20 transition"
        aria-label="Profile options"
      >
        <span className="text-sm">{token ? '👤' : '🔓'}</span>
      </button>

      {isMenuOpen && (
        <div className="absolute right-0 mt-2 w-40 rounded-lg bg-[#0b0f16] border border-white/10 shadow-lg z-10">
          {token ? (
            <button
              onClick={handleSignOut}
              className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10"
            >
              Sign out
            </button>
          ) : (
            <button
              onClick={handleSignIn}
              className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10"
            >
              Sign in
            </button>
          )}
        </div>
      )}
    </div>
  );
}
