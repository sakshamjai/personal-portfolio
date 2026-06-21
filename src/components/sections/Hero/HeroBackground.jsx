/**
 * Hero background:
 * 1. CSS dot grid overlay
 * 2. Radial blue glow at center
 * 3. Two floating blurred orbs (pure CSS, zero JS cost)
 */
const HeroBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
    {/* Dot grid */}
    <div className="dot-grid absolute inset-0 opacity-40" />

    {/* Radial center glow */}
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(59,130,246,0.07) 0%, transparent 70%)',
      }}
    />

    {/* Left orb — blue */}
    <div
      className="animate-float-slow absolute -left-32 top-1/4 w-[500px] h-[500px] rounded-full opacity-20"
      style={{
        background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)',
        filter: 'blur(80px)',
      }}
    />

    {/* Right orb — cyan */}
    <div
      className="animate-float-medium absolute -right-32 top-1/3 w-[400px] h-[400px] rounded-full opacity-15"
      style={{
        background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)',
        filter: 'blur(80px)',
        animationDelay: '3s',
      }}
    />

    {/* Bottom fade */}
    <div
      className="absolute bottom-0 left-0 right-0 h-48"
      style={{
        background: 'linear-gradient(to bottom, transparent, #0A0A0B)',
      }}
    />
  </div>
);

export default HeroBackground;
