import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

export default function DetayScreen({ route }) {
  const { olay } = route.params;
  const sayfa = olay.pages?.[0];
  const gorsel = sayfa?.thumbnail?.source;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {gorsel ? (
        <Image source={{ uri: gorsel }} style={styles.gorsel} resizeMode="cover" />
      ) : (
        <View style={[styles.gorsel, styles.yerTutucu]}>
          <Text style={styles.yerTutucuYazi}>Görsel yok</Text>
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