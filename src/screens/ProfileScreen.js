import React, { useContext } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { auth } from '../../firebaseConfig';
import { signOut } from 'firebase/auth';
import { GameContext } from '../context/GameContext';
import AnimatedButton from '../components/AnimatedButton';

export default function ProfileScreen() {
  const { credits, inventory, storeItems, buyItem } = useContext(GameContext);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileHeader}>
        <View style={styles.avatarCircle}><Text style={styles.avatarEmoji}>🧑‍🌾</Text></View>
        <Text style={styles.profileName}>{auth.currentUser?.displayName}</Text>
        <Text style={styles.creditText}>🌿 {credits} Kredi</Text>
        <AnimatedButton style={styles.logoutBtn} onPress={() => signOut(auth)}>
          <Text style={styles.logoutText}>Çıkış Yap</Text>
        </AnimatedButton>
      </View>
      <View style={styles.storeSection}>
        <Text style={styles.sectionTitle}>🛒 Malzeme Mağazası</Text>
        {storeItems.map(item => (
          <View key={item.id} style={styles.storeItem}>
            <Text style={{ fontSize: 16 }}>{item.icon} {item.name}</Text>
            <AnimatedButton style={[styles.buyButton, inventory.includes(item.id) && { backgroundColor: '#95a5a6' }]} onPress={() => buyItem(item)}>
              <Text style={{ color: 'white', fontWeight: 'bold' }}>{inventory.includes(item.id) ? 'Sahipsin' : `${item.price} K`}</Text>
            </AnimatedButton>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa', padding: 20, paddingTop: 50 },
  profileHeader: { alignItems: 'center', backgroundColor: 'white', padding: 25, borderRadius: 20, marginBottom: 20, shadowColor: '#000', elevation: 2 },
  avatarCircle: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#e8f8f5', justifyContent: 'center', alignItems: 'center' },
  avatarEmoji: { fontSize: 45 },
  profileName: { fontSize: 22, fontWeight: 'bold', marginTop: 15 },
  creditText: { color: '#2ecc71', fontWeight: 'bold', fontSize: 20, marginVertical: 5 },
  logoutBtn: { backgroundColor: '#e74c3c', marginTop: 10, width: 120, padding: 12, borderRadius: 12, alignItems: 'center' },
  logoutText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  storeSection: { marginTop: 10 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, color: '#2c3e50' },
  storeItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white', padding: 18, borderRadius: 15, marginBottom: 12, shadowColor: '#000', elevation: 1 },
  buyButton: { backgroundColor: '#3498db', padding: 12, borderRadius: 10, width: 100, alignItems: 'center' }
});