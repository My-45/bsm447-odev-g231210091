import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

function bugununUrlsi() {
  const bugun = new Date();
  const ay = String(bugun.getMonth() + 1).padStart(2, '0');
  const gun = String(bugun.getDate()).padStart(2, '0');
  return `https://en.wikipedia.org/api/rest_v1/feed/onthisday/events/${ay}/${gun}`;
}
function kacYilOnce(yil) {
  const buYil = new Date().getFullYear();
  return `${buYil - yil} yıl önce`;
}

export default function ListeScreen({ navigation }) {
  const [olaylar, setOlaylar] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);
  const [arama, setArama] = useState('');

  useEffect(() => {
    async function verileriCek() {
      try {
        const cevap = await fetch(bugununUrlsi(), {
          headers: {
            'Accept': 'application/json',
            'User-Agent': 'BSM447-Odev/1.0 (g231210091 ogrenci odevi)',
            'Api-User-Agent': 'BSM447-Odev/1.0 (g231210091 ogrenci odevi)',
          },
        });
        if (!cevap.ok) {
          throw new Error('Sunucu hatası: ' + cevap.status);
        }
        const veri = await cevap.json();
        const siralanmis = [...veri.events].sort((a, b) => b.year - a.year);
        setOlaylar(siralanmis);
      } catch (e) {
        setHata(e.message);
      } finally {
        setYukleniyor(false);
      }
    }

    verileriCek();
  }, []);

  const aranan = arama.trim().toLowerCase();
  const filtreli = olaylar.filter(
    (olay) =>
      olay.text.toLowerCase().includes(aranan) ||
      String(olay.year).includes(aranan)
  );

  function satirCiz({ item }) {
    return (
      <Pressable
        style={styles.satir}
        onPress={() => navigation.navigate('Detay', { olay: item })}
      >
       <View style={styles.ustSatir}>
       <Text style={styles.yil}>{item.year}</Text>
       <Text style={styles.onceki}>{kacYilOnce(item.year)}</Text>
       </View>
        <Text style={styles.metin} numberOfLines={2}>
          {item.text}
        </Text>
      </Pressable>
    );
  }

  if (yukleniyor) {
    return (
      <View style={styles.merkez}>
        <ActivityIndicator size="large" />
        <Text>Yükleniyor…</Text>
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.merkez}>
        <Text>Bir sorun oluştu: {hata}</Text>
      </View>
    );
  }

  return (
    <View style={styles.kap}>
      <TextInput
        style={styles.arama}
        placeholder="Olay ara..."
        value={arama}
        onChangeText={setArama}
        autoCorrect={false}
      />
      <FlatList
        data={filtreli}
        renderItem={satirCiz}
        keyExtractor={(item) => item.year + item.text}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1 },
  merkez: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  arama: {
    margin: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    fontSize: 16,
  },
  satir: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  yil: { fontSize: 18, fontWeight: 'bold' },
  ustSatir: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  onceki: { fontSize: 13, color: '#888' },
  metin: { fontSize: 14, color: '#333' },
});