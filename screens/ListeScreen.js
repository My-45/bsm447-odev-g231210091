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

  async function verileriCek() {
    setYukleniyor(true);
    setHata(null);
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

  useEffect(() => {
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
        <Text style={styles.bilgi}>Yükleniyor…</Text>
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.merkez}>
        <Text style={styles.hataBaslik}>Bağlantı yok</Text>
        <Text style={styles.bilgi}>{hata}</Text>
        <Pressable style={styles.tekrarDugme} onPress={verileriCek}>
          <Text style={styles.tekrarYazi}>Tekrar dene</Text>
        </Pressable>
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
        ListEmptyComponent={
          <Text style={styles.sonucYok}>Sonuç bulunamadı</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1 },
  merkez: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  bilgi: { marginTop: 8, color: '#555', textAlign: 'center' },
  hataBaslik: { fontSize: 20, fontWeight: 'bold' },
  tekrarDugme: {
    marginTop: 16,
    backgroundColor: '#2563eb',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  tekrarYazi: { color: '#fff', fontSize: 16, fontWeight: '600' },
  arama: {
    margin: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    fontSize: 16,
  },
  sonucYok: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#888' },
    satir: {
    backgroundColor: '#fff',
    marginHorizontal: 12,
    marginBottom: 10,
    padding: 14,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  kap: { flex: 1, backgroundColor: '#f3f4f6' },
  ustSatir: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  yil: { fontSize: 18, fontWeight: 'bold' },
  onceki: { fontSize: 13, color: '#888' },
  metin: { fontSize: 14, color: '#333' },
});