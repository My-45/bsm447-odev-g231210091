import { View, Text, StyleSheet } from 'react-native';

export default function KaydedilenlerScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.baslik}>Kaydedilenler Ekranı</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  baslik: { fontSize: 20 },
});