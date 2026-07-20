import { ArrowUpRight, MessageCircle } from "lucide-react";
import { createWhatsappUrl, siteConfig } from "@/lib/site-config";
import { cx } from "@/lib/utils";

type WhatsAppLinkProps = {
  label?: string;
  region?: keyof typeof siteConfig.whatsappContacts;
  variant?: "primary" | "secondary" | "minimal";
  className?: string;
};

export function WhatsAppLink({
  label,
  region = "uae",
  variant = "primary",
  className,
}: WhatsAppLinkProps) {
  const contact = siteConfig.whatsappContacts[region];
  const visibleLabel = label ?? contact.label;

  return (
    <a
      href={createWhatsappUrl(contact.number)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${visibleLabel} on WhatsApp`}
      className={cx(
        variant === "minimal"
          ? "group inline-flex min-h-11 items-center gap-2 font-bold text-[color:var(--primary)] underline decoration-[color:var(--accent)] underline-offset-4"
          : "premium-button",
        variant === "primary" && "button-primary",
        variant === "secondary" && "button-secondary",
        className,
      )}
    >
      {variant !== "minimal" && <MessageCircle className="transition duration-300 group-hover:-translate-y-0.5" size={18} aria-hidden="true" />}
      <span>{visibleLabel}</span>
      <ArrowUpRight className="transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={16} aria-hidden="true" />
    </a>
  );
}
