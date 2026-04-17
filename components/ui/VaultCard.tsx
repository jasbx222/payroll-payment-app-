import React from 'react';
import { View, StyleSheet, ViewProps, Pressable } from 'react-native';
import { Theme } from '@/constants/theme';

interface VaultCardProps extends ViewProps {
  elevated?: boolean;
  padding?: 'md' | 'lg' | 'xl' | 'none';
  variant?: 'base' | 'lowest' | 'highest' | 'outlined';
  as?: React.ElementType;
  [key: string]: any;
}

export const VaultCard: React.FC<VaultCardProps> = ({
  children,
  style,
  elevated = false,
  padding = 'xl',
  variant = 'lowest', // corresponds to surfaceContainerLowest, pure white layer
  as: Component = View,
  ...rest
}) => {
  const getBackgroundColor = () => {
    switch (variant) {
      case 'base': return Theme.colors.surfaceContainerLow;
      case 'highest': return Theme.colors.surfaceContainerHighest;
      case 'outlined': return 'transparent';
      case 'lowest':
      default:
        return Theme.colors.surfaceContainerLowest;
    }
  };

  const getPadding = () => {
    switch (padding) {
      case 'none': return 0;
      case 'md': return Theme.spacing.md;
      case 'lg': return Theme.spacing.lg;
      case 'xl':
      default:
        return Theme.spacing.xl;
    }
  };

  return (
    <Component
      style={[
        styles.card,
        {
          backgroundColor: getBackgroundColor(),
          padding: getPadding(),
        },
        variant === 'outlined' && styles.outlined,
        elevated && styles.elevated,
        style,
      ]}
      {...rest}
    >
      {children}
    </Component>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: Theme.borderRadius.xl, // 1.5rem / 24px
    borderWidth: 0, // Strict No-Line Rule
  },
  outlined: {
    borderWidth: 1,
    borderColor: Theme.colors.outlineVariant,
  },
  elevated: {
    shadowColor: Theme.shadows.ambient.shadowColor,
    shadowOffset: Theme.shadows.ambient.shadowOffset,
    shadowOpacity: Theme.shadows.ambient.shadowOpacity,
    shadowRadius: Theme.shadows.ambient.shadowRadius,
    elevation: Theme.shadows.ambient.elevation,
  },
});
