import Image from "next/image";

import { SiteHeader } from "@/components/layout/site-header";
import { BrandButton } from "@/components/ui/brand-button";
import { cn } from "@/lib/utils";

/* ----------------------------- shared pieces ----------------------------- */

/** Hero "Start earning" leading glyph — the agent spark (Figma 48:3441). */
function CtaSpark() {
  return (
    <svg
      width="16.217"
      height="14"
      viewBox="0 0 16.2167 14"
      fill="none"
      aria-hidden
      className="shrink-0"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.1101 9.47675C15.3681 7.89334 13.5459 6.02421 11.1235 5.95277C10.076 5.95277 9.05027 6.36946 8.36283 7.15521L8.26463 7.27426C8.18825 7.38141 8.03549 7.38141 7.94819 7.27426L7.84999 7.16712C7.35897 6.59566 6.44239 5.96468 5.2312 5.96468C3.10343 5.96468 0.986574 7.52428 0.0809092 9.47675C-0.0391187 9.76247 -0.0172954 10.0125 0.0918208 10.3101C0.277319 10.6554 1.3903 10.8816 2.42691 11.0006C2.42691 12.1997 4.84667 13.9781 8.09555 13.9998C9.84339 14.0115 13.8405 13.4172 13.8405 11.0363C14.9316 10.9292 15.9464 10.7506 16.1428 10.3577C16.241 10.1077 16.2519 9.79819 16.1101 9.47675ZM8.10095 12.7983C7.46484 12.7759 6.67153 11.8964 6.67153 11.2864C6.67153 10.7506 7.28258 10.2863 8.11187 10.2863C8.94115 10.2863 9.5522 10.7506 9.5522 11.2864C9.5522 11.9005 8.7129 12.7612 8.10095 12.7983ZM15.1721 4.55985C15.2494 4.35074 15.3386 4.13968 15.4286 3.92674C15.851 2.9278 16.291 1.8873 15.5972 0.809683C15.3463 0.381092 14.8989 0.0715539 14.3751 0.035838C13.5568 -0.0236886 12.7711 0.404902 12.171 1.5121C11.0907 0.881115 10.0869 0.381092 8.43922 0.285849C8.32362 0.282271 8.20908 0.281134 8.09555 0.282418C6.63646 0.298916 5.34338 0.715244 4.09639 1.48829C3.65992 0.773967 2.7979 -0.285605 1.55398 0.0715539C1.11751 0.178702 0.75743 0.523955 0.539198 0.988262C0.0809093 1.98831 0.462816 3.41694 1.1939 4.55985C0.659226 5.57181 0.233672 6.71471 0.113644 7.7981C0.102732 7.82191 0.179114 7.84572 0.190025 7.82191C1.15025 5.66705 3.09252 4.07174 5.26393 4.05983C6.01683 4.04793 7.14073 4.13126 8.11187 5.50037C8.60289 4.63129 9.69405 4.04793 10.8834 4.04793C12.8366 4.04793 14.8662 5.27417 16.0774 7.81C16.1537 7.90524 16.1756 7.78619 16.1646 7.72667C16.0119 6.70281 15.674 5.44085 15.1721 4.55985ZM6.17073 8.41127C6.17073 8.84776 5.90081 9.3145 5.46308 9.3145C5.02536 9.3145 4.58559 8.84776 4.58559 8.41127C4.58559 7.97479 4.94044 7.62095 5.37816 7.62095C5.81589 7.62095 6.17073 7.97479 6.17073 8.41127ZM10.8834 9.3145C11.3211 9.3145 11.6055 8.84776 11.6055 8.41127C11.6055 7.97479 11.2507 7.62095 10.8129 7.62095C10.3752 7.62095 10.0204 7.97479 10.0204 8.41127C10.0204 8.84776 10.4457 9.3145 10.8834 9.3145Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** "New · We just launched!" pill that sits above the headline (Figma 48:3434). */
function LaunchBadge({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-4 rounded-full bg-blue/5 py-[3px] pl-[3px] pr-4",
        className,
      )}
    >
      <span className="relative overflow-hidden rounded-full bg-blue/[0.69] px-3 py-2 text-[14px] font-medium leading-none text-[#fefbfb] shadow-[inset_0px_2px_8px_0px_rgba(255,255,255,0.15),inset_0px_0px_12px_0px_rgba(29,70,208,0.25)]">
        New
      </span>
      <span className="text-[14px] font-medium leading-none text-ink">
        We just launched!
      </span>
    </div>
  );
}

function Headline({ className }: { className?: string }) {
  return (
    <h1
      className={cn(
        "font-display font-medium tracking-[-0.05em] text-ink",
        className,
      )}
    >
      Earn while you build
    </h1>
  );
}

/** Inline "50%" chip — Inter Medium, translucent-blue pill with an inner glow. */
function PercentBadge() {
  return (
    <span className="mx-1 inline-flex items-center rounded-full bg-blue/10 p-2 align-middle font-inter text-[18px] font-medium leading-none text-ink shadow-[inset_0px_2px_8px_0px_rgba(255,255,255,0.15),inset_0px_0px_12px_0px_rgba(29,70,208,0.1)]">
      50%
    </span>
  );
}

function SubCopy({ className }: { className?: string }) {
  return (
    <p className={cn("text-[18px] font-normal leading-[1.7] text-ink", className)}>
      Earn up to <PercentBadge /> of every ad your agent runs, with
      industry-leading splits and weekly payouts to any account.
    </p>
  );
}

function HeroCtas({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <BrandButton variant="primary" size="lg" href="#" leadingIcon={<CtaSpark />}>
        Start earning
      </BrandButton>
      <BrandButton variant="secondary" size="lg" href="#how-it-works">
        How it works
      </BrandButton>
    </div>
  );
}

/** "Works with" label + the row of platform logos (Figma 48:3021). */
function WorksWith({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-6", className)}>
      <span className="text-[16px] font-medium leading-[1.7] text-ink/80">
        Works with
      </span>
      <Image
        src="/works-with.svg"
        alt="Works with the terminal, VS Code, Cursor, macOS, Linux and Windows"
        width={264}
        height={32}
        unoptimized
        className="h-8 w-[264px] select-none"
      />
    </div>
  );
}

/* --------------------------------- hero ---------------------------------- */

export function Hero() {
  return (
    <section className="flex min-h-[100svh] w-full justify-center px-3 py-3 sm:px-5 sm:py-4 lg:px-8 lg:py-6">
      <div className="relative isolate flex w-full max-w-[1920px] flex-col overflow-hidden rounded-[28px] bg-paper">
        <SiteHeader />

        {/* ===================== Decorative background =====================
            The Figma PNG exports are opaque (white-backed), so every layer uses
            `mix-blend-multiply`: white pixels become a no-op and only the colour
            (ASCII glyphs, glow tints, grid lines) composites onto the white card.
            The glow rises from the foot of the (full-height) card. */}

        {/* Soft periwinkle wash, then the vivid cyan band — anchored to the base */}
        <Image
          src="/hero-glow.png"
          alt=""
          aria-hidden
          width={1392}
          height={976}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-auto w-full select-none mix-blend-multiply"
        />
        <Image
          src="/hero-glow-cyan.png"
          alt=""
          aria-hidden
          width={1392}
          height={531}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-auto w-full select-none opacity-90 mix-blend-multiply"
        />

        {/* Faint grid behind the product. It MUST live at the card level (not
            inside the z-10 content div, which forms an isolated stacking context)
            so its multiply blends against the glow and the white cells drop out. */}
        <Image
          src="/hero-grid.png"
          alt=""
          aria-hidden
          width={1392}
          height={367}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-auto w-full select-none mix-blend-multiply"
        />

        {/* ASCII raccoon (left) + hand (right) flank the headline — only where
            there's room beside the copy (≥lg). The white field of the art is
            dropped by multiply, leaving the blue subject. */}
        <Image
          src="/hero-rac.png"
          alt=""
          aria-hidden
          width={493}
          height={703}
          className="pointer-events-none absolute left-0 top-[38%] z-0 hidden w-[clamp(18rem,32vw,32rem)] -translate-y-1/2 select-none mix-blend-multiply lg:block"
        />
        <Image
          src="/hero-hnd.png"
          alt=""
          aria-hidden
          width={346}
          height={511}
          className="pointer-events-none absolute right-0 top-[40%] z-0 hidden w-[clamp(13rem,24vw,24rem)] -translate-y-1/2 select-none mix-blend-multiply lg:block"
        />

        {/* ============================ Content ============================ */}
        <div className="relative z-10 flex min-h-0 flex-1 flex-col items-center px-6">
          {/* Headline group — vertically centred in the space above the product */}
          <div className="flex w-full flex-1 flex-col items-center justify-center pb-[clamp(1.5rem,4vh,3.5rem)] pt-[clamp(1rem,3vh,2.5rem)] text-center">
            <LaunchBadge />
            <Headline className="mt-[clamp(1.25rem,3vh,2.25rem)] max-w-[15ch] text-[clamp(2.75rem,5.6vw,6.75rem)] leading-[1.0]" />
            <SubCopy className="mt-[clamp(1rem,2vh,1.6rem)] max-w-[34rem] text-[clamp(1rem,0.55vw+0.78rem,1.18rem)]" />
            <HeroCtas className="mt-[clamp(1.5rem,3vh,2.25rem)]" />
            <WorksWith className="mt-[clamp(1.5rem,3vh,2.5rem)] flex-wrap" />
          </div>

          {/* Product mockup pinned to the foot of the card — clipped to a
              viewport-relative height so the screen (its top) shows and the base
              bleeds off the bottom edge, keeping the hero to one screen. Grid
              sits directly behind it. */}
          <div className="relative mx-auto w-full max-w-[1500px]">
            <div className="relative max-h-[clamp(200px,40vh,540px)] w-full overflow-hidden">
              <Image
                src="/hero-laptop.png"
                alt="Rebates agent workspace preview"
                width={1460}
                height={882}
                priority
                className="pointer-events-none relative z-10 block h-auto w-full select-none"
              />
            </div>
            {/* Mascot peeking over the laptop's top-left corner (outside the clip
                so it can sit above the bezel). */}
            <Image
              src="/hero-mascot.svg"
              alt=""
              aria-hidden
              width={119}
              height={110}
              className="pointer-events-none absolute left-[1%] top-[-1.5rem] z-20 w-[clamp(4rem,6vw,7.75rem)] select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
