// app/template.tsx
//
// Ein `template` ist wie ein `layout`, wird aber bei JEDER Navigation
// NEU gemountet (frische Instanz) — ein `layout` bleibt dagegen bestehen.
// Dadurch spielt die Fade-in-Animation bei jedem Seitenwechsel erneut ab.
//
// Ausprobieren: zwischen "/pokemon" und "/team" hin- und herklicken.
// Der Seiteninhalt blendet jedes Mal ein; Header/Footer (im `layout`,
// also ausserhalb des `template`) bleiben ruhig stehen.
//
// `starting:` setzt den Startzustand (CSS @starting-style), von dem aus
// das neu eingefügte Element per Transition in seinen normalen Zustand
// übergeht. `motion-reduce:` schaltet das für "weniger Bewegung" ab.

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col transition-[opacity,translate] duration-500 ease-out starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none">
      {children}
    </div>
  );
}
