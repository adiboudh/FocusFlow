// src/app/login/page.tsx
import type { Metadata } from 'next';
import LoginClient from './LoginClient';

export const metadata: Metadata = {
  title: 'Login or Sign Up',
  description: 'Access your FocusFlow account to continue your productivity journey.',
  robots: {
    index: false, // Don't index login pages
    follow: false,
  },
};

export default function LoginPage() {
  return <LoginClient />;
}
