import { WHATSAPP_URL } from "@/lib/constants";

type WhatsAppCtaProps = {
  children: React.ReactNode;
  className?: string;
  "aria-label"?: string;
};

export function WhatsAppCta({
  children,
  className = "",
  "aria-label": ariaLabel,
}: WhatsAppCtaProps) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </a>
  );
}
