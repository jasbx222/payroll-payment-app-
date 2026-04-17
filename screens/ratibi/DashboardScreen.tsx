import {
  AlertCircle,
  Banknote,
  Bell,
  Clock,
  Menu,
  Plus,
  TrendingUp,
  Users,
} from 'lucide-react-native';
import React, { useCallback, useState } from 'react';
import {
  Dimensions,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { Theme } from '@/constants/theme';
import { VaultCard } from '@/components/ui/VaultCard';
import { Typography } from '@/components/ui/Typography';
import { useTranslation } from 'react-i18next';
import useQueryData from '@/hooks/useQueryData';
import { ratibiApi } from '@/api/ratibi';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

export default function DashboardScreen({ navigation }: any) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  
  const [user, setUser] = useState<any>(null);
  
  React.useEffect(() => {
    AsyncStorage.getItem('user').then(u => {
      if (u) setUser(JSON.parse(u));
    });
  }, []);

  const { data: stats, isLoading, refetch } = useQueryData({
    key: 'dashboard_stats',
    serviceFN: () => ratibiApi.getStats(),
  });

  const QUICK_STATS = [
    { 
      id: '1', 
      title: t('dashboard.stats.total_employees'), 
      value: stats?.total_employees?.toString() || '0', 
      icon: Users, 
      color: Theme.colors.primary, 
      bg: Theme.colors.surfaceContainerHighest 
    },
    { 
      id: '2', 
      title: t('dashboard.stats.monthly_salaries'), 
      value: stats?.monthly_salaries?.toLocaleString() || '0', 
      icon: Banknote, 
      color: Theme.colors.secondary, 
      bg: 'rgba(52, 211, 153, 0.1)' 
    },
    { 
      id: '3', 
      title: t('dashboard.stats.todays_payments'), 
      value: stats?.todays_payments?.toString() || '0', 
      icon: Clock, 
      color: '#F59E0B', 
      bg: '#FFFBEB' 
    },
    { 
      id: '4', 
      title: t('dashboard.stats.failed_operations'), 
      value: stats?.failed_operations?.toString() || '0', 
      icon: AlertCircle, 
      color: Theme.colors.error, 
      bg: '#FEF2F2' 
    },
  ];

  const BREADCRUMB_STEPS = [
    { label: t('dashboard.breadcrumb.draft'), status: 'completed' },
    { label: t('dashboard.breadcrumb.audit'), status: 'completed' },
    { label: t('dashboard.breadcrumb.fund'), status: 'active' },
    { label: t('dashboard.breadcrumb.pay'), status: 'pending' },
  ];

  const onRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  return (
    <View style={styles.container}>
      {/* Vault Header */}
      <View style={[styles.vaultHeader, { borderBottomLeftRadius: Theme.borderRadius.xl, borderBottomRightRadius: Theme.borderRadius.xl }]}>
        <View style={[styles.headerTop, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <View style={[isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }, { gap: 8 }]}>
            <Pressable style={styles.headerIconBtn} onPress={() => navigation.openDrawer()}>
              <Menu size={22} color={Theme.colors.onPrimary} />
            </Pressable>
            <Pressable style={styles.headerIconBtn} onPress={() => navigation.navigate('RatibiNotifications')}>
              <Bell size={22} color={Theme.colors.onPrimary} />
              <View style={styles.activeDot} />
            </Pressable>
          </View>
          <View style={[styles.headerTitleBox, isRTL ? { alignItems: 'flex-end' } : { alignItems: 'flex-start' }]}>
            <Typography variant="titleLg" color={Theme.colors.onPrimary}>
              {t('dashboard.greeting_name', { name: user?.name || t('common.user') })}
            </Typography>
            <Typography variant="labelSm" color="rgba(255,255,255,0.7)" style={{ marginTop: 2 }}>
              {t('dashboard.greeting_role', { 
                role: user?.role || t('common.admin'), 
                company: user?.companies?.[0]?.name || t('common.company') 
              })}
            </Typography>
          </View>
          <Pressable style={styles.avatarBox} onPress={() => navigation.navigate('RatibiSettings')}>
             <View style={styles.avatarInner}>
                <Users size={20} color={Theme.colors.primary} />
             </View>
          </Pressable>
        </View>

        {/* Transaction Breadcrumb - Glassmorphic pills */}
        <View style={[styles.breadcrumbContainer, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          {BREADCRUMB_STEPS.map((step, index) => (
            <View key={index} style={[
              styles.breadcrumbPill,
              step.status === 'active' && styles.breadcrumbActive,
              step.status === 'completed' && styles.breadcrumbCompleted
            ]}>
              <Typography 
                variant="labelSm" 
                color={step.status === 'pending' ? 'rgba(255,255,255,0.4)' : '#FFFFFF'} 
                style={{ fontWeight: '700' }}
              >
                {step.label}
              </Typography>
            </View>
          ))}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={onRefresh} tintColor={Theme.colors.primary} />}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Tonal Alert Section - No lines */}
        <View style={[styles.tonalAlert, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <View style={[styles.alertIconBox, isRTL ? { marginLeft: Theme.spacing.md } : { marginRight: Theme.spacing.md }]}>
            <AlertCircle color={Theme.colors.error} size={22} />
          </View>
          <View style={[styles.alertContent, isRTL ? { alignItems: 'flex-end' } : { alignItems: 'flex-start' }]}>
            <Typography variant="titleSm" color={Theme.colors.error}>{t('dashboard.alert_title')}</Typography>
            <Typography variant="labelSm" color={Theme.colors.error} align={isRTL ? 'right' : 'left'} style={{ marginTop: 2, opacity: 0.8 }}>
              {t('dashboard.alert_desc', { employee: stats?.latest_failed_employee || t('common.employee') })}
            </Typography>
          </View>
          <Pressable style={[styles.alertBtn, isRTL ? { marginRight: Theme.spacing.sm } : { marginLeft: Theme.spacing.sm }]}>
            <Typography variant="labelSm" color={Theme.colors.error} style={{ fontWeight: '800' }}>
              {t('dashboard.alert_btn')}
            </Typography>
          </Pressable>
        </View>

        {/* Info Grid - Architectural stacking */}
        <View style={[styles.statsGrid, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          {QUICK_STATS.map((item) => (
            <VaultCard key={item.id} variant="highest" style={[styles.statBox, isRTL ? { alignItems: 'flex-end' } : { alignItems: 'flex-start' }]}>
              <View style={[styles.statIconCircle, { backgroundColor: item.bg }]}>
                <item.icon size={20} color={item.color} />
              </View>
              <Typography variant="headlineSm" color={Theme.colors.onSurface}>{item.value}</Typography>
              <Typography variant="labelSm" color={Theme.colors.onSurfaceVariant} style={{ marginTop: 4 }}>
                {item.title}
              </Typography>
            </VaultCard>
          ))}
        </View>

        {/* Action Blocks - Layered focus */}
        <View style={[styles.sectionHeader, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <Typography variant="titleLg" color={Theme.colors.primary}>{t('dashboard.quick_access')}</Typography>
        </View>
        <View style={[styles.actionGrid, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <VaultCard variant="lowest" style={styles.primaryAction} as={Pressable} onPress={() => navigation.navigate('RatibiAddEmployee')}>
            <View style={styles.actionIconBox}><Plus size={24} color={Theme.colors.primary} /></View>
            <Typography variant="labelSm" color={Theme.colors.onSurface} style={{ fontWeight: '800' }}>{t('dashboard.quick.new_employee')}</Typography>
          </VaultCard>
          <VaultCard variant="lowest" style={styles.primaryAction} as={Pressable} onPress={() => navigation.navigate('RatibiEarlyPayment')}>
            <View style={styles.actionIconBox}><TrendingUp size={24} color={Theme.colors.secondary} /></View>
            <Typography variant="labelSm" color={Theme.colors.onSurface} style={{ fontWeight: '800' }}>{t('dashboard.quick.early_payment')}</Typography>
          </VaultCard>
          <VaultCard variant="lowest" style={styles.primaryAction} as={Pressable} onPress={() => navigation.navigate('RatibiTransactions')}>
            <View style={styles.actionIconBox}><Banknote size={24} color="#7C3AED" /></View>
            <Typography variant="labelSm" color={Theme.colors.onSurface} style={{ fontWeight: '800' }}>{t('dashboard.quick.transfers')}</Typography>
          </VaultCard>
        </View>

        {/* Recent Analytics - Surface over Layer */}
        <View style={[styles.sectionHeader, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <Typography variant="titleLg" color={Theme.colors.primary}>{t('dashboard.weekly_payroll')}</Typography>
          <Pressable><Typography variant="labelSm" color={Theme.colors.secondary} style={{ fontWeight: '700' }}>{t('dashboard.details')}</Typography></Pressable>
        </View>
        <VaultCard variant="highest" style={styles.chartContainer}>
           <View style={[styles.chartBars, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
              {(stats?.weekly_payroll || [0, 0, 0, 0, 0, 0, 0]).map((amount: number, i: number) => {
                 // Calculate height based on max value in weekly_payroll
                 const max = Math.max(...(stats?.weekly_payroll || [1]), 1000);
                 const h = Math.max((amount / max) * 100, 5); // min 5% height

                 return (
                   <View key={i} style={styles.barCol}>
                     <View style={[styles.barFill, { height: h, backgroundColor: i === 6 ? Theme.colors.secondary : Theme.colors.surfaceContainerLow }]} />
                     <Typography variant="labelSm" color={Theme.colors.onSurfaceVariant} style={{ marginTop: 10 }}>
                       {(t('dashboard.days', { returnObjects: true }) as string[])[i]}
                     </Typography>
                   </View>
                 );
              })}
           </View>
        </VaultCard>

        <View style={styles.footerSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  vaultHeader: {
    backgroundColor: Theme.colors.primary,
    paddingTop: 60,
    paddingBottom: Theme.spacing.xl,
    paddingHorizontal: Theme.spacing.lg,
  },
  headerTop: {
    alignItems: 'center',
    marginBottom: Theme.spacing.xl,
  },
  headerIconBtn: {
    width: 44,
    height: 44,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleBox: {
    flex: 1,
    marginHorizontal: Theme.spacing.md,
  },
  avatarBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 2,
  },
  avatarInner: {
    flex: 1,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeDot: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Theme.colors.secondary,
    borderWidth: 2,
    borderColor: Theme.colors.primary,
  },
  breadcrumbContainer: {
    justifyContent: 'space-between',
    paddingTop: Theme.spacing.md,
  },
  breadcrumbPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Theme.borderRadius.full,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  breadcrumbActive: {
    backgroundColor: Theme.colors.secondary,
  },
  breadcrumbCompleted: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  tonalAlert: {
    margin: Theme.spacing.lg,
    padding: Theme.spacing.md,
    borderRadius: Theme.borderRadius.xl,
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
  },
  alertIconBox: {
    width: 40,
    height: 40,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertContent: {
    flex: 1,
  },
  alertBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: Theme.borderRadius.sm,
  },
  statsGrid: {
    flexWrap: 'wrap',
    paddingHorizontal: Theme.spacing.sm,
    justifyContent: 'center',
  },
  statBox: {
    width: (width - 64) / 2,
    padding: Theme.spacing.lg,
    margin: Theme.spacing.xs,
  },
  statIconCircle: {
    width: 44,
    height: 44,
    borderRadius: Theme.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  sectionHeader: {
    justifyContent: 'space-between',
    paddingHorizontal: Theme.spacing.lg,
    marginTop: Theme.spacing.xl,
    marginBottom: Theme.spacing.md,
  },
  actionGrid: {
    paddingHorizontal: Theme.spacing.lg,
    gap: Theme.spacing.md,
  },
  primaryAction: {
    flex: 1,
    padding: Theme.spacing.md,
    alignItems: 'center',
  },
  actionIconBox: {
    width: 52,
    height: 52,
    borderRadius: Theme.borderRadius.lg,
    backgroundColor: Theme.colors.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
  },
  chartContainer: {
    marginHorizontal: Theme.spacing.lg,
    padding: Theme.spacing.lg,
  },
  chartBars: {
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
    marginTop: Theme.spacing.md,
  },
  barCol: {
    alignItems: 'center',
  },
  barFill: {
    width: 32,
    borderRadius: Theme.borderRadius.sm,
  },
  footerSpacing: {
    height: 60,
  },
});
