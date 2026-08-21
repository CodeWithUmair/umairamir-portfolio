// components/shared/ImageSlot.tsx
import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageSlotProps {
  src?: string;
  alt: string;
  placeholder: string;
  className?: string;
  sizes?: string;
}

export function ImageSlot({ src, alt, placeholder, className, sizes }: ImageSlotProps) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
        className={cn("washed object-cover", className)}
      />
    );
  }

  return (
    <div
      className={cn(
        "w-full h-full flex flex-col items-center justify-center gap-3 text-center px-6 bg-accent-2-100",
        className
      )}
    >
      <ImageIcon size={28} className="text-accent-2-600" strokeWidth={1.75} />
      <span className="text-[13px] text-accent-2-800/80 max-w-[22ch]">{placeholder}</span>
    </div>
  );
}
