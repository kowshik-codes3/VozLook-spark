import { motion, useMotionValue, useSpring } from "framer-motion";
import { Link } from "@tanstack/react-router";
import {
  forwardRef,
  type MouseEvent,
  type ReactNode,
} from "react";

type Variant = "primary" | "ghost" | "outline";

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 will-change-transform";

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-[linear-gradient(135deg,#7b2ff7,#00d9ff)] shadow-glow hover:brightness-110",
  ghost:
    "text-white border border-white/10 bg-white/[0.03] backdrop-blur hover:bg-white/[0.08]",
  outline:
    "text-white border border-white/20 hover:border-white/40 bg-transparent",
};

interface BaseProps {
  variant?: Variant;
  children: ReactNode;
  className?: string;
  strength?: number;
}

function useMagnetic(strength: number) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = e.clientX - (rect.left + rect.width / 2);
    const my = e.clientY - (rect.top + rect.height / 2);
    x.set((mx / rect.width) * strength);
    y.set((my / rect.height) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };
  return { sx, sy, onMove, onLeave };
}

interface MagneticButtonProps extends BaseProps {
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
  disabled?: boolean;
}

export const MagneticButton = forwardRef<HTMLButtonElement, MagneticButtonProps>(
  function MagneticButton(
    {
      variant = "primary",
      children,
      className = "",
      strength = 24,
      onClick,
      type = "button",
      ariaLabel,
      disabled,
    },
    ref,
  ) {
    const { sx, sy, onMove, onLeave } = useMagnetic(strength);
    return (
      <motion.button
        ref={ref}
        type={type}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={onClick}
        style={{ x: sx, y: sy }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        whileTap={{ scale: 0.96 }}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {children}
      </motion.button>
    );
  },
);

export function MagneticLink({
  to,
  variant = "primary",
  children,
  className = "",
  strength = 24,
}: BaseProps & { to: string }) {
  const { sx, sy, onMove, onLeave } = useMagnetic(strength);
  return (
    <motion.span
      style={{ x: sx, y: sy, display: "inline-block" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileTap={{ scale: 0.96 }}
    >
      <Link to={to} className={`${base} ${variants[variant]} ${className}`}>
        {children}
      </Link>
    </motion.span>
  );
}
