import { Typography } from '@/components/ui/Typography';
import { VaultCard } from '@/components/ui/VaultCard';
import { Theme } from '@/constants/theme';
import { ShieldCheck } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Animated, SafeAreaView, StyleSheet, View } from 'react-native';

export default function SplashScreen({ navigation }: any) {
  const { t } = useTranslation();
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.95);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        useNativeDriver: true,
      })
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace('RatibiOnboarding');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }], width: '100%', alignItems: 'center' }}>
        <View style={styles.content}>
          <VaultCard elevated padding="xl" variant="highest" style={styles.logoVault}>
            <ShieldCheck size={56} color={Theme.colors.primary} strokeWidth={2} />
          </VaultCard>
          
          <Typography variant="displayLg" color={Theme.colors.primary} align="center" style={styles.title}>
            {t('splash.title')}
          </Typography>
          
          <Typography variant="displayLg" color={Theme.colors.primary} align="center" style={styles.title}>
          Login For test :07800000000
          otp:1234
          </Typography>


          
          
          <VaultCard padding="md" variant="base" style={styles.taglineBox}>
            <Typography variant="labelMd" color={Theme.colors.onSurfaceVariant} align="center">
              {t('splash.subtitle').toUpperCase()}
            </Typography>
          </VaultCard>
        </View>
      </Animated.View>

      <View style={styles.footer}>
        <Typography variant="labelSm" color={Theme.colors.onSurfaceVariant} align="center">
          {t('splash.subtitle').toUpperCase()} 
          {/* using subtitle here as placeholder for credit if needed */}
        </Typography>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    width: '100%',
  },
  logoVault: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Theme.spacing.xl,
  },
  title: {
    letterSpacing: 2,
    marginBottom: Theme.spacing.sm,
  },
  taglineBox: {
    marginTop: Theme.spacing.sm,
    paddingVertical: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.lg,
    borderRadius: Theme.borderRadius.pill,
  },
  footer: {
    position: 'absolute',
    bottom: 50,
  },
});
