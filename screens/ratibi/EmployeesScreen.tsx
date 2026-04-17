import { 
  ChevronRight, 
  ChevronLeft,
  Plus, 
  Users, 
  Search,
  Filter,
  ArrowRight,
  ArrowLeft,
  Menu
} from 'lucide-react-native';
import React, { useState } from 'react';
import { 
  FlatList, 
  Pressable, 
  StyleSheet, 
  View, 
  ScrollView 
} from 'react-native';
import { Theme } from '@/constants/theme';
import { VaultCard } from '@/components/ui/VaultCard';
import { Typography } from '@/components/ui/Typography';
import { PrecisionInput } from '@/components/ui/PrecisionInput';
import { useTranslation } from 'react-i18next';
import useQueryData from '@/hooks/useQueryData';
import { ratibiApi } from '@/api/ratibi';
import { RefreshControl } from 'react-native';

export default function EmployeesScreen({ navigation }: any) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const [activeFilter, setActiveFilter] = useState('all');

  const { data: employees, isLoading, refetch } = useQueryData<any[]>({
    key: 'employees_list',
    serviceFN: () => ratibiApi.getEmployees(),
  });

  const FILTERS = [
    { id: 'all', label: t('employees.filters.all') },
    { id: 'active', label: t('employees.filters.active') },
    { id: 'on_leave', label: t('employees.filters.on_leave') },
    { id: 'retired', label: t('employees.filters.retired') },
  ];

  const renderItem = ({ item }: any) => {
    const isActive = item.status === 'active';
    return (
      <VaultCard
        key={item.id}
        variant="lowest"
        style={styles.card}
        as={Pressable}
        onPress={() => navigation.navigate('RatibiEmployeeDetails', { id: item.id })}
      >
        <View style={[styles.cardHeader, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <View style={[styles.userInfo, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
            <View style={[styles.avatar, isRTL ? { marginLeft: Theme.spacing.md } : { marginRight: Theme.spacing.md }]}>
              <Users size={20} color={Theme.colors.primary} />
            </View>
            <View style={isRTL ? { alignItems: 'flex-end' } : { alignItems: 'flex-start' }}>
              <Typography variant="titleSm" color={Theme.colors.onSurface}>{item.name}</Typography>
              <Typography variant="labelSm" color={Theme.colors.onSurfaceVariant} style={{ marginTop: 2 }}>
                {item.card_number ? `•••• ${item.card_number.slice(-4)}` : t('employees.no_card')}
              </Typography>
            </View>
          </View>
          <View style={styles.chevronBox}>
            {isRTL ? <ChevronLeft size={18} color={Theme.colors.onSurfaceVariant} /> : <ChevronRight size={18} color={Theme.colors.onSurfaceVariant} />}
          </View>
        </View>

        <View style={[styles.cardFooter, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <View style={isRTL ? { alignItems: 'flex-end' } : { alignItems: 'flex-start' }}>
            <Typography variant="labelSm" color={Theme.colors.onSurfaceVariant} style={{ marginBottom: 4, textTransform: 'uppercase' }}>
              {t('employees.salary')}
            </Typography>
            <View style={[isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }, { alignItems: 'baseline' }]}>
              <Typography variant="headlineSm" color={Theme.colors.onSurface}>
                {parseFloat(item.salary).toLocaleString()}
              </Typography>
              <Typography variant="labelSm" color={Theme.colors.onSurfaceVariant} style={isRTL ? { marginRight: 4 } : { marginLeft: 4 }}>
                {t('employees.currency')}
              </Typography>
            </View>
          </View>
          <View style={[
            styles.statusBadge, 
            isActive ? styles.badgeActive : styles.badgeLeave
          ]}>
            <Typography 
              variant="labelSm" 
              color={isActive ? Theme.colors.secondary : '#D97706'} 
              style={{ fontWeight: '800' }}
            >
              {t(`employees.filters.${item.status || 'active'}`)}
            </Typography>
          </View>
        </View>
      </VaultCard>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={[styles.headerTop, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <Pressable onPress={() => navigation.openDrawer()} style={[styles.backBtn, isRTL ? { marginLeft: Theme.spacing.md } : { marginRight: Theme.spacing.md }]}>
            <Menu size={24} color={Theme.colors.primary} />
          </Pressable>
          <View style={[styles.titleGroup, isRTL ? { alignItems: 'flex-end' } : { alignItems: 'flex-start' }]}>
            <Typography variant="headlineLg" color={Theme.colors.primary}>{t('employees.title')}</Typography>
            <Typography variant="titleSm" color={Theme.colors.onSurfaceVariant}>{t('employees.subtitle')}</Typography>
          </View>
        </View>

        {/* Tonal Search Input */}
        <PrecisionInput
          placeholder={t('employees.search')}
          icon={Search}
          leftIcon={!isRTL}
          keyboardType="default"
        />
      </View>

      {/* Categories / Filters */}
      <View>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={[styles.filterList, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}
          style={{ maxHeight: 60 }}
        >
          {FILTERS.map((f) => (
            <Pressable 
              key={f.id} 
              onPress={() => setActiveFilter(f.id)}
              style={[styles.filterChip, activeFilter === f.id && styles.filterChipActive]}
            >
              <Typography 
                variant="labelSm" 
                color={activeFilter === f.id ? '#FFFFFF' : Theme.colors.onSurfaceVariant}
                style={{ fontWeight: '700' }}
              >
                {f.label}
              </Typography>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={employees?.filter(e => activeFilter === 'all' || e.status === activeFilter)}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={refetch} tintColor={Theme.colors.primary} />}
      />

      <VaultCard
        variant="highest"
        as={Pressable}
        style={styles.fab}
        onPress={() => navigation.navigate('RatibiAddEmployee')}
      >
        <Plus size={28} color={Theme.colors.onPrimary} />
      </VaultCard>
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
  titleGroup: {
    flex: 1,
  },
  filterList: {
    paddingHorizontal: Theme.spacing.lg,
    gap: Theme.spacing.sm,
    paddingVertical: Theme.spacing.sm,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Theme.borderRadius.full,
    backgroundColor: Theme.colors.surfaceContainerLow,
  },
  filterChipActive: {
    backgroundColor: Theme.colors.primary,
  },
  list: {
    paddingHorizontal: Theme.spacing.lg,
    paddingTop: Theme.spacing.sm,
    paddingBottom: 100,
  },
  card: {
    padding: Theme.spacing.lg,
    marginBottom: Theme.spacing.md,
  },
  cardHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userInfo: {
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: Theme.colors.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chevronBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: Theme.colors.surfaceContainerLow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardFooter: {
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: Theme.spacing.lg,
    paddingTop: Theme.spacing.md,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: Theme.colors.surfaceContainerLow,
  },
  badgeActive: {
    backgroundColor: 'rgba(52, 211, 153, 0.1)',
  },
  badgeLeave: {
    backgroundColor: '#FFFBEB',
  },
  fab: {
    position: 'absolute',
    bottom: Theme.spacing.xl,
    right: Theme.spacing.xl,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
