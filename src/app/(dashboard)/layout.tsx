export default function DashboardShell({ children }: { children: React.ReactNode }) {
  // Full-screen overlay — sits above the public site layout
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#f2f5f9] overflow-hidden">
      {children}
    </div>
  );
}
