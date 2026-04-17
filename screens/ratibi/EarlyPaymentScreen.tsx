import { ratibiApi } from '@/api/ratibi';
import useMutationData from '@/hooks/useMutationData';
import useQueryData from '@/hooks/useQueryData';
import {
  ArrowRight,
  Briefcase,
  ChevronLeft,
  Coins,
  Search,
  Users
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import { COLORS, FONTS, ROUNDING, SHADOWS, SPACING } from '../../constants/theme';

export default function EarlyPaymentScreen({ navigation }: any) {
  const [search, setSearch] = useState('');

  const { data: employees, isLoading, refetch } = useQueryData<any[]>({
    key: 'employees_list',
    serviceFN: () => ratibiApi.getEmployees(),
  });

  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const payMutation = useMutationData({
    serviceFN: (id: number) => ratibiApi.payEmployee(id),
    key: 'employees_list',
    onSuccess: () => {
      setIsModalVisible(false);
      navigation.goBack();
      refetch();
    }
  });

  const confirmEarlyPayment = () => {
    if (selectedEmployee) {
      payMutation.mutate(selectedEmployee.id);
    }
  };

  const filteredEmployees = employees?.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelectEmployee = (employee: any) => {
    setSelectedEmployee(employee);
    setIsModalVisible(true);
  };

  const renderEmployeeItem = ({ item }: { item: any }) => (
    <Pressable
      key={item.id}
      style={({ pressed }) => [styles.employeeCard, pressed && styles.pressedCard]}
      onPress={() => handleSelectEmployee(item)}
    >
      <View style={styles.cardInfo}>
        <View style={styles.avatar}>
          <Users size={22} color={COLORS.secondary} />
        </View>
        <View style={styles.textGroup}>
          <Text style={styles.employeeName}>{item.name}</Text>
          <View style={styles.roleGroup}>
            <Briefcase size={12} color={COLORS.textSecondary} />
            <Text style={styles.employeeRole}>{item.role || 'موظف'}</Text>
          </View>
        </View>
      </View>
      <View style={styles.cardAction}>
        <View style={styles.paymentInfo}>
          <Text style={styles.amountText}>{parseFloat(item.salary).toLocaleString()} د.ع</Text>
          <Text style={styles.dueLabel}>يستحق في {item.payout_day} من كل شهر</Text>
        </View>
        <ChevronLeft size={18} color={COLORS.textSecondary} />
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            <ArrowRight size={24} color={COLORS.primary} />
          </Pressable>
          <Text style={styles.title}>دفع مبكر</Text>
          <View style={{ width: 44 }} />
        </View>
        <Text style={styles.subtitle}>تحويل الراتب فوراً قبل الموعد المجدول.</Text>

        <View style={styles.searchContainer}>
          <Search size={20} color={COLORS.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="البحث عن موظف..."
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
      />

      {/* Confirmation Modal - Tray Style */}
      <Modal
        visible={isModalVisible}
        transparent
        animationType="fade"
      >
        <Pressable style={styles.modalOverlay} onPress={() => !payMutation.isPending && setIsModalVisible(false)}>
          <View style={styles.trayContent}>
            <View style={styles.sheetHandle} />
            <View style={styles.paymentIconWrapper}>
              <Coins size={36} color={COLORS.secondary} />
            </View>
            <Text style={styles.modalTitle}>تأكيد التحويل المبكر</Text>
            <Text style={styles.modalDescription}>
              سيتم سحب <Text style={styles.boldText}>{selectedEmployee?.salary ? parseFloat(selectedEmployee.salary).toLocaleString() : '0'} د.ع</Text> وإيداعها في حساب <Text style={styles.boldText}>{selectedEmployee?.name}</Text> فوراً.
            </Text>

            <View style={styles.vaultMetric}>
              <View style={styles.metricItem}>
                <Text style={styles.metricLabel}>المبلغ الصافي</Text>
                <Text style={styles.metricValue}>{selectedEmployee?.salary ? parseFloat(selectedEmployee.salary).toLocaleString() : '0'} د.ع</Text>
              </View>
              <View style={styles.metricDivider} />
              <View style={styles.metricItem}>
                <Text style={styles.metricLabel}>الرصيد المتاح</Text>
                <Text style={styles.metricValue}>متوفر</Text>
              </View>
            </View>

            <View style={styles.modalFooter}>
              <Pressable
                style={[styles.modalButton, styles.confirmButton]}
                onPress={confirmEarlyPayment}
                disabled={payMutation.isPending}
              >
                {payMutation.isPending ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <Text style={styles.confirmButtonText}>تأكيد وصرف الراتب</Text>
                )}
              </Pressable>
              {!payMutation.isPending && (
                <Pressable
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => setIsModalVisible(false)}
                >
                  <Text style={styles.cancelButtonText}>إلغاء</Text>
                </Pressable>
              )}
            </View>
          </View>
        </Pressable>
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
    backgroundColor: COLORS.secondaryLight,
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
  paymentInfo: {
    alignItems: 'flex-start',
    marginRight: SPACING.md,
  },
  amountText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.secondary,
  },
  dueLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(11, 25, 44, 0.4)',
    justifyContent: 'flex-end',
  },
  trayContent: {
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
  paymentIconWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.secondaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: SPACING.md,
    textAlign: 'center',
    lineHeight: 22 * FONTS.lineHeightMultiplier,
  },
  modalDescription: {
    fontSize: 15,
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
  vaultMetric: {
    width: '100%',
    backgroundColor: COLORS.surfaceLow,
    borderRadius: ROUNDING.lg,
    padding: SPACING.lg,
    flexDirection: 'row-reverse',
    marginBottom: SPACING.xl,
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primary,
    marginTop: 4,
  },
  metricDivider: {
    width: 1,
    backgroundColor: 'rgba(11, 25, 44, 0.05)',
    marginHorizontal: SPACING.md,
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
    backgroundColor: COLORS.secondary,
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
