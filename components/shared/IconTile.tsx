// components/shared/IconTile.tsx
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Decorative icon in the site's outlined-card style. The heading next to it carries the meaning. */
export function IconTile({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-12 shrink-0 items-center justify-center rounded-xl border-2 border-foreground bg-accent-300 text-foreground shadow-brutal-sm",
        className,
      )}
    >
      <Icon className="size-6" strokeWidth={2} />
    </span>
  );
}
