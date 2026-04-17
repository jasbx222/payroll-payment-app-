export const Theme = {
  colors: {
    primary: '#0B192C',
    primaryContainer: '#0E1C2F',
    primaryDim: '#1C2E4A',
    secondary: '#10B981',
    error: '#ba1a1a',
    errorContainer: '#ffdad6',
    warning: '#f59e0b',
    
    background: '#f8f9fa',
    surface: '#f8f9fa',
    surfaceContainerLowest: '#ffffff',
    surfaceContainerLow: '#f3f4f5',
    surfaceContainerHighest: '#ffffff',
    surfaceVariant: '#e1e3e4',
    
    onSurface: '#191c1d',
    onSurfaceVariant: '#44474c',
    onPrimary: '#ffffff',
    
    outlineVariant: 'rgba(197, 198, 205, 0.15)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 16,
    xl: 24,
    pill: 9999,
    full: 9999,
  },
  shadows: {
    ambient: {
      shadowColor: '#0B192C',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.06,
      shadowRadius: 32,
      elevation: 6,
    }
  }
};

// Legacy exports for unrefactored screens
export const COLORS = {
  primary: '#0B192C',
  secondary: '#10B981',
  secondaryLight: 'rgba(52, 211, 153, 0.1)',
  error: '#ba1a1a',
  warning: '#f59e0b',
  background: '#f8f9fa',
  surface: '#f8f9fa',
  surfaceLow: '#f3f4f5',
  surfaceLowest: '#ffffff',
  textPrimary: '#191c1d',
  textSecondary: '#44474c',
};

export const SPACING = Theme.spacing;
export const ROUNDING = Theme.borderRadius;
export const SHADOWS = Theme.shadows;

export const FONTS = {
  lineHeightMultiplier: 1.5,
};

export const GRADIENTS = {
  primary: ['#0B192C', '#1C2E4A'],
};
