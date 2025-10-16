import { Platform } from 'react-native';

export const NarutoColors = {
  // Cores principais do tema Naruto
  red: '#e53935',
  orange: '#f57c00',
  yellow: '#fbc02d',
  gray: '#f5f5f5',
  black: '#1c1c1c',
  white: '#ffffff',

  // Variações de cores
  redLight: '#ffebee',
  purple: '#9c27b0',
  purpleLight: '#f3e5f5',
  green: '#4caf50',
  greenLight: '#e8f5e8',
  blue: '#2196f3',
  blueLight: '#e3f2fd',
  pink: '#fce4ec',
  pinkAccent: '#f8bbd9',
  orangeLight: '#fff3e0',

  // Cores de texto
  textPrimary: '#333333',
  textSecondary: '#666666',
  textLight: '#cccccc',
  textWhite: '#ffffff',
  textWhite80: 'rgba(255,255,255,0.8)',
} as const;

// Gradientes Naruto (para elementos específicos)
export const NarutoGradients = {
  fire: ['#ff6b35', '#f7931e', '#ffd23f'] as [string, string, string],
  water: ['#4fc3f7', '#29b6f6', '#0277bd'] as [string, string, string],
  earth: ['#8d6e63', '#6d4c41', '#3e2723'] as [string, string, string],
  primary: ['#e53935', '#f57c00'] as [string, string],
  hero: ['#e53935', '#f57c00', '#fbc02d'] as [string, string, string],
  card: ['#f5f5f5', '#ffffff'] as [string, string],
} as const;

// Efeitos visuais e sombras
export const NarutoEffects = {
  chakraGlow: Platform.select({
    web: {
      boxShadow: '0px 0px 20px rgba(251, 192, 45, 0.3)',
    },
    default: {
      shadowColor: '#fbc02d',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.3,
      shadowRadius: 20,
      elevation: 10,
    },
  }),
  energyPulse: Platform.select({
    web: {
      boxShadow: '0px 0px 30px rgba(245, 124, 0, 0.2)',
    },
    default: {
      shadowColor: '#f57c00',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.2,
      shadowRadius: 30,
      elevation: 8,
    },
  }),
  narutoTextShadow: {
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  cardHover: Platform.select({
    web: {
      boxShadow: '0px 20px 40px rgba(233, 57, 53, 0.25)',
    },
    default: {
      shadowColor: '#e53935',
      shadowOffset: { width: 0, height: 20 },
      shadowOpacity: 0.25,
      shadowRadius: 40,
      elevation: 15,
    },
  }),
} as const;

export const NarutoTheme = {
  colors: NarutoColors,
  gradients: NarutoGradients,
  effects: NarutoEffects,

  // Espaçamentos
  spacing: {
    xs: 5,
    sm: 10,
    md: 15,
    lg: 20,
    xl: 25,
    xxl: 30,
  },

  // Tamanhos de fonte
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 22,
    xxxl: 24,
    huge: 42,
  },

  // Pesos de fonte
  fontWeight: {
    normal: 'normal' as const,
    bold: 'bold' as const,
    semiBold: '600' as const,
  },

  // Border radius
  borderRadius: {
    sm: 10,
    md: 12,
    lg: 15,
    xl: 25,
    full: 9999,
  },

  // Elevações (sombras)
  elevation: {
    sm: Platform.select({
      web: {
        boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.1)',
      },
      default: {
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2.84,
      },
    }),
    md: Platform.select({
      web: {
        boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.1)',
      },
      default: {
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
      },
    }),
    lg: Platform.select({
      web: {
        boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.25)',
      },
      default: {
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
      },
    }),
    xl: NarutoEffects.cardHover,
  },

  // Funções utilitárias para criar gradientes
  gradient: {
    fire: (direction: 'horizontal' | 'vertical' = 'horizontal') => ({
      colors: NarutoGradients.fire,
      start: direction === 'horizontal' ? { x: 0, y: 0 } : { x: 0, y: 0 },
      end: direction === 'horizontal' ? { x: 1, y: 0 } : { x: 0, y: 1 },
    }),
    water: (direction: 'horizontal' | 'vertical' = 'horizontal') => ({
      colors: NarutoGradients.water,
      start: direction === 'horizontal' ? { x: 0, y: 0 } : { x: 0, y: 0 },
      end: direction === 'horizontal' ? { x: 1, y: 0 } : { x: 0, y: 1 },
    }),
    earth: (direction: 'horizontal' | 'vertical' = 'horizontal') => ({
      colors: NarutoGradients.earth,
      start: direction === 'horizontal' ? { x: 0, y: 0 } : { x: 0, y: 0 },
      end: direction === 'horizontal' ? { x: 1, y: 0 } : { x: 0, y: 1 },
    }),
  },
} as const;

// Tipos para TypeScript
export type NarutoThemeType = typeof NarutoTheme;
export type NarutoColorsType = typeof NarutoColors;
export type NarutoGradientsType = typeof NarutoGradients;
export type NarutoEffectsType = typeof NarutoEffects;
