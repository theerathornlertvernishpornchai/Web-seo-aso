export const tokens = {
  color: {
    primary: "#132C45",
    accent: "#E5BF63",
    background: "#F3F6F8",
    surface: "#FFFFFF",
    text: "#13283D",
  },
  font: {
    thai: "Noto Sans Thai",
    english: "Manrope",
  },
  space: {
    1: "8px",
    2: "16px",
    3: "24px",
    4: "32px",
    5: "40px",
    6: "48px",
    8: "64px",
  },
  radius: {
    sm: "12px",
    md: "16px",
    lg: "20px",
  },
  shadow: {
    subtle: "0 8px 24px rgba(19, 44, 69, 0.08)",
  },
} as const;

export type DesignTokens = typeof tokens;
