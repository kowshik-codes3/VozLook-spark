import { motion } from "framer-motion";

export function Floating3D() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-[420px] w-[420px] max-w-full"
      style={{ perspective: 1200 }}
    >
      {/* Halo */}
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(123,47,247,0.45),transparent_60%)] blur-2xl" />

      {/* Rotating ring */}
      <motion.div
        className="absolute inset-6 rounded-full border border-white/10"
        style={{
          background:
            "conic-gradient(from 0deg, rgba(123,47,247,0.0), rgba(123,47,247,0.6), rgba(0,217,255,0.6), rgba(255,215,0,0.5), rgba(123,47,247,0.0))",
          mask: "radial-gradient(circle, transparent 58%, #000 60%)",
          WebkitMask: "radial-gradient(circle, transparent 58%, #000 60%)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      />

      {/* Glass sphere */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.35), rgba(123,47,247,0.6) 40%, rgba(5,5,5,0.95) 75%)",
          boxShadow:
            "0 30px 80px -20px rgba(123,47,247,0.6), inset 0 -20px 60px rgba(0,217,255,0.25), inset 0 20px 40px rgba(255,255,255,0.08)",
        }}
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating cube */}
      <motion.div
        className="absolute -top-2 right-6 h-20 w-20 rounded-2xl border border-white/10"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,217,255,0.5), rgba(123,47,247,0.4))",
          boxShadow: "0 20px 60px -10px rgba(0,217,255,0.5)",
          transformStyle: "preserve-3d",
        }}
        animate={{ rotateX: [0, 25, 0], rotateY: [0, -25, 0], y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating diamond */}
      <motion.div
        className="absolute bottom-6 left-2 h-16 w-16 rotate-45 rounded-md"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,215,0,0.8), rgba(255,255,255,0.05))",
          boxShadow: "0 20px 50px -10px rgba(255,215,0,0.4)",
        }}
        animate={{ rotate: [45, 65, 45], y: [0, 12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Small orbits */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
        style={{ boxShadow: "0 0 20px #fff, 0 0 40px #00d9ff" }}
        animate={{
          x: [120, 0, -120, 0, 120],
          y: [0, 120, 0, -120, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
