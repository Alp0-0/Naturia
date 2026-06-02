import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

export default function LeaderboardScreen() {
  const [users] = useState([
    { id: '1', username: 'DoğaSever', credits: 15800 },
    { id: '2', username: 'Kaşif_42', credits: 11500 },
    { id: '3', username: 'Acemiİzci', credits: 4500 },
  ]);

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>🏆 Haftanın Liderleri</Text>
      <FlatList data={users} keyExtractor={item => item.id} renderItem={({ item, index }) => (
        <View style={styles.listItem}>
          <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{index + 1}. {item.username}</Text>
          <Text style={{ color: '#f1c40f', fontWeight: 'bold', fontSize: 16 }}>{item.credits} 🌿</Text>
        </View>
      )}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa', padding: 20, paddingTop: 50 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, color: '#2c3e50' },
  listItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white', padding: 18, borderRadius: 15, marginBottom: 12, shadowColor: '#000', elevation: 1 }
});