import React, { useState, useEffect } from 'react';
import { View, ScrollView, SafeAreaView, Pressable } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { useAppTranslation } from '@/src/hooks/useAppTranslation';
import { Typography } from '@/src/components/ui/Typography';
import { PremiumCard } from '@/src/components/ui/PremiumCard';
import { FloatingActionButton } from '@/src/components/ui/FloatingActionButton';
import { Skeleton } from '@/src/components/ui/Skeleton';
import { SuccessRateChart } from '@/src/components/ui/SuccessRateChart';
import { CowRepo, Cow } from '@/src/database/repository/CowRepo';
import { 
  Users, 
  Baby, 
  AlarmClock, 
  TrendingUp, 
  AlertCircle, 
  Calendar,
  ChevronRight,
  Bell
} from 'lucide-react-native';
import Animated, { 
  FadeInDown, 
  FadeInRight, 
  Layout 
} from 'react-native-reanimated';

export default function Dashboard() {
  const { t } = useAppTranslation();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [cows, setCows] = useState<Cow[]>([]);

  useFocusEffect(
    React.useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    setLoading(true);
    const all = await CowRepo.getAll();
    setCows(all);
    setTimeout(() => setLoading(false), 800);
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <ScrollView 
        className="flex-1 px-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 60, paddingBottom: 150 }}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between mb-8">
          <View>
            <Typography variant="body" weight="medium" className="text-brand-500">Good Morning</Typography>
            <Typography variant="h1" weight="bold">Dashboard</Typography>
          </View>
          <Pressable className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 items-center justify-center">
            <Bell color="#00E5FF" size={24} />
          </Pressable>
        </View>

        {/* Main Stats Grid */}
        <View className="flex-row gap-4 mb-4">
          <Animated.View entering={FadeInDown.delay(100)} className="flex-1">
            <PremiumCard className="p-4 items-center">
              <View className="w-10 h-10 bg-brand-500/10 rounded-xl items-center justify-center mb-3">
                <Users color="#00E5FF" size={20} />
              </View>
              <Typography variant="h2" weight="bold">{loading ? '..' : cows.length}</Typography>
              <Typography variant="caption" className="text-slate-500 uppercase tracking-tighter">Total</Typography>
            </PremiumCard>
          </Animated.View>
          
          <Animated.View entering={FadeInDown.delay(200)} className="flex-1">
            <PremiumCard className="p-4 items-center">
              <View className="w-10 h-10 bg-royal-500/10 rounded-xl items-center justify-center mb-3">
                <Baby color="#9C27B0" size={20} />
              </View>
              <Typography variant="h2" weight="bold">0</Typography>
              <Typography variant="caption" className="text-slate-500 uppercase tracking-tighter">Pregnant</Typography>
            </PremiumCard>
          </Animated.View>
        </View>

        <View className="flex-row gap-4 mb-8">
          <Animated.View entering={FadeInDown.delay(300)} className="flex-1">
            <PremiumCard className="p-4 items-center">
              <View className="w-10 h-10 bg-success/10 rounded-xl items-center justify-center mb-3">
                <AlarmClock color="#10B981" size={20} />
              </View>
              <Typography variant="h2" weight="bold">2</Typography>
              <Typography variant="caption" className="text-slate-500 uppercase tracking-tighter">Due Soon</Typography>
            </PremiumCard>
          </Animated.View>
          
          <Animated.View entering={FadeInDown.delay(400)} className="flex-1">
            <PremiumCard className="p-4 items-center">
              <View className="w-10 h-10 bg-warning/10 rounded-xl items-center justify-center mb-3">
                <TrendingUp color="#F59E0B" size={20} />
              </View>
              <Typography variant="h2" weight="bold">82%</Typography>
              <Typography variant="caption" className="text-slate-500 uppercase tracking-tighter">AI Success</Typography>
            </PremiumCard>
          </Animated.View>
        </View>

        {/* Success Rate & Insights */}
        <Animated.View entering={FadeInDown.delay(500)}>
          <PremiumCard variant="gradient" className="flex-row items-center justify-between p-6 mb-8">
            <View className="flex-1">
              <Typography variant="h3" weight="bold" className="text-slate-950">Performance</Typography>
              <Typography variant="body" className="text-slate-950/70 mt-1">Your AI success rate has increased by 5% this month.</Typography>
              <Pressable className="mt-4 bg-slate-950 px-4 py-2 rounded-xl self-start">
                <Typography variant="caption" weight="bold" className="text-brand-500">View Report</Typography>
              </Pressable>
            </View>
            <SuccessRateChart percentage={82} size={100} strokeWidth={8} />
          </PremiumCard>
        </Animated.View>

        {/* Smart Alerts */}
        <Typography variant="h3" weight="bold" className="mb-4">Smart Alerts</Typography>
        <Animated.View entering={FadeInDown.delay(600)}>
          <PremiumCard className="mb-8 border-l-4 border-l-brand-accent bg-brand-accent/5">
            <View className="flex-row items-center">
              <View className="w-10 h-10 bg-brand-accent/20 rounded-full items-center justify-center mr-4">
                <AlertCircle color="#00E5FF" size={20} />
              </View>
              <View className="flex-1">
                <Typography weight="bold">Check PD for TAG-4421</Typography>
                <Typography variant="caption" className="text-slate-500">Recommended checking date is today.</Typography>
              </View>
              <ChevronRight color="#334155" size={20} />
            </View>
          </PremiumCard>
        </Animated.View>

        {/* Reminder Timeline */}
        <View className="flex-row items-center justify-between mb-4">
          <Typography variant="h3" weight="bold">Timeline</Typography>
          <Typography variant="caption" className="text-brand-500 font-bold">Upcoming</Typography>
        </View>

        {[
          { title: 'Pregnancy Check', date: 'Oct 12', cow: 'Lakshmi' },
          { title: 'Vaccination', date: 'Oct 15', cow: 'TAG-9092' },
        ].map((item, index) => (
          <Animated.View 
            key={index} 
            entering={FadeInRight.delay(700 + index * 100)}
            className="flex-row mb-6 items-start"
          >
            <View className="items-center mr-6">
              <View className="w-3 h-3 bg-brand-accent rounded-full mb-1" />
              <View className="w-0.5 h-16 bg-white/10" />
            </View>
            <PremiumCard className="flex-1 py-4 px-5">
              <View className="flex-row justify-between">
                <Typography weight="bold">{item.title}</Typography>
                <Typography variant="caption" className="text-brand-500">{item.date}</Typography>
              </View>
              <Typography variant="caption" className="text-slate-500 mt-1">Cattle: {item.cow}</Typography>
            </PremiumCard>
          </Animated.View>
        ))}

      </ScrollView>

      <FloatingActionButton onPress={() => router.push('/add-cow')} />
    </SafeAreaView>
  );
}
