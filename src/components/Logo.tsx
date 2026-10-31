import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/vozlook-logo.png.asset.json";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  className?: string;
}

const sizes = {
  sm: { mark: "h-8 w-8", text: "text-sm" },
  md: { mark: "h-9 w-9", text: "text-base" },
  lg: { mark: "h-10 w-10", text: "text-lg" },
};

export function Logo({ size = "md", showWordmark = true, className = "" }: LogoProps) {
  const { mark, text } = sizes[size];

  return (
    <Link to="/" className={`group flex items-center gap-2 ${className}`}>
      <img
        src={logoAsset.url}
        alt="VozLook Studios"
        className={`${mark} object-contain transition-transform duration-300 group-hover:scale-105`}
        width={64}
        height={64}
      />
      {showWordmark && (
        <span className={`font-display ${text} font-semibold tracking-[0.18em] text-white`}>
          VOZLOOK<span className="text-white/40"> · </span>STUDIOS
        </span>
      )}
    </Link>
  );
}
