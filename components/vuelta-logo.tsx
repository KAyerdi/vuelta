import { cn } from "@/lib/utils";

export function VueltaMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 84"
      className={cn("h-6 w-auto", className)}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 0H26L56 62L46 82Z" fill="currentColor" />
      <path d="M72 0H98L52 84L44 68Z" fill="#3563E9" />
      <path d="M89 0H98L93.6 8H84.6Z" fill="#42C8B3" />
      <path d="M51.4 50H59.5L56.2 56H49Z" fill="#42C8B3" />
    </svg>
  );
}

export function VueltaLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <VueltaMark />
      <span className="text-lg font-extrabold tracking-tight">VUELTA</span>
    </span>
  );
}
