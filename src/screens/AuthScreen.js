import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../../firebaseConfig';
import AnimatedButton from '../components/AnimatedButton';

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');

  const handleAuth = async () => {
    if (!email || !password || (!isLogin && !username)) return alert('Boş alan bırakmayın!');
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(res.user, { displayName: username });
        await setDoc(doc(db, "users", res.user.uid), { username, credits: 500, inventory: [] });
      }
    } catch (error) { alert(error.message); }
  };

  return (
    <View style={styles.authContainer}>
      <Text style={styles.authTitle}>Naturia</Text>
      {!isLogin && <TextInput style={styles.input} placeholder="Kaşif Adı" value={username} onChangeText={setUsername} />}
      <TextInput style={styles.input} placeholder="E-posta" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Şifre" value={password} onChangeText={setPassword} secureTextEntry />
      
      <AnimatedButton style={styles.authButton} onPress={handleAuth}>
        <Text style={styles.authButtonText}>{isLogin ? 'Giriş' : 'Kayıt'}</Text>
      </AnimatedButton>
      
      <TouchableOpacity onPress={() => setIsLogin(!isLogin)} style={{ padding: 10 }}>
        <Text style={{ marginTop: 10, color: '#2ecc71', textAlign: 'center', fontWeight: 'bold' }}>
          {isLogin ? "Kayıt Ol" : "Zaten hesabın var mı? Giriş Yap"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  authContainer: { flex: 1, justifyContent: 'center', padding: 25, backgroundColor: 'white' },
  authTitle: { fontSize: 45, fontWeight: 'bold', textAlign: 'center', color: '#2ecc71', marginBottom: 40 },
  input: { borderWidth: 1, borderColor: '#eee', padding: 18, marginBottom: 15, backgroundColor: '#f9f9f9', borderRadius: 12, fontSize: 16 },
  authButton: { backgroundColor: '#2ecc71', padding: 18, borderRadius: 12, alignItems: 'center', shadowColor: '#2ecc71', elevation: 3 },
  authButtonText: { color: 'white', fontWeight: 'bold', fontSize: 18 }
});
