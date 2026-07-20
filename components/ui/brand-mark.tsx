import { siteConfig } from "@/lib/site-config";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3" aria-label={siteConfig.brand}>
      <span className="grid size-11 place-items-center rounded-full border border-[color:var(--accent)] bg-[color:var(--primary)] text-sm font-bold text-[color:var(--cream)] shadow-sm">
        HH
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="font-display block text-[1.35rem] font-semibold tracking-wide text-[color:var(--primary)]">
            Henna Heaven
          </span>
          <span className="mt-1 block text-[0.65rem] font-bold uppercase tracking-[0.24em] text-[color:var(--muted)]">
            By IFRA
          </span>
        </span>
      )}
    </span>
  );
}
