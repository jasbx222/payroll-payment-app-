import { ratibiApi } from '@/api/ratibi';
import useMutationData from '@/hooks/useMutationData';
import useQueryData from '@/hooks/useQueryData';
import { ArrowRight, Bell, CheckCircle2, CreditCard, ShieldAlert } from 'lucide-react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { RefreshControl } from 'react-native-gesture-handler';
import { COLORS, FONTS, ROUNDING, SHADOWS, SPACING } from '../../constants/theme';

export default function NotificationsScreen({ navigation }: any) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const { data: notifications, isLoading, refetch } = useQueryData<any[]>({
    key: 'notifications_list',
    serviceFN: () => ratibiApi.getNotifications(),
  });

  const markAllMutation = useMutationData({
    serviceFN: () => ratibiApi.markAllNotificationsRead(),
    key: 'notifications_list',
    onSuccess: () => refetch(),
  });

  const markReadMutation = useMutationData({
    serviceFN: (id: number) => ratibiApi.markNotificationRead(id),
    key: 'notifications_list',
    onSuccess: () => refetch(),
  });

  const markAllAsRead = () => {
    markAllMutation.mutate('');
  };

  const handlePress = (id: number, isRead: boolean) => {
    if (!isRead) {
      markReadMutation.mutate(id);
    }
  };

  const NotificationItem = ({ item }: any) => {
    const isRead = !!item.read_at;
    let Icon = Bell;
    let iconColor = COLORS.primary;
    let boxColor = COLORS.surfaceLow;

    if (item.type === 'warning' || item.type === 'error') {
      Icon = ShieldAlert;
      iconColor = COLORS.error;
      boxColor = '#FEF2F2';
    } else if (item.type === 'success') {
      Icon = CheckCircle2;
      iconColor = COLORS.secondary;
      boxColor = COLORS.secondaryLight;
    } else if (item.type === 'info') {
      Icon = CreditCard;
      iconColor = COLORS.primary;
      boxColor = COLORS.surfaceLow;
    }

    return (
      <Pressable
        style={({ pressed }) => [
          styles.notificationCard,
          !isRead && styles.unreadCard,
          pressed && styles.pressedCard
        ]}
        onPress={() => handlePress(item.id, isRead)}
      >
        <View style={styles.cardHeader}>
          <View style={styles.headerRight}>
            <View style={[styles.iconBox, { backgroundColor: boxColor }]}>
              <Icon size={20} color={iconColor} />
            </View>
            <View style={styles.titleGroup}>
              <Text style={styles.notifTitle}>{item.title}</Text>
              <Text style={styles.notifTime}>{new Date(item.created_at).toLocaleDateString(i18n.language)}</Text>
            </View>
          </View>
          {!isRead && <View style={styles.unreadDot} />}
        </View>
        <Text style={styles.notifDesc}>{item.message}</Text>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      {/* Vault Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
            <ArrowRight size={22} color={COLORS.primary} />
          </Pressable>
          <Text style={styles.headerTitle}>{t('notifications.title') || 'التنبيهات'}</Text>
          <Pressable style={styles.readAllBtn} onPress={markAllAsRead}>
            <CheckCircle2 size={18} color={COLORS.primary} />
          </Pressable>
        </View>
        <Text style={styles.headerSubtitle}>{t('notifications.subtitle') || 'تابع آخر التحديثات والنشاطات المالية.'}</Text>
      </View>

      <FlatList
        data={notifications}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <NotificationItem item={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={refetch} tintColor={COLORS.primary} />}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Bell size={48} color={COLORS.surfaceLow} />
            <Text style={styles.emptyText}>{t('notifications.empty') || 'لا توجد إشعارات جديدة'}</Text>
          </View>
        }
      />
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
    marginBottom: SPACING.sm,
  },
  backBtn: {
    padding: 8,
    backgroundColor: COLORS.surfaceLow,
    borderRadius: ROUNDING.md,
  },
  readAllBtn: {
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
  headerSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    fontWeight: '600',
    lineHeight: 13 * FONTS.lineHeightMultiplier,
    marginTop: 4,
  },
  list: {
    padding: SPACING.lg,
    paddingBottom: 40,
  },
  notificationCard: {
    backgroundColor: COLORS.surfaceLowest,
    padding: SPACING.lg,
    borderRadius: ROUNDING.xl,
    marginBottom: SPACING.md,
    ...SHADOWS.ambient,
  },
  unreadCard: {
    backgroundColor: COLORS.surface,
    shadowOpacity: 0.1,
  },
  pressedCard: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  cardHeader: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  headerRight: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    flex: 1,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: ROUNDING.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.md,
  },
  titleGroup: {
    alignItems: 'flex-end',
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.secondary,
    marginTop: 8,
    marginRight: 4,
  },
  notifTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
    lineHeight: 16 * FONTS.lineHeightMultiplier,
  },
  notifTime: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '700',
    marginTop: 2,
  },
  notifDesc: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
    textAlign: 'right',
    fontWeight: '600',
  },
  emptyBox: {
    alignItems: 'center',
    marginTop: 100,
  },
  emptyText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    fontWeight: '700',
    marginTop: 16,
  },
});
