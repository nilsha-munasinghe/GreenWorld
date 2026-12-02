import React from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const details: Record<string, { name: string; type: 'Flower' | 'Plant'; emoji: string; subtitle: string; light: string; water: string; care: string[]; about: string }> = {
  rose: { name: 'Garden Rose', type: 'Flower', emoji: '🌹', subtitle: 'Classic, fragrant blooms', light: 'Full sunlight', water: 'Water when topsoil feels dry', about: 'Garden Roses bring timeless colour and fragrance to an ornamental garden. Give them enough space and gentle care for healthy growth.', care: ['Choose a spot with around 6 hours of sunlight.', 'Water the soil deeply when the top layer feels dry.', 'Remove faded flowers to encourage new blooms.', 'Provide good airflow around the plant.'] },
  hibiscus: { name: 'Hibiscus', type: 'Flower', emoji: '🌺', subtitle: 'A tropical garden favourite', light: 'Bright sunlight', water: 'Keep soil lightly moist', about: 'Hibiscus is a tropical ornamental flowering plant known for its large, colourful blooms.', care: ['Place in a bright sunny location.', 'Keep the soil lightly moist, not waterlogged.', 'Use well-draining soil.', 'Prune lightly to maintain a healthy shape.'] },
  orchid: { name: 'Orchid', type: 'Flower', emoji: '🌸', subtitle: 'Elegant and delicate petals', light: 'Bright indirect light', water: 'Water sparingly', about: 'Orchids are admired for their elegant flowers and are lovely additions to indoor and shaded spaces.', care: ['Provide bright, indirect light.', 'Use a suitable orchid potting mix.', 'Allow excess water to drain completely.', 'Avoid leaving the roots sitting in water.'] },
  anthurium: { name: 'Anthurium', type: 'Flower', emoji: '💮', subtitle: 'Glossy leaves and vivid flowers', light: 'Bright indirect light', water: 'Keep lightly moist', about: 'Anthurium is a tropical ornamental plant with glossy leaves and distinctive, long-lasting flower-like spathes.', care: ['Keep in bright, indirect light.', 'Water when the top layer of soil begins to dry.', 'Use an airy, well-draining potting mix.', 'Wipe leaves gently to remove dust.'] },
  monstera: { name: 'Monstera', type: 'Plant', emoji: '🌿', subtitle: 'Beautiful split-leaf foliage', light: 'Indirect sunlight', water: 'Let topsoil dry first', about: 'Monstera is a popular foliage plant loved for its large, naturally split leaves.', care: ['Provide bright, indirect sunlight.', 'Let the top few centimetres of soil dry before watering.', 'Give the plant support as it grows.', 'Wipe leaves to keep them clean.'] },
  snake: { name: 'Snake Plant', type: 'Plant', emoji: '🪴', subtitle: 'Easy-care indoor greenery', light: 'Low to bright indirect light', water: 'Allow soil to dry fully', about: 'Snake Plant is a hardy ornamental foliage plant that suits many indoor spaces.', care: ['Works in low to bright indirect light.', 'Allow soil to dry fully between watering.', 'Use a pot with drainage holes.', 'Avoid overwatering.'] },
  'peace-lily': { name: 'Peace Lily', type: 'Plant', emoji: '🍃', subtitle: 'Soft, graceful green leaves', light: 'Medium indirect light', water: 'Keep soil slightly moist', about: 'Peace Lily is a graceful indoor ornamental plant with rich green leaves and elegant white blooms.', care: ['Place in medium to bright indirect light.', 'Keep soil slightly moist, not soggy.', 'Remove yellowing leaves when needed.', 'Keep away from direct harsh sunlight.'] },
  calathea: { name: 'Calathea', type: 'Plant', emoji: '🌱', subtitle: 'Decorative patterned foliage', light: 'Filtered indirect light', water: 'Keep soil evenly moist', about: 'Calathea is valued for its decorative leaf patterns and lush tropical appearance.', care: ['Provide filtered or indirect light.', 'Keep the soil evenly moist without waterlogging.', 'Avoid cold drafts.', 'Wipe leaves gently and keep humidity comfortable.'] },
};

export default function PlantDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const item = details[id ?? ''];

  if (!item) {
    return <SafeAreaView style={styles.screen}><View style={styles.center}><Text style={styles.title}>Plant not found</Text><Pressable onPress={() => router.back()}><Text style={styles.back}>Go back</Text></Pressable></View></SafeAreaView>;
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable onPress={() => router.back()} style={styles.backButton}><Text style={styles.back}>‹  Back to Explore</Text></Pressable>
        <View style={styles.hero}><Text style={styles.heroEmoji}>{item.emoji}</Text><Text style={styles.type}>{item.type.toUpperCase()}</Text></View>
        <Text style={styles.eyebrow}>GREENWORLD PLANT GUIDE</Text>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
        <Text style={styles.about}>{item.about}</Text>
        <View style={styles.quickRow}>
          <View style={styles.quickCard}><Text style={styles.quickIcon}>☀️</Text><Text style={styles.quickLabel}>LIGHT</Text><Text style={styles.quickValue}>{item.light}</Text></View>
          <View style={styles.quickCard}><Text style={styles.quickIcon}>💧</Text><Text style={styles.quickLabel}>WATER</Text><Text style={styles.quickValue}>{item.water}</Text></View>
        </View>
        <View style={styles.careCard}>
          <Text style={styles.sectionTitle}>Care Guide 🌿</Text>
          {item.care.map((tip, index) => <View key={index} style={styles.tipRow}><Text style={styles.tipNumber}>{index + 1}</Text><Text style={styles.tip}>{tip}</Text></View>)}
        </View>
        <Text style={styles.footer}>A little care helps every leaf thrive. 💚</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F7F7F0' },
  content: { padding: 20, paddingBottom: 38 },
  backButton: { alignSelf: 'flex-start', paddingVertical: 8, marginBottom: 12 },
  back: { color: '#536B55', fontSize: 13, fontWeight: '700' },
  hero: { height: 205, borderRadius: 25, backgroundColor: '#DCE6D8', alignItems: 'center', justifyContent: 'center', marginBottom: 22, position: 'relative' },
  heroEmoji: { fontSize: 94 },
  type: { position: 'absolute', bottom: 14, color: '#536B55', fontSize: 9, fontWeight: '800', letterSpacing: 1.5 },
  eyebrow: { color: '#82977A', fontSize: 9, fontWeight: '800', letterSpacing: 1.5, textAlign: 'center' },
  title: { color: '#344536', fontSize: 27, fontWeight: '800', textAlign: 'center', marginTop: 8 },
  subtitle: { color: '#82977A', fontSize: 12, textAlign: 'center', marginTop: 6 },
  about: { color: '#536B55', fontSize: 12, lineHeight: 20, marginTop: 19, textAlign: 'center' },
  quickRow: { flexDirection: 'row', gap: 11, marginTop: 22 },
  quickCard: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 17, padding: 14, minHeight: 125 },
  quickIcon: { fontSize: 22 },
  quickLabel: { color: '#82977A', fontSize: 8, fontWeight: '800', letterSpacing: 1.2, marginTop: 8 },
  quickValue: { color: '#344536', fontSize: 11, fontWeight: '700', marginTop: 5, lineHeight: 16 },
  careCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 17, marginTop: 17 },
  sectionTitle: { color: '#344536', fontSize: 17, fontWeight: '800', marginBottom: 14 },
  tipRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 13 },
  tipNumber: { width: 24, height: 24, borderRadius: 12, overflow: 'hidden', textAlign: 'center', textAlignVertical: 'center', backgroundColor: '#E8EDE3', color: '#536B55', fontSize: 11, fontWeight: '800', paddingTop: 4 },
  tip: { flex: 1, color: '#536B55', fontSize: 11, lineHeight: 18, marginLeft: 10 },
  footer: { color: '#82977A', fontSize: 10, textAlign: 'center', marginTop: 24 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
