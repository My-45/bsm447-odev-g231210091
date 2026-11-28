import { useEffect, useState } from 'react';
import { View, Text, Button, ActivityIndicator, StyleSheet } from 'react-native';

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
        console.log('Gelen olay sayisi:', veri.events.length);
        console.log('Ilk olay:', JSON.stringify(veri.events[0], null, 2));
        setOlaylar(veri.events);
      } catch (e) {
        setHata(e.message);
      } finally {
        setYukleniyor(false);
      }
    }

    verileriCek();
  }, []);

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
    <View style={styles.merkez}>
      <Text style={styles.baslik}>{olaylar.length} olay geldi</Text>
      <Text style={styles.ornek}>
        İlk olay: {olaylar[0].year} - {olaylar[0].text}
      </Text>
      <Button
        title="Detaya git"
        onPress={() => navigation.navigate('Detay', { olay: olaylar[0] })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  merkez: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  baslik: { fontSize: 20, marginBottom: 12 },
  ornek: { marginBottom: 16, textAlign: 'center' },
});