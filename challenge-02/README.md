# Challenge 02 - LocalDev Board

LocalDev Board, Challenge 02 yerel uygulama geliştirme ödevi için hazırlanmış React Native + Expo mini uygulamasıdır.

## Öğrenci / Seçim Bilgisi

- Öğrenci no: `231118008`
- Sheet satırı: `YAHYA ÖZDEN`
- Kolay tercih kodu: `949248`
- Zor tercih kodu: `836021`
- Bu çalışma kolay tercih üzerinden hazırlanmıştır.

## Proje Fikri

Uygulama, yerel mobil uygulama geliştirme sürecindeki adımları küçük bir kontrol paneli olarak gösterir. Expo ön hazırlığı, Android Studio ortamı ve GitHub teslim düzeni gibi maddeler checklist şeklinde takip edilir.

## Ekranlar

- **Board:** Kurulum ve teslim checklist'i
- **Detay:** Seçilen görevin açıklaması ve durum bilgisi
- **Notlar:** Teslim sürecinde kısa not ekleme formu

## Kullanılan React Native Kavramları

- Component yapısı
- Props
- `useState`
- `useMemo`
- Liste render etme
- Form input
- Empty state
- Dinamik progress bar
- StyleSheet ile arayüz tasarımı

## Ekran Görüntüsü

![LocalDev Board ekran görüntüsü](./screenshot-challenge-02.png)

## Yerelde Nasıl Çalıştırırım?

```bash
npm install
npm run web
```

Expo Go ile telefonda denemek için:

```bash
npm start
```

Ardından terminalde çıkan QR kod Expo Go uygulamasıyla okutulabilir.

## Video / APK Notu

Bu revizyon paketinde kaynak kod, README ve ekran görüntüsü paylaşılmıştır. Android Studio ile APK üretimi için proje Expo üzerinden `npx expo prebuild --platform android` komutuyla native Android yapısına çevrilebilir.

