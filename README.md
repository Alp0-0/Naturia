# 🌿 Naturia: Doğa Keşif ve Oyunlaştırma Platformu

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Firebase](https://img.shields.io/badge/firebase-ffca28?style=for-the-badge&logo=firebase&logoColor=black)
![Expo](https://img.shields.io/badge/expo-1C1E24?style=for-the-badge&logo=expo&logoColor=#D04A37)

Naturia, kullanıcıları ekran başından kaldırıp fiziksel dünyaya ve doğaya yönlendirmeyi hedefleyen, lokasyon tabanlı ve oyunlaştırma (gamification) odaklı bir mobil uygulamadır.

## 💡 Projenin Amacı ve İlham Kaynağı
Teknoloji bağımlılığı üzerine geliştirilen **Nox** uzman sisteminin ortaya koyduğu bulgular göstermiştir ki; kullanıcıları ekrandan uzaklaştırmanın en etkili yolu, teknolojiyi yasaklamak değil, onu doğaya çıkmak için bir araca dönüştürmektir. Naturia, Dumlupınar Üniversitesi bünyesinde bu vizyonla geliştirilmiş yenilikçi bir çözümdür.

## 🚀 Temel Özellikler (Oyun Döngüsü)

*   **📍 Canlı Harita ve Keşif:** Firebase Firestore destekli global harita üzerinde doğa duraklarını ziyaret etme.
*   **📸 Yapay Zeka Destekli Kamera (Gacha Sistemi):** Saatlik kotalarla sınırlandırılmış doğa fotoğrafı çekimleri. Algoritma %10 Efsanevi, %30 Nadir ve %60 Sıradan oranlarıyla kullanıcılara rastgele ödüller sunar.
*   **⏳ Akıllı Bekleme Süresi (Cooldown):** Haritadaki durakların sömürülmesini engellemek için tasarlanmış 15 dakikalık session memory ve UI geri bildirimi.
*   **🛒 Dinamik Ekonomi:** Kazanılan doğa kredileri ile alınabilen, envanter sistemine entegre mağaza ekipmanları.
*   **✨ Mikro-Etkileşimler:** `Animated` API kullanılarak geliştirilmiş yaylanan butonlar ve pürüzsüz kayma efektleri (Spring Animations).

## 🏗️ Mimari ve Teknik Altyapı (Clean Architecture)

Proje, sektör standartlarına uygun olarak modüler bir mimariyle (Separation of Concerns) inşa edilmiştir.

```text
src/
├── components/     # Tekrar kullanılabilir UI bileşenleri (örn: AnimatedButton)
├── context/        # Global state yönetimi (GameContext - Kredi ve Envanter)
├── screens/        # Sayfa görünümleri (Map, Camera, Profile, vb.)

Global State: Uygulama içi ekonomi ve envanter yönetimi Context API ile merkezileştirilmiştir.

Backend: Kimlik doğrulama için Firebase Auth, gerçek zamanlı veri senkronizasyonu için Firestore kullanılmıştır.