// app/not-found.tsx
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-6">
        <p
          className="font-heading font-bold"
          style={{ fontSize: "8rem", lineHeight: 1, color: "var(--color-muted)" }}
        >
          404
        </p>
        <h1 className="font-heading font-bold text-2xl text-foreground">
          Page not found.
        </h1>
        <p className="text-muted-foreground max-w-sm mx-auto">
          Whatever you were looking for isn&apos;t here. Maybe it moved, maybe it never
          existed — either way, here&apos;s a way back.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-accent hover:underline"
        >
          <ArrowLeft size={14} />
          Back to home
        </Link>
      </div>
    </div>
  );
}
