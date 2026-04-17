import { I18nManager } from "react-native";

const isRTL = I18nManager.isRTL;

export const Typography = {
  fontFamily: {
    display: isRTL ? 'Cairo_700Bold' : 'Manrope_700Bold',
    headline: isRTL ? 'Cairo_600SemiBold' : 'Manrope_600SemiBold',
    body: isRTL ? 'Cairo_400Regular' : 'Inter_400Regular',
    label: isRTL ? 'Cairo_500Medium' : 'Inter_500Medium',
  },
  sizes: {
    displayLg: 56, // 3.5rem
    displayXl: 64,
    headlineLg: 32,
    headlineMd: 28,
    headlineSm: 24,
    titleLg: 22,
    titleMd: 16,
    titleSm: 14,
    bodyLg: 16,
    bodyMd: 14,
    bodySm: 12,
    labelLg: 14,
    labelMd: 12,
    labelSm: 11,
  },
  lineHeights: {
    // Adding ~20% line-height for Arabic text context
    multiplier: isRTL ? 1.2 : 1.0, 
  }
};
