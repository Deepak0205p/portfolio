/**
 * Aurora background — animated gradient blobs + grid mesh + film grain.
 * Pure CSS (no WebGL): replaces the old Three.js scene with the same
 * futuristic energy at a fraction of the cost.
 */
export default function AuroraBackground() {
  return (
    <div className="aurora-bg" aria-hidden="true">
      <div className="aurora-grid" />
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="blob blob-4" />
      <div className="aurora-noise" />
      <div className="aurora-fade" />
    </div>
  );
}
