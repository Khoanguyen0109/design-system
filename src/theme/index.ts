import { createTheme } from '@mui/material/styles';
import { tokens } from './tokens';

const { colors, elevation, radius } = tokens;

/**
 * MUI theme aligned to Design System V3 (design-system-v3.md).
 * Components may need further `styleOverrides` as you add composite UIs.
 */
export const designSystemTheme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'light',
    primary: {
      main: colors.primary500,
      dark: colors.primary400,
      light: colors.primary500,
    },
    error: {
      main: colors.semRed400,
      light: colors.semRed600,
    },
    text: {
      primary: colors.text100,
      secondary: colors.text600,
      disabled: colors.textLight300,
    },
    background: {
      default: colors.bgLight900,
      paper: colors.bgLight900,
    },
    divider: colors.stroke800,
    action: {
      hover: colors.stateHover,
      selected: colors.stateSelected,
    },
    neutral: {
      b50: colors.neutralB50,
      b60: colors.neutralB60,
      b96: colors.neutralB96,
    },
    brandBlue: {
      b98: colors.blueB98,
    },
  },
  shape: {
    borderRadius: radius.sm,
  },
  spacing: 4,
  typography: {
    fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
    displayLarge: {
      fontSize: '4rem',
      fontWeight: 600,
      lineHeight: '4.5rem',
      letterSpacing: '-0.02em',
    },
    displaySmall: {
      fontSize: '3rem',
      fontWeight: 400,
      lineHeight: '3.5rem',
      letterSpacing: '-0.01em',
    },
    headlineMedium: {
      fontSize: '2rem',
      fontWeight: 500,
      lineHeight: '2.5rem',
      letterSpacing: '-0.01em',
    },
    titleLarge: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: '2rem',
      letterSpacing: 0,
    },
    titleMedium: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: '1.75rem',
      letterSpacing: 0,
    },
    bodyMedium: {
      fontSize: '1rem',
      fontWeight: 400,
      lineHeight: '1.5rem',
      letterSpacing: 0,
    },
    bodySmall: {
      fontSize: '0.875rem',
      fontWeight: 400,
      lineHeight: '1.25rem',
      letterSpacing: 0,
    },
    labelMedium: {
      fontSize: '0.875rem',
      fontWeight: 500,
      lineHeight: '1.25rem',
      letterSpacing: '0.02em',
    },
    labelSmall: {
      fontSize: '0.75rem',
      fontWeight: 500,
      lineHeight: '1rem',
      letterSpacing: '0.02em',
    },
    button: {
      textTransform: 'uppercase',
      fontWeight: 500,
      letterSpacing: '0.02em',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: colors.bgLight900,
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: radius.sm,
          boxShadow: 'none',
        },
        containedPrimary: {
          '&:hover': {
            backgroundColor: colors.primary400,
          },
          '&:active': {
            backgroundColor: colors.primary300,
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: radius.ml,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: radius.sm,
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderWidth: 2,
            borderColor: colors.primary500,
            boxShadow: `0 0 0 2px ${colors.focusRing}`,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: radius.ml,
          boxShadow: 'none',
          border: `1px solid ${colors.stroke800}`,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        elevation1: {
          boxShadow: elevation.medium,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: radius.ml,
          boxShadow: elevation.medium,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: radius.pill,
        },
      },
    },
  },
});

export { tokens } from './tokens';
