import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CustomInputProps extends TextInputProps {
  label: string;
  error?: string;
  containerClassName?: string;
}

export const CustomInput: React.FC<CustomInputProps> = ({ 
  label, 
  error, 
  containerClassName,
  className,
  ...props 
}) => {
  return (
    <View className={cn("mb-5", containerClassName)}>
      <Text className="text-white/60 text-sm font-medium mb-2 ml-1">
        {label}
      </Text>
      <View 
        className={cn(
          "h-14 bg-white/5 border rounded-2xl px-4 flex-row items-center",
          error ? "border-error" : "border-white/10 focus:border-primary"
        )}
      >
        <TextInput
          className={cn("flex-1 text-white text-lg", className)}
          placeholderTextColor="#64748B"
          {...props}
        />
      </View>
      {error && (
        <Text className="text-error text-xs mt-1 ml-1">{error}</Text>
      )}
    </View>
  );
};
