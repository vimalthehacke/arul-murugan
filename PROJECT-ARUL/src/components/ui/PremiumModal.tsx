import React from 'react';
import { Modal, View, Pressable, SafeAreaView, PanResponder } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withSpring, 
  FadeIn, 
  SlideInDown,
  FadeOut,
  SlideOutDown
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { X } from 'lucide-react-native';
import { Typography } from './Typography';

interface PremiumModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const PremiumModal: React.FC<PremiumModalProps> = ({ 
  visible, 
  onClose, 
  title, 
  children 
}) => {
  if (!visible) return null;

  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end">
        <Animated.View 
          entering={FadeIn}
          exiting={FadeOut}
          className="absolute inset-0 bg-slate-950/60"
        >
          <Pressable className="flex-1" onPress={onClose} />
        </Animated.View>

        <Animated.View
          entering={SlideInDown.springify().damping(20).stiffness(100)}
          exiting={SlideOutDown}
          className="bg-slate-900 rounded-t-5xl border-t border-white/10 max-h-[90%] pb-10"
        >
          <View className="items-center pt-4 pb-2">
            <View className="w-12 h-1.5 bg-white/10 rounded-full" />
          </View>
          
          <View className="flex-row items-center justify-between px-8 py-4">
            <Typography variant="h2" weight="bold">{title}</Typography>
            <Pressable 
              onPress={onClose}
              className="w-10 h-10 rounded-full bg-white/5 items-center justify-center"
            >
              <X color="white" size={20} />
            </Pressable>
          </View>

          <View className="px-8 mt-4">
            {children}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};
