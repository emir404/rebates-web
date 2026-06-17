import Image from "next/image";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/logo.svg"
      alt="Rebates"
      width={152}
      height={27}
      unoptimized
      priority
      className={cn("h-[26px] w-auto", className)}
    />
  );
}
