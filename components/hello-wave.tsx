import { StyleSheet, Animated } from 'react-native';
import { useEffect, useRef } from 'react';
import { ThemedText } from './themed-text';

export function HelloWave() {
  const rotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animate = () => {
      Animated.sequence([
        Animated.timing(rotation, {
          toValue: 25,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(rotation, {
          toValue: -25,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(rotation, {
          toValue: 25,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(rotation, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    };

    animate();
  }, [rotation]);

  return (
    <Animated.View style={{ transform: [{ rotate: rotation.interpolate({
      inputRange: [-25, 25],
      outputRange: ['-25deg', '25deg'],
    }) }] }}>
      <ThemedText style={styles.text}>👋</ThemedText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 28,
    lineHeight: 32,
  },
});
