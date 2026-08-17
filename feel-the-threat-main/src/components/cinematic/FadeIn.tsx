import {
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";

type FadeInOwnProps = {
  children: ReactNode;
  stagger?: number;
  delay?: number;
  once?: boolean;
};

type FadeInProps<T extends ElementType = "div"> = FadeInOwnProps & {
  as?: T;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, keyof FadeInOwnProps | "as" | "className" | "children">;

export function FadeIn<T extends ElementType = "div">({
  as,
  children,
  className,
  stagger = 0,
  delay = 0,
  once = true,
  style,
  ...props
}: FadeInProps<T>) {
  const Component = (as ?? "div") as ElementType;
  const [ref, inView] = useInView<HTMLElement>({ once });

  const mergedStyle = {
    "--stagger": stagger + delay,
    ...style,
  } as CSSProperties;

  return (
    <Component
      ref={ref}
      style={mergedStyle}
      className={cn("cinematic-fade", inView && "is-visible", className)}
      {...props}
    >
      {children}
    </Component>
  );
}

type FadeInStaggerProps = {
  children: ReactNode;
  className?: string;
  itemClassName?: string;
};

/** Wraps each direct child in a staggered FadeIn. */
export function FadeInStagger({ children, className, itemClassName }: FadeInStaggerProps) {
  const items = Array.isArray(children) ? children : [children];
  return (
    <div className={className}>
      {items.map((child, i) =>
        child != null ? (
          <FadeIn key={i} stagger={i} className={itemClassName}>
            {child}
          </FadeIn>
        ) : null,
      )}
    </div>
  );
}
