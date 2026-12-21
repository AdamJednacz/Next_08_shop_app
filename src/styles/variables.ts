import raw from "./variables.module.scss";

const toNumber = (value: string) => parseFloat(value);

export const variables = {
  bg: raw.bg,
  ink: raw.ink,
  line: raw.line,
  white: raw.white,
  black: raw.black,
  radius: toNumber(raw.radius),
  fontSans: raw.fontSans,
  sm: toNumber(raw.sm),
  md: toNumber(raw.md),
  lg: toNumber(raw.lg),
  xl: toNumber(raw.xl),
  artLine: raw.artLine,
  artLineOnDark: raw.artLineOnDark,
  artOutline: raw.artOutline,
  artOutlineLight: raw.artOutlineLight,
  artShadow: raw.artShadow,
  artShine: toNumber(raw.artShine),
  artShade: toNumber(raw.artShade),
} as const;
