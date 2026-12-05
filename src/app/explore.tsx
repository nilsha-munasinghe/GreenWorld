import React, { useMemo, useState } from 'react';
import { useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFavorites } from '@/context/favorites-context';

const products = [
 {id:'classic-roses',name:'Classic Rose Bouquet',category:'Bouquets',description:'A timeless arrangement of fresh roses.',price:'Price on request',emoji:'🌹',image:'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=700&q=80'},
 {id:'pastel-dream',name:'Pastel Dream',category:'Bouquets',description:'Soft seasonal blooms in gentle shades.',price:'Price on request',emoji:'💐',image:'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=700&q=80'},
 {id:'orchid-elegance',name:'Orchid Elegance',category:'Flowers',description:'Elegant orchids for a special gift.',price:'Price on request',emoji:'🌸',image:'https://images.unsplash.com/photo-1566907225472-6f6f5c9f7b2c?auto=format&fit=crop&w=700&q=80'},
 {id:'sunshine',name:'Sunshine Bouquet',category:'Bouquets',description:'Bright blooms to make someone smile.',price:'Price on request',emoji:'🌻',image:'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=700&q=80'},
 {id:'custom',name:'Custom Bouquet',category:'Custom',description:'Choose your flowers, colours and style.',price:'Get a custom quote',emoji:'🎀',image:'https://images.unsplash.com/photo-1455659817273-f96807779a8a?auto=format&fit=crop&w=700&q=80'},
 {id:'event-flowers',name:'Event Flower Set',category:'Decor',description:'Floral styling for your memorable day.',price:'Request a quotation',emoji:'✨',image:'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=700&q=80'},
];
const categories=['All','Bouquets','Flowers','Custom','Decor'];
export default function ExploreScreen(){
 const router=useRouter();
 const [filter,setFilter]=useState('All'); const [query,setQuery]=useState('');
 const {isFavorite,toggleFavorite}=useFavorites();
 const visible=useMemo(()=>products.filter(p=>(filter==='All'||p.category===filter)&&`${p.name} ${p.description}`.toLowerCase().includes(query.trim().toLowerCase())),[filter,query]);
 return <SafeAreaView style={styles.screen}><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
  <Text style={styles.eyebrow}>THE FLOWER COLLECTION</Text><Text style={styles.title}>Find your flowers</Text><Text style={styles.subtitle}>Thoughtful blooms, beautifully arranged.</Text>
  <View style={styles.search}><Text style={styles.searchIcon}>⌕</Text><TextInput value={query} onChangeText={setQuery} placeholder="Search bouquets and flowers..." placeholderTextColor="#A58D82" style={styles.searchInput}/></View>
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>{categories.map(c=><Pressable key={c} onPress={()=>setFilter(c)} style={[styles.chip,filter===c&&styles.chipActive]}><Text style={[styles.chipText,filter===c&&styles.chipTextActive]}>{c}</Text></Pressable>)}</ScrollView>
  <Text style={styles.count}>{visible.length} items</Text>
  <View style={styles.grid}>{visible.map((item)=> <View key={item.id} style={styles.card}>
   <View style={styles.imageWrap}><Image source={{uri:item.image}} style={styles.image}/><Pressable onPress={()=>toggleFavorite(item.id)} style={styles.heart}><Text style={styles.heartText}>{isFavorite(item.id)?'♥':'♡'}</Text></Pressable></View>
   <View style={styles.info}><Text style={styles.category}>{item.category.toUpperCase()}</Text><Text style={styles.name}>{item.name}</Text><Text style={styles.description}>{item.description}</Text><Text style={styles.price}>{item.price}</Text><Pressable style={styles.orderButton} onPress={()=>router.push('/garden')}><Text style={styles.orderText}>Enquire now</Text></Pressable></View>
  </View>)}</View>
  {visible.length===0&&<Text style={styles.empty}>No matching flowers found.</Text>}
  <Text style={styles.note}>Prices are confirmed according to flower availability, size and your custom requirements.</Text>
 </ScrollView></SafeAreaView>
}
const styles=StyleSheet.create({screen:{flex:1,backgroundColor:'#F8F4EE'},content:{padding:20,paddingBottom:35},eyebrow:{fontSize:9,fontWeight:'800',letterSpacing:1.6,color:'#B89570'},title:{fontSize:27,fontWeight:'800',color:'#45352F',marginTop:7},subtitle:{fontSize:12,color:'#9A8178',marginTop:5},search:{height:49,backgroundColor:'#FFFFFF',borderRadius:14,flexDirection:'row',alignItems:'center',paddingHorizontal:14,marginTop:20,borderWidth:1,borderColor:'#F0E5DD'},searchIcon:{fontSize:24,color:'#B89570',marginRight:8},searchInput:{flex:1,color:'#45352F',fontSize:12},filters:{gap:8,paddingVertical:17},chip:{paddingHorizontal:15,paddingVertical:9,borderRadius:20,backgroundColor:'#EFE6DF'},chipActive:{backgroundColor:'#45352F'},chipText:{fontSize:10,color:'#705A53',fontWeight:'700'},chipTextActive:{color:'#FFFFFF'},count:{fontSize:10,color:'#A58D82',marginBottom:10},grid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:13},card:{width:'48.5%',backgroundColor:'#FFFFFF',borderRadius:17,overflow:'hidden',borderWidth:1,borderColor:'#F0E5DD'},imageWrap:{height:130,backgroundColor:'#E8CFCB'},image:{width:'100%',height:'100%'},heart:{position:'absolute',top:8,right:8,width:29,height:29,borderRadius:15,backgroundColor:'#FFFFFF',alignItems:'center',justifyContent:'center'},heartText:{fontSize:18,color:'#8B2635'},info:{padding:11},category:{fontSize:8,fontWeight:'800',letterSpacing:1,color:'#B89570'},name:{fontSize:13,fontWeight:'800',color:'#45352F',marginTop:5},description:{fontSize:9,color:'#9A8178',lineHeight:14,minHeight:28,marginTop:4},price:{fontSize:10,fontWeight:'800',color:'#8B2635',marginTop:8},orderButton:{backgroundColor:'#45352F',borderRadius:9,paddingVertical:9,alignItems:'center',marginTop:10},orderText:{fontSize:10,color:'#FFFFFF',fontWeight:'800'},empty:{textAlign:'center',padding:25,color:'#9A8178'},note:{fontSize:10,color:'#9A8178',lineHeight:16,textAlign:'center',marginTop:23}});
