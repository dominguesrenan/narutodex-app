import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { NarutoTheme } from '../constants/naruto-theme';

// Componente com animações equivalentes aos efeitos CSS
export function AnimatedNarutoEffects() {
  const chakraPulseAnim = useRef(new Animated.Value(1)).current;
  const energyFlowAnim = useRef(new Animated.Value(0)).current;
  const ninjaAppearAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animação de pulso chakra (equivalente ao animate-chakra-pulse)
    const chakraPulse = Animated.loop(
      Animated.sequence([
        Animated.timing(chakraPulseAnim, {
          toValue: 1.05,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(chakraPulseAnim, {
          toValue: 1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    chakraPulse.start();

    // Animação de fluxo de energia (equivalente ao animate-energy-flow)
    const energyFlow = Animated.loop(
      Animated.timing(energyFlowAnim, {
        toValue: 1,
        duration: 3000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    energyFlow.start();

    // Animação de aparição ninja (equivalente ao animate-ninja-appear)
    Animated.timing(ninjaAppearAnim, {
      toValue: 1,
      duration: 800,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();

    return () => {
      chakraPulse.stop();
      energyFlow.stop();
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Animações Naruto</Text>

      {/* Elemento com pulso chakra */}
      <Animated.View
        style={[
          styles.chakraElement,
          {
            transform: [{ scale: chakraPulseAnim }],
            opacity: chakraPulseAnim.interpolate({
              inputRange: [1, 1.05],
              outputRange: [0.6, 1],
            }),
          },
        ]}
      >
        <Text style={styles.elementText}>🟡 Chakra Pulse</Text>
      </Animated.View>

      {/* Elemento com fluxo de energia */}
      <Animated.View
        style={[
          styles.energyElement,
          {
            transform: [
              {
                translateX: energyFlowAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-50, 50],
                }),
              },
            ],
            opacity: energyFlowAnim.interpolate({
              inputRange: [0, 0.5, 1],
              outputRange: [0.3, 0.8, 0.3],
            }),
          },
        ]}
      >
        <Text style={styles.elementText}>⚡ Energy Flow</Text>
      </Animated.View>

      {/* Elemento com aparição ninja */}
      <Animated.View
        style={[
          styles.ninjaElement,
          {
            opacity: ninjaAppearAnim,
            transform: [
              {
                scale: ninjaAppearAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.9, 1],
                }),
              },
              {
                translateY: ninjaAppearAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                }),
              },
            ],
          },
        ]}
      >
        <Text style={styles.elementText}>🥷 Ninja Appear</Text>
      </Animated.View>

      {/* Card com efeitos combinados */}
      <Animated.View
        style={[
          styles.narutoCard,
          {
            transform: [{ scale: chakraPulseAnim }],
            ...NarutoTheme.effects.chakraGlow,
          },
        ]}
      >
        <Text style={[styles.cardTitle, NarutoTheme.effects.narutoTextShadow]}>
          Card com Efeitos Combinados
        </Text>
        <Text style={styles.cardDescription}>
          Chakra Glow + Text Shadow + Animação
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: NarutoTheme.colors.gray,
    padding: NarutoTheme.spacing.lg,
    alignItems: 'center',
  },
  title: {
    fontSize: NarutoTheme.fontSize.xl,
    fontWeight: NarutoTheme.fontWeight.bold,
    color: NarutoTheme.colors.red,
    marginBottom: NarutoTheme.spacing.xl,
  },
  chakraElement: {
    backgroundColor: NarutoTheme.colors.yellow,
    padding: NarutoTheme.spacing.md,
    borderRadius: NarutoTheme.borderRadius.lg,
    marginBottom: NarutoTheme.spacing.lg,
    alignItems: 'center',
  },
  energyElement: {
    backgroundColor: NarutoTheme.colors.orange,
    padding: NarutoTheme.spacing.md,
    borderRadius: NarutoTheme.borderRadius.lg,
    marginBottom: NarutoTheme.spacing.lg,
    alignItems: 'center',
  },
  ninjaElement: {
    backgroundColor: NarutoTheme.colors.red,
    padding: NarutoTheme.spacing.md,
    borderRadius: NarutoTheme.borderRadius.lg,
    marginBottom: NarutoTheme.spacing.lg,
    alignItems: 'center',
  },
  elementText: {
    color: NarutoTheme.colors.white,
    fontSize: NarutoTheme.fontSize.md,
    fontWeight: NarutoTheme.fontWeight.semiBold,
  },
  narutoCard: {
    backgroundColor: NarutoTheme.colors.white,
    padding: NarutoTheme.spacing.lg,
    borderRadius: NarutoTheme.borderRadius.md,
    borderWidth: 2,
    borderColor: NarutoTheme.colors.yellow,
    alignItems: 'center',
    marginTop: NarutoTheme.spacing.lg,
  },
  cardTitle: {
    fontSize: NarutoTheme.fontSize.lg,
    fontWeight: NarutoTheme.fontWeight.bold,
    color: NarutoTheme.colors.orange,
    marginBottom: NarutoTheme.spacing.sm,
  },
  cardDescription: {
    fontSize: NarutoTheme.fontSize.md,
    color: NarutoTheme.colors.textSecondary,
    textAlign: 'center',
  },
});
