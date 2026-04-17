import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Theme } from '@/constants/theme';
import { Typography as TypographyTokens } from '@/constants/typography';

interface TypographyProps extends TextProps {
  variant?: 
    | 'displayLg' | 'headlineLg' | 'headlineMd' | 'headlineSm' 
    | 'titleLg' | 'titleMd' | 'titleSm' 
    | 'bodyLg' | 'bodyMd' | 'bodySm' 
    | 'labelLg' | 'labelMd' | 'labelSm';
  color?: string;
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
}

export const Typography: React.FC<TypographyProps> = ({
  children,
  style,
  variant = 'bodyMd',
  color = Theme.colors.onSurface,
  align,
  ...rest
}) => {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const getFontFamily = () => {
    if (variant.startsWith('display') || variant.startsWith('headline')) {
      return isRTL ? 'Cairo_700Bold' : 'Manrope_700Bold';
    }
    if (variant.startsWith('title') || variant.startsWith('label')) {
      return isRTL ? 'Cairo_600SemiBold' : 'Inter_600SemiBold';
    }
    return isRTL ? 'Cairo_400Regular' : 'Inter_400Regular';
  };

  const fontSize = TypographyTokens.sizes[variant];
  const lineHeight = fontSize * (isRTL ? 1.5 : 1.4); // Enhanced line height for Arabic
  const tracking = variant.startsWith('display') || variant.startsWith('headline') ? -0.5 : 0;
  
  // Specific override for label tracking as per design spec
  const letterSpacing = variant.startsWith('label') ? 1.0 : tracking;

  return (
    <Text
      style={[
        {
          fontFamily: getFontFamily(),
          fontSize,
          lineHeight,
          letterSpacing,
          color,
          textAlign: align || (isRTL ? 'right' : 'left'),
          writingDirection: isRTL ? 'rtl' : 'ltr',
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
};
