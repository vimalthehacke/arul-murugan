import React from 'react';
import { View, ScrollView, SafeAreaView, Alert } from 'react-native';
import { useAppTranslation } from '@/src/hooks/useAppTranslation';
import { Typography } from '@/src/components/ui/Typography';
import { PremiumCard } from '@/src/components/ui/PremiumCard';
import { SettingItem } from '@/src/components/ui/SettingItem';
import { 
  Languages, 
  Moon, 
  Bell, 
  ShieldCheck, 
  Database, 
  Share2, 
  Info,
  LogOut
} from 'lucide-react-native';
import { ReportService } from '@/src/services/ReportService';
import { BackupService } from '@/src/services/BackupService';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function Settings() {
  const { t, toggleLanguage, currentLanguage } = useAppTranslation();

  const handleExportExcel = async () => {
    try {
      await ReportService.exportCowsExcel();
    } catch (e) {
      Alert.alert("Error", "Failed to export data.");
    }
  };

  const handleBackup = async () => {
    try {
      const path = await BackupService.createLocalBackup();
      Alert.alert("Success", "Local backup created successfully.");
    } catch (e) {
      Alert.alert("Error", "Failed to create backup.");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <ScrollView 
        className="flex-1 px-6 pt-12"
        showsVerticalScrollIndicator={false}
      >
        <Typography variant="h1" weight="bold" className="mb-8">Settings</Typography>

        {/* Preferences Section */}
        <Animated.View entering={FadeInDown.delay(100)}>
          <Typography variant="label" className="text-slate-500 mb-4 ml-2">Preferences</Typography>
          <PremiumCard className="mb-8 py-2">
            <SettingItem 
              icon={<Languages color="#00E5FF" size={20} />}
              title="Language"
              subtitle="Switch between EN and TA"
              rightText={currentLanguage === 'en' ? 'English' : 'தமிழ்'}
              onPress={toggleLanguage}
            />
            <View className="h-[1px] bg-white/5 mx-4" />
            <SettingItem 
              icon={<Moon color="#00E5FF" size={20} />}
              title="Dark Mode"
              subtitle="Premium dark experience"
              type="toggle"
              value={true}
            />
            <View className="h-[1px] bg-white/5 mx-4" />
            <SettingItem 
              icon={<Bell color="#00E5FF" size={20} />}
              title="Notifications"
              subtitle="PD checks and calving alerts"
              type="toggle"
              value={true}
            />
          </PremiumCard>
        </Animated.View>

        {/* Security & Data Section */}
        <Animated.View entering={FadeInDown.delay(300)}>
          <Typography variant="label" className="text-slate-500 mb-4 ml-2">Security & Data</Typography>
          <PremiumCard className="mb-8 py-2">
            <SettingItem 
              icon={<ShieldCheck color="#9C27B0" size={20} />}
              title="PIN Management"
              subtitle="Change your 4-digit PIN"
            />
            <View className="h-[1px] bg-white/5 mx-4" />
            <SettingItem 
              icon={<Database color="#9C27B0" size={20} />}
              title="Local Backup"
              subtitle="Create offline snapshot"
              onPress={handleBackup}
            />
            <View className="h-[1px] bg-white/5 mx-4" />
            <SettingItem 
              icon={<Share2 color="#9C27B0" size={20} />}
              title="Export to Excel"
              subtitle="Download herd data as .xlsx"
              onPress={handleExportExcel}
            />
          </PremiumCard>
        </Animated.View>

        {/* App Info Section */}
        <Animated.View entering={FadeInDown.delay(500)}>
          <Typography variant="label" className="text-slate-500 mb-4 ml-2">Application</Typography>
          <PremiumCard className="mb-8 py-2">
            <SettingItem 
              icon={<Info color="#64748B" size={20} />}
              title="About Version"
              rightText="v1.0.4 PRO"
            />
            <View className="h-[1px] bg-white/5 mx-4" />
            <SettingItem 
              icon={<LogOut color="#EF4444" size={20} />}
              title="Lock Application"
              onPress={() => Alert.alert("Locking", "Session will be terminated.")}
            />
          </PremiumCard>
        </Animated.View>

        <View className="h-40" />
      </ScrollView>
    </SafeAreaView>
  );
}
