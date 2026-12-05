import React from 'react';
import { ImageBackground, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const occasions = [
  { title: "Birthday", emoji: "🎂", note: "Make their day bloom" },
  { title: "Anniversary", emoji: "💍", note: "Celebrate your love" },
  { title: "Graduation", emoji: "🎓", note: "A beautiful new beginning" },
  { title: "Valentine's", emoji: "💌", note: "Say it with flowers" },
];

export default function HomeScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F4EE" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View><Text style={styles.brand}>FLORAL STUDIO</Text><Text style={styles.tagline}>Flowers for life's beautiful moments</Text></View>
          <Pressable onPress={() => router.push('/account')} style={styles.profile}><Text>♡</Text></Pressable>
        </View>
        <ImageBackground source={{ uri: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=1200&q=85' }} imageStyle={styles.heroImage} style={styles.hero}>
          <View style={styles.heroShade} />
          <Text style={styles.heroKicker}>A LITTLE BEAUTY, A LOT OF LOVE</Text>
          <Text style={styles.heroTitle}>Make every moment{ '\n' }more beautiful.</Text>
          <Text style={styles.heroText}>Thoughtfully arranged flowers and elegant floral decorations for every occasion.</Text>
          <Pressable style={styles.heroButton} onPress={() => router.push('/explore')}><Text style={styles.heroButtonText}>Shop flowers  →</Text></Pressable>
        </ImageBackground>
        <View style={styles.sectionHead}><Text style={styles.sectionTitle}>Shop by occasion</Text><Text style={styles.sectionHint}>A thoughtful gift for every moment</Text></View>
        <View style={styles.occasionGrid}>{occasions.map(item => <Pressable key={item.title} onPress={() => router.push('/explore')} style={styles.occasionCard}><Text style={styles.occasionEmoji}>{item.emoji}</Text><Text style={styles.occasionTitle}>{item.title}</Text><Text style={styles.occasionNote}>{item.note}</Text></Pressable>)}</View>
        <View style={styles.serviceBanner}>
          <View style={{ flex: 1 }}><Text style={styles.serviceEyebrow}>FOR YOUR SPECIAL DAY</Text><Text style={styles.serviceTitle}>Beautiful spaces begin with flowers.</Text><Text style={styles.serviceText}>Wedding, party, graduation and hotel floral styling.</Text><Pressable onPress={() => router.push('/garden')}><Text style={styles.serviceLink}>Explore decorations  →</Text></Pressable></View>
          <Text style={styles.serviceEmoji}>💐</Text>
        </View>
        <View style={styles.sectionHead}><Text style={styles.sectionTitle}>Made with love</Text><Text style={styles.sectionHint}>Little details, lasting memories</Text></View>
        <ImageBackground source={{ uri: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85' }} imageStyle={styles.bottomImage} style={styles.bottomCard}><Text style={styles.bottomText}>Let flowers say what words cannot.</Text></ImageBackground>
        <Text style={styles.footer}>FLORAL STUDIO  ·  BLOOM WITH LOVE</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen:{flex:1,backgroundColor:'#F8F4EE'}, content:{paddingHorizontal:20,paddingBottom:32},
  header:{paddingTop:14,paddingBottom:19,flexDirection:'row',justifyContent:'space-between',alignItems:'center'},
  brand:{fontSize:19,fontWeight:'800',letterSpacing:2.3,color:'#45352F'},tagline:{fontSize:10,color:'#8B7770',marginTop:4},
  profile:{width:40,height:40,borderRadius:20,backgroundColor:'#E8CFCB',alignItems:'center',justifyContent:'center'},profileText:{color:'#8B2635'},
  hero:{height:360,borderRadius:23,overflow:'hidden',padding:23,justifyContent:'flex-end'},
  heroImage:{borderRadius:23},heroShade:{...StyleSheet.absoluteFillObject,backgroundColor:'rgba(35,22,20,0.35)'},
  heroKicker:{color:'#F8EAE4',fontSize:9,fontWeight:'800',letterSpacing:1.8},heroTitle:{color:'#FFFFFF',fontSize:32,fontWeight:'700',lineHeight:39,marginTop:12},
  heroText:{color:'#FFF8F3',fontSize:12,lineHeight:19,marginTop:10,maxWidth:270},heroButton:{alignSelf:'flex-start',backgroundColor:'#F8F4EE',paddingHorizontal:19,paddingVertical:13,borderRadius:22,marginTop:19},
  heroButtonText:{color:'#45352F',fontSize:12,fontWeight:'800'},sectionHead:{marginTop:28,marginBottom:14},sectionTitle:{fontSize:20,fontWeight:'800',color:'#45352F'},sectionHint:{fontSize:11,color:'#9A8178',marginTop:4},
  occasionGrid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:11},occasionCard:{width:'48.5%',backgroundColor:'#FFFFFF',borderRadius:17,padding:15,borderWidth:1,borderColor:'#F0E5DD'},
  occasionEmoji:{fontSize:28},occasionTitle:{fontSize:14,fontWeight:'800',color:'#45352F',marginTop:9},occasionNote:{fontSize:10,color:'#9A8178',marginTop:4},
  serviceBanner:{marginTop:23,backgroundColor:'#E8CFCB',borderRadius:20,padding:18,flexDirection:'row',alignItems:'center'},
  serviceEyebrow:{fontSize:8,fontWeight:'800',letterSpacing:1.4,color:'#8B2635'},serviceTitle:{fontSize:17,fontWeight:'800',color:'#45352F',marginTop:7,lineHeight:23},
  serviceText:{fontSize:10,color:'#705A53',lineHeight:16,marginTop:6},serviceLink:{fontSize:11,fontWeight:'800',color:'#8B2635',marginTop:12},serviceEmoji:{fontSize:48,marginLeft:8},
  bottomCard:{height:145,borderRadius:18,overflow:'hidden',justifyContent:'flex-end',padding:17},bottomImage:{borderRadius:18},bottomText:{fontSize:17,fontWeight:'800',color:'#FFFFFF',textShadowColor:'#45352F',textShadowRadius:8},
  footer:{textAlign:'center',fontSize:9,letterSpacing:1.5,color:'#A58D82',marginTop:25}
});