import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';
import { addDoc, collection, getDocs, query, serverTimestamp, where } from 'firebase/firestore';
import { useContext, useRef, useState } from 'react';
import { Alert, Animated, StyleSheet, Text, TextInput, View } from 'react-native';
import { auth, db } from '../../firebaseConfig';
import AnimatedButton from '../components/AnimatedButton';
import { GameContext } from '../context/GameContext';

const RARITY_LEVELS = [
  { level: 'Efsanevi', color: 'gold', chance: 0.10, reward: 500, types: ['Asırlık Çınar Ağacı', 'Gizli Şelale', 'Endemik Orkide'] },
  { level: 'Nadir', color: '#3498db', chance: 0.30, reward: 250, types: ['Şifalı Dağ Kekiği', 'Kızılçam Ormanı', 'Dağ Çileği'] },
  { level: 'Sıradan', color: '#2ecc71', chance: 0.60, reward: 100, types: ['Kır Papatyası', 'Meşe Ağacı', 'Karahindiba'] }
];

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const { addCredits } = useContext(GameContext);
  const cameraRef = useRef(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [discoveryData, setDiscoveryData] = useState(null);
  const [userNote, setUserNote] = useState('');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(50)).current;

  if (!permission?.granted) return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <AnimatedButton style={{ backgroundColor: '#2ecc71', padding: 15, borderRadius: 12 }} onPress={requestPermission}>
        <Text style={{ color: 'white', fontWeight: 'bold' }}>Kamera İzni Ver</Text>
      </AnimatedButton>
    </View>
  );

  const takePhotoAndAnalyze = async () => {
    const q = query(collection(db, 'discoveries'), where('userId', '==', auth.currentUser.uid), where('createdAt', '>', new Date(Date.now() - 3600000)));
    const querySnapshot = await getDocs(q);
    if (querySnapshot.size >= 5) return Alert.alert("Kota Doldu", "Saat başına 5 keşif yapabilirsin.");

    setIsProcessing(true);
    setTimeout(() => {
      if (Math.random() > 0.1) {
        const rand = Math.random();
        let cum = 0, result = RARITY_LEVELS[2];
        for (const r of RARITY_LEVELS) {
          cum += r.chance;
          if (rand <= cum) { result = { ...r, type: r.types[Math.floor(Math.random() * r.types.length)] }; break; }
        }
        setDiscoveryData(result);
        Animated.parallel([
          Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
          Animated.spring(slideUpAnim, { toValue: 0, friction: 5, useNativeDriver: true })
        ]).start();
      } else {
        Alert.alert("Hata", "Burada doğal bir şey göremedim.");
      }
      setIsProcessing(false);
    }, 2000);
  };

  const saveToMap = async () => {
    setIsProcessing(true);
    try {
      const loc = await Location.getCurrentPositionAsync({});
      await addDoc(collection(db, 'discoveries'), {
        latitude: loc.coords.latitude, longitude: loc.coords.longitude,
        title: `${discoveryData.type} (${auth.currentUser.displayName})`,
        note: userNote || `${discoveryData.type} keşfedildi!`,
        type: discoveryData.type, rarityLevel: discoveryData.level,
        color: discoveryData.color, reward: discoveryData.reward,
        userId: auth.currentUser.uid, createdAt: serverTimestamp()
      });
      addCredits(discoveryData.reward);
      Alert.alert("Harika! 🚀", `Haritaya işlendi. +${discoveryData.reward} Kredi kazandın!`);
      setDiscoveryData(null); setUserNote('');
    } catch (e) { Alert.alert("Hata", e.message); }
    setIsProcessing(false);
  };

  if (discoveryData) return (
    <View style={styles.previewContainer}>
      <Animated.View style={[styles.resultBox, { opacity: fadeAnim, transform: [{ translateY: slideUpAnim }] }]}>
        <Text style={[styles.badge, { backgroundColor: discoveryData.color }]}>{discoveryData.level} Keşif</Text>
        <Text style={styles.title}>{discoveryData.type}</Text>
        <Text style={styles.reward}>Ödül: +{discoveryData.reward} 🌿</Text>
        <TextInput style={styles.input} placeholder="Kaşif Notu bırak..." value={userNote} onChangeText={setUserNote} />
        <View style={styles.buttons}>
          <AnimatedButton style={[styles.btn, { backgroundColor: '#e74c3c' }]} onPress={() => setDiscoveryData(null)}><Text style={styles.btnText}>İptal</Text></AnimatedButton>
          <AnimatedButton style={[styles.btn, { backgroundColor: '#2ecc71' }]} onPress={saveToMap}><Text style={styles.btnText}>Ekle</Text></AnimatedButton>
        </View>
      </Animated.View>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <CameraView ref={cameraRef} style={{ flex: 1 }} facing="back">
        <View style={styles.camBottom}>
          <AnimatedButton style={styles.captureBtn} onPress={takePhotoAndAnalyze} disabled={isProcessing}>
            <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 18 }}>{isProcessing ? "⏳ Düşünüyor..." : "📸 Keşfet"}</Text>
          </AnimatedButton>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  previewContainer: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', padding: 20 },
  resultBox: { backgroundColor: 'white', borderRadius: 25, padding: 30, alignItems: 'center' },
  badge: { paddingHorizontal: 15, paddingVertical: 5, borderRadius: 20, color: 'white', fontWeight: 'bold', marginBottom: 15 },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 10 },
  reward: { fontSize: 20, color: '#2ecc71', fontWeight: 'bold', marginBottom: 20 },
  input: { width: '100%', backgroundColor: '#f1f2f6', borderRadius: 12, padding: 15, marginBottom: 25 },
  buttons: { flexDirection: 'row', width: '100%', justifyContent: 'space-between' },
  btn: { flex: 1, padding: 15, borderRadius: 12, alignItems: 'center', marginHorizontal: 5 },
  btnText: { color: 'white', fontWeight: 'bold' },
  camBottom: { flex: 1, backgroundColor: 'transparent', justifyContent: 'flex-end', alignItems: 'center', marginBottom: 50 },
  captureBtn: { backgroundColor: '#2ecc71', padding: 20, borderRadius: 50, width: 200, alignItems: 'center' }
});