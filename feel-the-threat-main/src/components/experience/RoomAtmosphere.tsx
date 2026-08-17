import { categoryAtmosphere } from "@/lib/simulation-content";
import { cn } from "@/lib/utils";
import type { Category, CategorySlug } from "@/lib/attacks-data";

export function RoomAtmosphere({ cat, className }: { cat: Category; className?: string }) {
  const { gradient, accent } = categoryAtmosphere(cat.slug as CategorySlug);

  return (
    <div
      className={cn("pointer-events-none absolute inset-0 chamber-vignette", className)}
      aria-hidden
    >
      <div className={cn("absolute inset-0 bg-gradient-to-b opacity-90", gradient)} />
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-40",
          accent,
        )}
      />
    </div>
  );
}
