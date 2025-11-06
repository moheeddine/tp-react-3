import React, { useEffect, useRef } from 'react';
import { Animated, Easing, ImageSourcePropType, StyleSheet, View } from 'react-native';

type Props = {
  logo?: ImageSourcePropType;
};

export default function AnimatedBackground({ logo = require('../assets/logo.png') }: Props) {
  const rotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 20000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    loop.start();
    return () => {
      loop.stop();
    };
  }, [rotation]);

  const rotate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View pointerEvents="none" style={styles.container}>
      <View style={styles.bgCircleOne} />
      <View style={styles.bgCircleTwo} />

      <Animated.Image
        source={logo}
        style={[styles.reactLogo, { transform: [{ rotate }] }]}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bgCircleOne: {
    position: 'absolute',
    width: 520,
    height: 520,
    borderRadius: 520,
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    top: -140,
    right: -120,
  },
  bgCircleTwo: {
    position: 'absolute',
    width: 640,
    height: 640,
    borderRadius: 640,
    backgroundColor: 'rgba(168, 85, 247, 0.10)',
    bottom: -200,
    left: -200,
  },
  reactLogo: {
    width: 480,
    height: 480,
    opacity: 0.08,
  },
});
