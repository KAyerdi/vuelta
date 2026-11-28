import Image from "next/image";
import { cn } from "@/lib/utils";

export function VueltaMark({ className }: { className?: string }) {
  return (
    <Image
      src="/vuelta-mark.png"
      alt=""
      width={653}
      height={526}
      priority
      className={cn("h-8 w-auto", className)}
    />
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
