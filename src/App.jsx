import React, {useState} from 'react';
import {ShoppingCart} from 'lucide-react';
import './App.css'

function App() {
 const initialBalance = 100000000000;
 const [balance, setBalance] = useState(initialBalance);
 const [purchases, setPurchases] = useState({});

 const products = [
  { id: 1, name: 'Big Mac', price: 2, image: '🍔' },
    { id: 2, name: 'Flip Flops', price: 3, image: '🩴' },
    { id: 3, name: 'Coca-Cola Pack', price: 5, image: '🥤' },
    { id: 4, name: 'Movie Ticket', price: 12, image: '🎬' },
    { id: 5, name: 'Book', price: 15, image: '📚' },
    { id: 6, name: 'Lobster Dinner', price: 45, image: '🦞' },
    { id: 7, name: 'Video Game', price: 60, image: '🎮' },
    { id: 8, name: 'Amazon Echo', price: 99, image: '🔊' },
    { id: 9, name: 'Year of Netflix', price: 100, image: '📺' },
    { id: 10, name: 'Air Jordans', price: 125, image: '👟' },
    { id: 11, name: 'Airpods', price: 199, image: '🎧' },
    { id: 12, name: 'Gaming Console', price: 499, image: '🎯' },
    { id: 13, name: 'Drone', price: 350, image: '🚁' },
    { id: 14, name: 'Smartphone', price: 699, image: '📱' },
    { id: 15, name: 'Bike', price: 800, image: '🚲' },
    { id: 16, name: '4K TV', price: 1400, image: '📺' },
    { id: 17, name: 'iPhone 15 Pro', price: 1200, image: '📱' },
    { id: 18, name: 'Gucci Belt', price: 450, image: '👔' },
    { id: 19, name: 'AirPods Max', price: 549, image: '🎧' },
    { id: 20, name: 'Gaming PC', price: 1200, image: '💻' },
    { id: 21, name: 'Treadmill', price: 1300, image: '🏃' },
    { id: 22, name: 'Pelaton Bike', price: 1400, image: '🚴' },
    { id: 23, name: 'Jet Ski', price: 8000, image: '🚤' },
    { id: 24, name: 'Rolex', price: 15000, image: '⌚' },
    { id: 25, name: 'Ford F-150', price: 30000, image: '🚙' },
    { id: 26, name: 'Tesla Model 3', price: 40000, image: '🚗' },
    { id: 27, name: 'Monster Truck', price: 150000, image: '🚚' },
    { id: 28, name: 'Ferrari', price: 250000, image: '🏎️' },
    { id: 29, name: 'Lamborghini', price: 300000, image: '🏎️' },
    { id: 30, name: 'Single Family Home', price: 300000, image: '🏠' },
    { id: 31, name: 'Gold Bar', price: 700000, image: '🥇' },
    { id: 32, name: 'Superbowl Ad', price: 5500000, image: '🏈' },
    { id: 33, name: 'Yacht', price: 7500000, image: '🛥️' },
    { id: 34, name: 'M1 Abrams Tank', price: 8000000, image: '🪖' },
    { id: 35, name: 'Formula 1 Car', price: 15000000, image: '🏎️' },
    { id: 36, name: 'Apache Helicopter', price: 31000000, image: '🚁' },
    { id: 37, name: 'Mansion', price: 45000000, image: '🏰' },
    { id: 38, name: 'Make a Movie', price: 100000000, image: '🎥' },
    { id: 39, name: 'Boeing 747', price: 148000000, image: '✈️' },
    { id: 40, name: 'Mona Lisa', price: 780000000, image: '🖼️' },
    { id: 41, name: 'Skyscraper', price: 850000000, image: '🏢' },
    { id: 42, name: 'Cruise Ship', price: 930000000, image: '🚢' },
    { id: 43, name: 'NBA Team', price: 2120000000, image: '🏀' },
 ];

 // Parametre olarak bir product objesi alır
 const buyProduct = (product) => {
  // Eğer bakiye, ürün fiyatından büyük veya eşitse
  if (balance >= product.price) {
    // Bakiyeden ürün fiyatını çıkar
    setBalance(balance - product.price);

    setPurchases({
      ...purchases,
      [product.id]: (purchases[product.id] || 0) + 1 // Bu ürünün miktarını 1 artır      
    });
  }
 };

  // Ürün satma fonksiyonu
  // Parametre olarak bir product objesi alır
  const sellProduct = (product) => {
    // Eğer bu üründen en az 1 adet satın alınmışsa
    if(purchases[product.id] > 0) {
      // Bakiyeye ürün fiyatını ekle (geri iade)
      setBalance(balance + product.price);

      // Satın alma listesini güncelle - miktarı 1 azalt
      setPurchases({
        ...purchases,
        [product.id] : purchases[product.id] - 1 //Bu ürünün miktarını 1 azalt
      });
    }
  };

  // Sayıyı dolar formatına çevirir: 1000000 -> $1,000,000
  const formatMoney = (amount) => {
    return new  Intl.NumberFormat('en-US', {
      style:'currency', // Para birimi formatı
      currency:'USD', // Amerikan doları
      minimumFractionDigits:'0', // Minimum ondalık basamak: 0
      maximumFractionDigits:'0' // Maksimum ondalık basamak: 0 (kuruş gösterme)
    }).format(amount);
  };

  // Toplam harcanan parayı hesaplayan fonksiyon
  // Başlangıç bakiyesinden mevcut bakiyeyi çıkarır
  const getTotalSpent = () => {
    return initialBalance - balance;
  };

  // Sadece satın alınan ürünleri filtreleyen değişken
  // purchases objesinde miktarı 0'dan büyük olan ürünleri döndürür
  const purchasedItems = products.filter(p => purchases[p.id] > 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Üst başlık - Sabit kalacak şekilde (sticky) */}
      <div className="bg-white shadow-lg sticky top-0 z-10">
        {/* Ana başlık */}
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">
          Spend Bill Gate's Money
        </h1>
      

        {/* Bakiye gösterimi */}
        <div className="text-center">
          <div className="text-5xl font-bold text-green-600 mb-1">
            {formatMoney(balance)}
          </div>
          {/* Toplam harcama - Küçük gri yazı */}
          <div className="text-sm text-gray-500">
            TotalSpend:{formatMoney(getTotalSpent())}
          </div>
        </div>
      </div>
    

    
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {/* Her ürün için döngü */}
        {products.map(product => {
          // Bu ürünün kaç adet alındığını al (yoksa 0)
            const quantity = purchases[product.id] || 0;

            // Satın alma yapılabilir mi? (Bakiye yeterli mi?)
            const canBuy = balance >= product.price;

            // Satış yapılabilir mi? (Ürün var mı?)
            const canSell = quantity > 0;

            // Her ürün için kart oluştur
            return (
              <div 
                key={product.id} // React için benzersiz anahtar
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
              >
                {/* Emoji ikonu bölümü */}
                <div className="text-6xl text-center py-6 bg-gradient-to-br from-gray-50 to-gray-100">
                  {product.image}
                </div>

                {/* Ürün detayları */}
                <div className="p-4">
                  {/* Ürün adı */}
                  <h3 className="text-lg font-semibold text-gray-800 text-center mb-2">
                    {product.name}
                  </h3>
                  {/* Ürün fiyatı */}
                  <p className="text-2xl font-bold text-green-600 text-center mb-4">
                    {formatMoney(product.price)}
                  </p>
                  {/* Butonlar ve miktar gösterimi */}
                  <div className="flex items-center justify-center gap-3 mb-3">
                    {/* SELL (Sat) butonu */}
                    <button
                      onClick={() => sellProduct(product)} // Tıklanınca sellProduct fonksiyonunu çağır
                      disabled={!canSell} // Ürün yoksa butonu devre dışı bırak
                      className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                        canSell
                          ? 'bg-red-500 hover:bg-red-600 text-white cursor-pointer' // Aktifse kırmızı
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed' // Pasifse gri
                      }`}
                    >
                      Sell
                    </button>
                    {/* Miktar göstergesi - Ortada */}
                    <div className="w-16 text-center">
                      <div className="text-2xl font-bold text-gray-700">
                        {quantity}
                      </div>
                    </div>
                    {/* BUY (Al) butonu */}
                    <button
                      onClick={() => buyProduct(product)} // Tıklanınca buyProduct fonksiyonunu çağır
                      disabled={!canBuy} // Bakiye yetersizse butonu devre dışı bırak
                      className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                        canBuy
                          ? 'bg-blue-500 hover:bg-blue-600 text-white cursor-pointer' // Aktifse mavi
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed' // Pasifse gri
                      }`}
                    >
                      Buy
                    </button>
                  </div>
                </div>
              </div>
            );
        })}
      </div>
    </div>
    {/* Alışveriş Fişi - Sadece ürün alındıysa göster */}
    {purchasedItems.length > 0 && (
      // Alt kısımda sabit kalacak şekilde (sticky bottom)
      <div className="bg-white border-t-4 border-blue-500 sticky bottom-0 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Fiş başlığı */}
          <div className="flex items-center justify-center gap-2 mb-4">
            {/* Sepet ikonu */}
            <ShoppingCart className="text-blue-600" size={28} />
            <h2 className="text-2xl font-bold text-gray-800">Your Receipt</h2>
          </div>
          {/* Satın alınan ürünlerin listesi - Grid sistemi */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Her satın alınan ürün için döngü */}
            {purchasedItems.map(product => {
              // Ürün adedi
              const quantity = purchases[product.id];
              // Toplam tutar (fiyat x adet)
              const total = product.price * quantity;
              return (
                // Her ürün için satır
                <div 
                    key={product.id}
                    className="flex items-center justify-between bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  {/* Sol taraf - Ürün bilgileri */}
                  <div className="flex items-center gap-3">
                    {/* Emoji ikonu */}
                    <span className="text-3xl">{product.image}</span>
                    <div>
                      {/* Ürün adı */}
                      <div className="font-semibold text-gray-800">
                          {product.name}
                      </div>
                      {/* Adet bilgisi */}
                      <div className="text-sm text-gray-600">
                          x{quantity}
                      </div>                      
                    </div>
                  </div>
                  {/* Sağ taraf - Toplam fiyat */}
                  <div className="text-right">
                      <div className="font-bold text-blue-600">
                        {formatMoney(total)}
                      </div>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Genel toplam */}
          <div className="mt-6 pt-4 border-t-2 border-gray-300">
            <div className="flex justify-between items-center text-2xl font-bold">
              <span className="text-gray-800">Total Spent:</span>
              <span className="text-blue-600">{formatMoney(getTotalSpent())}</span>              
            </div>
          </div>
        </div>
      </div>
    )}
  </div>
  );
}

export default App
