import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, SafeAreaView, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppTranslation } from '@/src/hooks/useAppTranslation';
import { Typography } from '@/src/components/ui/Typography';
import { PremiumCard } from '@/src/components/ui/PremiumCard';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withRepeat, 
  withTiming, 
  withSpring,
  interpolate,
  Extrapolate,
  FadeIn
} from 'react-native-reanimated';
import { Lock, Languages, ShieldCheck, ChevronRight } from 'lucide-react-native';
import { SettingsRepo } from '@/src/database/repository/SettingsRepo';

const { width, height } = Dimensions.get('window');

const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

export default function Login() {
  const { t, toggleLanguage, currentLanguage } = useAppTranslation();
  const router = useRouter();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  
  const blob1Pos = useSharedValue(0);
  const blob2Pos = useSharedValue(0);

  useEffect(() => {
    blob1Pos.value = withRepeat(withTiming(1, { duration: 10000 }), -1, true);
    blob2Pos.value = withRepeat(withTiming(1, { duration: 12000 }), -1, true);
  }, []);

  const blob1Style = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(blob1Pos.value, [0, 1], [-50, 50]) },
      { translateY: interpolate(blob1Pos.value, [0, 1], [-20, 100]) },
    ],
  }));

  const blob2Style = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(blob2Pos.value, [0, 1], [width - 100, width - 200]) },
      { translateY: interpolate(blob2Pos.value, [0, 1], [height / 2, height / 2 + 100]) },
    ],
  }));

  const handleKeyPress = (num: string) => {
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      if (newPin.length === 4) {
        verifyPin(newPin);
      }
    }
  };

  const verifyPin = async (finalPin: string) => {
    // For demo/offline, we just check if it matches "1234" or if it's the first time
    // In production, you'd compare with SettingsRepo.get('auth_pin')
    if (finalPin === '1234') {
      router.replace('/(tabs)');
    } else {
      setError(true);
      setTimeout(() => {
        setPin('');
        setError(false);
      }, 1000);
    }
  };

  const renderDot = (index: number) => {
    const active = pin.length > index;
    return (
      <View 
        key={index}
        className={`w-4 h-4 rounded-full mx-3 border ${
          error ? 'border-error bg-error' : 
          active ? 'border-brand-accent bg-brand-accent' : 'border-white/30 bg-transparent'
        }`}
      />
    );
  };

  const renderKey = (num: string) => (
    <Pressable 
      onPress={() => handleKeyPress(num)}
      className="w-20 h-20 items-center justify-center rounded-full bg-white/5 border border-white/5 active:bg-white/10 m-2"
    >
      <Typography variant="h2" weight="bold">{num}</Typography>
    </Pressable>
  );

  return (
    <View className="flex-1 bg-slate-950">
      {/* Animated Background Blobs */}
      <Animated.View 
        style={[blob1Style]} 
        className="absolute w-80 h-80 bg-brand-500/20 rounded-full blur-3xl" 
      />
      <Animated.View 
        style={[blob2Style]} 
        className="absolute w-64 h-64 bg-royal-500/20 rounded-full blur-3xl" 
      />

      <SafeAreaView className="flex-1 px-8 items-center justify-center">
        {/* Top Header */}
        <Animated.View entering={FadeIn.delay(200)} className="items-center mb-12">
          <View className="w-20 h-20 bg-brand-500/20 rounded-3xl items-center justify-center border border-brand-500/30 mb-6 shadow-2xl shadow-brand-500">
            <Lock color="#00E5FF" size={40} strokeWidth={2} />
          </View>
          <Typography variant="h1" weight="bold" className="text-center">Welcome Back</Typography>
          <Typography variant="body" className="text-slate-500 mt-2">Enter your 4-digit security PIN</Typography>
        </Animated.View>

        {/* PIN Entry Area */}
        <Animated.View entering={FadeIn.delay(400)} className="flex-row mb-16">
          {[0, 1, 2, 3].map(renderDot)}
        </Animated.View>

        {/* Custom Keypad */}
        <Animated.View entering={FadeIn.delay(600)} className="flex-row flex-wrap justify-center max-w-[300px]">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(renderKey)}
          <View className="w-20 m-2" />
          {renderKey('0')}
          <Pressable 
            onPress={() => setPin(pin.slice(0, -1))}
            className="w-20 h-20 items-center justify-center m-2"
          >
            <Typography variant="body" weight="bold" className="text-slate-500">DEL</Typography>
          </Pressable>
        </Animated.View>

        {/* Language & Extra Actions */}
        <Animated.View entering={FadeIn.delay(800)} className="absolute bottom-12 flex-row items-center gap-6">
          <Pressable onPress={toggleLanguage} className="flex-row items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/5">
            <Languages color="#94A3B8" size={18} />
            <Typography variant="caption" weight="bold" className="text-slate-400">
              {currentLanguage === 'en' ? 'தமிழ்' : 'English'}
            </Typography>
          </Pressable>
          <Typography variant="caption" weight="medium" className="text-slate-600">Forgot PIN?</Typography>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}
