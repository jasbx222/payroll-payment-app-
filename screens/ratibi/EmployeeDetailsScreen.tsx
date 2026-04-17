import { ratibiApi } from '@/api/ratibi';
import useMutationData from '@/hooks/useMutationData';
import useQueryData from '@/hooks/useQueryData';
import {
  ArrowRight,
  Banknote,
  Calendar,
  CheckCircle2,
  ChevronRight,
  MoreVertical,
  Pause,
  Play,
  ShieldAlert,
  Trash2,
  Users
} from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  Animated,
  Easing,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  I18nManager
} from 'react-native';
import { COLORS, FONTS, ROUNDING, SHADOWS, SPACING } from '../../constants/theme';

export default function EmployeeDetailsScreen({ navigation, route }: any) {
  const { id } = route.params;
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  // Data Fetching
  const { data: employee, isLoading, refetch } = useQueryData<any>({
    key: `employee_details_${id}`,
    serviceFN: () => ratibiApi.getEmployee(id),
  });

  // UI States
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState({ text: '', type: 'success' });

  // Modal States
  const [activeModal, setActiveModal] = useState<'None' | 'Pay' | 'Pause' | 'Delete'>('None');
  const [isProcessing, setIsProcessing] = useState(false);

  // Mutations
  const payMutation = useMutationData({
    serviceFN: () => ratibiApi.payEmployee(id),
    key: `employee_details_${id}`,
    onSuccess: () => {
      closeSheet();
      displayToast(t('details.success_pay'), 'success');
      refetch();
    }
  });

  const toggleStatusMutation = useMutationData({
    serviceFN: () => employee.status === 'active' ? ratibiApi.stopSalary(id) : ratibiApi.resumeSalary(id),
    key: `employee_details_${id}`,
    onSuccess: () => {
      closeSheet();
      const msg = employee.status === 'active' ? t('details.success_pause') : t('details.success_resume');
      displayToast(msg, employee.status === 'active' ? 'warning' : 'success');
      refetch();
    }
  });

  const deleteMutation = useMutationData({
    serviceFN: () => ratibiApi.deleteEmployee(id),
    key: 'employees_list',
    onSuccess: () => {
      closeSheet();
      displayToast(t('details.success_delete'), 'success');
      setTimeout(() => navigation.goBack(), 1500);
    }
  });

  // Animations
  const toastAnim = useRef(new Animated.Value(-100)).current;
  const slideAnim = useRef(new Animated.Value(500)).current;

  // Helpers
  const displayToast = (msg: string, type: 'success' | 'error' | 'warning' = 'success') => {
    setToastMessage({ text: msg, type });
    setShowToast(true);
    Animated.spring(toastAnim, { toValue: 50, useNativeDriver: true }).start();

    setTimeout(() => {
      Animated.timing(toastAnim, { toValue: -100, duration: 300, useNativeDriver: true }).start(() => {
        setShowToast(false);
      });
    }, 3000);
  };

  const openSheet = (type: 'Pay' | 'Pause' | 'Delete') => {
    setActiveModal(type);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      easing: Easing.out(Easing.poly(4)),
      useNativeDriver: true,
    }).start();
  };

  const closeSheet = () => {
    Animated.timing(slideAnim, {
      toValue: 500,
      duration: 250,
      useNativeDriver: true,
    }).start(() => setActiveModal('None'));
  };

  // Actions
  const handlePayNow = () => {
    payMutation.mutate('');
  };

  const handleToggleStatus = () => {
    toggleStatusMutation.mutate('');
  };

  const handleDelete = () => {
    deleteMutation.mutate('');
  };

  if (isLoading || !employee) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Toast Overlay */}
      {showToast && (
        <Animated.View style={[
          styles.toast,
          { transform: [{ translateY: toastAnim }] },
          toastMessage.type === 'success' ? styles.toastSuccess : styles.toastWarning
        ]}>
          {toastMessage.type === 'success' ? <CheckCircle2 color="#FFF" size={20} /> : <ShieldAlert color="#FFF" size={20} />}
          <Text style={[styles.toastText, { textAlign: isRTL ? 'right' : 'left' }]}>{toastMessage.text}</Text>
        </Animated.View>
      )}

      {/* Vault Header */}
      <View style={[styles.header, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
        <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
          {isRTL ? <ArrowRight size={22} color={COLORS.primary} /> : <ArrowRight size={22} color={COLORS.primary} style={{ transform: [{ rotate: '180deg' }] }} />}
        </Pressable>
        <Text style={styles.headerTitle}>{t('details.title')}</Text>
        <Pressable style={styles.moreBtn}>
          <MoreVertical size={22} color={COLORS.primary} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Profile Vault Section */}
        <View style={styles.profileVault}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarMain}>
              <Users size={48} color={COLORS.primary} />
              <View style={[styles.statusIndicator, { backgroundColor: status === 'Active' ? COLORS.secondary : COLORS.error }]} />
            </View>
          </View>
          <Text style={styles.profileName}>{employee.name}</Text>
          <Text style={styles.profileRole}>{employee.role || t('details.default_role')}</Text>

          <View style={styles.statusPill}>
            <Text style={[styles.statusPillText, employee.status === 'active' ? styles.statusActive : styles.statusPaused]}>
              {employee.status === 'active' ? t('details.status_active') : t('details.status_paused')}
            </Text>
          </View>
        </View>

        {/* Salary Asset Card - No Lines */}
        <View style={styles.assetCard}>
          <Text style={styles.assetLabel}>{t('details.salary_label')}</Text>
          <View style={styles.assetValueRow}>
            <Text style={styles.assetValue}>{parseFloat(employee.salary).toLocaleString()}</Text>
            <Text style={styles.assetCurrency}>{t('details.currency')} <Text style={styles.assetPeriod}>/ {t('details.month')}</Text></Text>
          </View>

          <View style={styles.assetMetaGrid}>
            <View style={styles.metaItem}>
              <View style={styles.metaIcon}>
                <Calendar size={18} color={COLORS.primary} />
              </View>
              <View style={styles.metaTexts}>
                <Text style={styles.metaLabel}>{t('details.next_payout')}</Text>
                <Text style={styles.metaVal}>{employee.payout_day} {t('details.of_month')}</Text>
              </View>
            </View>
            <View style={styles.metaItem}>
              <View style={[styles.metaIcon, { backgroundColor: COLORS.secondaryLight }]}>
                <CheckCircle2 size={18} color={COLORS.secondary} />
              </View>
              <View style={styles.metaTexts}>
                <Text style={styles.metaLabel}>{t('details.last_op')}</Text>
                <Text style={styles.metaVal}>{employee.transactions?.length > 0 ? t('details.success') : t('details.none')}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Action Tiers */}
        <Text style={[styles.sectionLabel, isRTL ? { textAlign: 'right' } : { textAlign: 'left' }]}>{t('details.assets_management')}</Text>

        <View style={styles.actionsBox}>
          <Pressable
            disabled={employee.status !== 'active'}
            onPress={() => openSheet('Pay')}
            style={({ pressed }) => [
              styles.primaryActionBtn,
              isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' },
              pressed && styles.pressed,
              employee.status !== 'active' && styles.disabledAction
            ]}
          >
            <View style={[styles.actionIconBox, isRTL ? { marginLeft: SPACING.md } : { marginRight: SPACING.md }]}>
              <Banknote size={24} color={COLORS.secondary} />
            </View>
            <View style={[styles.actionTextBox, isRTL ? { alignItems: 'flex-end' } : { alignItems: 'flex-start' }]}>
              <Text style={styles.actionTitle}>{t('details.direct_payout')}</Text>
              <Text style={styles.actionSub}>{t('details.payout_sub')}</Text>
            </View>
            {isRTL ? <ChevronRight size={20} color={COLORS.textSecondary} style={{ transform: [{ rotate: '180deg' }] }} /> : <ChevronRight size={20} color={COLORS.textSecondary} />}
          </Pressable>

          <Pressable
            onPress={() => employee.status === 'active' ? openSheet('Pause') : handleToggleStatus()}
            style={({ pressed }) => [
              styles.primaryActionBtn,
              isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' },
              pressed && styles.pressed
            ]}
          >
            <View style={[styles.actionIconBox, { backgroundColor: '#FFFBEB' }, isRTL ? { marginLeft: SPACING.md } : { marginRight: SPACING.md }]}>
              {employee.status === 'active' ? <Pause size={24} color={COLORS.warning} /> : <Play size={24} color={COLORS.primary} />}
            </View>
            <View style={[styles.actionTextBox, isRTL ? { alignItems: 'flex-end' } : { alignItems: 'flex-start' }]}>
              <Text style={styles.actionTitle}>{employee.status === 'active' ? t('details.pause_payout') : t('details.resume_payout')}</Text>
              <Text style={styles.actionSub}>{t('details.pause_sub')}</Text>
            </View>
            {isRTL ? <ChevronRight size={20} color={COLORS.textSecondary} style={{ transform: [{ rotate: '180deg' }] }} /> : <ChevronRight size={20} color={COLORS.textSecondary} />}
          </Pressable>
        </View>

        {/* System Actions */}
        <View style={styles.dangerSection}>
          <Pressable
            onPress={() => openSheet('Delete')}
            style={({ pressed }) => [
              styles.dangerBtn,
              isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' },
              pressed && styles.dangerPressed
            ]}
          >
            <Trash2 size={20} color={COLORS.error} />
            <Text style={styles.dangerText}>{t('details.delete_employee')}</Text>
          </Pressable>
        </View>

      </ScrollView>

      {/* Vault Tray (Bottom Sheet) */}
      {activeModal !== 'None' && (
        <Modal transparent visible={true} animationType="fade">
          <Pressable style={styles.overlay} onPress={closeSheet} />

          <Animated.View style={[styles.tray, { transform: [{ translateY: slideAnim }] }]}>
            <View style={styles.trayHandle} />

            {activeModal === 'Pay' && (
              <View style={styles.trayContent}>
                <Text style={styles.trayTitle}>{t('details.pay_modal_title')}</Text>
                <Text style={styles.trayDesc}>{t('details.pay_modal_desc')}</Text>

                <View style={styles.confirmValueBox}>
                  <Text style={styles.confirmLabel}>{t('details.salary_label')}</Text>
                  <Text style={styles.confirmValueText}>{parseFloat(employee.salary).toLocaleString()} {t('details.currency')}</Text>
                </View>

                <Pressable onPress={handlePayNow} disabled={isProcessing} style={styles.vaultBtn}>
                  {isProcessing ? <ActivityIndicator color="#FFF" /> : <Text style={styles.vaultBtnText}>{t('details.confirm_process')}</Text>}
                </Pressable>
              </View>
            )}

            {activeModal === 'Pause' && (
              <View style={styles.trayContent}>
                <View style={styles.warningIcon}>
                  <ShieldAlert size={40} color={COLORS.warning} />
                </View>
                <Text style={styles.trayTitle}>{t('details.pause_modal_title')}</Text>
                <Text style={styles.trayDesc}>{t('details.pause_modal_desc')}</Text>

                <Pressable onPress={handleToggleStatus} style={[styles.vaultBtn, { backgroundColor: COLORS.warning }]}>
                  <Text style={styles.vaultBtnText}>{t('forms.confirm')}</Text>
                </Pressable>
                <Pressable onPress={closeSheet} style={styles.closeTrayBtn}>
                  <Text style={styles.closeTrayText}>{t('forms.cancel')}</Text>
                </Pressable>
              </View>
            )}

            {activeModal === 'Delete' && (
              <View style={styles.trayContent}>
                <View style={styles.warningIcon}>
                  <Trash2 size={40} color={COLORS.error} />
                </View>
                <Text style={styles.trayTitle}>{t('details.delete_modal_title')}</Text>
                <Text style={styles.trayDesc}>{t('details.delete_modal_desc')}</Text>

                <Pressable onPress={handleDelete} disabled={isProcessing} style={[styles.vaultBtn, { backgroundColor: COLORS.error }]}>
                  <Text style={styles.vaultBtnText}>{t('details.final_delete')}</Text>
                </Pressable>
                <Pressable onPress={closeSheet} style={styles.closeTrayBtn}>
                  <Text style={styles.closeTrayText}>{t('forms.cancel')}</Text>
                </Pressable>
              </View>
            )}
          </Animated.View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  toast: {
    position: 'absolute',
    top: 50,
    left: SPACING.lg,
    right: SPACING.lg,
    zIndex: 1000,
    flexDirection: 'row-reverse',
    padding: SPACING.md,
    borderRadius: ROUNDING.xl,
    alignItems: 'center',
    gap: 12,
    ...SHADOWS.ambient,
  },
  toastSuccess: { backgroundColor: COLORS.secondary },
  toastWarning: { backgroundColor: COLORS.warning },
  toastText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 16 * FONTS.lineHeightMultiplier,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
  },
  backBtn: {
    padding: 8,
    backgroundColor: COLORS.surfaceLow,
    borderRadius: ROUNDING.md,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
  },
  moreBtn: {
    padding: 8,
    backgroundColor: COLORS.surfaceLow,
    borderRadius: ROUNDING.md,
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: 100,
  },
  profileVault: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  avatarContainer: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: COLORS.surfaceLowest,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.ambient,
    marginBottom: SPACING.lg,
    padding: 5,
  },
  avatarMain: {
    flex: 1,
    width: '100%',
    borderRadius: 50,
    backgroundColor: COLORS.surfaceLow,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 4,
    borderColor: COLORS.surfaceLowest,
  },
  profileName: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.textPrimary,
    lineHeight: 26 * FONTS.lineHeightMultiplier,
  },
  profileRole: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginTop: 4,
  },
  statusPill: {
    marginTop: SPACING.md,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: ROUNDING.full,
    backgroundColor: COLORS.surfaceLow,
  },
  statusPillText: {
    fontSize: 12,
    fontWeight: '800',
  },
  statusActive: { color: COLORS.secondary },
  statusPaused: { color: COLORS.error },
  assetCard: {
    backgroundColor: COLORS.surfaceLowest,
    borderRadius: ROUNDING.xl,
    padding: SPACING.xl,
    ...SHADOWS.ambient,
    marginBottom: SPACING.xl,
  },
  assetLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  assetValueRow: {
    flexDirection: 'row-reverse',
    alignItems: 'baseline',
    marginTop: 8,
    gap: 8,
  },
  assetValue: {
    fontSize: 42,
    fontWeight: '800',
    color: COLORS.primary,
  },
  assetCurrency: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  assetPeriod: {
    fontSize: 12,
    fontWeight: '600',
  },
  assetMetaGrid: {
    marginTop: SPACING.xl,
    flexDirection: 'row-reverse',
    gap: SPACING.lg,
  },
  metaItem: {
    flex: 1,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 12,
  },
  metaIcon: {
    width: 40,
    height: 40,
    borderRadius: ROUNDING.md,
    backgroundColor: COLORS.surfaceLow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  metaTexts: {
    alignItems: 'flex-end',
  },
  metaLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  metaVal: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: SPACING.md,
    textAlign: 'right',
  },
  actionsBox: {
    backgroundColor: COLORS.surfaceLowest,
    borderRadius: ROUNDING.xl,
    overflow: 'hidden',
    ...SHADOWS.ambient,
  },
  primaryActionBtn: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    padding: SPACING.lg,
    backgroundColor: COLORS.surfaceLowest,
  },
  actionIconBox: {
    width: 48,
    height: 48,
    borderRadius: ROUNDING.md,
    backgroundColor: COLORS.secondaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.md,
  },
  actionTextBox: {
    flex: 1,
    alignItems: 'flex-end',
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  actionSub: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginTop: 2,
  },
  disabledAction: {
    opacity: 0.5,
  },
  dangerSection: {
    marginTop: SPACING.xl,
    borderRadius: ROUNDING.xl,
    backgroundColor: '#FEF2F2',
  },
  dangerBtn: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
    gap: 12,
  },
  dangerText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.error,
  },
  dangerPressed: { backgroundColor: '#FEE2E2' },
  pressed: { backgroundColor: COLORS.surfaceLow },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(11, 25, 44, 0.4)',
  },
  tray: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.surfaceLowest,
    borderTopLeftRadius: ROUNDING.xl,
    borderTopRightRadius: ROUNDING.xl,
    padding: SPACING.xl,
    ...SHADOWS.ambient,
    shadowOpacity: 0.3,
  },
  trayHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.surfaceLow,
    alignSelf: 'center',
    marginBottom: SPACING.xl,
  },
  trayContent: {
    alignItems: 'center',
  },
  trayTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.primary,
    lineHeight: 22 * FONTS.lineHeightMultiplier,
  },
  trayDesc: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 24,
    marginBottom: SPACING.xl,
  },
  confirmValueBox: {
    width: '100%',
    padding: SPACING.lg,
    backgroundColor: COLORS.surfaceLow,
    borderRadius: ROUNDING.lg,
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  confirmLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  confirmValueText: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.primary,
    marginTop: 4,
  },
  vaultBtn: {
    width: '100%',
    padding: 18,
    borderRadius: ROUNDING.md,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
  },
  vaultBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  closeTrayBtn: {
    marginTop: 16,
    padding: 8,
  },
  closeTrayText: {
    color: COLORS.textSecondary,
    fontWeight: '700',
  },
  warningIcon: {
    marginBottom: 16,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FEF2F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
