import { createDrawerNavigator, DrawerContentScrollView } from '@react-navigation/drawer';
import React from 'react';
import { View, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Languages, LogOut, X, LayoutDashboard, Users, Wallet, Settings } from 'lucide-react-native';

import { Theme } from '@/constants/theme';
import { VaultCard } from '@/components/ui/VaultCard';
import { Typography } from '@/components/ui/Typography';
import { toggleLanguage } from '@/locales/i18n';

// Screens
import DashboardScreen from './DashboardScreen';
import EmployeesScreen from './EmployeesScreen';
import TransactionsScreen from './TransactionsScreen';
import SettingsScreen from './SettingsScreen';

const Drawer = createDrawerNavigator();

function DrawerItem({ icon: Icon, label, isActive, onPress, isRTL }: { icon: any, label: string, isActive: boolean, onPress: () => void, isRTL: boolean }) {
  return (
    <Pressable onPress={onPress} style={[styles.drawerItem, isActive && styles.drawerItemActive, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
      <Icon size={24} color={isActive ? Theme.colors.primary : Theme.colors.onSurfaceVariant} strokeWidth={isActive ? 2.5 : 2} />
      <Typography variant="labelLg" color={isActive ? Theme.colors.primary : Theme.colors.onSurfaceVariant} style={{ marginHorizontal: Theme.spacing.md, fontWeight: isActive ? '800' : '600' }}>
        {label}
      </Typography>
    </Pressable>
  );
}

function CustomDrawerContent(props: any) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const dimensions = useWindowDimensions();
  const isLargeScreen = dimensions.width >= 768;
  
  const currentRoute = props.state.routeNames[props.state.index];

  const handleLanguageSwitch = async () => {
    const nextLang = isRTL ? 'en' : 'ar';
    await toggleLanguage(nextLang);
  };

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContent}>
      <View style={styles.header}>
        <View style={[styles.headerRow, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <Typography variant="titleLg" color={Theme.colors.primary} style={{ fontWeight: '800' }}>
            {t('drawer.title')}
          </Typography>
          {!isLargeScreen && (
            <Pressable onPress={() => props.navigation.closeDrawer()} style={styles.closeBtn}>
              <X size={24} color={Theme.colors.onSurfaceVariant} />
            </Pressable>
          )}
        </View>
      </View>

      <View style={styles.linksContainer}>
        <DrawerItem 
          icon={LayoutDashboard} 
          label={t('tabs.dashboard')} 
          isActive={currentRoute === 'Dashboard'} 
          onPress={() => props.navigation.navigate('Dashboard')} 
          isRTL={isRTL} 
        />
        <DrawerItem 
          icon={Users} 
          label={t('tabs.employees')} 
          isActive={currentRoute === 'Employees'} 
          onPress={() => props.navigation.navigate('Employees')} 
          isRTL={isRTL} 
        />
        <DrawerItem 
          icon={Wallet} 
          label={t('tabs.transactions')} 
          isActive={currentRoute === 'Transactions'} 
          onPress={() => props.navigation.navigate('Transactions')} 
          isRTL={isRTL} 
        />
        <DrawerItem 
          icon={Settings} 
          label={t('tabs.settings')} 
          isActive={currentRoute === 'Settings'} 
          onPress={() => props.navigation.navigate('Settings')} 
          isRTL={isRTL} 
        />
      </View>

      <View style={styles.actionsContainer}>
        <VaultCard variant="lowest" as={Pressable} onPress={handleLanguageSwitch} style={[styles.actionBtn, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
          <Languages size={24} color={Theme.colors.primary} />
          <Typography variant="titleSm" color={Theme.colors.onSurface} style={{ marginHorizontal: Theme.spacing.md, fontWeight: '700' }}>
            {t('drawer.switch_language')}
          </Typography>
        </VaultCard>
      </View>

      <View style={styles.footer}>
        <Pressable 
          onPress={() => props.navigation.replace('RatibiSplash')} 
          style={[styles.logoutBtn, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}
        >
          <LogOut size={20} color={Theme.colors.error} />
          <Typography variant="labelSm" color={Theme.colors.error} style={{ marginHorizontal: Theme.spacing.sm, fontWeight: '800' }}>
            {t('drawer.logout')}
          </Typography>
        </Pressable>
      </View>
    </DrawerContentScrollView>
  );
}

export default function MainDrawer() {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const dimensions = useWindowDimensions();
  const isLargeScreen = dimensions.width >= 768;

  return (
    <Drawer.Navigator
      initialRouteName="Dashboard"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerPosition: isRTL ? 'right' : 'left',
        drawerType: isLargeScreen ? 'permanent' : 'slide',
        drawerStyle: {
          backgroundColor: Theme.colors.surface,
          width: isLargeScreen ? 300 : '80%',
        },
      }}
    >
      <Drawer.Screen name="Dashboard" component={DashboardScreen} />
      <Drawer.Screen name="Employees" component={EmployeesScreen} />
      <Drawer.Screen name="Transactions" component={TransactionsScreen} />
      <Drawer.Screen name="Settings" component={SettingsScreen} />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  drawerContent: {
    flex: 1,
    backgroundColor: Theme.colors.surface,
    paddingVertical: Theme.spacing.lg,
  },
  header: {
    paddingHorizontal: Theme.spacing.lg,
    paddingBottom: Theme.spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.surfaceContainerLow,
    marginBottom: Theme.spacing.lg,
  },
  headerRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  closeBtn: {
    padding: 4,
    backgroundColor: Theme.colors.surfaceContainerLow,
    borderRadius: Theme.borderRadius.pill,
  },
  linksContainer: {
    paddingHorizontal: Theme.spacing.md,
    flex: 1,
  },
  drawerItem: {
    padding: Theme.spacing.md,
    borderRadius: Theme.borderRadius.md,
    marginBottom: 4,
    alignItems: 'center',
  },
  drawerItemActive: {
    backgroundColor: Theme.colors.surfaceContainerHighest,
  },
  actionsContainer: {
    paddingHorizontal: Theme.spacing.lg,
  },
  actionBtn: {
    padding: Theme.spacing.md,
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
  },
  footer: {
    padding: Theme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Theme.colors.surfaceContainerLow,
  },
  logoutBtn: {
    alignItems: 'center',
    padding: Theme.spacing.sm,
  },
});
