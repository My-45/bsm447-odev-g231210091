import { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const KIMLIK = 'BSM447-Odev/1.0 (g231210091 ogrenci odevi)';

function gorselAdresiDuzelt(adres) {
  if (!adres) return null;
  let temiz = adres.startsWith('//') ? 'https:' + adres : adres;
  temiz = temiz.split('?')[0];
  temiz = temiz.replace('https://thumb.wikimedia.org/', 'https://upload.wikimedia.org/');
  return temiz;
}

export default function DetayScreen({ route }) {
  const { olay } = route.params;
  const sayfa = olay.pages?.[0];
  const gorselAdresi = gorselAdresiDuzelt(sayfa?.thumbnail?.source);

  const [gorselVeri, setGorselVeri] = useState(null);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (!gorselAdresi) return;
    let iptal = false;

    async function gorseliIndir() {
      try {
        const cevap = await fetch(gorselAdresi, {
          headers: { 'User-Agent': KIMLIK, 'Api-User-Agent': KIMLIK },
        });
        if (!cevap.ok) {
          throw new Error('Gorsel sunucu hatasi: ' + cevap.status);
        }
        const blob = await cevap.blob();
        const okuyucu = new FileReader();
        okuyucu.onloadend = () => {
          if (!iptal) setGorselVeri(okuyucu.result);
        };
        okuyucu.readAsDataURL(blob);
      } catch (e) {
        console.log('Gorsel indirilemedi:', e.message);
      }
    }

    gorseliIndir();
    return () => {
      iptal = true;
    };
  }, [gorselAdresi]);

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { paddingBottom: insets.bottom + 40 },
      ]}
    >
      {gorselVeri ? (
        <Image source={{ uri: gorselVeri }} style={styles.gorsel} resizeMode="cover" />
      ) : (
        <View style={[styles.gorsel, styles.yerTutucu]}>
          <Text style={styles.yerTutucuYazi}>
            {gorselAdresi ? 'Görsel yükleniyor…' : 'Görsel yok'}
          </Text>
        </View>
      )}

      <Text style={styles.yil}>{olay.year}</Text>
      <Text style={styles.metin}>{olay.text}</Text>

      {sayfa ? (
        <View style={styles.sayfaKutusu}>
          <Text style={styles.sayfaBaslik}>{sayfa.title}</Text>
          <Text style={styles.ozet}>{sayfa.extract}</Text>
        </View>
      ) : (
        <Text style={styles.ozet}>Bu olay için ek sayfa bilgisi yok.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  gorsel: { width: '100%', height: 220, borderRadius: 10, marginBottom: 16 },
  yerTutucu: { backgroundColor: '#e5e5e5', alignItems: 'center', justifyContent: 'center' },
  yerTutucuYazi: { color: '#888' },
  yil: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  metin: { fontSize: 16, marginBottom: 16 },
  sayfaKutusu: { borderTopWidth: 1, borderTopColor: '#ddd', paddingTop: 12 },
  sayfaBaslik: { fontSize: 20, fontWeight: '600', marginBottom: 6 },
  ozet: { fontSize: 15, color: '#444', lineHeight: 22 },
});