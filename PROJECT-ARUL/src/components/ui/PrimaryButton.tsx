import React from 'react';
import { Pressable, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Typography } from './Typography';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { LinearGradient } from 'expo-linear-gradient';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'glass';
  icon?: React.ReactNode;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({ 
  label, 
  onPress, 
  className,
  variant = 'primary',
  icon
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => (scale.value = withSpring(0.96));
  const handlePressOut = () => (scale.value = withSpring(1));

  const renderContent = () => (
    <View className="flex-row items-center justify-center gap-2">
      {icon}
      <Typography 
        weight="bold" 
        className={cn(
          "text-lg",
          variant === 'primary' ? "text-slate-950" : "text-white"
        )}
      >
        {label}
      </Typography>
    </View>
  );

  if (variant === 'primary') {
    return (
      <AnimatedPressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        style={animatedStyle}
        className={cn("h-16 rounded-3xl overflow-hidden shadow-lg shadow-brand-500/40", className)}
      >
        <LinearGradient
          colors={['#00E5FF', '#00BCD4']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          className="flex-1 items-center justify-center"
        >
          {renderContent()}
        </LinearGradient>
      </AnimatedPressable>
    );
  }

  return (
    <AnimatedPressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
      style={animatedStyle}
      className={cn(
        "h-16 rounded-3xl items-center justify-center px-6 border",
        variant === 'secondary' && "bg-royal-500 border-royal-500 shadow-lg shadow-royal-500/30",
        variant === 'outline' && "bg-transparent border-white/20",
        variant === 'glass' && "bg-white/5 border-white/10",
        className
      )}
    >
      {renderContent()}
    </AnimatedPressable>
  );
};
