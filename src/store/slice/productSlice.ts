import { createSlice } from "@reduxjs/toolkit";
import { ProductsState } from '../../model/data/productsState';


const initialState: ProductsState = {
    productList: [
         {
    id: 1,
    title: 'Watch',
    name: 'Huawei Watch GT7 Pro 46 mm Akıllı Saat Siyah',
    price: 21.799,
    category: 'Akıllı Saatler',
    body: 'Huawei Watch GT7 Pro 46 mm Akıllı Saat Siyah',
    description:
      'Huawei Watch GT7 Pro, 46 mm titanyum kasası ve safir cam yüzeyiyle şık ve dayanıklı bir akıllı saattir. Gelişmiş sağlık takibi, 100+ spor modu, dahili GPS ve 14 güne kadar pil ömrü sunar.',
    size: [
      { size: 42, isHave: true },
      { size: 46, isHave: true },
      { size: 48, isHave: false },
    ],
    image:
      'https://cdn.vatanbilgisayar.com/Upload/PRODUCT/huawei/thumb/160081-1_large.jpg',
  },
  {
    id: 2,
    title: 'Watch',
    name: 'Huawei Watch GT7 Pro 46 mm Akıllı Saat Sarı',
    price: 21.799,
    category: 'Akıllı Saatler',
    body: 'Huawei Watch GT7 Pro 46 mm Akıllı Saat Sarı',
    description:
      'Huawei Watch GT7 Pro Sarı, enerjik rengiyle tarzını yansıtırken nabız, uyku ve SpO2 takibi yapar. 5 ATM suya dayanıklılık, AMOLED ekran ve 14 güne kadar pil ömrüyle her gün yanınızda.',
    size: [
      { size: 42, isHave: false },
      { size: 46, isHave: true },
      { size: 48, isHave: true },
    ],
    image:
      'https://cdn.vatanbilgisayar.com/Upload/PRODUCT/huawei/thumb/160082-0_large.jpg',
  },
  {
    id: 3,
    title: 'Watch',
    name: 'Huawei Watch GT7 Pro 46 mm Akıllı Saat Yeşil',
    price: 21.799,
    category: 'Akıllı Saatler',
    body: 'Huawei Watch GT7 Pro 46 mm Akıllı Saat Yeşil',
    description:
      'Huawei Watch GT7 Pro Yeşil, doğal tonu ve premium tasarımıyla öne çıkar. Hassas GPS, kapsamlı antrenman analizleri, akıllı bildirimler ve uzun pil ömrüyle aktif yaşamın ideal partneri.',
    size: [
      { size: 42, isHave: true },
      { size: 46, isHave: true },
      { size: 48, isHave: false },
    ],
    image:
      'https://cdn.vatanbilgisayar.com/Upload/PRODUCT/huawei/thumb/160083-0_large.jpg',
  },
  {
    id: 4,
    title: 'Laptop',
    name: 'Apple MacBook Pro 14 inç Uzay Grisi',
    price: 89.999,
    category: 'Laptoplar',
    body: 'Apple MacBook Pro 14 inç Uzay Grisi',
    description:
      'Apple MacBook Pro 14 inç, Liquid Retina XDR ekranı ve güçlü Apple Silicon işlemcisiyle profesyonel performans sunar. Uzun pil ömrü, gelişmiş soğutma ve zengin bağlantı seçenekleriyle yaratıcı işler için ideal.',
    size: [
      { size: 13, isHave: false },
      { size: 14, isHave: true },
      { size: 16, isHave: true },
    ],
    image:
      'https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp',
  },
  {
    id: 5,
    title: 'Laptop',
    name: 'Huawei MateBook X Pro Dizüstü Bilgisayar',
    price: 54.999,
    category: 'Laptoplar',
    body: 'Huawei MateBook X Pro Dizüstü Bilgisayar',
    description:
      'Huawei MateBook X Pro, ince ve hafif metal gövdesi ile 3K dokunmatik FullView ekranı bir araya getirir. Intel işlemcisi, hızlı SSD\'si ve Huawei Share özelliğiyle verimli bir çalışma deneyimi sunar.',
    size: [
      { size: 13, isHave: true },
      { size: 14, isHave: true },
      { size: 16, isHave: false },
    ],
    image:
      'https://cdn.dummyjson.com/product-images/laptops/huawei-matebook-x-pro/thumbnail.webp',
  },
  {
    id: 6,
    title: 'Telefon',
    name: 'Apple iPhone 13 Pro 128 GB',
    price: 64.999,
    category: 'Akıllı Telefonlar',
    body: 'Apple iPhone 13 Pro 128 GB',
    description:
      'Apple iPhone 13 Pro 128 GB, 120 Hz ProMotion Super Retina XDR ekranı ve A15 Bionic çipiyle akıcı bir deneyim sunar. Üçlü Pro kamera sistemi, Sinematik mod ve uzun pil ömrüyle fark yaratır.',
    size: [
      { size: 128, isHave: true },
      { size: 256, isHave: true },
      { size: 512, isHave: false },
    ],
    image:
      'https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/thumbnail.webp',
  },
  {
    id: 7,
    title: 'Telefon',
    name: 'Samsung Galaxy S10 128 GB',
    price: 27.999,
    category: 'Akıllı Telefonlar',
    body: 'Samsung Galaxy S10 128 GB',
    description:
      'Samsung Galaxy S10 128 GB, Dynamic AMOLED Infinity-O ekranı ve üçlü arka kamerasıyla etkileyici görüntüler sunar. Ekran içi parmak izi okuyucu, kablosuz şarj ve IP68 su geçirmezlik özelliklerine sahiptir.',
    size: [
      { size: 128, isHave: true },
      { size: 512, isHave: false },
    ],
    image:
      'https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/thumbnail.webp',
  },
  {
    id: 8,
    title: 'Tablet',
    name: 'Apple iPad Mini 2021 Yıldız Işığı',
    price: 24.999,
    category: 'Tabletler',
    body: 'Apple iPad Mini 2021 Yıldız Işığı',
    description:
      'Apple iPad Mini 2021 Yıldız Işığı, 8.3 inç Liquid Retina ekranı ve A15 Bionic çipiyle kompakt ama güçlü bir tablettir. USB-C, 5G desteği ve Apple Pencil (2. nesil) uyumluluğu sunar.',
    size: [
      { size: 64, isHave: true },
      { size: 256, isHave: true },
    ],
    image:
      'https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/thumbnail.webp',
  },
  {
    id: 9,
    title: 'Tablet',
    name: 'Samsung Galaxy Tab S8 Plus Gri',
    price: 29.999,
    category: 'Tabletler',
    body: 'Samsung Galaxy Tab S8 Plus Gri',
    description:
      'Samsung Galaxy Tab S8 Plus Gri, 12.4 inç Super AMOLED ekranı ve güçlü Snapdragon işlemcisiyle üretkenlik ve eğlenceyi birleştirir. Kutudan çıkan S Pen, DeX modu ve dört hoparlörlü AKG ses sistemiyle gelir.',
    size: [
      { size: 128, isHave: true },
      { size: 256, isHave: false },
      { size: 512, isHave: true },
    ],
    image:
      'https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-s8-plus-grey/thumbnail.webp',
  },
  {
    id: 10,
    title: 'Kulaklık',
    name: 'Apple AirPods Max Gümüş',
    price: 21.499,
    category: 'Kulaklıklar',
    body: 'Apple AirPods Max Gümüş',
    description:
      'Apple AirPods Max Gümüş, yüksek sadakatli ses, Aktif Gürültü Engelleme ve Ortam modu sunan kulak üstü kulaklıktır. Uzamsal ses, örgü kafa bandı ve 20 saate kadar dinleme süresiyle konforlu bir deneyim sağlar.',
    size: [
      { size: 'S', isHave: true },
      { size: 'M', isHave: true },
      { size: 'L', isHave: false },
    ],
    image:
      'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/thumbnail.webp',
  },
  {
    id: 11,
    title: 'Watch',
    name: 'Apple Watch Series 4 Altın',
    price: 14.999,
    category: 'Akıllı Saatler',
    body: 'Apple Watch Series 4 Altın',
    description:
      'Apple Watch Series 4 Altın, geniş ekranı ve şık altın kasasıyla dikkat çeker. EKG ölçümü, düşme algılama, kalp atış hızı takibi ve aktivite halkalarıyla sağlığınızı her an takip eder.',
    size: [
      { size: 40, isHave: true },
      { size: 44, isHave: true },
    ],
    image:
      'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/thumbnail.webp',
  },
    ]
}

const productSlice = createSlice({
    name:"product",
    initialState:initialState,
    reducers:{}
})

export const {} = productSlice.actions
export default productSlice.reducer