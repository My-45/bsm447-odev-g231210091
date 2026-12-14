# Tarihte Bugün

BSM447 Mobil Uygulama Geliştirme · Dönem Ödevi · 2026–2027 Güz

- **Öğrenci no:** G231210091
- **Konu ve varyant:** K07 · Tarihte Bugün, varyant d (Olaylar, İngilizce Vikipedi)
- **Ek kural:** 9 · Paylaş
- **Kalıcı veri yöntemi:** AsyncStorage (`@react-native-async-storage/async-storage`). Kaydedilen olaylar JSON olarak saklanır, uygulama kapanıp açılınca yerinde durur.

## Uygulama hakkında

Bugünün tarihine göre İngilizce Vikipedi "On this day" API'sinden olayları çeker, yıla göre yeniden eskiye sıralar ve her olay için "x yıl önce" bilgisini gösterir. Arama büyük/küçük harfe duyarsızdır. Detay ekranında sayfa başlığı, özet ve görsel bulunur; olay kaydedilebilir ve Paylaş düğmesiyle paylaşılabilir.

## Ekran görüntüleri
<img width="738" height="1600" alt="anasayfa_ekranı" src="https://github.com/user-attachments/assets/0e6ea240-a26a-4409-a362-4130335ec847" />
<img width="738" height="1600" alt="detay_ekranı" src="https://github.com/user-attachments/assets/5459c305-4121-4d94-8c58-2f083ffc9ed4" />
<img width="738" height="1600" alt="kaydedilenler_ekranı" src="https://github.com/user-attachments/assets/f6a8b777-09e2-4cdf-9950-9ab318f74f35" />




## Bağlantılar

- **APK Bağlantısı:** https://expo.dev/accounts/merve_yilmaz/projects/bsm447-odev-g231210091/builds/ea9e0896-04c2-4e6b-bb12-bc96af693ed4
- **Ekran Kaydı Bağlantısı:** https://drive.google.com/file/d/1mJAvh_Xd11uFLgZn_e1Vhqeovu4V-6V-/view?usp=sharing

## Kullanılan teknolojiler

React Native, Expo, React Navigation (Bottom Tab + Native Stack), AsyncStorage, Wikimedia REST API.

## Bilinen durum

Wikimedia bazen görsel isteklerini geçici olarak reddedebilir. Bu durumda uygulama otomatik yeniden dener, olmazsa yer tutucu ve "tekrar dene" gösterir.
