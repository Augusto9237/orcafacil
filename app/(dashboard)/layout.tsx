import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { oxygen } from '@/lib/fonts';
import { cn } from '@/lib/utils';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  if (!session) {
    redirect('/login');
  }

  return (
    <div className={cn("min-h-screen font-sans", oxygen.className, oxygen.variable)}>
      <DashboardShell>{children}</DashboardShell>
    </div>
  );
}

