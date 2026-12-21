export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col bg-linear-to-b from-slate-700 to-slate-950 pb-10 text-white">
      {children}
    </div>
  );
}