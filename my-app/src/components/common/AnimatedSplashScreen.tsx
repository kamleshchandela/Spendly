/**
 * Spendly - Personal Finance & Expense Tracker
 * Copyright (c) 2026 Spendly. All rights reserved.
 * 
 * PROPRIETARY & CONFIDENTIAL.
 * Unauthorized cloning, copying, distribution, modification, or commercial use
 * of this file and the Spendly codebase is strictly prohibited.
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  StyleSheet,
  View,
} from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { Colors } from '../../theme/colors';

interface AnimatedSplashScreenProps {
  isReady: boolean;
  onAnimationComplete: () => void;
}

export function AnimatedSplashScreen({
  isReady,
  onAnimationComplete,
}: AnimatedSplashScreenProps) {
  // Exit fade & scale
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const exitScaleAnim = useRef(new Animated.Value(1)).current;

  // Entrance animations
  const logoEntranceScale = useRef(new Animated.Value(0.82)).current;
  const logoEntranceOpacity = useRef(new Animated.Value(0)).current;

  // Soft circular ripple & breathing idle animations
  const rippleAnim1 = useRef(new Animated.Value(0)).current;
  const rippleAnim2 = useRef(new Animated.Value(0)).current;
  const logoFloatAnim = useRef(new Animated.Value(0)).current;
  const logoBreatheAnim = useRef(new Animated.Value(1)).current;
  const orbitRotateAnim = useRef(new Animated.Value(0)).current;

  const [hasStartedExit, setHasStartedExit] = useState(false);
  const mountTimeRef = useRef(Date.now());

  useEffect(() => {
    // Hide native splash screen once custom animated splash is mounted
    SplashScreen.hideAsync().catch(() => {});

    // Logo entrance animation (spring-like gentle scale & fade-in)
    Animated.parallel([
      Animated.timing(logoEntranceOpacity, {
        toValue: 1,
        duration: 480,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(logoEntranceScale, {
        toValue: 1,
        duration: 520,
        easing: Easing.out(Easing.back(1.2)),
        useNativeDriver: true,
      }),
    ]).start();

    // Circular ripple 1 (soft expanding outer ring)
    const rippleLoop1 = Animated.loop(
      Animated.sequence([
        Animated.timing(rippleAnim1, {
          toValue: 1,
          duration: 2400,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(rippleAnim1, {
          toValue: 0,
          duration: 2400,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    // Circular ripple 2 (middle breathing aura with slight phase shift)
    const rippleLoop2 = Animated.loop(
      Animated.sequence([
        Animated.timing(rippleAnim2, {
          toValue: 1,
          duration: 2000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(rippleAnim2, {
          toValue: 0,
          duration: 2000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    // Subtle gentle float hover
    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(logoFloatAnim, {
          toValue: 1,
          duration: 1700,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(logoFloatAnim, {
          toValue: 0,
          duration: 1700,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    // Subtle breathing scale on the logo
    const breatheLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(logoBreatheAnim, {
          toValue: 1.03,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(logoBreatheAnim, {
          toValue: 0.99,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    // Slow circular orbit rotation
    const orbitLoop = Animated.loop(
      Animated.timing(orbitRotateAnim, {
        toValue: 1,
        duration: 12000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    rippleLoop1.start();
    rippleLoop2.start();
    floatLoop.start();
    breatheLoop.start();
    orbitLoop.start();

    return () => {
      rippleLoop1.stop();
      rippleLoop2.stop();
      floatLoop.stop();
      breatheLoop.stop();
      orbitLoop.stop();
    };
  }, [
    logoEntranceOpacity,
    logoEntranceScale,
    rippleAnim1,
    rippleAnim2,
    logoFloatAnim,
    logoBreatheAnim,
    orbitRotateAnim,
  ]);

  // Handle smooth transition out when app is ready
  useEffect(() => {
    if (!isReady || hasStartedExit) return;

    // Ensure splash is visible for at least 800ms for a silky smooth feel
    const elapsed = Date.now() - mountTimeRef.current;
    const minDisplayTime = 800;
    const delay = Math.max(0, minDisplayTime - elapsed);

    const timer = setTimeout(() => {
      setHasStartedExit(true);

      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 380,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(exitScaleAnim, {
          toValue: 1.08,
          duration: 380,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start(() => {
        onAnimationComplete();
      });
    }, delay);

    return () => clearTimeout(timer);
  }, [isReady, hasStartedExit, fadeAnim, exitScaleAnim, onAnimationComplete]);

  // Interpolations for soft circular animation
  const rippleScale1 = rippleAnim1.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.28],
  });

  const rippleOpacity1 = rippleAnim1.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.35, 0.55, 0.2],
  });

  const rippleScale2 = rippleAnim2.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.16],
  });

  const rippleOpacity2 = rippleAnim2.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.45, 0.7, 0.35],
  });

  const translateY = logoFloatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -7],
  });

  const orbitRotation = orbitRotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ scale: exitScaleAnim }],
        },
      ]}
      pointerEvents={hasStartedExit ? 'none' : 'auto'}
    >
      <View style={styles.centerStage}>
        {/* Outer Circular Ripple Ring */}
        <Animated.View
          style={[
            styles.outerRippleRing,
            {
              transform: [{ scale: rippleScale1 }],
              opacity: rippleOpacity1,
            },
          ]}
        />

        {/* Middle Circular Halo Ring */}
        <Animated.View
          style={[
            styles.middleHaloRing,
            {
              transform: [{ scale: rippleScale2 }],
              opacity: rippleOpacity2,
            },
          ]}
        />

        {/* Subtle Rotating Circular Accent Orbit */}
        <Animated.View
          style={[
            styles.circularOrbit,
            {
              transform: [{ rotate: orbitRotation }],
            },
          ]}
        />

        {/* Inner Soft White Circular Base Glow */}
        <View style={styles.innerCircularBase} />

        {/* Floating 3D Rupee Wallet Logo (Pure Logo Only - Zero Text) */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: logoEntranceOpacity,
              transform: [
                { scale: logoEntranceScale },
                { scale: logoBreatheAnim },
                { translateY },
              ],
            },
          ]}
        >
          <Image
            source={require('../../../assets/images/splash-icon.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.bgMain,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  centerStage: {
    width: 280,
    height: 280,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  outerRippleRing: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: Colors.primarySoft,
  },
  middleHaloRing: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#D6EFE1',
  },
  circularOrbit: {
    position: 'absolute',
    width: 216,
    height: 216,
    borderRadius: 108,
    borderWidth: 1.5,
    borderColor: '#BFE7D1',
    borderStyle: 'dashed',
    opacity: 0.75,
  },
  innerCircularBase: {
    position: 'absolute',
    width: 156,
    height: 156,
    borderRadius: 78,
    backgroundColor: Colors.bgCard,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 4,
  },
  logoContainer: {
    width: 164,
    height: 154,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
});
