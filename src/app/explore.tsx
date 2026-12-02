import React, { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

type GardenItem = { id: string; name: string; type: 'Flower' | 'Plant'; subtitle: string; emoji: string; light: string; water: string };

const gardenItems: GardenItem[] = [
  { id: 'rose', name: 'Garden Rose', type: 'Flower', subtitle: 'Classic, fragrant blooms', emoji: '🌹', light: 'Full sunlight', water: 'Water when topsoil feels dry' },
  { id: 'hibiscus', name: 'Hibiscus', type: 'Flower', subtitle: 'A tropical garden favourite', emoji: '🌺', light: 'Bright sunlight', water: 'Keep soil lightly moist' },
  { id: 'orchid', name: 'Orchid', type: 'Flower', subtitle: 'Elegant and delicate petals', emoji: '🌸', light: 'Bright indirect light', water: 'Water sparingly' },
  { id: 'anthurium', name: 'Anthurium', type: 'Flower', subtitle: 'Glossy leaves and vivid flowers', emoji: '💮', light: 'Bright indirect light', water: 'Keep lightly moist' },
  { id: 'monstera', name: 'Monstera', type: 'Plant', subtitle: 'Beautiful split-leaf foliage', emoji: '🌿', light: 'Indirect sunlight', water: 'Let topsoil dry first' },
  { id: 'snake', name: 'Snake Plant', type: 'Plant', subtitle: 'Easy-care indoor greenery', emoji: '🪴', light: 'Low to bright indirect light', water: 'Allow soil to dry fully' },
  { id: 'peace-lily', name: 'Peace Lily', type: 'Plant', subtitle: 'Soft, graceful green leaves', emoji: '🍃', light: 'Medium indirect light', water: 'Keep soil slightly moist' },
  { id: 'calathea', name: 'Calathea', type: 'Plant', subtitle: 'Decorative patterned foliage', emoji: '🌱', light: 'Filtered indirect light', water: 'Keep soil evenly moist' },
];

export default function ExploreScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<'All' | 'Flower' | 'Plant'>('All');
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState<string[]>([]);
  const visibleItems = useMemo(() => gardenItems.filter(item =>
    (filter === 'All' || item.type === filter) &&
    `${item.name} ${item.subtitle}`.toLowerCase().includes(query.trim().toLowerCase())
  ), [filter, query]);

  const toggleSaved = (id: string) => setSaved(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.eyebrow}>YOUR BOTANICAL COLLECTION</Text>
            <Text style={styles.title}>Explore the Garden</Text>
            <Text style={styles.subtitle}>Find a little green happiness 🌿</Text>
          </View>
          <Text style={styles.topIcon}>🪴</Text>
        </View>

        <View style={styles.banner}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1100&q=85' }} style={styles.bannerImage} />
          <View style={styles.bannerShade} />
          <View style={styles.bannerText}>
            <Text style={styles.bannerLabel}>GROW YOUR HAPPY PLACE</Text>
            <Text style={styles.bannerTitle}>Every leaf has a story.</Text>
            <Text style={styles.bannerDescription}>Discover ornamental flowers and plants for your space.</Text>
          </View>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput value={query} onChangeText={setQuery} placeholder="Search your garden..." placeholderTextColor="#82977A" style={styles.searchInput} />
        </View>

        <View style={styles.filterRow}>
          {(['All', 'Flower', 'Plant'] as const).map(option => (
            <Pressable key={option} onPress={() => setFilter(option)} style={[styles.filter, filter === option && styles.filterActive]}>
              <Text style={[styles.filterText, filter === option && styles.filterTextActive]}>{option === 'All' ? 'All' : option === 'Flower' ? 'Flowers' : 'Plants'}</Text>
            </Pressable>
          ))}
          <Text style={styles.resultCount}>{visibleItems.length} items</Text>
        </View>

        <View style={styles.grid}>
          {visibleItems.map((item, index) => (
            <View key={item.id} style={styles.card}>
              <View style={[styles.cardArt, index % 2 === 0 ? styles.artSage : styles.artIvory]}>
                <Text style={styles.cardEmoji}>{item.emoji}</Text>
                <Pressable accessibilityRole="button" accessibilityLabel={saved.includes(item.id) ? 'Remove from saved' : 'Save item'} onPress={() => toggleSaved(item.id)} style={styles.heartButton}>
                  <Text style={styles.heart}>{saved.includes(item.id) ? '♥' : '♡'}</Text>
                </Pressable>
                <Text style={styles.typeTag}>{item.type.toUpperCase()}</Text>
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
                <Pressable onPress={() => router.push(`/plant/${item.id}`)} style={styles.detailsButton}><Text style={styles.detailsButtonText}>View details  →</Text></Pressable>
                <View style={styles.careLine}><Text style={styles.careIcon}>☀</Text><Text style={styles.careText}>{item.light}</Text></View>
                <View style={styles.careLine}><Text style={styles.careIcon}>💧</Text><Text style={styles.careText}>{item.water}</Text></View>
              </View>
            </View>
          ))}
        </View>
        {visibleItems.length === 0 && <Text style={styles.empty}>No matching flowers or plants found. Try another name.</Text>}
        <View style={styles.footer}><Text style={styles.footerText}>Made with love for nature 💚</Text></View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F7F7F0' },
  content: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 35 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  eyebrow: { color: '#82977A', fontSize: 9, fontWeight: '800', letterSpacing: 1.6 },
  title: { color: '#344536', fontSize: 25, fontWeight: '800', marginTop: 7 },
  subtitle: { color: '#82977A', fontSize: 12, marginTop: 5 },
  topIcon: { fontSize: 30, backgroundColor: '#DCE6D8', borderRadius: 18, padding: 12 },
  banner: { height: 180, borderRadius: 23, overflow: 'hidden', justifyContent: 'flex-end', marginBottom: 20 },
  bannerImage: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
  bannerShade: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(24, 42, 29, 0.40)' },
  bannerText: { padding: 18 },
  bannerLabel: { color: '#E7EFDF', fontSize: 9, fontWeight: '800', letterSpacing: 1.5 },
  bannerTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '800', marginTop: 7 },
  bannerDescription: { color: '#F7F7F0', fontSize: 11, marginTop: 5, maxWidth: 260, lineHeight: 17 },
  searchBox: { height: 50, backgroundColor: '#FFFFFF', borderRadius: 15, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, marginBottom: 17 },
  searchIcon: { fontSize: 25, color: '#82977A', marginRight: 9 },
  searchInput: { flex: 1, color: '#344536', fontSize: 13 },
  filterRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  filter: { paddingHorizontal: 17, paddingVertical: 9, borderRadius: 20, backgroundColor: '#E8EDE3' },
  filterActive: { backgroundColor: '#344536' },
  filterText: { color: '#536B55', fontSize: 11, fontWeight: '600' },
  filterTextActive: { color: '#FFFFFF' },
  resultCount: { marginLeft: 'auto', color: '#82977A', fontSize: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 13 },
  card: { width: '48.2%', backgroundColor: '#FFFFFF', borderRadius: 18, overflow: 'hidden', marginBottom: 2 },
  cardArt: { height: 116, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  artSage: { backgroundColor: '#DCE6D8' },
  artIvory: { backgroundColor: '#EEEDE2' },
  cardEmoji: { fontSize: 53 },
  heartButton: { position: 'absolute', top: 8, right: 9, width: 29, height: 29, borderRadius: 15, backgroundColor: 'rgba(247,247,240,0.9)', alignItems: 'center', justifyContent: 'center' },
  heart: { color: '#536B55', fontSize: 19 },
  typeTag: { position: 'absolute', left: 9, bottom: 8, color: '#536B55', backgroundColor: 'rgba(247,247,240,0.86)', fontSize: 8, fontWeight: '800', letterSpacing: 1, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10 },
  cardInfo: { padding: 11 },
  itemName: { color: '#344536', fontSize: 14, fontWeight: '800' },
  itemSubtitle: { color: '#82977A', fontSize: 9, marginTop: 4, minHeight: 23 },
  detailsButton: { backgroundColor: '#E8EDE3', borderRadius: 9, paddingVertical: 8, alignItems: 'center', marginTop: 10 },
  detailsButtonText: { color: '#536B55', fontSize: 10, fontWeight: '800' },
  careLine: { flexDirection: 'row', alignItems: 'center', marginTop: 7 },
  careIcon: { width: 17, fontSize: 11 },
  careText: { flex: 1, color: '#536B55', fontSize: 9 },
  empty: { color: '#82977A', textAlign: 'center', padding: 25, fontSize: 12 },
  footer: { alignItems: 'center', paddingTop: 25 },
  footerText: { color: '#82977A', fontSize: 11 },
});
