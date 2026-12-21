export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col bg-linear-to-b from-amber-600 to-orange-950 pb-10 text-white">
      {children}
    </div>
  );
}