import React from 'react';
import { Pressable } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Plus } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface FABProps {
  onPress: () => void;
  icon?: React.ReactNode;
}

export const FloatingActionButton: React.FC<FABProps> = ({ onPress, icon }) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => (scale.value = withSpring(0.85));
  const handlePressOut = () => (scale.value = withSpring(1));

  return (
    <AnimatedPressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
      style={[
        animatedStyle,
        {
          position: 'absolute',
          bottom: 100,
          right: 24,
          shadowColor: '#00E5FF',
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.3,
          shadowRadius: 15,
          elevation: 10,
        }
      ]}
    >
      <LinearGradient
        colors={['#00E5FF', '#00BCD4']}
        className="w-16 h-16 rounded-full items-center justify-center"
      >
        {icon || <Plus color="black" size={32} strokeWidth={2.5} />}
      </LinearGradient>
    </AnimatedPressable>
  );
};
