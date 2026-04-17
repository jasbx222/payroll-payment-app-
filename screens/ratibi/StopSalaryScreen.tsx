import {
  ArrowRight,
  Briefcase,
  ChevronLeft,
  Search,
  ShieldAlert,
  Users
} from 'lucide-react-native';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  RefreshControl,
  Platform
} from 'react-native';
import { COLORS, FONTS, ROUNDING, SHADOWS, SPACING, Theme } from '../../constants/theme';
import useQueryData from '@/hooks/useQueryData';
import useMutationData from '@/hooks/useMutationData';
import { ratibiApi } from '@/api/ratibi';

export default function StopSalaryScreen({ navigation }: any) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const [search, setSearch] = useState('');
  
  const { data: employees, isLoading, refetch } = useQueryData<any[]>({
    key: 'employees_list',
    serviceFN: () => ratibiApi.getEmployees(),
  });

  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const stopSalaryMutation = useMutationData({
    serviceFN: (id: number) => ratibiApi.stopSalary(id),
    key: 'employees_list',
    onSuccess: () => {
      setIsModalVisible(false);
      navigation.goBack();
      refetch();
    }
  });

  const filteredEmployees = employees?.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase()) && emp.status === 'active'
  );

  const handleSelectEmployee = (employee: any) => {
    setSelectedEmployee(employee);
    setIsModalVisible(true);
  };

  const confirmStopSalary = () => {
    if (selectedEmployee) {
      stopSalaryMutation.mutate(selectedEmployee.id);
    }
  };

  const renderEmployeeItem = ({ item }: { item: any }) => (
    <Pressable
      key={item.id}
      style={({ pressed }) => [styles.employeeCard, pressed && styles.pressedCard]}
      onPress={() => handleSelectEmployee(item)}
    >
      <View style={styles.cardInfo}>
        <View style={styles.avatar}>
          <Users size={22} color={COLORS.primary} />
        </View>
        <View style={styles.textGroup}>
          <Text style={styles.employeeName}>{item.name}</Text>
          <View style={styles.roleGroup}>
            <Briefcase size={12} color={COLORS.textSecondary} />
            <Text style={styles.employeeRole}>{item.role || t('common.employee')}</Text>
          </View>
        </View>
      </View>
      <View style={styles.cardAction}>
        <View style={styles.salaryInfo}>
          <Text style={styles.salaryAmount}>{parseFloat(item.salary).toLocaleString()} {t('employees.currency')}</Text>
          <Text style={styles.salaryLabel}>{t('employees.monthly')}</Text>
        </View>
        {isRTL ? <ChevronLeft size={18} color={COLORS.textSecondary} /> : <ArrowRight size={18} color={COLORS.textSecondary} style={{ transform: [{ rotate: '180deg' }] }} />}
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={[styles.headerTop, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            {isRTL ? <ArrowRight size={24} color={COLORS.primary} /> : <ChevronLeft size={24} color={COLORS.primary} />}
          </Pressable>
          <Text style={styles.title}>{t('stop_salary.title')}</Text>
          <View style={{ width: 44 }} />
        </View>
        <Text style={styles.subtitle}>{t('stop_salary.subtitle')}</Text>

        <View style={[styles.searchContainer, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <Search size={20} color={COLORS.textSecondary} />
          <TextInput
            style={[styles.searchInput, isRTL ? { textAlign: 'right' } : { textAlign: 'left' }]}
            placeholder={t('employees.search')}
            value={search}
            onChangeText={setSearch}
            placeholderTextColor={COLORS.textSecondary}
          />
        </View>
      </View>

      <FlatList
        data={filteredEmployees}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderEmployeeItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={refetch} tintColor={COLORS.primary} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>{t('employees.no_employees')}</Text>
          </View>
        }
      />

      {/* Confirmation Modal - Tray Style */}
      <Modal
        visible={isModalVisible}
        transparent
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.sheetHandle} />
            <View style={styles.alertIconWrapper}>
              <ShieldAlert size={36} color={COLORS.error} />
            </View>
            <Text style={styles.modalTitle}>{t('stop_salary.confirm_title')}</Text>
            <Text style={styles.modalDescription}>
              {t('stop_salary.confirm_desc', { name: selectedEmployee?.name })}
            </Text>

            <View style={styles.modalFooter}>
              <Pressable
                style={[styles.modalButton, styles.confirmButton]}
                onPress={confirmStopSalary}
                disabled={stopSalaryMutation.isPending}
              >
                {stopSalaryMutation.isPending ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <Text style={styles.confirmButtonText}>{t('stop_salary.confirm_btn')}</Text>
                )}
              </Pressable>
              <Pressable
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setIsModalVisible(false)}
                disabled={stopSalaryMutation.isPending}
              >
                <Text style={styles.cancelButtonText}>{t('stop_salary.back')}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.surface,
    paddingTop: 60,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
  },
  headerTop: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  backButton: {
    padding: 8,
    backgroundColor: COLORS.surfaceLow,
    borderRadius: ROUNDING.md,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.primary,
    flex: 1,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    fontWeight: '600',
    lineHeight: 14 * FONTS.lineHeightMultiplier,
  },
  searchContainer: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceLow,
    borderRadius: ROUNDING.lg,
    paddingHorizontal: SPACING.md,
    height: 52,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textPrimary,
    textAlign: 'right',
    fontWeight: '600',
    marginHorizontal: SPACING.sm,
  },
  listContent: {
    padding: SPACING.lg,
    paddingBottom: 40,
  },
  employeeCard: {
    backgroundColor: COLORS.surfaceLowest,
    borderRadius: ROUNDING.xl,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...SHADOWS.ambient,
  },
  pressedCard: {
    backgroundColor: COLORS.surfaceLow,
    transform: [{ scale: 0.98 }],
  },
  cardInfo: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: ROUNDING.md,
    backgroundColor: COLORS.surfaceLow,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.md,
  },
  textGroup: {
    alignItems: 'flex-end',
  },
  employeeName: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
    lineHeight: 16 * FONTS.lineHeightMultiplier,
  },
  roleGroup: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    marginTop: 2,
  },
  employeeRole: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginRight: 4,
    fontWeight: '600',
  },
  cardAction: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
  },
  salaryInfo: {
    alignItems: 'flex-start',
    marginRight: SPACING.md,
  },
  salaryAmount: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.primary,
  },
  salaryLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 15,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(11, 25, 44, 0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.surfaceLowest,
    borderTopLeftRadius: ROUNDING.xl,
    borderTopRightRadius: ROUNDING.xl,
    padding: SPACING.xl,
    alignItems: 'center',
    ...SHADOWS.ambient,
    shadowOpacity: 0.3,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.surfaceLow,
    marginBottom: SPACING.xl,
  },
  alertIconWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#FEF2F2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.error,
    marginBottom: SPACING.md,
    textAlign: 'center',
    lineHeight: 22 * FONTS.lineHeightMultiplier,
  },
  modalDescription: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: SPACING.xl,
    paddingHorizontal: SPACING.md,
  },
  boldText: {
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  modalFooter: {
    width: '100%',
  },
  modalButton: {
    height: 56,
    borderRadius: ROUNDING.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  confirmButton: {
    backgroundColor: COLORS.error,
  },
  confirmButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  cancelButton: {
    backgroundColor: COLORS.surfaceLow,
  },
  cancelButtonText: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '800',
  },
});

