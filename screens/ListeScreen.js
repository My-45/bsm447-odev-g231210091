import { useEffect, useState } from 'react';
import {
  View,
  Text,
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

export default function ListeScreen({ navigation }) {
  const [olaylar, setOlaylar] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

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
        setOlaylar(veri.events);
      } catch (e) {
        setHata(e.message);
      } finally {
        setYukleniyor(false);
      }
    }

    verileriCek();
  }, []);

  function satirCiz({ item }) {
    return (
      <Pressable
        style={styles.satir}
        onPress={() => navigation.navigate('Detay', { olay: item })}
      >
        <Text style={styles.yil}>{item.year}</Text>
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
    <FlatList
      data={olaylar}
      renderItem={satirCiz}
      keyExtractor={(item) => item.year + item.text}
    />
  );
}

const styles = StyleSheet.create({
  merkez: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  satir: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  yil: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  metin: { fontSize: 14, color: '#333' },
});