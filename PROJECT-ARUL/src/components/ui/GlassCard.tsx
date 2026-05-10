import React from 'react';
import { View, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className, intensity = 20 }) => {
  return (
    <View 
      className={cn(
        "rounded-3xl overflow-hidden border border-white/10 bg-white/5",
        className
      )}
    >
      <BlurView intensity={intensity} tint="dark" className="p-5">
        {children}
      </BlurView>
    </View>
  );
};
