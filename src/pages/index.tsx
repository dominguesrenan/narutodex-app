import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';
import { NarutoTheme } from '../constants/naruto-theme';
import { API_ENDPOINTS } from '../config/api';

const { width } = Dimensions.get('window');

interface NarutoStats {
  aldeias_count: number;
  clas_count: number;
  ranks_count: number;
  elementos_count: number;
  times_count: number;
  bijuus_count: number;
  jutsus_count: number;
  personagens_ativos: number;
  personagens_vivos: number;
}

export default function Index() {
  const [stats, setStats] = useState<NarutoStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(API_ENDPOINTS.stats);
      if (response.data && response.data.success) {
        setStats(response.data.data);
      } else {
        setError('Dados não encontrados na resposta da API');
      }
    } catch (err) {
      console.error('Erro ao buscar estatísticas:', err);
      setError('Erro ao conectar com a API. Verifique sua conexão.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size='large' color={NarutoTheme.colors.orange} />
          <Text style={styles.loadingText}>
            Carregando dados do NarutoDex...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !stats) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error || 'Erro desconhecido'}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={fetchStats}>
            <Text style={styles.retryButtonText}>Tentar Novamente</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <View style={styles.logoIcon}>
              <Text style={styles.logoEmoji}>🥷</Text>
            </View>
            <View>
              <Text style={styles.logoTitle}>NarutoDex</Text>
              <Text style={styles.logoSubtitle}>
                O universo Naruto completo
              </Text>
            </View>
          </View>
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          {/* Overlay para gradiente Naruto */}
          <View style={styles.heroGradientOverlay} />

          {/* Elementos decorativos de chakra */}
          <View style={[styles.chakraElement, styles.chakraTopLeft]} />
          <View style={[styles.chakraElement, styles.chakraTopRight]} />
          <View style={[styles.chakraElement, styles.chakraBottomLeft]} />
          <View style={[styles.chakraElement, styles.chakraBottomRight]} />
          <View style={[styles.chakraElement, styles.chakraCenter]} />

          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>NarutoDex</Text>
            <Text style={styles.heroSubtitle}>O universo Naruto completo</Text>
            <Text style={styles.heroDescription}>
              Explore personagens, aldeias, clãs e técnicas do mundo ninja
            </Text>
          </View>
        </View>

        {/* Stats Section */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Estatísticas do Universo</Text>

          <View style={styles.statsGrid}>
            <TouchableOpacity
              style={[
                styles.statCard,
                { backgroundColor: NarutoTheme.colors.redLight },
              ]}
            >
              <Text
                style={[styles.statIcon, { color: NarutoTheme.colors.red }]}
              >
                🏯
              </Text>
              <Text
                style={[styles.statLabel, { color: NarutoTheme.colors.red }]}
              >
                Aldeias
              </Text>
              <Text
                style={[styles.statValue, { color: NarutoTheme.colors.orange }]}
              >
                {stats.aldeias_count}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.statCard,
                { backgroundColor: NarutoTheme.colors.purpleLight },
              ]}
            >
              <Text
                style={[styles.statIcon, { color: NarutoTheme.colors.purple }]}
              >
                👥
              </Text>
              <Text
                style={[
                  styles.statLabel,
                  { color: NarutoTheme.colors.textPrimary },
                ]}
              >
                Clãs
              </Text>
              <Text
                style={[styles.statValue, { color: NarutoTheme.colors.red }]}
              >
                {stats.clas_count}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.statCard,
                { backgroundColor: NarutoTheme.colors.greenLight },
              ]}
            >
              <Text
                style={[styles.statIcon, { color: NarutoTheme.colors.green }]}
              >
                🥷
              </Text>
              <Text
                style={[
                  styles.statLabel,
                  { color: NarutoTheme.colors.textPrimary },
                ]}
              >
                Ranks
              </Text>
              <Text
                style={[styles.statValue, { color: NarutoTheme.colors.orange }]}
              >
                {stats.ranks_count}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.statCard,
                { backgroundColor: NarutoTheme.colors.orangeLight },
              ]}
            >
              <Text style={[styles.statIcon, { color: '#ff9800' }]}>⚡</Text>
              <Text
                style={[styles.statLabel, { color: NarutoTheme.colors.yellow }]}
              >
                Elementos
              </Text>
              <Text
                style={[styles.statValue, { color: NarutoTheme.colors.red }]}
              >
                {stats.elementos_count}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.statCard,
                { backgroundColor: NarutoTheme.colors.redLight },
              ]}
            >
              <Text style={[styles.statIcon, { color: '#e91e63' }]}>👥</Text>
              <Text
                style={[
                  styles.statLabel,
                  { color: NarutoTheme.colors.textPrimary },
                ]}
              >
                Times
              </Text>
              <Text
                style={[styles.statValue, { color: NarutoTheme.colors.orange }]}
              >
                {stats.times_count}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.statCard,
                { backgroundColor: NarutoTheme.colors.pinkAccent },
              ]}
            >
              <Text
                style={[styles.statIcon, { color: NarutoTheme.colors.purple }]}
              >
                ⭐
              </Text>
              <Text
                style={[styles.statLabel, { color: NarutoTheme.colors.purple }]}
              >
                Bijuus
              </Text>
              <Text
                style={[styles.statValue, { color: NarutoTheme.colors.purple }]}
              >
                {stats.bijuus_count}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.statCard,
                { backgroundColor: NarutoTheme.colors.redLight },
              ]}
            >
              <Text
                style={[styles.statIcon, { color: NarutoTheme.colors.red }]}
              >
                ⚡
              </Text>
              <Text
                style={[styles.statLabel, { color: NarutoTheme.colors.red }]}
              >
                Jutsus
              </Text>
              <Text
                style={[styles.statValue, { color: NarutoTheme.colors.red }]}
              >
                {stats.jutsus_count}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.statCard,
                { backgroundColor: NarutoTheme.colors.greenLight },
              ]}
            >
              <Text
                style={[styles.statIcon, { color: NarutoTheme.colors.green }]}
              >
                👥
              </Text>
              <Text
                style={[styles.statLabel, { color: NarutoTheme.colors.green }]}
              >
                Personagens
              </Text>
              <Text
                style={[styles.statValue, { color: NarutoTheme.colors.green }]}
              >
                {stats.personagens_ativos}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.statCard,
                { backgroundColor: NarutoTheme.colors.blueLight },
              ]}
            >
              <Text
                style={[styles.statIcon, { color: NarutoTheme.colors.blue }]}
              >
                ❤️
              </Text>
              <Text
                style={[styles.statLabel, { color: NarutoTheme.colors.blue }]}
              >
                Vivos
              </Text>
              <Text
                style={[styles.statValue, { color: NarutoTheme.colors.blue }]}
              >
                {stats.personagens_vivos}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Aldeias Section Preview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Aldeias do Universo Naruto</Text>
          <View style={styles.villageCard}>
            <Text style={styles.villageEmoji}>🏯</Text>
            <View>
              <Text style={styles.villageTitle}>Konoha</Text>
              <Text style={styles.villageDescription}>Aldeia da Folha</Text>
            </View>
          </View>
        </View>

        {/* Personagens Section Preview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personagens</Text>
          <View style={styles.characterCard}>
            <Text style={styles.characterEmoji}>🥷</Text>
            <View>
              <Text style={styles.characterTitle}>Naruto Uzumaki</Text>
              <Text style={styles.characterDescription}>O Sétimo Hokage</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: NarutoTheme.colors.gray,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: NarutoTheme.colors.red,
    paddingHorizontal: NarutoTheme.spacing.lg,
    paddingVertical: NarutoTheme.spacing.md,
    ...NarutoTheme.elevation.lg,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 50,
    height: 50,
    backgroundColor: NarutoTheme.colors.white,
    borderRadius: NarutoTheme.borderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: NarutoTheme.spacing.md,
  },
  logoEmoji: {
    fontSize: 24,
  },
  logoTitle: {
    color: NarutoTheme.colors.white,
    fontSize: NarutoTheme.fontSize.xl,
    fontWeight: NarutoTheme.fontWeight.bold,
  },
  logoSubtitle: {
    color: NarutoTheme.colors.textWhite80,
    fontSize: NarutoTheme.fontSize.xs,
  },
  heroSection: {
    backgroundColor: NarutoTheme.colors.red,
    // Aplicando gradiente Naruto (vermelho para laranja)
    paddingVertical: 60,
    paddingHorizontal: NarutoTheme.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    borderBottomWidth: 2,
    borderBottomColor: NarutoTheme.colors.yellow,
  },
  chakraElement: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: NarutoTheme.borderRadius.sm,
    backgroundColor: NarutoTheme.colors.yellow,
  },
  chakraTopLeft: {
    top: 30,
    left: 30,
  },
  chakraTopRight: {
    top: 50,
    right: 40,
  },
  chakraBottomLeft: {
    bottom: 40,
    left: 50,
  },
  chakraBottomRight: {
    bottom: 40,
    right: 50,
  },
  chakraCenter: {
    top: '50%',
    left: '50%',
    marginTop: -10,
    marginLeft: -10,
  },
  heroGradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: NarutoTheme.colors.orange,
    opacity: 0.3,
  },
  heroContent: {
    alignItems: 'center',
    zIndex: 1,
  },
  heroTitle: {
    fontSize: NarutoTheme.fontSize.huge,
    fontWeight: NarutoTheme.fontWeight.bold,
    color: NarutoTheme.colors.orange,
    textAlign: 'center',
    marginBottom: NarutoTheme.spacing.sm,
  },
  heroSubtitle: {
    fontSize: NarutoTheme.fontSize.xxl,
    fontWeight: NarutoTheme.fontWeight.semiBold,
    color: NarutoTheme.colors.white,
    textAlign: 'center',
    marginBottom: NarutoTheme.spacing.md,
  },
  heroDescription: {
    fontSize: NarutoTheme.fontSize.md,
    color: NarutoTheme.colors.textLight,
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: width * 0.8,
  },
  statsSection: {
    padding: NarutoTheme.spacing.lg,
  },
  sectionTitle: {
    fontSize: NarutoTheme.fontSize.xxxl,
    fontWeight: NarutoTheme.fontWeight.bold,
    color: NarutoTheme.colors.textPrimary,
    textAlign: 'center',
    marginBottom: NarutoTheme.spacing.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    padding: NarutoTheme.spacing.md,
    borderRadius: NarutoTheme.borderRadius.md,
    alignItems: 'center',
    marginBottom: NarutoTheme.spacing.md,
    ...NarutoTheme.elevation.md,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: NarutoTheme.spacing.xs,
  },
  statLabel: {
    fontSize: NarutoTheme.fontSize.xs,
    fontWeight: NarutoTheme.fontWeight.semiBold,
    marginBottom: NarutoTheme.spacing.xs,
    textAlign: 'center',
  },
  statValue: {
    fontSize: NarutoTheme.fontSize.lg,
    fontWeight: NarutoTheme.fontWeight.bold,
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: NarutoTheme.colors.gray,
  },
  loadingText: {
    marginTop: NarutoTheme.spacing.md,
    fontSize: NarutoTheme.fontSize.md,
    color: NarutoTheme.colors.textPrimary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: NarutoTheme.colors.gray,
    padding: NarutoTheme.spacing.lg,
  },
  errorText: {
    fontSize: NarutoTheme.fontSize.md,
    color: NarutoTheme.colors.red,
    textAlign: 'center',
    marginBottom: NarutoTheme.spacing.lg,
  },
  retryButton: {
    backgroundColor: NarutoTheme.colors.orange,
    paddingHorizontal: NarutoTheme.spacing.lg,
    paddingVertical: NarutoTheme.spacing.md,
    borderRadius: NarutoTheme.borderRadius.md,
  },
  retryButtonText: {
    color: NarutoTheme.colors.white,
    fontSize: NarutoTheme.fontSize.md,
    fontWeight: NarutoTheme.fontWeight.semiBold,
  },
  villageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: NarutoTheme.colors.white,
    padding: NarutoTheme.spacing.lg,
    borderRadius: NarutoTheme.borderRadius.md,
    ...NarutoTheme.elevation.sm,
  },
  villageEmoji: {
    fontSize: 30,
    marginRight: NarutoTheme.spacing.md,
  },
  villageTitle: {
    fontSize: NarutoTheme.fontSize.lg,
    fontWeight: NarutoTheme.fontWeight.bold,
    color: NarutoTheme.colors.textPrimary,
  },
  villageDescription: {
    fontSize: NarutoTheme.fontSize.sm,
    color: NarutoTheme.colors.textSecondary,
  },
  characterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: NarutoTheme.colors.white,
    padding: NarutoTheme.spacing.lg,
    borderRadius: NarutoTheme.borderRadius.md,
    ...NarutoTheme.elevation.sm,
  },
  characterEmoji: {
    fontSize: 30,
    marginRight: NarutoTheme.spacing.md,
  },
  characterTitle: {
    fontSize: NarutoTheme.fontSize.lg,
    fontWeight: NarutoTheme.fontWeight.bold,
    color: NarutoTheme.colors.textPrimary,
  },
  characterDescription: {
    fontSize: NarutoTheme.fontSize.sm,
    color: NarutoTheme.colors.textSecondary,
  },
});
