/**
 * Subtle Crimson Noir ambient backdrop.
 * Uses restrained radial cherry-red lighting and static grain texture
 * without excessive neon glow, heavy blur filters, or flashing animations.
 */
export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[var(--z-backdrop)] overflow-hidden"
    >
      {/* Top-right subtle deep-cherry atmospheric wash */}
      <div
        className="absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full opacity-35 md:h-[46rem] md:w-[46rem]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(210, 4, 45, 0.22) 0%, rgba(144, 0, 31, 0.08) 42%, transparent 72%)',
        }}
      />

      {/* Lower-left grounding shadow-red glow */}
      <div
        className="absolute -bottom-48 left-[-12%] h-[28rem] w-[28rem] rounded-full opacity-25 md:h-[38rem] md:w-[38rem]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(144, 0, 31, 0.22) 0%, rgba(41, 41, 41, 0.12) 48%, transparent 74%)',
        }}
      />

      {/* Ultra-subtle architectural grid hairline */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #f5f5f5 1px, transparent 1px), linear-gradient(to bottom, #f5f5f5 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Static subtle grain */}
      <div className="cn-film-grain absolute inset-0 opacity-60" />
    </div>
  );
}
