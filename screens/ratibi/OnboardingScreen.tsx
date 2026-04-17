import { PremiumButton } from '@/components/ui/PremiumButton';
import { Typography } from '@/components/ui/Typography';
import { VaultCard } from '@/components/ui/VaultCard';
import { Theme } from '@/constants/theme';
import { History, ShieldCheck, Wallet } from 'lucide-react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { SafeAreaView, StyleSheet, View } from 'react-native';

export default function OnboardingScreen({ navigation }: any) {
  const { t } = useTranslation();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.content}>
          <View style={styles.vaultIllustration}>
            <VaultCard elevated padding="xl" variant="highest" style={styles.logoVault}>
              <ShieldCheck size={80} color={Theme.colors.primary} strokeWidth={2} />
            </VaultCard>
            
            <VaultCard elevated padding="md" variant="highest" style={[styles.miniVault, styles.pos1]}>
               <Wallet size={24} color={Theme.colors.secondary} />
            </VaultCard>
            
            <VaultCard elevated padding="md" variant="highest" style={[styles.miniVault, styles.pos2]}>
               <History size={24} color={Theme.colors.primary} />
            </VaultCard>
          </View>
          
          <Typography variant="displayLg" align="center" style={styles.title}>
            {t('onboarding.title1')}
          </Typography>
              <Typography variant="displayLg" color={Theme.colors.primary} align="center" style={styles.title}>
          Login For test :07800000000
       
          </Typography>
              <Typography variant="displayLg" color={Theme.colors.primary} align="center" style={styles.title}>
             otp:1234
          </Typography>
          
          <Typography variant="bodyLg" color={Theme.colors.onSurfaceVariant} align="center" style={styles.description}>
            {t('onboarding.desc1')}
          </Typography>
        </View>

        <View style={styles.footer}>
          <PremiumButton 
            label={t('onboarding.start')}
            onPress={() => navigation.navigate('RatibiRegister')}
            style={styles.actionButton}
          />
          <PremiumButton 
            label={t('auth.login')}
            variant="secondary"
            onPress={() => navigation.navigate('RatibiAuth')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: Theme.spacing.xl,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: Theme.spacing.xl,
  },
  vaultIllustration: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.xxl,
  },
  logoVault: {
    width: 140,
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Theme.borderRadius.xl,
  },
  miniVault: {
    position: 'absolute',
    borderRadius: Theme.borderRadius.lg,
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pos1: {
    top: 10,
    right: 0,
  },
  pos2: {
    bottom: 20,
    left: -10,
  },
  title: {
    marginBottom: Theme.spacing.md,
  },
  description: {
    marginBottom: Theme.spacing.xl,
    paddingHorizontal: Theme.spacing.sm,
  },
  footer: {
    paddingBottom: Theme.spacing.xl,
    gap: Theme.spacing.md,
  },
  actionButton: {
    marginBottom: Theme.spacing.sm,
  }
});
