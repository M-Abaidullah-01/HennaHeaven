import { siteConfig } from "@/lib/site-config";
import { cx } from "@/lib/utils";

const socials = [
  {
    name: "Instagram",
    href: siteConfig.socials.instagram,
    icon: (
      <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17" cy="7" r="1.1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: siteConfig.socials.tiktok,
    icon: (
      <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
        <path d="M14.2 4v10.2a4.4 4.4 0 1 1-4.4-4.4c.4 0 .8.1 1.1.2v2.8a1.8 1.8 0 1 0 .5 1.3V4h2.8c.4 2.1 1.8 3.6 3.8 4.2V11c-1.4-.2-2.7-.8-3.8-1.8Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: siteConfig.socials.youtube,
    icon: (
      <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
        <path d="M21 12s0-3.3-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C17.4 5.1 12 5.1 12 5.1s-5.4 0-6.8.4a2.5 2.5 0 0 0-1.8 1.8C3 8.7 3 12 3 12s0 3.3.4 4.7a2.5 2.5 0 0 0 1.8 1.8c1.4.4 6.8.4 6.8.4s5.4 0 6.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.4.4-4.7.4-4.7Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="m10.4 9.2 4.2 2.8-4.2 2.8Z" fill="currentColor" />
      </svg>
    ),
  },
];

export function SocialLinks({
  className,
  showLabels = false,
}: {
  className?: string;
  showLabels?: boolean;
}) {
  return (
    <div className={cx("flex flex-wrap items-center gap-3", className)}>
      {socials.map(({ name, href, icon: Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit Henna Heaven 47 on ${name}`}
          className={cx(
            "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[color:var(--border)] bg-white/45 text-[color:var(--primary)] transition hover:-translate-y-1 hover:border-[color:var(--accent)] hover:bg-[color:var(--cream)]",
            showLabels ? "px-4" : "size-11",
          )}
        >
          <span className="transition duration-300 group-hover:scale-105">{Icon}</span>
          {showLabels && <span className="text-sm font-bold">{name}</span>}
        </a>
      ))}
    </div>
  );
}
