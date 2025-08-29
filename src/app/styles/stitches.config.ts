// src/app/styles/stitches.config.ts
import { createStitches } from '@stitches/react';

export const {
  styled,
  css,
  globalCss,
  keyframes,
  getCssText,
  theme,
  createTheme,
  config,
} = createStitches({
  prefix: 'todo', // ajuda a evitar colisão de classes em apps maiores

  // Design tokens (base do design system)
  theme: {
    colors: {
      background: 'hsl(0 0% 100%)',
      surface: 'hsl(0 0% 99%)',
      text: 'hsl(222 22% 10%)',
      subtleText: 'hsl(222 12% 40%)',
      primary: 'hsl(222 100% 60%)',
      primaryHover: 'hsl(222 100% 55%)',
      success: 'hsl(146 50% 45%)',
      warning: 'hsl(35 85% 50%)',
      danger: 'hsl(0 75% 55%)',
      border: 'hsl(0 0% 90%)',
      overlay: 'hsla(0, 0%, 0%, 0.5)',
    },
    space: {
      1: '4px',
      2: '8px',
      3: '12px',
      4: '16px',
      5: '20px',
      6: '24px',
      7: '32px',
      8: '40px',
    },
    sizes: {
      1: '4px',
      2: '8px',
      3: '12px',
      4: '16px',
      5: '20px',
      6: '24px',
      7: '32px',
      8: '40px',
      container: '1120px',
    },
    radii: {
      1: '4px',
      2: '8px',
      3: '12px',
      round: '9999px',
    },
    fontSizes: {
      1: '12px',
      2: '14px',
      3: '16px',
      4: '18px',
      5: '20px',
      6: '24px',
      7: '28px',
    },
    fonts: {
      sans: 'Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji","Segoe UI Emoji"',
      mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New"',
    },
    fontWeights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    lineHeights: {
      1: '1',
      2: '1.2',
      3: '1.4',
      4: '1.6',
    },
    shadows: {
      1: '0 1px 2px rgba(0,0,0,0.06)',
      2: '0 4px 10px rgba(0,0,0,0.08)',
    },
    transitions: {
      fast: '120ms ease',
      normal: '200ms ease',
    },
  },

  // Breakpoints
  media: {
    bp1: '(min-width: 480px)',
    bp2: '(min-width: 768px)',
    bp3: '(min-width: 1024px)',
    motionOK: '(prefers-reduced-motion: no-preference)',
    dark: '(prefers-color-scheme: dark)',
  },

  // Shorthands utilitários (melhor DX)
  utils: {
    p: (value: string | number) => ({ padding: value }),
    pt: (value: string | number) => ({ paddingTop: value }),
    pr: (value: string | number) => ({ paddingRight: value }),
    pb: (value: string | number) => ({ paddingBottom: value }),
    pl: (value: string | number) => ({ paddingLeft: value }),
    px: (value: string | number) => ({ paddingLeft: value, paddingRight: value }),
    py: (value: string | number) => ({ paddingTop: value, paddingBottom: value }),

    m: (value: string | number) => ({ margin: value }),
    mt: (value: string | number) => ({ marginTop: value }),
    mr: (value: string | number) => ({ marginRight: value }),
    mb: (value: string | number) => ({ marginBottom: value }),
    ml: (value: string | number) => ({ marginLeft: value }),
    mx: (value: string | number) => ({ marginLeft: value, marginRight: value }),
    my: (value: string | number) => ({ marginTop: value, marginBottom: value }),

    // Tamanho quadrado
    size: (value: string | number) => ({ width: value, height: value }),

    // Borda padrão com token
    ring: (value: string | number) => ({
      outline: `2px solid ${value}`,
      outlineOffset: '2px',
    }),
  },
});

// Estilos globais (chamar uma vez no bootstrap: globalStyles())
export const globalStyles = globalCss({
  '*, *::before, *::after': { boxSizing: 'border-box' },
  html: {
    WebkitFontSmoothing: 'antialiased',
    MozOsxFontSmoothing: 'grayscale',
    textRendering: 'optimizeLegibility',
  },
  body: {
    margin: 0,
    fontFamily: '$sans',
    fontSize: '$3',
    lineHeight: '$4',
    backgroundColor: '$background',
    color: '$text',
  },
  'a, button': {
    WebkitTapHighlightColor: 'transparent',
  },
  '::selection': {
    backgroundColor: '$primary',
    color: 'white',
  },
});
