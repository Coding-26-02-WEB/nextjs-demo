export default function TypesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col bg-linear-to-b from-emerald-700 to-teal-950 pb-10 text-white">
      {children}
    </div>
  );
}