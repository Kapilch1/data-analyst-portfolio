export default function Loading() {
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-void">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-signal-blue" />
    </div>
  );
}
