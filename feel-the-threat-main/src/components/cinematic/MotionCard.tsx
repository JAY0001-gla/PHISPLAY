import { type ComponentPropsWithoutRef, type ElementType, type ReactNode, useRef } from "react";

import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type MotionCardOwnProps = {
  children: ReactNode;
  tilt?: boolean;
};

type MotionCardProps<T extends ElementType = "div"> = MotionCardOwnProps & {
  as?: T;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, keyof MotionCardOwnProps | "as" | "className" | "children">;

export function MotionCard<T extends ElementType = "div">({
  as,
  children,
  className,
  tilt = true,
  onMouseMove,
  onMouseLeave,
  ...props
}: MotionCardProps<T>) {
  const Component = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    (onMouseMove as ((ev: React.MouseEvent<HTMLElement>) => void) | undefined)?.(e);
    if (reduced || !tilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    ref.current.style.setProperty("--tilt-x", `${(y * -4).toFixed(2)}deg`);
    ref.current.style.setProperty("--tilt-y", `${(x * 4).toFixed(2)}deg`);
  };

  const handleLeave = (e: React.MouseEvent<HTMLElement>) => {
    (onMouseLeave as ((ev: React.MouseEvent<HTMLElement>) => void) | undefined)?.(e);
    if (!ref.current) return;
    ref.current.style.setProperty("--tilt-x", "0deg");
    ref.current.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn("motion-card", tilt && !reduced && "motion-card-tilt", className)}
      {...props}
    >
      {children}
    </Component>
  );
}
