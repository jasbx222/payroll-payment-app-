import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TextInputProps, Animated } from 'react-native';
import { Theme } from '@/constants/theme';
import { Typography } from './Typography';
import { useTranslation } from 'react-i18next';
import { Typography as TypographyTokens } from '@/constants/typography';

interface PrecisionInputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: any;
  leftIcon?: boolean;
  leftLabel?: string;
}

export const PrecisionInput: React.FC<PrecisionInputProps> = ({
  label,
  error,
  icon: Icon,
  leftIcon,
  leftLabel,
  style,
  onFocus,
  onBlur,
  ...rest
}) => {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  
  const [isFocused, setIsFocused] = useState(false);
  const [glowAnim] = useState(new Animated.Value(0));

  const handleFocus = (e: any) => {
    setIsFocused(true);
    Animated.timing(glowAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
    onFocus && onFocus(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    Animated.timing(glowAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
    onBlur && onBlur(e);
  };

  const getBorderColor = () => {
    if (error) return Theme.colors.error;
    if (isFocused) return Theme.colors.secondary;
    return Theme.colors.outlineVariant;
  };

  return (
    <View style={styles.container}>
      {label && (
        <Typography 
          variant="labelSm" 
          color={Theme.colors.onSurfaceVariant} 
          style={styles.label}
          align={isRTL ? 'right' : 'left'}
        >
          {label.toUpperCase()}
        </Typography>
      )}
      
      <View style={[
        styles.inputContainer,
        {
          backgroundColor: Theme.colors.surfaceContainerLow,
        }
      ]}>
        {leftLabel && (
          <View style={[styles.inlineLabel, isRTL ? { paddingRight: Theme.spacing.md } : { paddingLeft: Theme.spacing.md }]}>
             <Typography variant="labelSm" color={Theme.colors.onSurfaceVariant}>{leftLabel}</Typography>
          </View>
        )}
        {Icon && leftIcon && (
          <View style={[styles.iconContainer, isRTL ? { paddingRight: Theme.spacing.md } : { paddingLeft: Theme.spacing.md }]}>
             <Icon size={20} color={Theme.colors.onSurfaceVariant} />
          </View>
        )}
        <TextInput
          style={[
            styles.input,
            {
              fontFamily: isRTL ? 'Cairo_500Medium' : 'Inter_500Medium',
              textAlign: isRTL ? 'right' : 'left',
              color: error ? Theme.colors.error : Theme.colors.onSurface,
            },
            style
          ]}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholderTextColor={Theme.colors.onSurfaceVariant}
          {...rest}
        />
        {Icon && !leftIcon && (
          <View style={[styles.iconContainer, isRTL ? { paddingLeft: Theme.spacing.md } : { paddingRight: Theme.spacing.md }]}>
             <Icon size={20} color={Theme.colors.onSurfaceVariant} />
          </View>
        )}
        <Animated.View 
          style={[
            styles.activeLine, 
            { 
              backgroundColor: getBorderColor(),
              height: isFocused || error ? 2 : 1,
              opacity: error ? 1 : glowAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0.3, 1] // Ghost border at 30% when not focused
              })
            }
          ]} 
        />
      </View>

      {error && (
        <Typography 
          variant="labelSm" 
          color={Theme.colors.error} 
          style={styles.errorText}
          align={isRTL ? 'right' : 'left'}
        >
          {error}
        </Typography>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: Theme.spacing.md,
  },
  label: {
    marginBottom: Theme.spacing.xs,
  },
  inputContainer: {
    borderRadius: Theme.borderRadius.md,
    overflow: 'hidden',
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
  },
  inlineLabel: {
    justifyContent: 'center',
  },
  iconContainer: {
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    height: 56, // Accessible tap target size
    paddingHorizontal: Theme.spacing.md,
    fontSize: TypographyTokens.sizes.bodyMd,
    borderWidth: 0,
  },
  activeLine: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  errorText: {
    marginTop: Theme.spacing.xs,
  }
});
