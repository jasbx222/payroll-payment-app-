import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ChevronRight, ChevronLeft, Fingerprint, CreditCard } from 'lucide-react-native';
import { Theme } from '@/constants/theme';
import { VaultCard } from '@/components/ui/VaultCard';
import { Typography } from '@/components/ui/Typography';
import { PremiumButton } from '@/components/ui/PremiumButton';
import { PrecisionInput } from '@/components/ui/PrecisionInput';
import { useTranslation } from 'react-i18next';
import useMutationData from '@/hooks/useMutationData';
import { ratibiApi } from '@/api/ratibi';

export default function RegisterScreen({ navigation }: any) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  // Animations
  const progressAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: (step + 1) / 4,
      duration: 300,
      useNativeDriver: false,
    }).start();

    if (step === 3) {
      startPulse();
    }
  }, [step]);

  const startPulse = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const companyMutation = useMutationData({
    serviceFN: (data: any) => ratibiApi.addCompany(data),
    key: 'user_companies',
  });

  const cardMutation = useMutationData({
    serviceFN: (data: any) => ratibiApi.addCard(data),
    key: 'cards_list',
  });

  const nextStep = async () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Finalize setup
      try {
        if (formData.name) {
          await ratibiApi.updateMe({ name: formData.name });
        }
        await companyMutation.mutateAsync({ name: formData.companyName });
        await cardMutation.mutateAsync({
          number: formData.cardNumber,
          expiry: formData.expiry,
          cvv: formData.cvv,
          is_primary: true
        });
        navigation.replace('RatibiMainTabs');
      } catch (error) {
        console.error('Setup error:', error);
      }
    }
  };

  const prevStep = () => {
    if (step > 0) {
      setStep(step - 1);
    } else {
      navigation.goBack();
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <View style={styles.stepContainer}>
            <Typography variant="displayLg" color={Theme.colors.primary} style={styles.stepTitle}>
              {t('register.step_0')}
            </Typography>
            <Typography variant="bodyLg" color={Theme.colors.onSurfaceVariant} style={styles.stepSubtitle}>
              {t('register.step_0_sub')}
            </Typography>

            <VaultCard padding="xl" variant="highest" style={styles.formCard}>
              <PrecisionInput
                label={t('register.directorName')}
                placeholder={t('common.user')}
                value={formData.name}
                onChangeText={(text: string) => setFormData({ ...formData, name: text })}
              />

              <PrecisionInput
                label={t('register.companyName')}
                placeholder={t('common.company')}
                value={formData.companyName}
                onChangeText={(text: string) => setFormData({ ...formData, companyName: text })}
              />
            </VaultCard>
          </View>
        );
      case 1:
        return (
          <View style={styles.stepContainer}>
            <Typography variant="displayLg" color={Theme.colors.primary} style={styles.stepTitle}>
              {t('register.step_1')}
            </Typography>
            <Typography variant="bodyLg" color={Theme.colors.onSurfaceVariant} style={styles.stepSubtitle}>
              {t('register.step_1_sub')}
            </Typography>

            <VaultCard padding="xl" variant="highest" style={styles.formCard}>
              <View style={styles.cardPreviewVault}>
                <View style={styles.cardGlass}>
                  <CreditCard size={32} color="#FFF" />
                  <Typography variant="titleLg" color="#FFF" align="center" style={styles.cardNumberDisplay}>
                    {formData.cardNumber ? formData.cardNumber.replace(/(.{4})/g, '$1 ') : '•••• •••• •••• ••••'}
                  </Typography>
                  <View style={[styles.row, { justifyContent: 'space-between' }]}>
                    <Typography variant="labelSm" color="rgba(255,255,255,0.7)">
                      {formData.name || 'HOLDER NAME'}
                    </Typography>
                    <Typography variant="labelSm" color="rgba(255,255,255,0.7)">
                      {formData.expiry || 'MM/YY'}
                    </Typography>
                  </View>
                </View>
              </View>

              <PrecisionInput
                label={t('register.cardNumber')}
                placeholder="0000 0000 0000 0000"
                value={formData.cardNumber}
                onChangeText={(text: string) => setFormData({ ...formData, cardNumber: text })}
                keyboardType="numeric"
                maxLength={16}
              />

              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <PrecisionInput
                    label={t('register.expiry')}
                    placeholder="MM/YY"
                    value={formData.expiry}
                    onChangeText={(text: string) => setFormData({ ...formData, expiry: text })}
                    maxLength={5}
                  />
                </View>
                <View style={{ width: Theme.spacing.md }} />
                <View style={{ flex: 1 }}>
                  <PrecisionInput
                    label={t('register.cvv')}
                    placeholder="***"
                    keyboardType="numeric"
                    maxLength={3}
                    secureTextEntry
                    value={formData.cvv}
                    onChangeText={(text: string) => setFormData({ ...formData, cvv: text })}
                  />
                </View>
              </View>
            </VaultCard>
          </View>
        );
      case 2:
        return (
          <View style={styles.stepContainer}>
            <Typography variant="displayLg" color={Theme.colors.primary} style={styles.stepTitle}>
              {t('register.step_2')}
            </Typography>
            <Typography variant="bodyLg" color={Theme.colors.onSurfaceVariant} style={styles.stepSubtitle}>
              {t('register.step_2_sub')}
            </Typography>

            <VaultCard padding="lg" variant="highest" style={styles.reviewVault}>
              <View style={styles.reviewItem}>
                <Typography variant="labelSm" color={Theme.colors.onSurfaceVariant}>{t('register.accountManager')}</Typography>
                <Typography variant="headlineSm" color={Theme.colors.onSurface}>{formData.name || '-'}</Typography>
              </View>
              <View style={styles.spacer} />
              
              <View style={styles.reviewItem}>
                <Typography variant="labelSm" color={Theme.colors.onSurfaceVariant}>{t('register.companyName')}</Typography>
                <Typography variant="headlineSm" color={Theme.colors.onSurface}>{formData.companyName || '-'}</Typography>
              </View>
              <View style={styles.spacer} />
              
              <View style={styles.reviewItem}>
                <Typography variant="labelSm" color={Theme.colors.onSurfaceVariant}>{t('register.linkedCard')}</Typography>
                <Typography variant="headlineSm" color={Theme.colors.onSurface}>
                  {t('register.linked')} (•••• {formData.cardNumber?.slice(-4) || '0000'})
                </Typography>
              </View>
            </VaultCard>
          </View>
        );
      case 3:
        return (
          <View style={[styles.stepContainer, { alignItems: 'center' }]}>
            <Typography variant="displayLg" color={Theme.colors.primary} style={styles.stepTitle}>
              {t('register.step_3')}
            </Typography>
            <Typography variant="bodyLg" color={Theme.colors.onSurfaceVariant} style={styles.stepSubtitle}>
              {t('register.step_3_sub')}
            </Typography>

            <View style={styles.fingerprintVault}>
              <Animated.View
                style={[
                  styles.pulseRing,
                  { transform: [{ scale: pulseAnim }], opacity: pulseAnim.interpolate({ inputRange: [1, 1.1], outputRange: [0.2, 0] }) },
                ]}
              />
              <VaultCard variant="highest" padding="xl" style={styles.fingerprintCore}>
                <Fingerprint size={60} color={Theme.colors.primary} />
              </VaultCard>
            </View>

            <TouchableOpacity style={styles.secondaryAction} onPress={nextStep}>
              <Typography variant="titleSm" color={Theme.colors.primary} style={{ textDecorationLine: 'underline' }}>
                {t('register.activateLater')}
              </Typography>
            </TouchableOpacity>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.vaultHeader}>
          <TouchableOpacity onPress={prevStep} style={styles.backBtn}>
            {isRTL ? <ChevronRight size={22} color={Theme.colors.primary} /> : <ChevronLeft size={22} color={Theme.colors.primary} />}
          </TouchableOpacity>
          <View style={[styles.progressVault, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
            <Animated.View
              style={[
                styles.progressFill,
                {
                  width: progressAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0%', '100%'],
                  }),
                },
              ]}
            />
          </View>
          <Typography variant="labelSm" color={Theme.colors.onSurfaceVariant}>
            {step + 1} / 4
          </Typography>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {renderStep()}
        </ScrollView>

        <View style={styles.footer}>
          <PremiumButton
            label={step === 3 ? t('register.finish') : t('register.continue')}
            onPress={nextStep}
          />
        </View>
      </KeyboardAvoidingView>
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
  },
  vaultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 40,
    paddingHorizontal: Theme.spacing.lg,
    paddingBottom: Theme.spacing.lg,
    backgroundColor: Theme.colors.background,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: Theme.colors.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressVault: {
    flex: 1,
    height: 6,
    backgroundColor: Theme.colors.surfaceContainerLow,
    borderRadius: 3,
    marginHorizontal: Theme.spacing.md,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Theme.colors.primary,
    borderRadius: 3,
  },
  scrollContent: {
    flexGrow: 1,
    padding: Theme.spacing.xl,
  },
  stepContainer: {
    flex: 1,
  },
  stepTitle: {
    marginBottom: Theme.spacing.sm,
  },
  stepSubtitle: {
    marginBottom: Theme.spacing.xl,
  },
  formCard: {
    marginBottom: Theme.spacing.md,
  },
  row: {
    flexDirection: 'row',
  },
  cardPreviewVault: {
    height: 180,
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.borderRadius.xl,
    marginBottom: Theme.spacing.xl,
    overflow: 'hidden',
  },
  cardGlass: {
    flex: 1,
    padding: Theme.spacing.xl,
    justifyContent: 'space-between',
  },
  cardNumberDisplay: {
    letterSpacing: 2,
    marginTop: Theme.spacing.md,
  },
  reviewVault: {
    marginTop: Theme.spacing.md,
  },
  reviewItem: {
    paddingVertical: Theme.spacing.md,
  },
  spacer: {
    height: Theme.spacing.lg,
  },
  fingerprintVault: {
    marginTop: 60,
    width: 180,
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pulseRing: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: Theme.colors.primary,
  },
  fingerprintCore: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryAction: {
    marginTop: 40,
    padding: Theme.spacing.sm,
  },
  footer: {
    padding: Theme.spacing.xl,
    paddingBottom: 40,
    backgroundColor: Theme.colors.background,
  },
});
