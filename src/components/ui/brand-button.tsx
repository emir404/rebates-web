import Link from "next/link";

import { cn } from "@/lib/utils";

type BrandButtonVariant = "primary" | "secondary" | "ghost";
type BrandButtonSize = "sm" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium leading-none whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

const sizeClasses: Record<BrandButtonSize, string> = {
  // Compact pill used in the header.
  sm: "h-[38px] px-4 text-sm",
  // Larger pill used for the hero CTAs (Figma: 44px tall, 16px label, 18px inset).
  lg: "h-[44px] px-[18px] text-base",
};

const variantClasses: Record<BrandButtonVariant, string> = {
  // Solid blue pill with layered inner glow (white highlight + blue-deep depth).
  primary:
    "relative overflow-hidden bg-blue text-white shadow-[inset_0px_2px_8px_0px_rgba(255,255,255,0.15),inset_0px_0px_12px_0px_rgba(29,70,208,0.25)] hover:bg-blue-deep",
  // Translucent blue tint with ink label.
  secondary: "bg-blue/10 text-ink hover:bg-blue/15",
  // Bare text pill (e.g. "Login").
  ghost: "px-2.5 text-ink hover:bg-ink/5",
};

type BrandButtonProps = Omit<React.ComponentProps<typeof Link>, "href"> & {
  href?: string;
  variant?: BrandButtonVariant;
  size?: BrandButtonSize;
  /** Icon rendered before the label (e.g. the hero "Start earning" spark). */
  leadingIcon?: React.ReactNode;
  /** Optional keyboard-hint chip rendered after the label (header CTA). */
  shortcut?: string;
};

export function BrandButton({
  href = "#",
  variant = "primary",
  size = "sm",
  leadingIcon,
  shortcut,
  className,
  children,
  ...props
}: BrandButtonProps) {
  return (
    <Link
      href={href}
      className={cn(base, sizeClasses[size], variantClasses[variant], className)}
      {...props}
    >
      {leadingIcon ? (
        <span aria-hidden className="relative flex shrink-0 items-center">
          {leadingIcon}
        </span>
      ) : null}
      {children}
      {shortcut ? <ShortcutChip>{shortcut}</ShortcutChip> : null}
    </Link>
  );
}

function ShortcutChip({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-hidden
      className="grid size-5 place-items-center overflow-hidden rounded-[6px] bg-white/30 text-sm leading-none text-white shadow-[inset_0px_0px_2px_0px_rgba(244,246,251,0.25)]"
    >
      {children}
    </span>
  );
}
