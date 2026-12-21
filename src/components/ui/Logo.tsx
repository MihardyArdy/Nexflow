import Image from "next/image";
import { cn } from "@/lib/utils";

/** Alurnova wordmark and teal monogram. */
export function Logo({
  className,
  priority = false,
}: {
  className?: string;
  /** Set true only for the above-the-fold instance (navbar). */
  priority?: boolean;
}) {
  return (
    <span
      className={cn(
        "logo-3d-root inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-extra-tight text-fg",
        className
      )}
    >
      {/* 3D stage — perspective lives on the wrapper, the mark itself is
          untouched (same webp) and only gets a GPU transform animation. */}
      <span className="logo-3d inline-flex h-8 w-8">
        <Image
          src="/alurnova-logo-512.webp"
          alt="Alurnova Logo"
          width={32}
          height={32}
          quality={85}
          priority={priority}
          className="logo-3d__mark h-8 w-8"
        />
      </span>
      Alurnova
    </span>
  );
}
