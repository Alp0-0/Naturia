import * as Location from 'expo-location';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { useContext, useEffect, useRef, useState } from 'react';
import { Alert, Animated, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { db } from '../../firebaseConfig';
import AnimatedButton from '../components/AnimatedButton';
import { GameContext } from '../context/GameContext';

export default function MapScreen() {
  const [location, setLocation] = useState(null);
  const [markers, setMarkers] = useState([]);
  const { addCredits } = useContext(GameContext);
  const [visitedStops, setVisitedStops] = useState({}); 
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [selectedMarker, setSelectedMarker] = useState(null);

  const slideAnim = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        let cur = await Location.getCurrentPositionAsync({});
        setLocation(cur.coords);
      }
    })();
    const q = query(collection(db, 'discoveries'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMarkers(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    const timer = setInterval(() => setCurrentTime(Date.now()), 10000);
    return () => { unsubscribe(); clearInterval(timer); };
  }, []);

  const openCard = (marker) => {
    setSelectedMarker(marker);
    Animated.spring(slideAnim, { toValue: 0, friction: 6, tension: 40, useNativeDriver: true }).start();
  };

  const closeCard = () => {
    Animated.timing(slideAnim, { toValue: 300, duration: 250, useNativeDriver: true }).start(() => setSelectedMarker(null));
  };

  const handleCollectReward = () => {
    if (!selectedMarker) return;
    const now = Date.now();
    const lastVisitTime = visitedStops[selectedMarker.id];

    if (lastVisitTime) {
      const minutesPassed = (now - lastVisitTime) / (1000 * 60);
      if (minutesPassed < 15) {
        Alert.alert("Dinlenme Molası ⏳", `Enerji yenilenmedi. ${Math.ceil(15 - minutesPassed)} dakika bekle.`);
        return;
      }
    }
    setVisitedStops(prev => ({ ...prev, [selectedMarker.id]: now }));
    const rewardToGive = selectedMarker.reward || 100; 
    addCredits(rewardToGive); 
    Alert.alert("Enerji Toplandı! 🌿", `Bu doğa durağından +${rewardToGive} Kredi kazandın!`);
    closeCard();
  };

  return (
    <View style={{ flex: 1 }}>
      {location && (
        <MapView 
          style={{ width: '100%', height: '100%' }} 
          showsUserLocation 
          initialRegion={{ latitude: location.latitude, longitude: location.longitude, latitudeDelta: 0.01, longitudeDelta: 0.01 }}
          onPress={closeCard} 
        >
          {markers.map(m => {
            const isOnCooldown = (!visitedStops[m.id]) ? false : (currentTime - visitedStops[m.id]) < 15 * 60 * 1000;
            return <Marker key={m.id} coordinate={{ latitude: m.latitude, longitude: m.longitude }} pinColor={isOnCooldown ? "gray" : (m.color || "green")} onPress={() => openCard(m)} />;
          })}
        </MapView>
      )}

      {selectedMarker && (
        <Animated.View style={[styles.card, { transform: [{ translateY: slideAnim }] }]}>
          <View style={{ flex: 1, paddingRight: 15 }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: selectedMarker.color || '#2c3e50' }}>{selectedMarker.type || "Doğa Keşfi"}</Text>
            <Text style={{ fontSize: 14, color: '#7f8c8d', fontStyle: 'italic', marginVertical: 5 }}>"{selectedMarker.note || "Sessiz bir köşe..."}"</Text>
            <Text style={{ fontSize: 12, color: '#95a5a6', fontWeight: 'bold' }}>Kaşif: {selectedMarker.title?.split('(')[1]?.replace(')', '') || "Anonim"}</Text>
          </View>
          <AnimatedButton style={{ backgroundColor: '#2ecc71', padding: 12, borderRadius: 12 }} onPress={handleCollectReward}>
            <Text style={{ color: 'white', fontWeight: 'bold' }}>Ödülü Al</Text>
          </AnimatedButton>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { position: 'absolute', bottom: 20, left: 20, right: 20, backgroundColor: 'white', borderRadius: 20, flexDirection: 'row', padding: 20, shadowColor: '#000', elevation: 10, alignItems: 'center' }
});