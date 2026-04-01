import React from 'react';
import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity, ImageBackground } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { TOP_10_SHOWS, LATEST_REPLAYS } from './mockData';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <ImageBackground 
        source={require('../../assets/images/pun.png')} 
        style={styles.liveBanner}
      >
        <View style={styles.overlay}>
          <View style={styles.headerIcons}>
            <Ionicons name="menu" size={30} color="white" />
            <Image source={require('../../assets/images/logoWork.png')} style={styles.miniLogo} />
            <Ionicons name="search" size={28} color="white" />
          </View>
          
          <View style={styles.liveTagContainer}>
        
            <View style={styles.liveBadge}><Text style={styles.liveBadgeText}>● กำลังรับชม</Text></View>
            <Text style={styles.liveTitle}>ปัญญา 5 ดาว</Text>
          </View>
          
        </View>
      </ImageBackground>
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top 10 รายการยอดนิยม</Text>
          <TouchableOpacity onPress={() => router.push('/top10List')}>
            <Text style={styles.seeMore}>ดูเพิ่มเติม {'>'}</Text>
          </TouchableOpacity>
        </View>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalList}>
          {TOP_10_SHOWS.slice(0, 10).map((item, index) => (
            <View key={item.id} style={styles.top10Card}>
              <Image source={item.image} style={styles.showImage} />
              <Text style={styles.rankNumber}>{index + 1}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  liveBanner: { width: '100%', height: 400 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', padding: 20, justifyContent: 'space-between' },
  headerIcons: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },
  miniLogo: { width: 40, height: 40 },
  liveTagContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 180 },
  liveBadge: { backgroundColor: '#FF0000', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 5, marginRight: 10 },
  liveBadgeText: { color: 'white', fontWeight: 'bold', fontSize: 12 },
  liveTitle: { color: 'white', fontSize: 24, fontWeight: 'bold' },
  liveTime: { color: '#00FFCC', fontSize: 14, marginTop: 5 },
  scheduleBanner: { width: '90%', height: 70, alignSelf: 'center', marginVertical: 20, borderRadius: 10 },
  section: { paddingHorizontal: 15, marginBottom: 25 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  sectionTitle: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  seeMore: { color: '#AAA', fontSize: 14 },
  horizontalList: { flexDirection: 'row' },
  top10Card: { marginRight: 20, position: 'relative' },
  showImage: { width: 140, height: 200, borderRadius: 10 },
  rankNumber: { position: 'absolute', bottom: -15, left: -5, fontSize: 80, fontWeight: '900', color: '#FFF', opacity: 0.8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  gridImage: { width: '31%', height: 160, marginBottom: 10, borderRadius: 8 }
});