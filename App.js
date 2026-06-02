import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

// --- FİREBASE & CONTEXT ---
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebaseConfig';
import { GameProvider } from './src/context/GameContext';

// --- EKRANLAR (SCREENS) ---
import AuthScreen from './src/screens/AuthScreen';
import CameraScreen from './src/screens/CameraScreen';
import LeaderboardScreen from './src/screens/LeaderboardScreen';
import MapScreen from './src/screens/MapScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Kullanıcı oturumunu dinleyen ana mekanizma
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#2ecc71" />
      </View>
    );
  }

  return (
    <GameProvider>
      <NavigationContainer>
        {user ? (
          <Tab.Navigator 
            screenOptions={{ 
              tabBarActiveTintColor: '#2ecc71',
              headerShown: false, // Daha modern bir görünüm için üst başlığı kapattık
              tabBarStyle: { height: 60, paddingBottom: 10 }
            }}
          >
            <Tab.Screen name="Harita" component={MapScreen} />
            <Tab.Screen name="Kamera" component={CameraScreen} />
            <Tab.Screen name="Sıralama" component={LeaderboardScreen} />
            <Tab.Screen name="Profil" component={ProfileScreen} />
          </Tab.Navigator>
        ) : (
          <AuthScreen />
        )}
      </NavigationContainer>
    </GameProvider>
  );
}