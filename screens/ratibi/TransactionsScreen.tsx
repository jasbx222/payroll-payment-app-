import { ratibiApi } from '@/api/ratibi';
import { PrecisionInput } from '@/components/ui/PrecisionInput';
import { Typography } from '@/components/ui/Typography';
import { VaultCard } from '@/components/ui/VaultCard';
import { Theme } from '@/constants/theme';
import useQueryData from '@/hooks/useQueryData';
import { CheckCircle2, Clock, Menu, Search, XCircle } from 'lucide-react-native';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Pressable, RefreshControl, StyleSheet, View } from 'react-native';

export default function TransactionsScreen({ navigation }: any) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const [filter, setFilter] = useState('all');

  const { data: transactions, isLoading, refetch } = useQueryData<any[]>({
    key: 'transactions_list',
    serviceFN: () => ratibiApi.getTransactions(),
  });

  const filteredData = filter === 'all'
    ? transactions
    : transactions?.filter(tx => tx.status === filter);

  const FILTERS = [
    { id: 'all', label: t('transactions.filters.all') },
    { id: 'success', label: t('transactions.filters.success') },
    { id: 'failed', label: t('transactions.filters.failed') },
    { id: 'pending', label: t('transactions.filters.pending') },
  ];

  const renderItem = ({ item }: any) => {
    const isSuccess = item.status === 'success';
    const isFailed = item.status === 'failed';
    const isPending = item.status === 'pending';

    return (
      <VaultCard variant="lowest" as={Pressable} style={styles.card}>
        <View style={[styles.cardHeader, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <View style={[
            styles.iconBox,
            isSuccess && styles.iconSuccess,
            isFailed && styles.iconFailed,
            isPending && styles.iconPending,
            isRTL ? { marginLeft: Theme.spacing.md } : { marginRight: Theme.spacing.md }
          ]}>
            {isSuccess && <CheckCircle2 size={20} color={Theme.colors.secondary} />}
            {isFailed && <XCircle size={20} color={Theme.colors.error} />}
            {isPending && <Clock size={20} color={Theme.colors.warning} />}
          </View>
          <View style={[styles.textGroup, isRTL ? { alignItems: 'flex-end' } : { alignItems: 'flex-start' }]}>

            <Typography
              variant="headlineSm"
              color={isSuccess ? Theme.colors.secondary : (isFailed ? Theme.colors.error : Theme.colors.warning)}
            >
              {item?.employee?.name}
            </Typography>
            <Typography variant="titleSm" color={Theme.colors.onSurface}>
              {item.type === 'salary' ? t('transactions.salary_payment') : item.type}
            </Typography>
            <Typography variant="titleSm" color={Theme.colors.onSurface}>

            </Typography>
            <Typography variant="labelSm" color={Theme.colors.onSurfaceVariant} style={{ marginTop: 2 }}>
              {new Date(item.created_at).toLocaleDateString(i18n.language)}
            </Typography>
          </View>
        </View>

        <View style={[styles.cardFooter, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <View style={[styles.amountBox, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>

            <Typography
              variant="headlineSm"
              color={isSuccess ? Theme.colors.secondary : (isFailed ? Theme.colors.error : Theme.colors.warning)}
            >
              {parseFloat(item.amount).toLocaleString()}
            </Typography>
            <Typography variant="labelSm" color={Theme.colors.onSurfaceVariant}>
              {t('transactions.currency')}
            </Typography>
          </View>
          {item.reason && (
            <View style={styles.errorPill}>
              <Typography variant="labelSm" color={isFailed ? Theme.colors.error : Theme.colors.warning} style={{ fontWeight: '800' }}>
                {item.reason}
              </Typography>
            </View>
          )}
        </View>
      </VaultCard>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={[styles.headerTop, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <Pressable onPress={() => navigation.openDrawer()} style={styles.backBtn}>
            <Menu size={24} color={Theme.colors.primary} />
          </Pressable>
          <Typography variant="headlineLg" color={Theme.colors.primary} style={styles.title} align="center">
            {t('transactions.title')}
          </Typography>
        </View>

        <PrecisionInput
          placeholder={t('transactions.search')}
          icon={Search}
          leftIcon={!isRTL}
        />
      </View>

      <View style={styles.filterBar}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={FILTERS}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <Pressable
              style={[styles.filterChip, filter === item.id && styles.filterChipActive]}
              onPress={() => setFilter(item.id)}
            >
              <Typography
                variant="labelSm"
                color={filter === item.id ? '#FFF' : Theme.colors.onSurfaceVariant}
                style={{ fontWeight: '700' }}
              >
                {item.label}
              </Typography>
            </Pressable>
          )}
          contentContainerStyle={[styles.filters, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}
        />
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={refetch} tintColor={Theme.colors.primary} />}
      />
    </View>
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
    paddingBottom: Theme.spacing.lg,
    backgroundColor: Theme.colors.surface,
  },
  headerTop: {
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: Theme.colors.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    flex: 1,
  },
  filterBar: {
    backgroundColor: Theme.colors.surface,
    paddingBottom: Theme.spacing.md,
  },
  filters: {
    paddingHorizontal: Theme.spacing.lg,
    gap: Theme.spacing.sm,
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: Theme.borderRadius.full,
    backgroundColor: Theme.colors.surfaceContainerLow,
  },
  filterChipActive: {
    backgroundColor: Theme.colors.primary,
  },
  list: {
    padding: Theme.spacing.lg,
    paddingBottom: 40,
  },
  card: {
    padding: Theme.spacing.lg,
    marginBottom: Theme.spacing.md,
  },
  cardHeader: {
    alignItems: 'center',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: Theme.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconSuccess: { backgroundColor: 'rgba(52, 211, 153, 0.1)' },
  iconFailed: { backgroundColor: '#FEF2F2' },
  iconPending: { backgroundColor: '#FFFBEB' },
  textGroup: {
    flex: 1,
  },
  cardFooter: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Theme.spacing.md,
    paddingTop: Theme.spacing.sm,
  },
  amountBox: {
    alignItems: 'baseline',
    gap: 4,
  },
  errorPill: {
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Theme.borderRadius.sm,
  },
});
