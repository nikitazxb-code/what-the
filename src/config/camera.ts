/** Camera framing and follow. Visual only: gameplay never reads these. */
export const CAMERA = {
  /** Tilt above the horizon. */
  elevationDeg: 38,
  /** How fast the camera swings around the bowl after the player (1/s). Lower = lazier. */
  follow: 2.2,
  /**
   * Look point is pulled from the bowl's centre toward the camera side by this share of the rim radius,
   * so the player's near half of the rim is framed bigger while the centre stays in view.
   */
  lookShift: 0.06,
  /** Visible world height for landscape / portrait screens (orthographic). */
  viewHeightLandscape: 19,
  /** Visible world width for portrait screens. */
  viewWidthPortrait: 22.5,
  /** Boss fights: zoom out (down to minZoom) so that his head stays this share of the half-height below the top. */
  boss: { top: 0.9, minZoom: 0.74, rate: 3 },
  /** Characters are drawn bigger than their physics size for readability. */
  charScale: 1.75,
} as const;
