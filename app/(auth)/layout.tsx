import { Metadata } from 'next';
import { oxygen } from '@/lib/fonts';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Login - OrcaFácil',
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={cn("flex min-h-screen flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-background font-sans", oxygen.className, oxygen.variable)}>
      {children}
    </div>
  );
}
