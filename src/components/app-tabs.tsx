import { Tabs } from 'expo-router';
import { Text } from 'react-native';

const symbols: Record<string,string> = { index:'⌂', explore:'♡', garden:'✿', account:'♙' };
export default function AppTabs(){
 return <Tabs screenOptions={({route})=>({headerShown:false,tabBarActiveTintColor:'#8B2635',tabBarInactiveTintColor:'#A58D82',tabBarStyle:{backgroundColor:'#F8F4EE',borderTopColor:'#EADFD7',height:62,paddingBottom:7,paddingTop:5},tabBarLabelStyle:{fontSize:10,fontWeight:'600'},tabBarIcon:({color,size})=><Text style={{color,fontSize:size,lineHeight:size+4}}>{symbols[route.name]??'•'}</Text>})}>
  <Tabs.Screen name="index" options={{title:'Home'}}/><Tabs.Screen name="explore" options={{title:'Shop'}}/><Tabs.Screen name="garden" options={{title:'Services'}}/><Tabs.Screen name="account" options={{title:'Account'}}/>
 </Tabs>;
}