export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col bg-linear-to-b from-red-700 to-rose-950 pb-10 text-white">
      {children}
    </div>
  );
}