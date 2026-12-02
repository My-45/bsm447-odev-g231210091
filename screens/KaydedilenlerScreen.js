import { useCallback, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { kayitlariGetir, olayKimligi } from '../storage';

export default function KaydedilenlerScreen({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);

  useFocusEffect(
    useCallback(() => {
      async function yukle() {
        setKayitlar(await kayitlariGetir());
      }
      yukle();
    }, [])
  );

  if (kayitlar.length === 0) {
    return (
      <View style={styles.merkez}>
        <Text style={styles.bos}>Henüz kayıt yok</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={kayitlar}
      keyExtractor={(item) => olayKimligi(item)}
      renderItem={({ item }) => (
        <Pressable
          style={styles.satir}
          onPress={() => navigation.navigate('Detay', { olay: item })}
        >
          <Text style={styles.yil}>{item.year}</Text>
          <Text style={styles.metin} numberOfLines={2}>
            {item.text}
          </Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  merkez: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  bos: { fontSize: 16, color: '#888' },
  satir: { padding: 14, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  yil: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  metin: { fontSize: 14, color: '#333' },
});