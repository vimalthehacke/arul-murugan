import React, { useState } from 'react';
import { View, ScrollView, SafeAreaView, KeyboardAvoidingView, Platform, Alert, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useAppTranslation } from '@/src/hooks/useAppTranslation';
import { Typography } from '@/src/components/ui/Typography';
import { CustomInput } from '@/src/components/ui/CustomInput';
import { PrimaryButton } from '@/src/components/ui/PrimaryButton';
import { CowService } from '@/src/services/CowService';
import { ChevronLeft, Camera, X } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import Animated, { FadeIn } from 'react-native-reanimated';

export default function AddCow() {
  const { t } = useAppTranslation();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    name: '',
    tag_number: '',
    breed: '',
    age: '',
    color: '',
    village: '',
    owner_name: '',
    phone: '',
    image_uri: '',
  });

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name) newErrors.name = "Name is required";
    if (!form.tag_number) newErrors.tag_number = "Tag number is required";
    if (form.phone && !/^\d{10}$/.test(form.phone)) newErrors.phone = "Invalid phone number";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setForm({ ...form, image_uri: result.assets[0].uri });
    }
  };

  const handleSave = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      await CowService.registerNewCow(form);
      router.back();
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to save record.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="flex-row items-center justify-between px-6 py-6">
          <Pressable 
            onPress={() => router.back()} 
            className="w-12 h-12 bg-slate-900 rounded-2xl items-center justify-center border border-white/5"
          >
            <ChevronLeft color="white" size={24} />
          </Pressable>
          <Typography variant="h3" weight="bold">Register Cattle</Typography>
          <View className="w-12" />
        </View>

        <ScrollView 
          className="flex-1 px-6 pt-4"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          <Animated.View entering={FadeIn.delay(200)}>
            {/* Image Picker */}
            <View className="items-center mb-8">
              <Pressable 
                onPress={pickImage}
                className="w-40 h-40 bg-slate-900 rounded-5xl border-2 border-dashed border-white/10 items-center justify-center overflow-hidden"
              >
                {form.image_uri ? (
                  <Image source={{ uri: form.image_uri }} className="w-full h-full" />
                ) : (
                  <View className="items-center">
                    <Camera color="#64748B" size={32} />
                    <Typography variant="caption" className="text-slate-500 mt-2">Upload Photo</Typography>
                  </View>
                )}
              </Pressable>
            </View>

            <CustomInput 
              label="Cattle Name *"
              placeholder="e.g. Lakshmi"
              value={form.name}
              onChangeText={(text) => setForm({ ...form, name: text })}
              error={errors.name}
            />
            <CustomInput 
              label="Tag Number *"
              placeholder="e.g. TAG-4420"
              value={form.tag_number}
              onChangeText={(text) => setForm({ ...form, tag_number: text })}
              error={errors.tag_number}
            />

            <View className="flex-row gap-4">
              <View className="flex-1">
                <CustomInput 
                  label="Breed"
                  placeholder="Jersey"
                  value={form.breed}
                  onChangeText={(text) => setForm({ ...form, breed: text })}
                />
              </View>
              <View className="flex-1">
                <CustomInput 
                  label="Age"
                  placeholder="3 Years"
                  value={form.age}
                  onChangeText={(text) => setForm({ ...form, age: text })}
                />
              </View>
            </View>

            <View className="flex-row gap-4">
              <View className="flex-1">
                <CustomInput 
                  label="Color"
                  placeholder="Black/White"
                  value={form.color}
                  onChangeText={(text) => setForm({ ...form, color: text })}
                />
              </View>
              <View className="flex-1">
                <CustomInput 
                  label="Village"
                  placeholder="Salem"
                  value={form.village}
                  onChangeText={(text) => setForm({ ...form, village: text })}
                />
              </View>
            </View>

            <View className="mt-6 border-t border-white/5 pt-6">
              <Typography variant="h3" weight="bold" className="mb-6">Owner Information</Typography>
              <CustomInput 
                label="Owner Name"
                placeholder="Name"
                value={form.owner_name}
                onChangeText={(text) => setForm({ ...form, owner_name: text })}
              />
              <CustomInput 
                label="Phone Number"
                placeholder="10-digit number"
                keyboardType="phone-pad"
                value={form.phone}
                onChangeText={(text) => setForm({ ...form, phone: text })}
                error={errors.phone}
              />
            </View>

            <View className="mt-10 mb-20">
              <PrimaryButton 
                label="Save Record" 
                onPress={handleSave} 
                className={loading ? "opacity-50" : ""}
              />
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
