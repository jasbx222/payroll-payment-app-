import React from 'react';
import { View, Pressable, ScrollView, StyleSheet } from 'react-native';
import { ChevronLeft, ChevronRight, CreditCard, PieChart, Bell, ShieldCheck, HeadphonesIcon, LogOut, Building2, Menu } from 'lucide-react-native';
import { Theme } from '@/constants/theme';
import { VaultCard } from '@/components/ui/VaultCard';
import { Typography } from '@/components/ui/Typography';
import { useTranslation } from 'react-i18next';
import useQueryData from '@/hooks/useQueryData';
import { ratibiApi } from '@/api/ratibi';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen({ navigation }: any) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const { data: user, isLoading } = useQueryData<any>({
    key: 'current_user',
    serviceFN: () => ratibiApi.getMe(),
  });

  const company = user?.companies?.[0];

  const handleLogout = async () => {
    try {
      await ratibiApi.logout();
      await AsyncStorage.removeItem('access_token');
      navigation.replace('RatibiSplash');
    } catch (e) {
      await AsyncStorage.removeItem('access_token');
      navigation.replace('RatibiSplash');
    }
  };

  const SettingItem = ({ title, icon: Icon, color = Theme.colors.primary, onPress }: any) => (
    <Pressable 
      style={({ pressed }) => [styles.item, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }, pressed && styles.itemPressed]} 
      onPress={onPress}
    >
      <View style={[styles.itemRight, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
        <View style={[styles.itemIconBox, isRTL ? { marginLeft: 16 } : { marginRight: 16 }]}>
          <Icon size={20} color={color} />
        </View>
        <Typography variant="titleSm" color={color === Theme.colors.error ? color : Theme.colors.onSurface} style={{ fontWeight: '700' }}>
          {title}
        </Typography>
      </View>
      {isRTL ? <ChevronLeft size={18} color={Theme.colors.onSurfaceVariant} /> : <ChevronRight size={18} color={Theme.colors.onSurfaceVariant} />}
    </Pressable>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Vault Header */}
      <View style={[styles.header, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
        <Pressable onPress={() => navigation.openDrawer()} style={styles.menuBtn}>
          <Menu size={24} color={Theme.colors.primary} />
        </Pressable>
        <Typography variant="headlineLg" color={Theme.colors.primary} align="center" style={{ fontWeight: '800', flex: 1 }}>
          {t('settings.title')}
        </Typography>
      </View>

      {/* Profile Vault Card */}
      <VaultCard variant="lowest" style={styles.profileVault}>
        <View style={[styles.profileHero, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
           <View style={[styles.avatarVault, isRTL ? { marginLeft: Theme.spacing.md } : { marginRight: Theme.spacing.md }]}>
              <Building2 size={32} color={Theme.colors.primary} />
           </View>
           <View style={[styles.profileTexts, isRTL ? { alignItems: 'flex-end' } : { alignItems: 'flex-start' }]}>
              <Typography variant="titleLg" color={Theme.colors.onSurface}>{company?.name || t('common.company')}</Typography>
              <Typography variant="labelSm" color={Theme.colors.onSurfaceVariant} style={{ marginTop: 2 }}>
                {t('settings.accountId', { id: company?.id || '0000' })}
              </Typography>
           </View>
        </View>
        <Pressable style={({ pressed }) => [styles.editBtn, pressed && styles.editBtnPressed]}>
          <Typography variant="labelSm" color={Theme.colors.onPrimary} style={{ fontWeight: '800' }}>
            {t('settings.edit')}
          </Typography>
        </Pressable>
      </VaultCard>

      {/* Finance Management Section */}
      <View style={styles.section}>
        <Typography variant="labelSm" color={Theme.colors.onSurfaceVariant} style={[styles.sectionTitle, isRTL ? { textAlign: 'right' } : { textAlign: 'left' }]}>
          {t('settings.operations_title')}
        </Typography>
        <VaultCard variant="lowest" style={styles.cardVault}>
          <SettingItem 
            title={t('settings.linked_cards')} 
            icon={CreditCard} 
            onPress={() => navigation.navigate('RatibiLinkedCards')} 
          />
          <View style={styles.tonalDivider} />
          <SettingItem 
            title={t('settings.reports')} 
            icon={PieChart} 
            onPress={() => navigation.navigate('RatibiReports')} 
          />
        </VaultCard>
      </View>

      {/* General Section */}
      <View style={styles.section}>
        <Typography variant="labelSm" color={Theme.colors.onSurfaceVariant} style={[styles.sectionTitle, isRTL ? { textAlign: 'right' } : { textAlign: 'left' }]}>
          {t('settings.security_title')}
        </Typography>
        <VaultCard variant="lowest" style={styles.cardVault}>
          <SettingItem title={t('settings.notifications')} icon={Bell} onPress={() => navigation.navigate('RatibiNotifications')} />
          <View style={styles.tonalDivider} />
          <SettingItem title={t('settings.face_id')} icon={ShieldCheck} />
          <View style={styles.tonalDivider} />
          <SettingItem title={t('settings.support')} icon={HeadphonesIcon} />
        </VaultCard>
      </View>

      {/* Auth Section */}
      <View style={[styles.section, { marginBottom: 60 }]}>
        <VaultCard variant="lowest" style={styles.cardVault}>
          <SettingItem 
            title={t('settings.logout')} 
            icon={LogOut} 
            color={Theme.colors.error} 
            onPress={handleLogout} 
          />
        </VaultCard>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: Theme.spacing.lg,
    paddingBottom: Theme.spacing.md,
    alignItems: 'center',
    backgroundColor: Theme.colors.surface,
  },
  menuBtn: {
    width: 44,
    height: 44,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: Theme.colors.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileVault: {
    margin: Theme.spacing.lg,
    padding: Theme.spacing.xl,
    alignItems: 'center',
  },
  profileHero: {
    alignItems: 'center',
    width: '100%',
    marginBottom: Theme.spacing.xl,
  },
  avatarVault: {
    width: 64,
    height: 64,
    borderRadius: Theme.borderRadius.xl,
    backgroundColor: Theme.colors.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileTexts: {
    flex: 1,
  },
  editBtn: {
    width: '100%',
    height: 44,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: Theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editBtnPressed: {
    opacity: 0.9,
  },
  section: {
    paddingHorizontal: Theme.spacing.lg,
    marginBottom: Theme.spacing.xl,
  },
  sectionTitle: {
    fontWeight: '800',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cardVault: {
    padding: 4,
  },
  item: {
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: Theme.borderRadius.lg,
  },
  itemPressed: {
    backgroundColor: Theme.colors.surfaceContainerLow,
  },
  itemRight: {
    alignItems: 'center',
  },
  itemIconBox: {
    width: 40,
    height: 40,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: Theme.colors.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tonalDivider: {
    height: 1,
    backgroundColor: 'rgba(11, 25, 44, 0.03)',
    marginHorizontal: 16,
  },
});
