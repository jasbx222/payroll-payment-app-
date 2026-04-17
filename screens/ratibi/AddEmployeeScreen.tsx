import { ArrowRight, Banknote, Briefcase, CalendarDays, CreditCard, User } from 'lucide-react-native';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View, ActivityIndicator } from 'react-native';
import { COLORS, ROUNDING, SHADOWS, SPACING } from '../../constants/theme';
import useMutationData from '@/hooks/useMutationData';
import { ratibiApi } from '@/api/ratibi';
import { useTranslation } from 'react-i18next';

export default function AddEmployeeScreen({ navigation }: any) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    salary: '',
    payout_day: '',
    card_number: '',
  });

  const addEmployeeMutation = useMutationData({
    serviceFN: (data: any) => ratibiApi.addEmployee(data),
    key: 'employees_list',
    onSuccess: () => {
      navigation.goBack();
    }
  });

  const handleSave = () => {
    if (!formData.name || !formData.salary || !formData.payout_day) {
      return;
    }
    
    addEmployeeMutation.mutate({
      ...formData,
      salary: parseFloat(formData.salary),
      payout_day: parseInt(formData.payout_day),
    });
  };

  const renderInput = (label: string, icon: any, placeholder: string, id: keyof typeof formData, extraProps = {}) => (
    <View style={styles.inputGroup}>
      <Text style={[styles.label, isRTL ? { textAlign: 'right' } : { textAlign: 'left' }]}>{label}</Text>
      <View style={[
        styles.inputWrapper,
        isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' },
        focusedInput === id && styles.inputWrapperFocused
      ]}>
        <View style={styles.iconBox}>
          {React.createElement(icon, {
            size: 20,
            color: focusedInput === id ? COLORS.secondary : COLORS.textSecondary
          })}
        </View>
        <TextInput
          style={[styles.input, isRTL ? { textAlign: 'right' } : { textAlign: 'left' }]}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textSecondary}
          onFocus={() => setFocusedInput(id)}
          onBlur={() => setFocusedInput(null)}
          value={formData[id]}
          onChangeText={(text) => setFormData({ ...formData, [id]: text })}
          {...extraProps}
        />
        {focusedInput === id && <View style={styles.activeUnderline} />}
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <View style={[styles.header, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
        <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
          {isRTL ? <ArrowRight size={24} color={COLORS.primary} /> : <ArrowRight size={24} color={COLORS.primary} style={{ transform: [{ rotate: '180deg' }] }} />}
        </Pressable>
        <Text style={styles.title}>{t('dashboard.quick.new_employee')}</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView style={styles.formContent} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

        <View style={styles.sectionVault}>
          <Text style={[styles.sectionTitle, isRTL ? { textAlign: 'right' } : { textAlign: 'left' }]}>{t('register.step_0')}</Text>
          {renderInput(t('forms.full_name'), User, t('forms.placeholder_name'), 'name')}
          {renderInput(t('forms.role'), Briefcase, t('forms.placeholder_role'), 'role')}
        </View>

        <View style={styles.sectionVault}>
          <Text style={[styles.sectionTitle, isRTL ? { textAlign: 'right' } : { textAlign: 'left' }]}>{t('add_employee.financial_scheduling') || 'Financial Scheduling'}</Text>
          <View style={[styles.row, isRTL ? { flexDirection: 'row-reverse' } : { flexDirection: 'row' }]}>
            <View style={[{ flex: 1 }, isRTL ? { marginLeft: SPACING.md } : { marginRight: SPACING.md }]}>
              {renderInput(`${t('forms.salary')} (${t('employees.currency')})`, Banknote, t('forms.placeholder_salary'), 'salary', { keyboardType: 'numeric' })}
            </View>
            <View style={{ flex: 1 }}>
              {renderInput(t('forms.payout_day'), CalendarDays, t('forms.placeholder_day'), 'payout_day', { keyboardType: 'numeric' })}
            </View>
          </View>
          {renderInput(t('forms.card_number'), CreditCard, t('forms.placeholder_card'), 'card_number', { keyboardType: 'number-pad' })}
        </View>

      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.primaryBtn, 
            (pressed || addEmployeeMutation.isPending) && styles.btnPressed,
            addEmployeeMutation.isPending && { opacity: 0.7 }
          ]}
          onPress={handleSave}
          disabled={addEmployeeMutation.isPending}
        >
          {addEmployeeMutation.isPending ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.primaryBtnText}>{t('add_employee.save_btn') || 'Save & Activate Employee'}</Text>
          )}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: 60,
    paddingBottom: SPACING.lg,
    backgroundColor: COLORS.surface,
  },
  backBtn: {
    padding: 8,
    backgroundColor: COLORS.surfaceLow,
    borderRadius: ROUNDING.md,
  },
  btnPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.9,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.primary,
  },
  formContent: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  sectionVault: {
    marginBottom: SPACING.xl,
    backgroundColor: COLORS.surfaceLowest,
    padding: SPACING.lg,
    borderRadius: ROUNDING.xl,
    ...SHADOWS.ambient,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: SPACING.lg,
    textAlign: 'right',
  },
  row: {
    flexDirection: 'row-reverse',
  },
  inputGroup: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginBottom: 8,
    textAlign: 'right',
  },
  inputWrapper: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceLow,
    borderRadius: ROUNDING.md,
    position: 'relative',
    height: 54,
  },
  inputWrapperFocused: {
    backgroundColor: COLORS.surfaceLowest,
    ...SHADOWS.ambient,
    shadowRadius: 10,
    shadowOpacity: 0.1,
  },
  activeUnderline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: COLORS.secondary,
    borderBottomLeftRadius: ROUNDING.md,
    borderBottomRightRadius: ROUNDING.md,
  },
  iconBox: {
    paddingHorizontal: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    paddingHorizontal: 4,
    fontSize: 15,
    color: COLORS.textPrimary,
    textAlign: 'right',
    fontWeight: '600',
  },
  footer: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface,
    paddingBottom: Platform.OS === 'ios' ? 40 : SPACING.lg,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: ROUNDING.md,
    alignItems: 'center',
    ...SHADOWS.ambient,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.2,
  },
  primaryBtnText: {
  },
});
