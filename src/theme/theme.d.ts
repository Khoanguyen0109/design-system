import type { CssVarsThemeOptions } from '@mui/material/styles';
import type { CSSProperties } from 'react';

declare module '@mui/material/styles' {
  interface Palette {
    neutral: {
      b50: string;
      b60: string;
      b96: string;
    };
    brandBlue: {
      b98: string;
    };
  }
  interface PaletteOptions {
    neutral?: Palette['neutral'];
    brandBlue?: Palette['brandBlue'];
  }

  interface TypographyVariants {
    displayLarge: CSSProperties;
    displaySmall: CSSProperties;
    headlineMedium: CSSProperties;
    titleLarge: CSSProperties;
    titleMedium: CSSProperties;
    bodyMedium: CSSProperties;
    bodySmall: CSSProperties;
    labelMedium: CSSProperties;
    labelSmall: CSSProperties;
  }

  interface TypographyVariantsOptions {
    displayLarge?: CSSProperties;
    displaySmall?: CSSProperties;
    headlineMedium?: CSSProperties;
    titleLarge?: CSSProperties;
    titleMedium?: CSSProperties;
    bodyMedium?: CSSProperties;
    bodySmall?: CSSProperties;
    labelMedium?: CSSProperties;
    labelSmall?: CSSProperties;
  }

  interface ThemeOptions extends CssVarsThemeOptions {}
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    displayLarge: true;
    displaySmall: true;
    headlineMedium: true;
    titleLarge: true;
    titleMedium: true;
    bodyMedium: true;
    bodySmall: true;
    labelMedium: true;
    labelSmall: true;
  }
}

export {};
