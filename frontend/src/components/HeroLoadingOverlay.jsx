export default function HeroLoadingOverlay() {
  return (
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-[#1d533f]/50
        backdrop-blur-sm
      "
      aria-busy="true"
      aria-label="Loading hero"
    >
      <div className="flex flex-col items-center gap-4">
        {/* Soft pulse animation */}
        <div className="relative">
          <div className="h-16 w-16 rounded-full bg-emerald-300/30 animate-ping" />
          <div className="absolute inset-0 h-16 w-16 rounded-full bg-emerald-400/60" />
        </div>

        <p className="text-sm tracking-wide text-emerald-100">
          Preparing farmland listings…
        </p>
      </div>
    </div>
  );
}
