import type { ReactNode } from "react";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

export default function SiteFrame({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#080d17] text-white">
      {/* GLOBAL BACKGROUND */}

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        {/* Deep navy ambient light */}

        <div className="absolute -left-[14rem] -top-[16rem] h-[38rem] w-[38rem] rounded-full bg-[#17304e]/20 blur-[140px]" />

        {/* Subtle champagne gold ambient light */}

        <div className="absolute -right-[20rem] top-[15%] h-[42rem] w-[42rem] rounded-full bg-[#c9a962]/[0.025] blur-[160px]" />

        {/* Lower atmospheric depth */}

        <div className="absolute -bottom-[20rem] -right-[14rem] h-[42rem] w-[42rem] rounded-full bg-[#23354d]/15 blur-[160px]" />

        {/* Architectural grid */}

        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
            backgroundSize: "96px 96px",
            maskImage:
              "linear-gradient(to bottom, black 0%, transparent 85%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, transparent 85%)",
          }}
        />

        {/* Soft vertical depth */}

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#060a12]/40" />
      </div>

      {/* SITE STRUCTURE */}

      <div className="relative mx-auto flex min-h-screen max-w-[1240px] flex-col px-6 md:px-10">
        <SiteHeader />

        <main className="min-w-0 flex-1">
          {children}
        </main>

        <SiteFooter />
      </div>
    </div>
  );
}