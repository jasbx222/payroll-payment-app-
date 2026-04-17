import React from 'react';
import { TouchableOpacity, StyleSheet, ActivityIndicator, TouchableOpacityProps, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Theme } from '@/constants/theme';
import { Typography } from './Typography';

interface PremiumButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  loading?: boolean;
}

export const PremiumButton: React.FC<PremiumButtonProps> = ({
  label,
  variant = 'primary',
  loading = false,
  style,
  disabled,
  ...rest
}) => {
  const isPrimary = variant === 'primary';
  const isSecondary = variant === 'secondary';

  const isDisabled = disabled || loading;

  const renderContent = () => {
    if (loading) {
      return <ActivityIndicator color={isPrimary ? Theme.colors.onPrimary : Theme.colors.primary} />;
    }
    
    return (
      <Typography 
        variant="titleMd" 
        color={isPrimary ? Theme.colors.onPrimary : Theme.colors.primary}
        align="center"
      >
        {label}
      </Typography>
    );
  };

  if (isPrimary) {
    return (
      <TouchableOpacity 
        activeOpacity={0.8}
        disabled={isDisabled}
        style={[styles.baseButton, isDisabled && styles.disabled, style]}
        {...rest}
      >
        <LinearGradient
          colors={[Theme.colors.primary, Theme.colors.primaryContainer]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }} // roughly 135 deg
          style={styles.gradient}
        >
          {renderContent()}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  // Secondary or ghost
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={isDisabled}
      style={[
        styles.baseButton,
        styles.secondary,
        variant === 'ghost' && styles.ghost,
        isDisabled && styles.disabled,
        style
      ]}
      {...rest}
    >
      {renderContent()}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  baseButton: {
    borderRadius: Theme.borderRadius.xl, // 1.5rem 
    height: 56, // xl button height
    overflow: 'hidden', // to ensure gradient doesn't bleed out of radius
    width: '100%',
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
  },
  secondary: {
    backgroundColor: Theme.colors.surfaceContainerHighest,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  disabled: {
    opacity: 0.6,
  }
});
