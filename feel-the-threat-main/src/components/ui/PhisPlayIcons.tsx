import React from "react";
import { cn } from "@/lib/utils";

export interface IconProps extends React.ComponentPropsWithoutRef<"svg"> {
  size?: number | string;
}

// Reusable animated threat marker
const ThreatMarker = () => (
  <circle cx="19" cy="5" r="2.5" fill="var(--color-primary, #ef4444)" className="animate-pulse" />
);

export const KeyRound = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M12 2C8.686 2 6 4.686 6 8c0 2.213 1.196 4.148 2.95 5.215L8.9 18.5c-.06.27.04.55.26.71l2 1.5c.16.12.35.17.54.14L13.5 20.5l.79 1.18c.16.24.47.34.74.22l2-1c.21-.1.32-.34.25-.56l-.5-1.5 1.5-.5c.22-.07.34-.31.24-.52l-1-2 1-1c.17-.17.22-.43.11-.64L15.05 13.21C16.804 12.148 18 10.213 18 8c0-3.314-2.686-6-6-6zm0 4.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5.67-1.5 1.5-1.5z" />
    </svg>
  ),
);
KeyRound.displayName = "KeyRound";

export const Ghost = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M12 2C6.48 2 2 6.48 2 12v10h20V12c0-5.52-4.48-10-10-10zm-3 10c-.83 0-1.5-.67-1.5-1.5S8.17 9 9 9s1.5.67 1.5 1.5S9.83 12 9 12zm6 0c-.83 0-1.5-.67-1.5-1.5S14.17 9 15 9s1.5.67 1.5 1.5S15.83 12 15 12zm-3 4c-1.66 0-3-1.34-3-3h6c0 1.66-1.34 3-3 3z" />
    </svg>
  ),
);
Ghost.displayName = "Ghost";

export const Mail = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      <ThreatMarker />
    </svg>
  ),
);
Mail.displayName = "Mail";

export const QrCode = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm13-2h3v3h-3v-3zm-5 0h3v3h-3v-3zm0 5h3v3h-3v-3zm5 0h3v3h-3v-3z" />
    </svg>
  ),
);
QrCode.displayName = "QrCode";

export const CreditCard = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" />
    </svg>
  ),
);
CreditCard.displayName = "CreditCard";

export const Megaphone = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M20 2H8.5L2 6.5V17h4v5l5-2.5V17h9a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm-1 12H9.5L6 16.5V15H4V7.5L9.5 4H19v10z" />
    </svg>
  ),
);
Megaphone.displayName = "Megaphone";

export const Phone = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z" />
    </svg>
  ),
);
Phone.displayName = "Phone";

export const Fingerprint = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.5 15c-.41 0-.75-.34-.75-.75 0-2.62-2.13-4.75-4.75-4.75s-4.75 2.13-4.75 4.75c0 .41-.34.75-.75.75s-.75-.34-.75-.75c0-3.45 2.8-6.25 6.25-6.25s6.25 2.8 6.25 6.25c0 .41-.34.75-.75.75zM12 5.5c3.58 0 6.5 2.92 6.5 6.5 0 .41-.34.75-.75.75s-.75-.34-.75-.75c0-2.76-2.24-5-5-5s-5 2.24-5 5c0 .41-.34.75-.75.75s-.75-.34-.75-.75c0-3.58 2.92-6.5 6.5-6.5z" />
    </svg>
  ),
);
Fingerprint.displayName = "Fingerprint";

export const ShieldAlert = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none text-primary", className)}
      {...props}
    >
      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 6h2v6h-2V7zm1 10.5c-.69 0-1.25-.56-1.25-1.25S11.31 15 12 15s1.25.56 1.25 1.25-.56 1.25-1.25 1.25z" />
    </svg>
  ),
);
ShieldAlert.displayName = "ShieldAlert";

export const Wifi = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M1 9l2 2c5-5 13-5 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z" />
      <ThreatMarker />
    </svg>
  ),
);
Wifi.displayName = "Wifi";

export const Network = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M17 11V3h-4v4h-2V3H7v8H3v8h4v-4h2v4h4v-4h2v8h4v-8h-2z" />
    </svg>
  ),
);
Network.displayName = "Network";

export const Lock = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none text-primary", className)}
      {...props}
    >
      <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z" />
    </svg>
  ),
);
Lock.displayName = "Lock";

export const Bug = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none text-red-500", className)}
      {...props}
    >
      <path d="M20 13v-2h-3.1c-.26-1.55-1.07-2.9-2.22-3.88l1.7-1.7-1.42-1.42-1.89 1.89A6.983 6.983 0 0 0 12 5.11a6.983 6.983 0 0 0-1.07.78L9.04 4.01l-1.42 1.42 1.7 1.7C8.17 8.1 7.36 9.45 7.1 11H4v2h3v1H4v2h3.1c.42 2.37 2.49 4.11 5 4.11 2.33 0 4.28-1.57 4.86-3.72L19 18l1.42-1.42-2.12-2.12a6.836 6.836 0 0 0 .8-2.46H20zM12 17c-1.65 0-3-1.35-3-3s1.35-3 3-3 3 1.35 3 3-1.35 3-3 3zm1-13h-2v2h2V4z" />
    </svg>
  ),
);
Bug.displayName = "Bug";

export const FileWarning = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16h-2v-2h2v2zm0-4h-2V9h2v5zm-3-9V3.5L18.5 9H13z" />
    </svg>
  ),
);
FileWarning.displayName = "FileWarning";

export const Package = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M20.5 6l-8.5-5L3.5 6 12 11l8.5-5zM3.5 18L12 23l8.5-5V8.5L12 13.5 3.5 8.5V18z" />
    </svg>
  ),
);
Package.displayName = "Package";

export const Radio = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M3.24 6.15C2.51 6.43 2 7.17 2 8v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-2V4h2V2H8v4h6V4H6v2H4c-.28 0-.54.04-.76.15zM20 20H4V8h16v12zm-3-5h-2v-2h2v2zm-4 0h-2v-2h2v2zm-4 0H7v-2h2v2z" />
    </svg>
  ),
);
Radio.displayName = "Radio";

export const Bot = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M20 9V7c0-1.1-.9-2-2-2h-3c0-1.66-1.34-3-3-3S9 3.34 9 5H6c-1.1 0-2 .9-2 2v2c-1.66 0-3 1.34-3 3s1.34 3 3 3v4c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-4c1.66 0 3-1.34 3-3s-1.34-3-3-3zm-2 10H6V7h12v12zm-9-6c-.83 0-1.5-.67-1.5-1.5S8.17 10 9 10s1.5.67 1.5 1.5S9.83 13 9 13zm7 0c-.83 0-1.5-.67-1.5-1.5S14.17 10 15 10s1.5.67 1.5 1.5S15.83 13 15 13z" />
    </svg>
  ),
);
Bot.displayName = "Bot";

// Platform Navigation / Decoration Icons
export const Skull = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none text-red-500", className)}
      {...props}
    >
      <path d="M12 2C6.48 2 2 6.48 2 12c0 2.47.9 4.73 2.39 6.47L7 22l2.5-1 2.5 1 2.5-1 2.5 1 2.61-3.53C21.1 16.73 22 14.47 22 12c0-5.52-4.48-10-10-10zm-3.5 11c-.83 0-1.5-.67-1.5-1.5S7.67 10 8.5 10s1.5.67 1.5 1.5S9.33 13 8.5 13zm7 0c-.83 0-1.5-.67-1.5-1.5S14.67 10 15.5 10s1.5.67 1.5 1.5S16.33 13 15.5 13z" />
    </svg>
  ),
);
Skull.displayName = "Skull";

export const Eye = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
    </svg>
  ),
);
Eye.displayName = "Eye";

export const ScanLine = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M3 4h4v2H5v2H3V4zm14 0h4v4h-2V6h-2V4zM3 20h4v-2H5v-2H3v4zm14 0h4v-4h-2v2h-2v2zM3 11h18v2H3z" />
    </svg>
  ),
);
ScanLine.displayName = "ScanLine";

export const Cable = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M19 8v4h-2V8h2zm-4 0v4h-2V8h2zm-4 0v4H9V8h2zM9 14h6v6H9v-6zM5 8v4H3V8h2zm6-6h2v4h-2V2z" />
    </svg>
  ),
);
Cable.displayName = "Cable";

export const Briefcase = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4zm10 15H4v-2h16v2zm0-5H4V8h3v2h2V8h6v2h2V8h3v6z" />
      <ThreatMarker />
    </svg>
  ),
);
Briefcase.displayName = "Briefcase";

export const AlertTriangle = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none text-yellow-500", className)}
      {...props}
    >
      <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
    </svg>
  ),
);
AlertTriangle.displayName = "AlertTriangle";

export const ArrowUpRight = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M9 5v2h6.59L4 18.59 5.41 20 17 8.41V15h2V5H9z" />
    </svg>
  ),
);
ArrowUpRight.displayName = "ArrowUpRight";

export const ArrowLeft = React.forwardRef<SVGSVGElement, IconProps>(
  ({ className, size = 24, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("phisplay-tech-icon select-none", className)}
      {...props}
    >
      <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
    </svg>
  ),
);
ArrowLeft.displayName = "ArrowLeft";
