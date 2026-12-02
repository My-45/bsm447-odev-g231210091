import AsyncStorage from '@react-native-async-storage/async-storage';

const ANAHTAR = 'kaydedilenler';

export function olayKimligi(olay) {
  return olay.year + olay.text;
}

export async function kayitlariGetir() {
  try {
    const ham = await AsyncStorage.getItem(ANAHTAR);
    return ham ? JSON.parse(ham) : [];
  } catch (e) {
    console.log('Okuma hatasi:', e.message);
    return [];
  }
}

export async function olayKaydet(olay) {
  const liste = await kayitlariGetir();
  const zatenVar = liste.some((o) => olayKimligi(o) === olayKimligi(olay));
  if (zatenVar) return liste;
  const yeni = [olay, ...liste];
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(yeni));
  return yeni;
}

export async function olayiSil(olay) {
  const liste = await kayitlariGetir();
  const yeni = liste.filter((o) => olayKimligi(o) !== olayKimligi(olay));
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(yeni));
  return yeni;
}