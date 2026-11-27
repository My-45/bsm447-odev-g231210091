import { View, Text, StyleSheet } from 'react-native';

export default function DetayScreen({ route }) {
  const { olay } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.yil}>{olay.year}</Text>
      <Text style={styles.metin}>{olay.text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  yil: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  metin: { fontSize: 16 },
});