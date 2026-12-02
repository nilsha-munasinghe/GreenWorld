import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getCurrentLocation } from '@/services/locationService';
import { CurrentWeather, getCurrentWeather } from '@/services/weatherService';
import NatureAtmosphere from '@/components/nature-atmosphere';

export default function HomeScreen() {
  const [search, setSearch] = useState('');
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
          <Text style={styles.welcome}>Discover the Beauty{"\n"}of Nature</Text>
          <Text style={styles.heroDescription}>
            Let your world bloom with beautiful flowers and plants.
          </Text>
          <Text style={styles.nature}>🌿  🌸  🌼  🪴  🌷  🌿</Text>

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

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Explore Nature 🌱</Text>
          <View style={styles.categories}>
            <View style={styles.categoryCard}>
              <Text style={styles.categoryEmoji}>🌸</Text>
              <Text style={styles.categoryTitle}>Ornamental Flowers</Text>
              <Text style={styles.categorySubtitle}>Beautiful blooms</Text>
            </View>
            <View style={styles.categoryCard}>
              <Text style={styles.categoryEmoji}>🪴</Text>
              <Text style={styles.categoryTitle}>Ornamental Plants</Text>
              <Text style={styles.categorySubtitle}>Bring greenery home</Text>
            </View>
          </View>
        </View>

        {/* Featured */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Plants</Text>
            <Text style={styles.seeAll}>Explore more</Text>
          </View>

          <View style={styles.featuredCard}>
            <Text style={styles.plantEmoji}>🌺</Text>
            <View style={styles.plantInfo}>
              <Text style={styles.plantName}>Hibiscus</Text>
              <Text style={styles.plantDescription}>
                A beautiful tropical flowering plant
              </Text>
            </View>
            <Text style={styles.heart}>♡</Text>
          </View>

          <View style={styles.featuredCard}>
            <Text style={styles.plantEmoji}>🌿</Text>
            <View style={styles.plantInfo}>
              <Text style={styles.plantName}>Monstera</Text>
              <Text style={styles.plantDescription}>
                A lovely decorative indoor plant
              </Text>
            </View>
            <Text style={styles.heart}>♡</Text>
          </View>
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
    borderRadius: 25,
    padding: 22,
    alignItems: 'center',
    overflow: 'hidden',
  },
  sky: {
    fontSize: 27,
    marginBottom: 8,
  },
  birds: {
    fontSize: 25,
    marginBottom: 12,
  },
  welcome: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#344536',
    textAlign: 'center',
    lineHeight: 35,
  },
  heroDescription: {
    fontSize: 13,
    color: '#536B55',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 21,
  },
  nature: {
    fontSize: 27,
    marginTop: 20,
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
