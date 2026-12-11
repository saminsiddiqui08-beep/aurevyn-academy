export const ease = {
  draw: "cubic-bezier(.65,0,.35,1)",
  out: "cubic-bezier(.16,1,.3,1)",
  inOut: "cubic-bezier(.45,0,.2,1)",
} as const;

export const gsapEase = {
  draw: "power2.inOut",
  out: "expo.out",
  inOut: "power3.inOut",
} as const;

export const duration = { xs: 0.16, sm: 0.24, md: 0.42, lg: 0.7, xl: 1.1, xxl: 1.6 } as const;
export const stagger = { tight: 0.04, loose: 0.07 } as const;
export const DPR_CAP = { desktop: 1.5, touch: 1.25 } as const;
