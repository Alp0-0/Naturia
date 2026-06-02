import { useRef } from 'react';
import { Animated, TouchableOpacity } from 'react-native';

export default function AnimatedButton({ onPress, style, children, disabled }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.92, useNativeDriver: true }).start();
  };
  const handlePressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, friction: 3, tension: 40, useNativeDriver: true }).start();
  };

  return (
    <TouchableOpacity 
      activeOpacity={0.9} 
      onPressIn={handlePressIn} 
      onPressOut={handlePressOut} 
      onPress={onPress} 
      disabled={disabled}
    >
      <Animated.View style={[style, { transform: [{ scale: scaleAnim }] }]}>
        {children}
      </Animated.View>
    </TouchableOpacity>
  );
}
