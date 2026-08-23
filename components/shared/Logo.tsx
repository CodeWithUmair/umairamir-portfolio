// components/shared/Logo.tsx
import { cn } from "@/lib/utils";

export function LogoMark({ className, size = 26 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size * 0.9}
      viewBox="0 0 20 18"
      fill="none"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <path d="M10 0 L20 18 H0 Z" fill="var(--color-accent)" />
      <path d="M10 8 L15 18 H5 Z" fill="var(--color-foreground)" />
    </svg>
  );
}

export function Logo({
  className,
  markSize = 26,
  wordClassName,
}: {
  className?: string;
  markSize?: number;
  wordClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <LogoMark size={markSize} />
      <span className={cn("font-heading font-bold leading-none", wordClassName)}>
        umair<span className="text-accent">.</span>
      </span>
    </span>
  );
}
