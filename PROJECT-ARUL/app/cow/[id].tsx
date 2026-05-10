import React, { useState, useCallback } from 'react';
import { View, ScrollView, SafeAreaView, Pressable, Image, Alert } from 'react-native';
import { useLocalSearchParams, useRouter, useFocusEffect } from 'expo-router';
import { useAppTranslation } from '@/src/hooks/useAppTranslation';
import { Typography } from '@/src/components/ui/Typography';
import { PremiumCard } from '@/src/components/ui/PremiumCard';
import { CowRepo } from '@/src/database/repository/CowRepo';
import { InseminationRepo } from '@/src/database/repository/AIRepo';
import { Cow, InseminationRecord } from '@/src/database/types';
import { ChevronLeft, Calendar, User, Hash, Activity, CheckCircle2, XCircle, Clock, Share } from 'lucide-react-native';
import { ReportService } from '@/src/services/ReportService';
import Animated, { FadeInUp, FadeInRight } from 'react-native-reanimated';
import dayjs from 'dayjs';

export default function CowDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { t } = useAppTranslation();
  const [cow, setCow] = useState<Cow | null>(null);
  const [history, setHistory] = useState<InseminationRecord[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [id])
  );

  const loadData = async () => {
    const cowData = await CowRepo.getById(Number(id));
    const historyData = await InseminationRepo.getByCowId(Number(id));
    setCow(cowData);
    setHistory(historyData);
  };

  const getStatusColor = (result?: string) => {
    if (result === 'positive') return '#10B981';
    if (result === 'negative') return '#EF4444';
    return '#F59E0B';
  };

  if (!cow) return null;

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header with Image */}
        <View className="h-80 w-full relative">
          {cow.image_uri ? (
            <Image source={{ uri: cow.image_uri }} className="w-full h-full" />
          ) : (
            <View className="w-full h-full bg-slate-900 items-center justify-center">
              <Typography variant="h1" className="text-slate-800 text-9xl">{cow.name.charAt(0)}</Typography>
            </View>
          )}
          <LinearGradient 
            colors={['rgba(2, 6, 23, 0.8)', 'transparent']}
            className="absolute top-0 left-0 right-0 h-32 px-6 pt-12 flex-row items-center justify-between"
          >
            <Pressable onPress={() => router.back()} className="w-12 h-12 bg-slate-900/50 rounded-2xl items-center justify-center border border-white/10">
              <ChevronLeft color="white" size={24} />
            </Pressable>
            <Pressable 
              onPress={() => ReportService.generateCowHistoryPDF(Number(id))}
              className="w-12 h-12 bg-brand-500/20 rounded-2xl items-center justify-center border border-brand-500/20"
            >
              <Share color="#00E5FF" size={20} />
            </Pressable>
          </LinearGradient>
        </View>

        <View className="px-6 -mt-12">
          <PremiumCard className="p-6">
            <View className="flex-row justify-between items-start">
              <View>
                <Typography variant="h1" weight="bold">{cow.name}</Typography>
                <Typography className="text-slate-500 mt-1">{cow.breed} • {cow.age}</Typography>
              </View>
              <View className="bg-brand-500/10 px-4 py-2 rounded-2xl">
                <Typography variant="h3" weight="bold" className="text-brand-500">{cow.tag_number}</Typography>
              </View>
            </View>
          </PremiumCard>

          {/* AI History Timeline */}
          <View className="mt-10 mb-6 flex-row items-center justify-between">
            <Typography variant="h2" weight="bold">AI History</Typography>
            <Pressable className="bg-brand-500 px-4 py-2 rounded-xl">
              <Typography variant="caption" weight="bold" className="text-slate-950">Add Attempt</Typography>
            </Pressable>
          </View>

          {history.length === 0 ? (
            <View className="py-20 items-center opacity-30">
              <Activity color="white" size={48} />
              <Typography className="mt-4">No AI records found</Typography>
            </View>
          ) : (
            history.map((record, index) => (
              <Animated.View 
                key={record.id} 
                entering={FadeInUp.delay(index * 100)}
                className="flex-row mb-8"
              >
                <View className="items-center mr-6">
                  <View className="w-4 h-4 rounded-full border-2 border-brand-500 items-center justify-center">
                    <View className="w-2 h-2 bg-brand-500 rounded-full" />
                  </View>
                  <View className="w-0.5 flex-1 bg-white/10 mt-2" />
                </View>

                <PremiumCard className="flex-1 p-5 border-l-4" style={{ borderLeftColor: getStatusColor(record.pregnancy_result) }}>
                  <View className="flex-row justify-between mb-4">
                    <Typography weight="bold" className="text-lg">AI Attempt</Typography>
                    <Typography variant="caption" className="text-slate-500">{dayjs(record.date).format('MMM DD, YYYY')}</Typography>
                  </View>

                  <View className="flex-row gap-4 mb-4">
                    <View className="flex-1 bg-white/5 p-3 rounded-2xl">
                      <Typography variant="label" className="text-slate-500 mb-1">Bull ID</Typography>
                      <Typography weight="bold">{record.bull_id || 'N/A'}</Typography>
                    </View>
                    <View className="flex-1 bg-white/5 p-3 rounded-2xl">
                      <Typography variant="label" className="text-slate-500 mb-1">Result</Typography>
                      <Typography weight="bold" style={{ color: getStatusColor(record.pregnancy_result) }}>
                        {record.pregnancy_result?.toUpperCase() || 'PENDING'}
                      </Typography>
                    </View>
                  </View>

                  {record.pregnancy_result === 'pending' && (
                    <View className="bg-brand-500/5 border border-brand-500/20 p-4 rounded-2xl flex-row items-center">
                      <Clock color="#00E5FF" size={20} />
                      <View className="ml-3">
                        <Typography variant="caption" weight="bold">PD Check Expected</Typography>
                        <Typography variant="caption" className="text-slate-500">
                          {dayjs(record.pregnancy_check_date).format('MMMM DD, YYYY')}
                        </Typography>
                      </View>
                    </View>
                  )}

                  {record.pregnancy_result === 'positive' && (
                    <View className="bg-success/5 border border-success/20 p-4 rounded-2xl flex-row items-center">
                      <Calendar color="#10B981" size={20} />
                      <View className="ml-3">
                        <Typography variant="caption" weight="bold" className="text-success">Expected Calving</Typography>
                        <Typography variant="caption" className="text-slate-500">
                          {dayjs(record.expected_calving_date).format('MMMM DD, YYYY')}
                        </Typography>
                      </View>
                    </View>
                  )}
                </PremiumCard>
              </Animated.View>
            ))
          )}
        </View>
        <View className="h-40" />
      </ScrollView>
    </SafeAreaView>
  );
}

import { LinearGradient } from 'expo-linear-gradient';
