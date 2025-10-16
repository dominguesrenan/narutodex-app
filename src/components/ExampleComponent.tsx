import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NarutoTheme } from '../constants/naruto-theme';

export function ExampleComponent() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Exemplo de Tema Naruto</Text>

      {/* Card com efeito chakra glow */}
      <View style={[styles.card, styles.chakraCard]}>
        <Text style={[styles.cardTitle, styles.narutoText]}>
          Card com Chakra Glow
        </Text>
        <Text style={styles.cardDescription}>Efeito de brilho amarelo</Text>
      </View>

      {/* Card com efeito energy pulse */}
      <View style={[styles.card, styles.energyCard]}>
        <Text style={[styles.cardTitle, styles.narutoText]}>
          Card com Energy Pulse
        </Text>
        <Text style={styles.cardDescription}>Efeito de pulso laranja</Text>
      </View>

      {/* Elementos decorativos de chakra */}
      <View style={styles.chakraContainer}>
        <View
          style={[
            styles.chakraDot,
            { backgroundColor: NarutoTheme.colors.yellow },
          ]}
        />
        <View
          style={[
            styles.chakraDot,
            { backgroundColor: NarutoTheme.colors.orange },
          ]}
        />
        <View
          style={[
            styles.chakraDot,
            { backgroundColor: NarutoTheme.colors.red },
          ]}
        />
      </View>

      {/* Fundo com padrão de pergaminho */}
      <View style={styles.scrollPattern}>
        <Text style={styles.patternText}>Fundo com padrão de pergaminho</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: NarutoTheme.colors.gray,
    padding: NarutoTheme.spacing.lg,
  },
  title: {
    fontSize: NarutoTheme.fontSize.xl,
    fontWeight: NarutoTheme.fontWeight.bold,
    color: NarutoTheme.colors.red,
    marginBottom: NarutoTheme.spacing.lg,
    textAlign: 'center',
  },
  card: {
    backgroundColor: NarutoTheme.colors.white,
    padding: NarutoTheme.spacing.lg,
    borderRadius: NarutoTheme.borderRadius.md,
    marginBottom: NarutoTheme.spacing.md,
    borderWidth: 2,
  },
  chakraCard: {
    borderColor: NarutoTheme.colors.yellow,
    ...NarutoTheme.effects.chakraGlow,
  },
  energyCard: {
    borderColor: NarutoTheme.colors.orange,
    ...NarutoTheme.effects.energyPulse,
  },
  cardTitle: {
    fontSize: NarutoTheme.fontSize.lg,
    fontWeight: NarutoTheme.fontWeight.semiBold,
    marginBottom: NarutoTheme.spacing.sm,
  },
  narutoText: {
    color: NarutoTheme.colors.orange,
    ...NarutoTheme.effects.narutoTextShadow,
  },
  cardDescription: {
    fontSize: NarutoTheme.fontSize.md,
    color: NarutoTheme.colors.textSecondary,
  },
  chakraContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: NarutoTheme.spacing.lg,
    gap: NarutoTheme.spacing.md,
  },
  chakraDot: {
    width: 20,
    height: 20,
    borderRadius: NarutoTheme.borderRadius.full,
    // No React Native, animações são feitas com Animated API
    // Para efeitos de pulso, usaríamos animação customizada
  },
  scrollPattern: {
    backgroundColor: NarutoTheme.colors.white,
    padding: NarutoTheme.spacing.lg,
    borderRadius: NarutoTheme.borderRadius.md,
    // Para padrão de pergaminho no React Native, usaríamos uma imagem de fundo
    // ou criar um componente customizado com padrão de pontos
    opacity: 0.9,
  },
  patternText: {
    fontSize: NarutoTheme.fontSize.md,
    color: NarutoTheme.colors.textPrimary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
