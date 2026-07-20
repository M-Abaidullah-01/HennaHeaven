export function BotanicalDivider() {
  return (
    <div className="container-shell flex items-center gap-5 text-[color:var(--accent)]" aria-hidden="true">
      <span className="h-px flex-1 bg-current/40" />
      <svg width="92" height="28" viewBox="0 0 92 28" fill="none">
        <path d="M46 2c9 6 14 12 14 18 0 4-3 6-7 6-3 0-6-2-7-5-1 3-4 5-7 5-4 0-7-2-7-6 0-6 5-12 14-18Z" stroke="currentColor" strokeWidth="1.4" />
        <path d="M22 17c8-7 16-8 24-1M70 17c-8-7-16-8-24-1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <span className="h-px flex-1 bg-current/40" />
    </div>
  );
}
