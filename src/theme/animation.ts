export const animation = {
  scale: {
    pressed: 0.96,
    subtle: 0.98,
  },
  duration: {
    fast: 150,
    normal: 300,
    medium: 300,
    slow: 500,
    extended: 700,
  },
  spring: {
    damping: 15,
    stiffness: 130,
    mass: 0.8,
  },
} as const;

export type AnimationTheme = typeof animation;
