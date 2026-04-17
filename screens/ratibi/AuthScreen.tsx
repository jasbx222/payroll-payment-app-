import React, { useState } from 'react';
import { View, KeyboardAvoidingView, Platform, Pressable, SafeAreaView, StyleSheet, Alert } from 'react-native';
import { ShieldCheck, Fingerprint } from 'lucide-react-native';
import { Theme } from '@/constants/theme';
import { VaultCard } from '@/components/ui/VaultCard';
import { Typography } from '@/components/ui/Typography';
import { PremiumButton } from '@/components/ui/PremiumButton';
import { PrecisionInput } from '@/components/ui/PrecisionInput';
import { useTranslation } from 'react-i18next';
import useMutationData from '@/hooks/useMutationData';
import { ratibiApi } from '@/api/ratibi';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AuthScreen({ navigation }: any) {
  const { t } = useTranslation();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  const sendOtpMutation = useMutationData({
    serviceFN: (phone: string) => ratibiApi.sendOtp(phone),
    key: 'otp_send',
    onSuccess: (data: any) => {
      setStep(2);
      if (data.simulated_code) {
        // Just for development
        console.log('Dev code:', data.simulated_code);
      }
    }
  });

  const verifyOtpMutation = useMutationData({
    serviceFN: (data: any) => ratibiApi.verifyOtp(data),
    key: 'otp_verify',
    onSuccess: async (data: any) => {
      if (data.access_token) {
        await AsyncStorage.setItem('token', data.access_token);
        if (data.user) {
          await AsyncStorage.setItem('user', JSON.stringify(data.user));
          
          // If user has no companies, redirect to registration flow
          if (!data.user.companies || data.user.companies.length === 0) {
            navigation.replace('RatibiRegister');
          } else {
            navigation.replace('RatibiMainTabs');
          }
        } else {
          navigation.replace('RatibiMainTabs');
        }
      }
    }
  });

  const handleNext = () => {
    if (step === 1 && phoneNumber.length > 8) {
      sendOtpMutation.mutate(phoneNumber);
    } else if (step === 2 && otp.length === 4) {
      verifyOtpMutation.mutate({ phone: phoneNumber, code: otp });
    }
  };

  const isBtnDisabled = (step === 1 && phoneNumber.length < 9) || (step === 2 && otp.length < 4);

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={styles.container}
      >
        <View style={styles.vaultHeader}>
          <VaultCard elevated padding="xl" variant="highest" style={styles.logoVault}>
             <ShieldCheck size={40} color={Theme.colors.primary} strokeWidth={2} />
          </VaultCard>
          <Typography variant="displayLg" color={Theme.colors.primary} align="center" style={styles.title}>
            {step === 1 ? t('auth.login') : t('auth.securityCode')}
          </Typography>
          <Typography variant="bodyLg" color={Theme.colors.onSurfaceVariant} align="center" style={styles.subtitle}>
            {step === 1 ? t('auth.loginSubtitle') : `${t('auth.otpSubtitle')} ${phoneNumber}`}
          </Typography>
        </View>

        <VaultCard elevated padding="xl" variant="highest" style={styles.formVault}>
          {step === 1 ? (
            <PrecisionInput
              label={t('auth.mobileNumber')}
              placeholder={t('auth.mobilePlaceholder')}
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              onFocus={() => setFocusedInput('phone')}
              onBlur={() => setFocusedInput(null)}
              maxLength={15}
              // Ideally pass leftIcon but it's part of primitive, or we can wrap it if complex
              // We'll leave it as standard precision input for now or customize later if needed
            />
          ) : (
             <PrecisionInput
              label={t('auth.otp')}
              placeholder={t('auth.otpPlaceholder')}
              keyboardType="number-pad"
              value={otp}
              onChangeText={setOtp}
              onFocus={() => setFocusedInput('otp')}
              onBlur={() => setFocusedInput(null)}
              maxLength={4}
              secureTextEntry
            />
          )}

          <PremiumButton 
            label={step === 1 ? t('auth.continue') : t('auth.enterWallet')}
            onPress={handleNext}
            disabled={isBtnDisabled}
            style={styles.actionButton}
          />

          <View style={styles.subActions}>
            {step === 2 ? (
              <Pressable onPress={() => setStep(1)} style={styles.linkBtn}>
                <Typography variant="titleSm" color={Theme.colors.primary}>
                  {t('auth.changePhone')}
                </Typography>
              </Pressable>
            ) : (
              <Pressable style={styles.biometricBtn}>
                 <Fingerprint size={20} color={Theme.colors.primary} />
                 <Typography variant="titleSm" color={Theme.colors.primary}>
                   {t('auth.fingerprint')}
                 </Typography>
              </Pressable>
            )}
          </View>
        </VaultCard>

        <View style={styles.footer}>
           <Typography variant="labelSm" color={Theme.colors.onSurfaceVariant} align="center" style={styles.footerText}>
             {t('auth.terms')}
           </Typography>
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
    paddingHorizontal: Theme.spacing.xl,
  },
  vaultHeader: {
    alignItems: 'center',
    paddingTop: 80,
    marginBottom: Theme.spacing.xxl,
  },
  logoVault: {
    width: 80,
    height: 80,
    borderRadius: Theme.borderRadius.xl,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.xl,
  },
  title: {
    marginBottom: Theme.spacing.sm,
  },
  subtitle: {
    paddingHorizontal: Theme.spacing.md,
  },
  formVault: {
    padding: Theme.spacing.xl,
  },
  actionButton: {
    marginTop: Theme.spacing.md,
  },
  subActions: {
    marginTop: Theme.spacing.lg,
    alignItems: 'center',
  },
  linkBtn: {
    padding: Theme.spacing.sm,
  },
  biometricBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.sm,
    padding: Theme.spacing.sm,
  },
  footer: {
     marginTop: 'auto',
     marginBottom: Theme.spacing.xl,
     paddingHorizontal: Theme.spacing.lg,
  },
  footerText: {
     lineHeight: 18,
  },
});
