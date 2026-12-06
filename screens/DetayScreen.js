import { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, Pressable, Share, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { kayitlariGetir, olayKaydet, olayiSil, olayKimligi } from '../storage';

const KIMLIK = 'BSM447-Odev/1.0 (g231210091 ogrenci odevi)';

function gorselAdresiDuzelt(adres) {
  if (!adres) return null;
  let temiz = adres.startsWith('//') ? 'https:' + adres : adres;
  temiz = temiz.split('?')[0];
  temiz = temiz.replace('https://thumb.wikimedia.org/', 'https://upload.wikimedia.org/');
  return temiz;
}

function bekle(ms) {
  return new Promise((coz) => setTimeout(coz, ms));
}

function blobuYaziyaCevir(blob) {
  return new Promise((coz, reddet) => {
    const okuyucu = new FileReader();
    okuyucu.onloadend = () => coz(okuyucu.result);
    okuyucu.onerror = reddet;
    okuyucu.readAsDataURL(blob);
  });
}

export default function DetayScreen({ route }) {
  const { olay } = route.params;
  const sayfa = olay.pages?.[0];
  const gorselAdresi = gorselAdresiDuzelt(sayfa?.thumbnail?.source);

  const [gorselVeri, setGorselVeri] = useState(null);
  // 'yukleniyor' | 'tamam' | 'hata' | 'yok'
  const [gorselDurum, setGorselDurum] = useState(gorselAdresi ? 'yukleniyor' : 'yok');
  const [deneme, setDeneme] = useState(0);
  const [kaydedildi, setKaydedildi] = useState(false);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    async function kontrolEt() {
      const liste = await kayitlariGetir();
      setKaydedildi(liste.some((o) => olayKimligi(o) === olayKimligi(olay)));
    }
    kontrolEt();
  }, [olay]);

  useEffect(() => {
    if (!gorselAdresi) {
      setGorselDurum('yok');
      return;
    }
    let iptal = false;
    setGorselDurum('yukleniyor');

    async function gorseliIndir() {
      for (let i = 0; i < 3; i++) {
        try {
          const cevap = await fetch(gorselAdresi, {
            headers: { 'User-Agent': KIMLIK, 'Api-User-Agent': KIMLIK },
          });
          if (!cevap.ok) {
            throw new Error('Gorsel sunucu hatasi: ' + cevap.status);
          }
          const blob = await cevap.blob();
          const veri = await blobuYaziyaCevir(blob);
          if (!iptal) {
            setGorselVeri(veri);
            setGorselDurum('tamam');
          }
          return;
        } catch (e) {
          console.log('Gorsel denemesi basarisiz:', i + 1, e.message);
          if (i < 2) await bekle(800 * (i + 1));
        }
      }
      if (!iptal) setGorselDurum('hata');
    }

    gorseliIndir();
    return () => {
      iptal = true;
    };
  }, [gorselAdresi, deneme]);

  async function kaydetDegistir() {
    if (kaydedildi) {
      await olayiSil(olay);
      setKaydedildi(false);
    } else {
      await olayKaydet(olay);
      setKaydedildi(true);
    }
  }

  async function paylas() {
    const baslik = sayfa?.title ?? `Tarihte bugün: ${olay.year}`;
    const baglanti =
      sayfa?.content_urls?.desktop?.page ?? sayfa?.content_urls?.mobile?.page;

    let mesaj = `${baslik} (${olay.year})\n${olay.text}`;
    if (baglanti) {
      mesaj += `\n${baglanti}`;
    }

    try {
      await Share.share({ message: mesaj });
    } catch (e) {
      console.log('Paylasim hatasi:', e.message);
    }
  }

  return (
    <ScrollView
      style={styles.kap}
      contentContainerStyle={[styles.container, { paddingBottom: insets.bottom + 40 }]}
    >
      {gorselDurum === 'tamam' ? (
        <Image source={{ uri: gorselVeri }} style={styles.gorsel} resizeMode="cover" />
      ) : gorselDurum === 'hata' ? (
        <Pressable
          style={[styles.gorsel, styles.yerTutucu]}
          onPress={() => setDeneme((d) => d + 1)}
        >
          <Ionicons name="refresh-outline" size={32} color="#888" />
          <Text style={styles.yerTutucuYazi}>Görsel yüklenemedi, tekrar dene</Text>
        </Pressable>
      ) : (
        <View style={[styles.gorsel, styles.yerTutucu]}>
          <Ionicons name="image-outline" size={32} color="#999" />
          <Text style={styles.yerTutucuYazi}>
            {gorselDurum === 'yukleniyor' ? 'Görsel yükleniyor…' : 'Görsel yok'}
          </Text>
        </View>
      )}

      <View style={styles.yilRozet}>
        <Text style={styles.yilRozetYazi}>{olay.year}</Text>
      </View>
      <Text style={styles.metin}>{olay.text}</Text>

      <View style={styles.dugmeSatiri}>
        <Pressable
          style={[styles.dugme, styles.kaydetDugme, kaydedildi && styles.kaydedildiDugme]}
          onPress={kaydetDegistir}
        >
          <Ionicons
            name={kaydedildi ? 'bookmark' : 'bookmark-outline'}
            size={20}
            color="#fff"
          />
          <Text style={styles.kaydetYazi}>
            {kaydedildi ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
          </Text>
        </Pressable>

        <Pressable style={[styles.dugme, styles.paylasDugme]} onPress={paylas}>
          <Ionicons name="share-social-outline" size={20} color="#2563eb" />
          <Text style={styles.paylasYazi}>Paylaş</Text>
        </Pressable>
      </View>

      {sayfa ? (
        <View style={styles.sayfaKarti}>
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
  kap: { flex: 1, backgroundColor: '#f3f4f6' },
  container: { padding: 16 },
  gorsel: { width: '100%', height: 220, borderRadius: 14, marginBottom: 16 },
  yerTutucu: {
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  yerTutucuYazi: { color: '#777', fontSize: 14 },
  yilRozet: {
    alignSelf: 'flex-start',
    backgroundColor: '#dbeafe',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginBottom: 10,
  },
  yilRozetYazi: { color: '#1d4ed8', fontSize: 18, fontWeight: 'bold' },
  metin: { fontSize: 17, lineHeight: 25, color: '#111', marginBottom: 18 },
  dugmeSatiri: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  dugme: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 10,
  },
  kaydetDugme: { backgroundColor: '#2563eb', flex: 1.4 },
  kaydedildiDugme: { backgroundColor: '#dc2626' },
  kaydetYazi: { color: '#fff', fontSize: 15, fontWeight: '600' },
  paylasDugme: { backgroundColor: '#fff', borderWidth: 1.5, borderColor: '#2563eb' },
  paylasYazi: { color: '#2563eb', fontSize: 15, fontWeight: '600' },
  sayfaKarti: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  sayfaBaslik: { fontSize: 20, fontWeight: '600', marginBottom: 8 },
  ozet: { fontSize: 15, color: '#444', lineHeight: 22 },
});