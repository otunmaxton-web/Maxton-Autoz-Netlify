import Image from "next/image";
import logo from "@/public/logo.png";

/**
 * The original Maxton Autoz logo (public/logo.png), shown exactly as supplied:
 * full image, original proportions, no cropping or recolouring.
 */
export default function Logo({ size = 48, onDark = false }: { size?: number; onDark?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Image
        src={logo}
        alt="Maxton Autoz and Services logo"
        width={size}
        height={size}
        priority
        className="shrink-0"
      />
      <span className="leading-tight">
        <span
          className={`block font-display text-base font-extrabold tracking-tight ${onDark ? "text-white" : "text-ink"}`}
        >
          Maxton Autoz
        </span>
        <span className={`block text-[11px] font-medium ${onDark ? "text-white/70" : "text-muted"}`}>
          and Services Inc.
        </span>
      </span>
    </span>
  );
}
