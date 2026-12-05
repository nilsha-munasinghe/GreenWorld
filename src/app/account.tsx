import React, { useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, User } from 'firebase/auth';
import { auth } from '@/services/firebase';

export default function AccountScreen() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [loading, setLoading] = useState(false);

  React.useEffect(() => onAuthStateChanged(auth, setUser), []);

  const submit = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Missing details', 'Please enter your email and password.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Password too short', 'Use at least 6 characters.');
      return;
    }
    try {
      setLoading(true);
      if (mode === 'register') await createUserWithEmailAndPassword(auth, email.trim(), password);
      else await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (error: any) {
      const message = error?.code === 'auth/email-already-in-use' ? 'This email is already registered.'
        : error?.code === 'auth/invalid-email' ? 'Please enter a valid email address.'
        : error?.code === 'auth/invalid-credential' ? 'Email or password is incorrect.'
        : error?.code === 'auth/weak-password' ? 'Choose a stronger password.'
        : 'Something went wrong. Please try again.';
      Alert.alert(mode === 'register' ? 'Could not create account' : 'Could not sign in', message);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try { await signOut(auth); } catch { Alert.alert('Error', 'Could not sign out. Please try again.'); }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.eyebrow}>YOUR FLORAL STUDIO ACCOUNT</Text>
          <Text style={styles.title}>{user ? 'Welcome back 🌿' : 'Welcome to our floral studio'}</Text>
          <Text style={styles.subtitle}>{user ? 'Your floral orders and enquiries start here.' : 'Sign in or create an account to manage your floral orders.'}</Text>

          {user ? (
            <View style={styles.panel}>
              <Text style={styles.avatar}>🌱</Text>
              <Text style={styles.signedTitle}>You are signed in</Text>
              <Text style={styles.email}>{user.email}</Text>
              <Pressable onPress={logout} style={styles.primaryButton}><Text style={styles.primaryText}>Sign Out</Text></Pressable>
            </View>
          ) : (
            <View style={styles.panel}>
              <View style={styles.switchRow}>
                <Pressable onPress={() => setMode('login')} style={[styles.switchButton, mode === 'login' && styles.switchActive]}><Text style={[styles.switchText, mode === 'login' && styles.switchTextActive]}>Sign In</Text></Pressable>
                <Pressable onPress={() => setMode('register')} style={[styles.switchButton, mode === 'register' && styles.switchActive]}><Text style={[styles.switchText, mode === 'register' && styles.switchTextActive]}>Create Account</Text></Pressable>
              </View>
              <Text style={styles.label}>Email address</Text>
              <TextInput value={email} onChangeText={setEmail} placeholder="you@example.com" placeholderTextColor="#9AA795" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} style={styles.input} />
              <Text style={styles.label}>Password</Text>
              <TextInput value={password} onChangeText={setPassword} placeholder="At least 6 characters" placeholderTextColor="#9AA795" secureTextEntry style={styles.input} />
              <Pressable disabled={loading} onPress={submit} style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed, loading && styles.disabled]}>
                {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.primaryText}>{mode === 'login' ? 'Sign In' : 'Create My Account'}</Text>}
              </Pressable>
              <Text style={styles.privacy}>Your account is securely managed with Firebase Authentication.</Text>
            </View>
          )}
          <Text style={styles.footer}>Thank you for letting us be part of your special moments. ♡</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8F4EE' },
  flex: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', padding: 23 },
  eyebrow: { color: '#A58D82', fontSize: 9, fontWeight: '800', letterSpacing: 1.6, textAlign: 'center' },
  title: { color: '#45352F', fontSize: 27, fontWeight: '800', textAlign: 'center', marginTop: 10 },
  subtitle: { color: '#9A8178', fontSize: 12, textAlign: 'center', lineHeight: 19, marginTop: 9, marginBottom: 25 },
  panel: { backgroundColor: '#FFFFFF', borderRadius: 23, padding: 20, shadowColor: '#45352F', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.07, shadowRadius: 15, elevation: 3 },
  switchRow: { flexDirection: 'row', backgroundColor: '#F4EAE4', borderRadius: 13, padding: 4, marginBottom: 23 },
  switchButton: { flex: 1, alignItems: 'center', paddingVertical: 11, borderRadius: 10 },
  switchActive: { backgroundColor: '#45352F' },
  switchText: { color: '#705A53', fontSize: 12, fontWeight: '700' },
  switchTextActive: { color: '#FFFFFF' },
  label: { color: '#45352F', fontSize: 11, fontWeight: '700', marginBottom: 8, marginTop: 10 },
  input: { height: 49, borderWidth: 1, borderColor: '#E8CFCB', borderRadius: 12, paddingHorizontal: 13, color: '#45352F', fontSize: 13, backgroundColor: '#FFFEFC' },
  primaryButton: { height: 51, backgroundColor: '#45352F', borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginTop: 23 },
  primaryText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  pressed: { opacity: 0.85, transform: [{ scale: 0.99 }] },
  disabled: { opacity: 0.65 },
  privacy: { color: '#A58D82', fontSize: 10, textAlign: 'center', lineHeight: 16, marginTop: 16 },
  avatar: { fontSize: 48, textAlign: 'center' },
  signedTitle: { color: '#45352F', fontSize: 18, fontWeight: '800', textAlign: 'center', marginTop: 10 },
  email: { color: '#9A8178', fontSize: 12, textAlign: 'center', marginTop: 7 },
  footer: { color: '#A58D82', fontSize: 11, textAlign: 'center', marginTop: 28 },
});
