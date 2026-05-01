export type Intent = "primary" | "secondary" | "disabled";

export type Size = "small" | "normal" | "medium" | "large" | "full";

export interface CVAConfig {
  variants: {
    intent: {
      primary: string[];
      secondary: string[];
      tertiary: string[];
      disabled: string[];
    };
    size: {
      small: string[];
      normal: string[];
      medium: string[];
      large: string[];
      full: string[];
    };
  };
  defaultVariants: {
    intent: Intent;
    size: Size;
  };
}
