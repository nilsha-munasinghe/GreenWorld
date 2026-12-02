import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, onAuthStateChanged } from 'firebase/auth';
import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore';
import { useRouter } from 'expo-router';
import { auth, db } from '@/services/firebase';

type GardenEntry = { id: string; name: string; type: 'Flower' | 'Plant'; notes: string; createdAt?: unknown };

export default function MyGardenScreen() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [entries, setEntries] = useState<GardenEntry[]>([]);
  const [name, setName] = useState('');
  const [notes, setNotes] = useState('');
  const [type, setType] = useState<'Flower' | 'Plant'>('Flower');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState('');

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  useEffect(() => {
    if (!user) {
      setEntries([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const gardenRef = collection(db, 'users', user.uid, 'garden');
    const gardenQuery = query(gardenRef, orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(gardenQuery, snapshot => {
      setEntries(snapshot.docs.map(item => ({ id: item.id, ...(item.data() as Omit<GardenEntry, 'id'>) })));
      setLoadError('');
      setLoading(false);
    }, () => {
      setLoadError('Could not load your garden. Check that Cloud Firestore is enabled and its rules are published.');
      setLoading(false);
    });
    return unsubscribe;
  }, [user]);

  const clearForm = () => { setName(''); setNotes(''); setType('Flower'); setEditingId(null); };

  const saveEntry = async () => {
    if (!user) return;
    if (!name.trim()) { Alert.alert('Plant name required', 'Please enter a flower or plant name.'); return; }
    try {
      setSaving(true);
      const gardenRef = collection(db, 'users', user.uid, 'garden');
      if (editingId) {
        await updateDoc(doc(db, 'users', user.uid, 'garden', editingId), { name: name.trim(), type, notes: notes.trim(), updatedAt: serverTimestamp() });
      } else {
        await addDoc(gardenRef, { name: name.trim(), type, notes: notes.trim(), createdAt: serverTimestamp() });
      }
      clearForm();
    } catch {
      Alert.alert('Could not save', 'Please check your internet connection and Firestore security rules.');
    } finally { setSaving(false); }
  };

  const startEdit = (entry: GardenEntry) => {
    setEditingId(entry.id); setName(entry.name); setNotes(entry.notes || ''); setType(entry.type);
  };

  const removeEntry = (entry: GardenEntry) => {
    Alert.alert('Delete this item?', 'This will remove it from your personal garden.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        if (!user) return;
        try { await deleteDoc(doc(db, 'users', user.uid, 'garden', entry.id)); }
        catch { Alert.alert('Could not delete', 'Please try again.'); }
      } },
    ]);
  };

  if (!user) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.guestWrap}>
          <Text style={styles.guestEmoji}>🌱</Text>
          <Text style={styles.title}>Your Personal Garden</Text>
          <Text style={styles.subtitle}>Sign in to save your favourite flowers and plants, and keep your own garden list.</Text>
          <Pressable style={styles.primaryButton} onPress={() => router.push('/account')}><Text style={styles.primaryText}>Sign In / Create Account</Text></Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Text style={styles.eyebrow}>A LITTLE SPACE THAT'S YOURS</Text>
        <Text style={styles.title}>My Garden 🌿</Text>
        <Text style={styles.subtitle}>Keep track of the flowers and ornamental plants you love.</Text>

        <View style={styles.formCard}>
          <Text style={styles.formTitle}>{editingId ? 'Edit garden item' : 'Add to your garden'}</Text>
          <Text style={styles.label}>Flower or plant name</Text>
          <TextInput value={name} onChangeText={setName} placeholder="e.g. Pink Rose" placeholderTextColor="#9AA795" style={styles.input} />
          <Text style={styles.label}>Category</Text>
          <View style={styles.typeRow}>
            {(['Flower', 'Plant'] as const).map(option => <Pressable key={option} onPress={() => setType(option)} style={[styles.typeButton, type === option && styles.typeButtonActive]}><Text style={[styles.typeText, type === option && styles.typeTextActive]}>{option === 'Flower' ? '🌸 Flower' : '🪴 Plant'}</Text></Pressable>)}
          </View>
          <Text style={styles.label}>Care notes (optional)</Text>
          <TextInput value={notes} onChangeText={setNotes} placeholder="Sunlight, watering, reminders..." placeholderTextColor="#9AA795" style={[styles.input, styles.notesInput]} multiline />
          <Pressable disabled={saving} onPress={saveEntry} style={[styles.primaryButton, saving && styles.disabled]}>{saving ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.primaryText}>{editingId ? 'Save Changes' : 'Add to My Garden'}</Text>}</Pressable>
          {editingId && <Pressable onPress={clearForm} style={styles.cancelButton}><Text style={styles.cancelText}>Cancel editing</Text></Pressable>}
        </View>

        <View style={styles.listHeader}><Text style={styles.listTitle}>My saved plants</Text><Text style={styles.count}>{entries.length} items</Text></View>
        {loading ? <ActivityIndicator color="#536B55" style={{ marginTop: 25 }} /> : loadError ? <Text style={styles.error}>{loadError}</Text> : entries.length === 0 ? (
          <View style={styles.emptyCard}><Text style={styles.emptyEmoji}>🪴</Text><Text style={styles.emptyTitle}>Your garden is waiting</Text><Text style={styles.emptyText}>Add your first ornamental flower or plant above.</Text></View>
        ) : entries.map(entry => (
          <View key={entry.id} style={styles.entryCard}>
            <View style={styles.entryIcon}><Text style={styles.entryEmoji}>{entry.type === 'Flower' ? '🌸' : '🌿'}</Text></View>
            <View style={styles.entryInfo}><Text style={styles.entryName}>{entry.name}</Text><Text style={styles.entryType}>{entry.type}</Text>{entry.notes ? <Text style={styles.entryNotes}>{entry.notes}</Text> : null}</View>
            <View style={styles.actions}><Pressable onPress={() => startEdit(entry)} style={styles.actionButton}><Text style={styles.editText}>Edit</Text></Pressable><Pressable onPress={() => removeEntry(entry)} style={styles.actionButton}><Text style={styles.deleteText}>Delete</Text></Pressable></View>
          </View>
        ))}
        <Text style={styles.footer}>Grow gently. Bloom beautifully. 💚</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F7F7F0' },
  content: { padding: 20, paddingBottom: 38 },
  guestWrap: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 28 },
  guestEmoji: { fontSize: 58, marginBottom: 15 },
  eyebrow: { color: '#82977A', fontSize: 9, fontWeight: '800', letterSpacing: 1.5, textAlign: 'center' },
  title: { color: '#344536', fontSize: 27, fontWeight: '800', textAlign: 'center', marginTop: 9 },
  subtitle: { color: '#71836D', fontSize: 12, textAlign: 'center', lineHeight: 19, marginTop: 8, marginBottom: 22 },
  formCard: { backgroundColor: '#FFFFFF', borderRadius: 21, padding: 17, marginBottom: 24 },
  formTitle: { color: '#344536', fontSize: 16, fontWeight: '800', marginBottom: 8 },
  label: { color: '#536B55', fontSize: 11, fontWeight: '700', marginTop: 13, marginBottom: 7 },
  input: { minHeight: 46, borderWidth: 1, borderColor: '#DCE6D8', borderRadius: 11, paddingHorizontal: 12, color: '#344536', fontSize: 12, backgroundColor: '#FBFCF8' },
  notesInput: { minHeight: 72, paddingTop: 12, textAlignVertical: 'top' },
  typeRow: { flexDirection: 'row', gap: 9 },
  typeButton: { flex: 1, paddingVertical: 11, borderRadius: 11, backgroundColor: '#EEF1E9', alignItems: 'center' },
  typeButtonActive: { backgroundColor: '#344536' },
  typeText: { color: '#536B55', fontSize: 11, fontWeight: '700' },
  typeTextActive: { color: '#FFFFFF' },
  primaryButton: { backgroundColor: '#344536', borderRadius: 13, minHeight: 49, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18, marginTop: 17 },
  primaryText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
  cancelButton: { alignItems: 'center', padding: 11 },
  cancelText: { color: '#82977A', fontSize: 11, fontWeight: '700' },
  disabled: { opacity: 0.65 },
  listHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  listTitle: { color: '#344536', fontSize: 17, fontWeight: '800' },
  count: { color: '#82977A', fontSize: 10 },
  entryCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 16, padding: 12, marginBottom: 10 },
  entryIcon: { width: 44, height: 44, borderRadius: 13, backgroundColor: '#E8EDE3', alignItems: 'center', justifyContent: 'center' },
  entryEmoji: { fontSize: 25 },
  entryInfo: { flex: 1, marginLeft: 10 },
  entryName: { color: '#344536', fontSize: 13, fontWeight: '800' },
  entryType: { color: '#82977A', fontSize: 9, marginTop: 3 },
  entryNotes: { color: '#536B55', fontSize: 10, marginTop: 5, lineHeight: 14 },
  actions: { alignItems: 'flex-end', gap: 8, marginLeft: 5 },
  actionButton: { paddingHorizontal: 8, paddingVertical: 4 },
  editText: { color: '#536B55', fontSize: 10, fontWeight: '800' },
  deleteText: { color: '#A65B54', fontSize: 10, fontWeight: '800' },
  emptyCard: { alignItems: 'center', backgroundColor: '#E8EDE3', borderRadius: 17, padding: 24 },
  emptyEmoji: { fontSize: 34 },
  emptyTitle: { color: '#344536', fontSize: 14, fontWeight: '800', marginTop: 9 },
  emptyText: { color: '#71836D', fontSize: 11, textAlign: 'center', marginTop: 6 },
  error: { color: '#A65B54', fontSize: 11, lineHeight: 17, padding: 14 },
  footer: { color: '#82977A', fontSize: 10, textAlign: 'center', marginTop: 24 },
});
