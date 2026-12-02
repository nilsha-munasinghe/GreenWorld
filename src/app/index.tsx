import React, { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
  Pressable,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getCurrentLocation } from '@/services/locationService';
import { CurrentWeather, getCurrentWeather } from '@/services/weatherService';
import NatureAtmosphere from '@/components/nature-atmosphere';

type PlantCategory = 'Flowers' | 'Plants';
type Plant = { id: string; name: string; category: PlantCategory; emoji: string; description: string; care: string };

const plantCollection: Plant[] = [
  { id: 'hibiscus', name: 'Hibiscus', category: 'Flowers', emoji: '🌺', description: 'A colourful tropical ornamental flower.', care: 'Bright sunlight and regular watering.' },
  { id: 'rose', name: 'Rose', category: 'Flowers', emoji: '🌹', description: 'A timeless garden flower with beautiful blooms.', care: 'At least 6 hours of sunlight and well-drained soil.' },
  { id: 'orchid', name: 'Orchid', category: 'Flowers', emoji: '🌸', description: 'An elegant flower with delicate petals.', care: 'Bright indirect light and careful watering.' },
  { id: 'monstera', name: 'Monstera', category: 'Plants', emoji: '🌿', description: 'A decorative indoor plant with split leaves.', care: 'Bright indirect light; water when the top soil dries.' },
  { id: 'snake-plant', name: 'Snake Plant', category: 'Plants', emoji: '🪴', description: 'A hardy ornamental plant for indoor spaces.', care: 'Indirect light and allow soil to dry between watering.' },
  { id: 'peace-lily', name: 'Peace Lily', category: 'Plants', emoji: '🍃', description: 'A graceful indoor plant with lush green leaves.', care: 'Indirect light and keep soil lightly moist.' },
];

export default function HomeScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<PlantCategory | 'All'>('All');
  const visiblePlants = plantCollection.filter(plant =>
    (selectedCategory === 'All' || plant.category === selectedCategory) &&
    `${plant.name} ${plant.description}`.toLowerCase().includes(search.trim().toLowerCase()),
  );
  const [weather, setWeather] = useState<CurrentWeather | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState('');

  useEffect(() => {
    let isActive = true;

    async function loadWeather() {
      try {
        setWeatherLoading(true);
        setWeatherError('');

        const location = await getCurrentLocation();
        const currentWeather = await getCurrentWeather(
          location.latitude,
          location.longitude,
        );

        if (isActive) {
          setWeather(currentWeather);
        }
      } catch (error) {
        if (isActive) {
          setWeatherError(
            'Weather is unavailable. Please allow location access and try again.',
          );
        }
      } finally {
        if (isActive) {
          setWeatherLoading(false);
        }
      }
    }

    loadWeather();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F7F0" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>🌿 GreenWorld</Text>
            <Text style={styles.subtitle}>Bring Nature Closer to You</Text>
          </View>
          <Text style={styles.profile}>🌱</Text>
        </View>

        {/* Nature Hero */}
        <View style={styles.hero}>
          <NatureAtmosphere weatherCode={weather?.weatherCode} isDay={weather?.isDay} />
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>✦  YOUR LITTLE NATURE ESCAPE  ✦</Text>
          </View>
          <Text style={styles.welcome}>Discover the Beauty{"\n"}of Nature</Text>
          <View style={styles.heroDivider} />
          <Text style={styles.heroDescription}>
            Let your world bloom with beautiful flowers, graceful plants and peaceful moments.
          </Text>

          {/* Botanical Photo Gallery */}
          <View style={styles.heroGallery}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1755807990878-1d8e471d6a51?auto=format&fit=crop&w=600&q=80' }}
              style={[styles.heroPhoto, styles.heroPhotoLarge]}
              accessibilityLabel="Pink ornamental dahlia flower"
            />
            <View style={styles.heroPhotoColumn}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1629235427158-d78a6334e19b?auto=format&fit=crop&w=500&q=80' }}
                style={styles.heroPhotoSmall}
                accessibilityLabel="Pink petunia flowers"
              />
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1583955967842-14dd8d6b8257?auto=format&fit=crop&w=500&q=80' }}
                style={styles.heroPhotoSmall}
                accessibilityLabel="Green ornamental monstera plants"
              />
            </View>
          </View>

          <View style={styles.naturePill}>
            <Text style={styles.nature}>🌿   🌸   🦋   🌼   🪴</Text>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Explore the garden"
            onPress={() => router.push('/explore')}
            style={({ pressed }) => [styles.getStartedButton, pressed && styles.getStartedButtonPressed]}
          >
            <Text style={styles.getStartedButtonText}>Explore the Garden</Text>
            <Text style={styles.getStartedArrow}>→</Text>
          </Pressable>

          {/* Live Weather */}
          <View style={styles.weatherCard}>
            <Text style={styles.weatherHeading}>YOUR LOCAL WEATHER</Text>
            {weatherLoading ? (
              <View style={styles.weatherMessage}>
                <ActivityIndicator color="#344536" />
                <Text style={styles.weatherMessageText}>Finding your local weather...</Text>
              </View>
            ) : weather ? (
              <>
                <View style={styles.weatherMain}>
                  <Text style={styles.weatherIcon}>{weather.icon}</Text>
                  <View>
                    <Text style={styles.temperature}>{weather.temperature}°C</Text>
                    <Text style={styles.weatherDescription}>{weather.description}</Text>
                  </View>
                </View>
                <View style={styles.weatherDetails}>
                  <Text style={styles.weatherDetail}>Feels like {weather.feelsLike}°C</Text>
                  <Text style={styles.weatherDetail}>Humidity {weather.humidity}%</Text>
                  <Text style={styles.weatherDetail}>Wind {weather.windSpeed} km/h</Text>
                </View>
              </>
            ) : (
              <Text style={styles.weatherMessageText}>{weatherError}</Text>
            )}
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search flowers and plants..."
            placeholderTextColor="#82977A"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Categories & Plant Collection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Explore Nature 🌱</Text>
          <View style={styles.categories}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Show ornamental flowers"
              onPress={() => setSelectedCategory(selectedCategory === 'Flowers' ? 'All' : 'Flowers')}
              style={[styles.categoryCard, selectedCategory === 'Flowers' && styles.categoryCardSelected]}>
              <Text style={styles.categoryEmoji}>🌸</Text>
              <Text style={styles.categoryTitle}>Ornamental Flowers</Text>
              <Text style={styles.categorySubtitle}>Beautiful blooms</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Show ornamental plants"
              onPress={() => setSelectedCategory(selectedCategory === 'Plants' ? 'All' : 'Plants')}
              style={[styles.categoryCard, selectedCategory === 'Plants' && styles.categoryCardSelected]}>
              <Text style={styles.categoryEmoji}>🪴</Text>
              <Text style={styles.categoryTitle}>Ornamental Plants</Text>
              <Text style={styles.categorySubtitle}>Bring greenery home</Text>
            </Pressable>
          </View>
        </View>

        {/* Plant Collection */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Plant Collection</Text>
            <Pressable onPress={() => setSelectedCategory('All')} accessibilityRole="button">
              <Text style={styles.seeAll}>Show all</Text>
            </Pressable>
          </View>
          <View style={styles.filterRow}>
            {(['All', 'Flowers', 'Plants'] as const).map(filter => (
              <Pressable
                key={filter}
                onPress={() => setSelectedCategory(filter)}
                style={[styles.filterChip, selectedCategory === filter && styles.filterChipActive]}>
                <Text style={[styles.filterText, selectedCategory === filter && styles.filterTextActive]}>
                  {filter === 'All' ? 'All' : filter === 'Flowers' ? 'Flowers' : 'Plants'}
                </Text>
              </Pressable>
            ))}
          </View>
          {visiblePlants.length > 0 ? visiblePlants.map(plant => (
            <View key={plant.id} style={styles.featuredCard}>
              <Text style={styles.plantEmoji}>{plant.emoji}</Text>
              <View style={styles.plantInfo}>
                <Text style={styles.plantName}>{plant.name}</Text>
                <Text style={styles.plantDescription}>{plant.description}</Text>
                <Text style={styles.careText}>Care: {plant.care}</Text>
              </View>
            </View>
          )) : (
            <Text style={styles.emptyText}>No plants found. Try another search.</Text>
          )}
        </View>

        {/* Nature Moment */}
        <View style={styles.natureCard}>
          <Text style={styles.natureTitle}>A Little Nature Moment 🦋</Text>
          <Text style={styles.natureText}>
            Take a deep breath, enjoy the beauty around you and let nature make you smile.
          </Text>
          <Text style={styles.natureDecoration}>🌷  🦋  🍃  🌼</Text>
        </View>

        <Text style={styles.footer}>Made with love for nature 💚</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingTop: 15,
    paddingBottom: 20,
  },
  logo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#344536',
  },
  subtitle: {
    fontSize: 12,
    color: '#82977A',
    marginTop: 4,
  },
  profile: {
    fontSize: 30,
    backgroundColor: '#DCE6D8',
    padding: 10,
    borderRadius: 30,
  },
  hero: {
    backgroundColor: '#DCE6D8',
    marginHorizontal: 18,
    borderRadius: 30,
    paddingHorizontal: 22,
    paddingTop: 30,
    paddingBottom: 23,
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#C8D6C4',
    shadowColor: '#344536',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.10,
    shadowRadius: 16,
    elevation: 4,
  },
  heroBadge: {
    backgroundColor: 'rgba(247, 247, 240, 0.78)',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    marginBottom: 17,
  },
  heroBadgeText: {
    color: '#536B55',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  heroDivider: {
    width: 42,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#82977A',
    marginTop: 16,
  },
  welcome: {
    fontSize: 30,
    fontWeight: '800',
    color: '#344536',
    textAlign: 'center',
    lineHeight: 38,
    letterSpacing: -0.6,
  },
  heroDescription: {
    maxWidth: 270,
    fontSize: 13,
    color: '#536B55',
    textAlign: 'center',
    marginTop: 13,
    lineHeight: 22,
  },
  heroGallery: {
    width: '100%',
    height: 142,
    flexDirection: 'row',
    gap: 9,
    marginTop: 20,
  },
  heroPhoto: {
    borderRadius: 17,
    backgroundColor: '#C8D6C4',
  },
  heroPhotoLarge: {
    flex: 1.15,
    height: '100%',
  },
  heroPhotoColumn: {
    flex: 0.85,
    gap: 9,
  },
  heroPhotoSmall: {
    flex: 1,
    width: '100%',
    borderRadius: 15,
    backgroundColor: '#C8D6C4',
  },
  naturePill: {
    backgroundColor: 'rgba(247, 247, 240, 0.55)',
    borderRadius: 24,
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginTop: 17,
  },
  nature: {
    fontSize: 23,
    marginTop: 0,
  },
  getStartedButton: {
    width: '100%',
    minHeight: 52,
    marginTop: 18,
    paddingHorizontal: 20,
    borderRadius: 17,
    backgroundColor: '#344536',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#344536',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.18,
    shadowRadius: 9,
    elevation: 3,
  },
  getStartedButtonPressed: {
    opacity: 0.86,
    transform: [{ scale: 0.98 }],
  },
  getStartedButtonText: {
    color: '#F7F7F0',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 0.4,
  },
  getStartedArrow: {
    color: '#F7F7F0',
    fontSize: 19,
    marginLeft: 10,
  },
  weatherCard: {
    width: '100%',
    backgroundColor: '#F7F7F0',
    borderRadius: 18,
    padding: 15,
    marginTop: 18,
  },
  weatherHeading: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
    color: '#82977A',
  },
  weatherMain: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  weatherIcon: {
    fontSize: 42,
    marginRight: 13,
  },
  temperature: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#344536',
  },
  weatherDescription: {
    fontSize: 13,
    color: '#536B55',
    marginTop: 2,
  },
  weatherDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 14,
    gap: 8,
  },
  weatherDetail: {
    fontSize: 10,
    color: '#536B55',
  },
  weatherMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 10,
  },
  weatherMessageText: {
    fontSize: 11,
    color: '#536B55',
    marginTop: 10,
    lineHeight: 18,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 22,
    paddingHorizontal: 15,
    borderRadius: 15,
    height: 52,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#344536',
    fontSize: 13,
  },
  section: {
    marginHorizontal: 20,
    marginTop: 27,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#344536',
    marginBottom: 15,
  },
  categories: {
    flexDirection: 'row',
    gap: 12,
  },
  categoryCardSelected: {
    borderWidth: 2,
    borderColor: '#82977A',
  },
  categoryCard: {
    flex: 1,
    backgroundColor: '#E8EDE3',
    borderRadius: 18,
    padding: 15,
    alignItems: 'center',
  },
  categoryEmoji: {
    fontSize: 39,
    marginBottom: 10,
  },
  categoryTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#344536',
    textAlign: 'center',
  },
  categorySubtitle: {
    fontSize: 10,
    color: '#82977A',
    marginTop: 6,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  seeAll: {
    color: '#82977A',
    fontSize: 12,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 9,
    marginBottom: 14,
  },
  filterChip: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: '#E8EDE3',
  },
  filterChipActive: {
    backgroundColor: '#344536',
  },
  filterText: {
    fontSize: 12,
    color: '#536B55',
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  careText: {
    fontSize: 10,
    color: '#536B55',
    marginTop: 5,
    lineHeight: 15,
  },
  emptyText: {
    color: '#82977A',
    fontSize: 13,
    paddingVertical: 18,
    textAlign: 'center',
  },
  featuredCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 13,
    marginBottom: 12,
  },
  plantEmoji: {
    fontSize: 43,
    backgroundColor: '#E8EDE3',
    padding: 10,
    borderRadius: 14,
  },
  plantInfo: {
    flex: 1,
    marginLeft: 13,
  },
  plantName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#344536',
  },
  plantDescription: {
    fontSize: 11,
    color: '#82977A',
    marginTop: 5,
  },
  heart: {
    fontSize: 25,
    color: '#82977A',
  },
  natureCard: {
    backgroundColor: '#DCE6D8',
    marginHorizontal: 20,
    marginTop: 15,
    padding: 20,
    borderRadius: 20,
  },
  natureTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#344536',
  },
  natureText: {
    color: '#536B55',
    fontSize: 12,
    lineHeight: 21,
    marginTop: 10,
  },
  natureDecoration: {
    fontSize: 27,
    marginTop: 15,
    textAlign: 'center',
  },
  footer: {
    textAlign: 'center',
    color: '#82977A',
    fontSize: 12,
    marginVertical: 25,
  },
});
