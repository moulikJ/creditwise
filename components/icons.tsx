const paths: Record<string, string> = {
  Cashback: "M12 3v18M16.5 7.5c0-1.7-2-3-4.5-3s-4.5 1.3-4.5 3 2 2.6 4.5 3 4.5 1.3 4.5 3-2 3-4.5 3-4.5-1.3-4.5-3",
  Travel: "M3 13.5l7-2.5 2.5-7 2 1-1 6.5 5.5 2-1 2-5.5-1-2 5.5-2-.5.5-5.5-5.5 1z",
  Fuel: "M5 20V5a2 2 0 012-2h6a2 2 0 012 2v15M3 20h14M8 8h4M15 9l3 3v5a1.5 1.5 0 003 0v-7l-3-3",
  Shopping: "M5 8h14l-1 12H6L5 8zM9 8V6a3 3 0 016 0v2",
  Premium: "M4 8l4 4 4-7 4 7 4-4-2 11H6L4 8z",
  Student: "M2 9l10-5 10 5-10 5L2 9zM6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5",
  Rewards: "M4 10h16v10H4zM2 7h20v3H2zM12 7v13M12 7c-1.5-3-5-3-5-1s3 1 5 1zM12 7c1.5-3 5-3 5-1s-3 1-5 1z",
  "Co-brand": "M8 12a4 4 0 100-8 4 4 0 000 8zM16 20a4 4 0 100-8 4 4 0 000 8zM11 8h5a3 3 0 013 3v1M13 16H8a3 3 0 01-3-3v-1",
};

export function CategoryIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={paths[name] ?? paths.Rewards} />
    </svg>
  );
}
