import React from 'react';
import { View, Pressable, Switch } from 'react-native';
import { Typography } from './Typography';
import { ChevronRight } from 'lucide-react-native';

interface SettingItemProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  value?: boolean;
  onValueChange?: (val: boolean) => void;
  type?: 'toggle' | 'link' | 'text';
  rightText?: string;
}

export const SettingItem: React.FC<SettingItemProps> = ({
  icon,
  title,
  subtitle,
  onPress,
  value,
  onValueChange,
  type = 'link',
  rightText
}) => {
  return (
    <Pressable 
      onPress={onPress}
      className="flex-row items-center justify-between py-4 active:opacity-60"
    >
      <View className="flex-row items-center flex-1">
        <View className="w-10 h-10 bg-white/5 rounded-xl items-center justify-center mr-4 border border-white/5">
          {icon}
        </View>
        <View className="flex-1">
          <Typography weight="bold" className="text-lg">{title}</Typography>
          {subtitle && <Typography variant="caption" className="text-slate-500">{subtitle}</Typography>}
        </View>
      </View>

      {type === 'toggle' && (
        <Switch 
          value={value} 
          onValueChange={onValueChange}
          trackColor={{ false: '#1E293B', true: '#00E5FF' }}
          thumbColor="white"
        />
      )}

      {type === 'link' && (
        <View className="flex-row items-center gap-2">
          {rightText && <Typography className="text-slate-500">{rightText}</Typography>}
          <ChevronRight color="#475569" size={20} />
        </View>
      )}
    </Pressable>
  );
};
