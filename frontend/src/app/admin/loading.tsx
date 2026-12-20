import { AdminDashboardSkeleton } from '@/components/ui/ClaySkeleton';

export default function AdminRouteLoading() {
  return (
    <div className="min-h-screen bg-[#F5F7F1] p-6 sm:p-10">
      <div className="mx-auto max-w-6xl">
        <AdminDashboardSkeleton />
      </div>
    </div>
  );
}
