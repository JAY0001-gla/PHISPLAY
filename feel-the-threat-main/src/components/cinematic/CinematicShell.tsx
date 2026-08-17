import { type ReactNode } from "react";

import { CinematicBackground } from "./CinematicBackground";

type CinematicShellProps = {
  children: ReactNode;
  className?: string;
};

/** Page wrapper: ambient background + content layer above it. */
export function CinematicShell({ children, className }: CinematicShellProps) {
  return (
    <div className={className ?? "relative min-h-screen"}>
      <CinematicBackground />
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}
