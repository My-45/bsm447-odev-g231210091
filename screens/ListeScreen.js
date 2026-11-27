import { View, Text, Button, StyleSheet } from 'react-native';

export default function ListeScreen({ navigation }) {
  const sahteOlay = { year: 1999, text: 'Ornek bir tarihi olay' };

  return (
    <View style={styles.container}>
      <Text style={styles.baslik}>Liste Ekranı</Text>
      <Button
        title="Detaya git"
        onPress={() => navigation.navigate('Detay', { olay: sahteOlay })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  baslik: { fontSize: 20, marginBottom: 16 },
});