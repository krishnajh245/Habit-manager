import Dashboard from '@/components/Dashboard';
import ProfileButton from '@/components/ProfileButton';

export default function DashboardPage() {
  return (
    <>
      <div className="fixed top-4 right-4 z-30">
        <ProfileButton />
      </div>
      <Dashboard />
    </>
  );
}
