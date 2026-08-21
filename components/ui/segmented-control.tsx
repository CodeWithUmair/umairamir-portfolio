// components/ui/segmented-control.tsx
"use client";

import { cn } from "@/lib/utils";

interface SegmentedControlOption {
  label: string;
  value: string;
  count?: number;
}

interface SegmentedControlProps {
  options: SegmentedControlOption[];
  value: string;
  onChange: (value: string) => void;
  name?: string;
  className?: string;
}

export function SegmentedControl({
  options,
  value,
  onChange,
  name = "segmented-control",
  className,
}: SegmentedControlProps) {
  return (
    <div className={cn("seg", className)} role="radiogroup">
      {options.map((opt) => (
        <label key={opt.value} className="seg-opt">
          <input
            type="radio"
            name={name}
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
          />
          {opt.label}
          {opt.count !== undefined && (
            <span style={{ opacity: 0.6, marginLeft: 7 }}>{opt.count}</span>
          )}
        </label>
      ))}
    </div>
  );
}
