import React, { useState, useCallback } from 'react';
import { View, FlatList, SafeAreaView, TextInput, Pressable, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import { useFocusEffect, useRouter } from 'expo-router';
import { useAppTranslation } from '@/src/hooks/useAppTranslation';
import { Typography } from '@/src/components/ui/Typography';
import { PremiumCard } from '@/src/components/ui/PremiumCard';
import { CowRepo } from '@/src/database/repository/CowRepo';
import { Cow } from '@/src/database/types';
import { Search, Filter, MapPin, Hash, Trash2, Edit3, ChevronRight } from 'lucide-react-native';
import Animated, { FadeInDown, Layout } from 'react-native-reanimated';

export default function Records() {
  const { t } = useAppTranslation();
  const router = useRouter();
  const [cows, setCows] = useState<Cow[]>([]);
  const [search, setSearch] = useState('');
  const [selectedVillage, setSelectedVillage] = useState<string | null>(null);
  const [villages, setVillages] = useState<string[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [search, selectedVillage])
  );

  const loadData = async () => {
    const data = await CowRepo.getAll({ search, village: selectedVillage || undefined });
    const villageList = await CowRepo.getVillages();
    setCows(data);
    setVillages(villageList);
  };

  const renderCowCard = ({ item, index }: { item: Cow, index: number }) => (
    <Animated.View 
      entering={FadeInDown.delay(index * 100)} 
      layout={Layout.springify()}
    >
      <Pressable onPress={() => router.push(`/cow/${item.id}`)}>
        <PremiumCard className="mb-4 p-0">
          <View className="flex-row">
            {/* Image Placeholder or Actual Image */}
            <View className="w-28 h-32 bg-slate-800 rounded-l-4xl overflow-hidden items-center justify-center">
              {item.image_uri ? (
                <Image source={{ uri: item.image_uri }} className="w-full h-full" />
              ) : (
                <Typography variant="h1" className="text-slate-700">{item.name.charAt(0)}</Typography>
              )}
            </View>

            <View className="flex-1 p-4 justify-between">
              <View>
                <View className="flex-row items-center justify-between">
                  <Typography variant="h3" weight="bold">{item.name}</Typography>
                  <View className="bg-brand-500/10 px-2 py-0.5 rounded-lg">
                    <Typography variant="label" className="text-brand-500 text-[10px]">{item.breed}</Typography>
                  </View>
                </View>
                
                <View className="flex-row items-center mt-2 gap-1">
                  <Hash color="#94A3B8" size={12} />
                  <Typography variant="caption" className="text-slate-500">{item.tag_number}</Typography>
                </View>

                <View className="flex-row items-center mt-1 gap-1">
                  <MapPin color="#94A3B8" size={12} />
                  <Typography variant="caption" className="text-slate-500">{item.village || 'No Village'}</Typography>
                </View>
              </View>

              <View className="flex-row items-center justify-end gap-3">
                <Pressable 
                  onPress={() => CowRepo.softDelete(item.id!).then(loadData)}
                  className="w-8 h-8 rounded-full bg-error/10 items-center justify-center"
                >
                  <Trash2 color="#EF4444" size={16} />
                </Pressable>
              </View>
            </View>
          </View>
        </PremiumCard>
      </Pressable>
    </Animated.View>
  );

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <View className="flex-1 px-6 pt-12">
        <Typography variant="h1" weight="bold" className="mb-6">Cattle Records</Typography>

        {/* Search & Filter */}
        <View className="flex-row gap-3 mb-6">
          <View className="flex-1 h-14 bg-white/5 border border-white/10 rounded-2xl flex-row items-center px-4">
            <Search color="#64748B" size={20} />
            <TextInput 
              placeholder="Search by name or tag..."
              placeholderTextColor="#64748B"
              className="flex-1 ml-3 text-white"
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <Pressable className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl items-center justify-center">
            <Filter color="#00E5FF" size={20} />
          </Pressable>
        </View>

        {/* Village Filters */}
        {villages.length > 0 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6 -mx-6 px-6 max-h-10">
            <Pressable 
              onPress={() => setSelectedVillage(null)}
              className={`px-4 h-10 rounded-full border items-center justify-center mr-2 ${!selectedVillage ? 'bg-brand-500 border-brand-500' : 'bg-transparent border-white/10'}`}
            >
              <Typography variant="caption" weight="bold" className={!selectedVillage ? 'text-slate-950' : 'text-slate-500'}>All</Typography>
            </Pressable>
            {villages.map(v => (
              <Pressable 
                key={v}
                onPress={() => setSelectedVillage(v)}
                className={`px-4 h-10 rounded-full border items-center justify-center mr-2 \${selectedVillage === v ? 'bg-brand-500 border-brand-500' : 'bg-transparent border-white/10'}`}
              >
                <Typography variant="caption" weight="bold" className={selectedVillage === v ? 'text-slate-950' : 'text-slate-500'}>{v}</Typography>
              </Pressable>
            ))}
          </ScrollView>
        )}

        {/* List */}
        <FlatList
          data={cows}
          renderItem={renderCowCard}
          keyExtractor={(item) => item.id!.toString()}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={() => (
            <View className="items-center justify-center py-20 opacity-30">
              <Typography variant="h2" className="mt-4">No Cattle Found</Typography>
              <Typography variant="body">Try adjusting your search or filters</Typography>
            </View>
          )}
          contentContainerStyle={{ paddingBottom: 150 }}
        />
      </View>
    </SafeAreaView>
  );
}
