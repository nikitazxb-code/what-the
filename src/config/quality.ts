/** Automatic picture quality: when frames come too slowly, draw fewer pixels. */
export const QUALITY = {
  /** Share of the screen's own resolution, best first. */
  scales: [1, 0.8, 0.65, 0.5],
  /** Never more device pixels per CSS pixel than this. */
  maxPixelRatio: 2,
  /** Below this many frames per second the next scale is tried. Under 30, so a screen capped at 30 stays sharp. */
  minFps: 27,
  /** Seconds of play to average over. */
  window: 1.5,
  /** If the lowest scale is not at least this much faster than the best one, pixels are not the problem. */
  minGain: 1.1,
};
