# EmmorceApp

React Native ve TypeScript ile geliştirdiğim mobil e-ticaret uygulaması. Uygulamada ürün listeleme, detay inceleme, favorilere ekleme, sepet yönetimi ve temel giriş/kayıt akışı bulunuyor. State yönetimi için Redux Toolkit kullandım.

## Önizleme

![](./ecommerce.gif)

## Özellikler

- **Ana Sayfa:** Arama çubuğu, kampanya alanı ve farklı ürün listeleri (En Çok Satılanlar, Popüler Ürünler, Avantajlı Ürünler).
- **Ürün Detay:** Ürün açıklaması, mevcut boyut/kapasite seçenekleri, favoriye alma ve sepete ekleme.
- **Sepet:** Ürün adedini artırma/azaltma, üründen vazgeçip silme, sipariş özeti ve tab bar üzerinde anlık ürün sayısı göstergesi.
- **Favoriler:** Beğenilen ürünleri tek dokunuşla favorilere ekleyip çıkarma.
- **Kullanıcı İşlemleri:** Kayıt olma, giriş yapma, çıkış onay modalı ve giriş gerektiren aksiyonlar için yönlendirme.

> Not: Ürün listesi ve kullanıcı hesapları şu an bir backend'e bağlı değil, Redux store üzerinde yerel veri olarak tutuluyor.

## Kullanılan Teknolojiler

- React Native (`0.88`) & React (`19`)
- TypeScript
- Redux Toolkit & React Redux
- React Navigation v7 (Bottom Tabs & Native Stack)
- Iconsax (`iconsax-react-nativejs`) & `react-native-svg`

## Klasör Yapısı

```text
src/
├── assets/        # Görseller
├── components/    # Kartlar, modallar, butonlar, widget'lar ve header bileşenleri
├── model/         # TypeScript interface ve state tipleri
├── navigation/    # Stack ve Tab navigasyon kurulumu
├── screens/       # Ana sayfa, ürünler, favoriler, sepet, profil ve auth ekranları
├── store/         # Redux store ve slice'lar (auth, cart, favorite, home, product)
├── styles/        # Ortak ekran stilleri
├── theme/         # Renk paleti
└── utils/         # Sabitler, ikon eşleştirmeleri ve route isimleri
```

## Kurulum

Projeyi yerelde çalıştırmak için Node.js `>= 22.11.0` ve React Native ortam kurulumunun (Xcode / Android Studio) hazır olması gerekiyor.

1. Repoyu klonlayın ve bağımlılıkları kurun:

```bash
git clone <repo-url>
cd EmmorceApp
npm install
```

2. iOS için CocoaPods bağımlılıklarını yükleyin:

```bash
bundle install
cd ios && bundle exec pod install && cd ..
```

3. Metro sunucusunu başlatın:

```bash
npm start
```

4. Uygulamayı çalıştırın:

```bash
# iOS
npm run ios

# Android
npm run android
```
