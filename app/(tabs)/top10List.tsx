import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  Image, 
  TouchableOpacity, 
  SafeAreaView 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, Stack } from 'expo-router';
import { LATEST_REPLAYS } from './mockData'; 

export default function Top10ListScreen() {
  const router = useRouter();

  const renderGridItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.gridCard} activeOpacity={0.8}>
      <View style={styles.imageWrapper}>
        <Image source={item.image} style={styles.image} resizeMode="cover" />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.customHeader}>
        <TouchableOpacity 
          onPress={() => router.back()} 
          style={styles.headerButton}
        >
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>

        <TouchableOpacity 
          activeOpacity={1} 
          style={styles.headerButton}
        >
          <Ionicons name="search" size={26} color="white" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={LATEST_REPLAYS}
        renderItem={renderGridItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        contentContainerStyle={styles.listPadding}
        ListHeaderComponent={() => (
          <View style={styles.titleSection}>
            <Text style={styles.titleText}>Top 10 รายการยอดนิยม</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212', 
  },
  customHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    height: 60,
  },
  headerButton: {
    padding: 5,
  },
  titleSection: {
    paddingHorizontal: 15,
    paddingBottom: 15,
  },
  titleText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  listPadding: {
    paddingHorizontal: 5,
    paddingBottom: 30,
  },
  gridCard: {
    width: '33.33%',
    aspectRatio: 0.7,
    padding: 5,
  },
  imageWrapper: {
    flex: 1,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#1A1A1A',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});