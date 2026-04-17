import { ratibiApi } from '@/api/ratibi';
import useQueryData from '@/hooks/useQueryData';
import { AlertCircle, ArrowRight, Calendar, CheckCircle2, Filter, TrendingUp } from 'lucide-react-native';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { COLORS, ROUNDING, SHADOWS, SPACING } from '../../constants/theme';

export default function ReportsScreen({ navigation }: any) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const [filter, setFilter] = useState('month');

  const { data: stats, isLoading, refetch } = useQueryData<any>({
    key: 'dashboard_stats' + filter,
    serviceFN: () => ratibiApi.getReports(filter),
  });

  const Bar = ({ label, value, max, color }: any) => {
    const heightPercentage = max > 0 ? (value / max) * 100 : 0;
    return (
      <View style={styles.barWrapper}>
        <Text style={styles.barValue}>{value > 1000 ? (value / 1000).toFixed(1) + 'k' : value}</Text>
        <View style={styles.barTrack}>
          <View style={[styles.barFill, { height: `${heightPercentage}%`, backgroundColor: color }]} />
        </View>
        <Text style={styles.barLabel}>{label}</Text>
      </View>
    );
  };

  const maxVal = Math.max(...(stats?.monthly_breakdown?.map((b: any) => b.value) || [1]));

  return (
    <View style={styles.container}>
      {/* Vault Header */}
      <View style={styles.header}>
        <View style={[styles.headerTop, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
            {isRTL ? <ArrowRight size={22} color={COLORS.primary} /> : <ArrowRight size={22} color={COLORS.primary} style={{ transform: [{ rotate: '180deg' }] }} />}
          </Pressable>
          <Text style={styles.headerTitle}>{t('reports.title')}</Text>
          <Pressable style={styles.filterBtn}>
            <Filter size={20} color={COLORS.primary} />
          </Pressable>
        </View>

        <View style={[styles.chipsContainer, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          {[
            { id: 'month', label: t('reports.periods.month') },
            { id: 'quarter', label: t('reports.periods.quarter') },
            { id: 'year', label: t('reports.periods.year') }
          ].map((mode) => (
            <Pressable
              key={mode.id}
              style={[styles.chip, filter === mode.id && styles.chipActive]}
              onPress={() => setFilter(mode.id)}
            >
              <Text style={[styles.chipText, filter === mode.id && styles.chipTextActive]}>
                {mode.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={refetch} tintColor={COLORS.primary} />}
      >

        {/* Hero Metric Card */}
        <View style={styles.heroCard}>
          <View style={[styles.heroHeader, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
            <TrendingUp size={20} color={COLORS.secondary} />
            <Text style={styles.heroTitle}>{t('reports.total_paid')}</Text>
          </View>
          <Text style={[styles.heroValue, isRTL ? { textAlign: 'right' } : { textAlign: 'left' }]}>
            {parseFloat(stats?.total_paid || 0).toLocaleString()} <Text style={styles.heroCurrency}>{t('employees.currency')}</Text>
          </Text>
          <View style={[styles.heroFooter, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
            <View style={styles.trendPill}>
              <Text style={styles.trendText}>{t('reports.trend', { value: '12.5' })}</Text>
            </View>
          </View>
        </View>

        {/* Tonal Metrics Grid */}
        <View style={[styles.metricsGrid, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <View style={[styles.metricCard, { backgroundColor: COLORS.secondaryLight }, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
            <View style={styles.metricIcon}>
              <CheckCircle2 color={COLORS.secondary} size={24} />
            </View>
            <View style={[styles.metricTexts, isRTL ? { alignItems: 'flex-end' } : { alignItems: 'flex-start' }]}>
              <Text style={styles.metricVal}>{stats?.todays_payments || 0}</Text>
              <Text style={[styles.metricLabel, { color: COLORS.secondary }]}>{t('reports.success_ops')}</Text>
            </View>
          </View>
          <View style={[styles.metricCard, { backgroundColor: '#FEF2F2' }, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
            <View style={styles.metricIcon}>
              <AlertCircle color={COLORS.error} size={24} />
            </View>
            <View style={[styles.metricTexts, isRTL ? { alignItems: 'flex-end' } : { alignItems: 'flex-start' }]}>
              <Text style={styles.metricVal}>{stats?.failed_operations || 0}</Text>
              <Text style={[styles.metricLabel, { color: COLORS.error }]}>{t('reports.failed_ops')}</Text>
            </View>
          </View>
        </View>

        {/* Analytic Profile */}
        <View style={styles.chartVault}>
          <View style={[styles.chartHeader, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
            <Calendar size={18} color={COLORS.primary} />
            <Text style={styles.chartTitle}>{t('reports.liquidity')}</Text>
          </View>

          <View style={[styles.chartContainer, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
            {stats?.monthly_breakdown?.map((bar: any, idx: number) => (
              <Bar
                key={idx}
                label={bar.label}
                value={bar.value}
                max={maxVal}
                color={idx === (stats?.monthly_breakdown?.length - 1) ? COLORS.secondary : COLORS.surfaceLow}
              />
            ))}
          </View>
        </View>

        <View style={[styles.infoBox, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <AlertCircle size={20} color={COLORS.textSecondary} />
          <Text style={[styles.infoText, isRTL ? { textAlign: 'right' } : { textAlign: 'left' }]}>{t('reports.info')}</Text>
        </View>

      </ScrollView>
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
    marginBottom: SPACING.lg,
  },
  backBtn: {
    padding: 8,
    backgroundColor: COLORS.surfaceLow,
    borderRadius: ROUNDING.md,
  },
  filterBtn: {
    padding: 8,
    backgroundColor: COLORS.surfaceLow,
    borderRadius: ROUNDING.md,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.primary,
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: 40,
  },
  chipsContainer: {
    flexDirection: 'row-reverse',
    gap: SPACING.sm,
    justifyContent: 'center',
  },
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: ROUNDING.full,
    backgroundColor: COLORS.surfaceLow,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  chipTextActive: {
    color: '#FFF',
  },
  heroCard: {
    backgroundColor: COLORS.primary,
    padding: SPACING.xl,
    borderRadius: ROUNDING.xl,
    marginBottom: SPACING.lg,
    ...SHADOWS.ambient,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.2,
  },
  heroHeader: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  heroTitle: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    fontWeight: '700',
  },
  heroValue: {
    color: '#FFF',
    fontSize: 42,
    fontWeight: '800',
    textAlign: 'right',
  },
  heroCurrency: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.5)',
  },
  heroFooter: {
    marginTop: 16,
    flexDirection: 'row-reverse',
  },
  trendPill: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: ROUNDING.full,
  },
  trendText: {
    color: COLORS.secondary,
    fontSize: 11,
    fontWeight: '800',
  },
  metricsGrid: {
    flexDirection: 'row-reverse',
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  metricCard: {
    flex: 1,
    padding: SPACING.lg,
    borderRadius: ROUNDING.xl,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 12,
  },
  metricIcon: {
    width: 44,
    height: 44,
    borderRadius: ROUNDING.md,
    backgroundColor: 'rgba(255,255,255,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  metricTexts: {
    alignItems: 'flex-end',
  },
  metricVal: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.primary,
  },
  metricLabel: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  chartVault: {
    backgroundColor: COLORS.surfaceLowest,
    borderRadius: ROUNDING.xl,
    padding: SPACING.xl,
    ...SHADOWS.ambient,
    marginBottom: SPACING.lg,
  },
  chartHeader: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    marginBottom: SPACING.xl,
  },
  chartTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.primary,
  },
  chartContainer: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 180,
    paddingHorizontal: 8,
  },
  barWrapper: {
    alignItems: 'center',
    flex: 1,
  },
  barTrack: {
    width: 22,
    height: 120,
    backgroundColor: COLORS.surfaceLow,
    borderRadius: ROUNDING.md,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    marginVertical: 10,
  },
  barFill: {
    width: '100%',
    borderRadius: ROUNDING.md,
  },
  barValue: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.textSecondary,
  },
  barLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  infoBox: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.surfaceLow,
    padding: 16,
    borderRadius: ROUNDING.md,
    marginTop: SPACING.md,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '600',
    lineHeight: 18,
    textAlign: 'right',
  },
});
