# 💰 Spend Bill Gates' Money

Bill Gates'in servetini harcayabileceğiniz interaktif bir React uygulaması. 100 milyar dolarla başlayın ve Big Mac'ten NBA takımına kadar 43 farklı ürün satın alın!

![React](https://img.shields.io/badge/React-18.x-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC)
![Lucide React](https://img.shields.io/badge/Lucide-Icons-orange)

## ✨ Özellikler

- 💵 **$100 Milyar Başlangıç Bakiyesi** - Bill Gates'in serveti ile başlayın
- 🛒 **43 Farklı Ürün** - Basit atıştırmalıklardan lüks mallara kadar geniş ürün yelpazesi
- 📊 **Gerçek Zamanlı Bakiye Takibi** - Her işlemde bakiyeniz anında güncellenir
- 🎯 **Akıllı Buton Kontrolü**
  - Buy butonu bakiye yetersizse devre dışı kalır
  - Sell butonu ürün alınmadıysa devre dışı kalır
- 🧾 **Dinamik Alışveriş Fişi** - Satın aldığınız ürünleri adet ve toplam tutar ile görün
- 📱 **Responsive Tasarım** - Mobil, tablet ve masaüstünde mükemmel görünüm
- 🎨 **Modern UI/UX** - Gradient renkler, hover efektleri ve smooth animasyonlar

## 🛠️ Kullanılan Teknolojiler

- **React 18** - UI geliştirme için
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Modern ikon kütüphanesi
- **JavaScript ES6+** - Modern JavaScript özellikleri

## 📦 Kurulum

### Ön Gereksinimler

- Node.js (v14 veya üzeri)
- npm veya yarn

### Adımlar

1. Projeyi klonlayın:
```bash
git clone https://github.com/KubilAydin/SpendBillGatesMoney.git
cd spend-bill-gates-money
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Uygulamayı başlatın:
```bash
npm start
```

4. Tarayıcınızda açın:
```
http://localhost:3000
```

## 🎯 Kullanım

1. **Ürün Satın Alma**: Ürün kartındaki "Buy" butonuna tıklayın
2. **Ürün Satma**: Ürün kartındaki "Sell" butonuna tıklayın
3. **Bakiye Takibi**: Üst kısımdaki yeşil rakamdan mevcut bakiyenizi görün
4. **Alışveriş Fişi**: Sayfanın altındaki fiş bölümünden satın aldıklarınızı kontrol edin

## 📂 Proje Yapısı

```
spend-bill-gates-money/
├── src/
│   ├── App.jsx              # Ana bileşen
│   ├── index.js             # Giriş noktası
│   └── index.css            # Global stiller
├── public/
│   └── index.html           # HTML şablonu
├── package.json             # Proje bağımlılıkları
└── README.md                # Proje dokümantasyonu
```

## 🧩 Bileşen Yapısı

### State Yönetimi

```javascript
const [balance, setBalance] = useState(100000000000);  // Mevcut bakiye
const [purchases, setPurchases] = useState({});        // Satın alınan ürünler
```

### Ana Fonksiyonlar

- `buyProduct(product)` - Ürün satın alma işlemi
- `sellProduct(product)` - Ürün satma işlemi
- `formatMoney(amount)` - Para formatı için yardımcı fonksiyon
- `getTotalSpent()` - Toplam harcamayı hesaplar

## 🎨 Özelleştirme

### Yeni Ürün Ekleme

`products` dizisine yeni ürün ekleyin:

```javascript
const products = [
  // ... mevcut ürünler
  { 
    id: 44, 
    name: 'Yeni Ürün', 
    price: 50000, 
    image: '🎁' 
  },
];
```

### Başlangıç Bakiyesini Değiştirme

```javascript
const initialBalance = 200000000000; // 200 milyar dolar
```

### Renk Temasını Değiştirme

Tailwind CSS sınıflarını değiştirerek temayı özelleştirebilirsiniz:

```javascript
// Mavi temalı buton
className="bg-blue-500 hover:bg-blue-600"

// Yeşil temalı buton
className="bg-green-500 hover:bg-green-600"
```

## 📊 Ürün Kategorileri

| Kategori | Fiyat Aralığı | Örnek Ürünler |
|----------|---------------|---------------|
| 🍔 Yiyecek & İçecek | $2 - $100 | Big Mac, Lobster Dinner |
| 🎮 Elektronik | $60 - $1,400 | Gaming Console, 4K TV |
| 🚗 Araçlar | $8,000 - $300,000 | Jet Ski, Lamborghini |
| 🏠 Gayrimenkul | $300,000 - $45,000,000 | Single Family Home, Mansion |
| 🏢 Lüks Varlıklar | $100,000,000 - $2,120,000,000 | Cruise Ship, NBA Team |

## 🤝 Katkıda Bulunma

1. Bu projeyi fork edin
2. Feature branch oluşturun (`git checkout -b feature/yeni-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -m 'Yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin feature/yeni-ozellik`)
5. Pull Request oluşturun

## 📝 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için [LICENSE](LICENSE) dosyasına bakın.


## 🙏 Teşekkürler

- [neal.fun](https://neal.fun/spend) - Orijinal konsept için
- [Lucide](https://lucide.dev) - Harika ikonlar için
- [Tailwind CSS](https://tailwindcss.com) - Muhteşem CSS framework için

## 📸 Ekran Görüntüleri

### Ana Sayfa
<img width="1200" height="750" alt="image" src="https://github.com/user-attachments/assets/c8a438e4-e5c2-48cf-9bab-1a3ecbc52c0c"/>

⭐ Bu projeyi beğendiyseniz yıldız vermeyi unutmayın!

📧 Sorularınız için: kubilay.aydin.aydin@gmail.com
