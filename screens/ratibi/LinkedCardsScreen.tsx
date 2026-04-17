import {
  ArrowRight,
  CreditCard,
  Plus,
  ShieldCheck,
  CheckCircle2,
  Lock
} from 'lucide-react-native';
import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Platform,
  RefreshControl
} from 'react-native';
import { COLORS, FONTS, ROUNDING, SHADOWS, SPACING } from '../../constants/theme';
import useQueryData from '@/hooks/useQueryData';
import { ratibiApi } from '@/api/ratibi';

export default function LinkedCardsScreen({ navigation }: any) {
  const { data: cards, isLoading, refetch } = useQueryData<any[]>({
    key: 'cards_list',
    serviceFN: () => ratibiApi.getCards(),
  });
  const CardComponent = ({ card }: { card: any }) => (
    <View style={[styles.cardVault, { backgroundColor: card.is_primary ? '#0B192C' : '#1E293B' }]}>
      <View style={styles.cardHeader}>
        <View style={styles.cardBrandGroup}>
          <CreditCard color="#FFFFFF" size={24} />
          <Text style={styles.cardBrandName}>{card.is_primary ? 'البطاقة الرئيسية' : 'بطاقة فرعية'}</Text>
        </View>
        <ShieldCheck color="rgba(255,255,255,0.4)" size={20} />
      </View>

      <View style={styles.cardNumberBox}>
        <Text style={styles.cardNumberText}>•••• •••• •••• {card.number.slice(-4)}</Text>
      </View>

      <View style={styles.cardFooter}>
        <View style={styles.footerCol}>
          <Text style={styles.footerLabel}>رقم البطاقة</Text>
          <Text style={styles.footerVal}>Card ending in {card.number.slice(-4)}</Text>
        </View>
        <View style={styles.footerCol}>
          <Text style={styles.footerLabel}>الصلاحية</Text>
          <Text style={styles.footerVal}>{card.expiry}</Text>
        </View>
      </View>
      
      {/* Decorative glass overlay */}
      <View style={styles.cardGlass} />
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
            <ArrowRight size={24} color={COLORS.primary} />
          </Pressable>
          <Text style={styles.title}>أدوات الدفع</Text>
          <View style={{ width: 44 }} />
        </View>
        <Text style={styles.subtitle}>البطاقات المعتمدة لصرف المستحقات المالية.</Text>
      </View>

      <ScrollView 
        contentContainerStyle={styles.content} 
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={refetch} tintColor={COLORS.primary} />}
      >
        {cards?.map((card) => (
          <CardComponent key={card.id} card={card} />
        ))}

        <Pressable style={({ pressed }) => [styles.addCardBtn, pressed && styles.pressedBtn]}>
          <View style={styles.plusIconBox}>
            <Plus size={24} color={COLORS.primary} />
          </View>
          <View style={styles.addCardTexts}>
             <Text style={styles.addCardTitle}>ربط بطاقة جديدة</Text>
             <Text style={styles.addCardSub}>إضافة كي كارد، سويتش أو فيزا</Text>
          </View>
        </Pressable>

        <View style={styles.securityBox}>
          <Lock size={18} color={COLORS.secondary} />
          <Text style={styles.securityText}>
            تشفير عالي المستوى (AES-256) لجميع بيانات الدفع.
          </Text>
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
    marginBottom: SPACING.md,
  },
  backBtn: {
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
    fontWeight: '600',
    lineHeight: 14 * FONTS.lineHeightMultiplier,
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: 60,
  },
  cardVault: {
    width: '100%',
    height: 190,
    borderRadius: ROUNDING.xl,
    padding: SPACING.xl,
    marginBottom: SPACING.lg,
    justifyContent: 'space-between',
    ...SHADOWS.ambient,
    shadowOpacity: 0.2,
    overflow: 'hidden',
    position: 'relative',
  },
  cardHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 2,
  },
  cardBrandGroup: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
  },
  cardBrandName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  cardNumberBox: {
    zIndex: 2,
    alignItems: 'center',
  },
  cardNumberText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 3,
  },
  cardFooter: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    zIndex: 2,
  },
  footerCol: {
    alignItems: 'flex-end',
  },
  footerLabel: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 10,
    fontWeight: '700',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  footerVal: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  cardGlass: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.05)',
    zIndex: 1,
  },
  addCardBtn: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceLowest,
    borderRadius: ROUNDING.xl,
    padding: SPACING.lg,
    marginTop: SPACING.sm,
    ...SHADOWS.ambient,
  },
  pressedBtn: {
    transform: [{ scale: 0.98 }],
    backgroundColor: COLORS.surfaceLow,
  },
  plusIconBox: {
    width: 52,
    height: 52,
    borderRadius: ROUNDING.md,
    backgroundColor: COLORS.surfaceLow,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.md,
  },
  addCardTexts: {
    alignItems: 'flex-end',
    flex: 1,
  },
  addCardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primary,
  },
  addCardSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '600',
    marginTop: 2,
  },
  securityBox: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    gap: 10,
    backgroundColor: COLORS.surfaceLow,
    padding: 16,
    borderRadius: ROUNDING.md,
  },
  securityText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '700',
    textAlign: 'center',
  },
});
