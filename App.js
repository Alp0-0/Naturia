import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { StyleSheet, Text, View } from 'react-native';

// Geçici Ekranlarımız
function MapScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>🗺️ Naturia Keşif Haritası Yakında Burada!</Text>
    </View>
  );
}

function CameraScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>📸 Yapay Zeka Doğa Kamerası Yakında Burada!</Text>
    </View>
  );
}

function AvatarScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>👤 Avatar ve Doğa Kredisi Mağazası Yakında Burada!</Text>
    </View>
  );
}

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      {/* Tırnak işaretleri kaldırıldı ve doğru sözdizimi uygulandı */}
      <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#2ecc71' }}>
        <Tab.Screen name="Harita" component={MapScreen} />
        <Tab.Screen name="Kamera" component={CameraScreen} />
        <Tab.Screen name="Profil" component={AvatarScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f6fa',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2f3640',
  },
});