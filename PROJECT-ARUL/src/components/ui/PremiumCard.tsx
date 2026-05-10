import React from 'react';
import { View, ViewProps } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface PremiumCardProps extends ViewProps {
  variant?: 'glass' | 'solid' | 'gradient';
  children: React.ReactNode;
  className?: string;
}

export const PremiumCard: React.FC<PremiumCardProps> = ({ 
  variant = 'glass', 
  children, 
  className,
  ...props 
}) => {
  const containerStyle = cn(
    "rounded-4xl overflow-hidden border border-white/10",
    variant === 'solid' ? "bg-slate-800 shadow-premium" : "bg-transparent",
    className
  );

  if (variant === 'gradient') {
    return (
      <View className={containerStyle} {...props}>
        <LinearGradient
          colors={['#00E5FF', '#7C4DFF']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="p-6"
        >
          {children}
        </LinearGradient>
      </View>
    );
  }

  return (
    <View className={containerStyle} {...props}>
      <BlurView intensity={20} tint="dark" className="p-6">
        {children}
      </BlurView>
    </View>
  );
};
