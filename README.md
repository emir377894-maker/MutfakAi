# MutfakAI

**MutfakAI**, mutfak ekipleri ve tek kullanıcılı sadeleştirilmiş MVP senaryoları için **tarif önerisi**, **stok takibi** ve **maliyet hesabı** görevlerini bir araya getiren yardımcı uygulamadır.

## Temel Görevler
- **Tarif Önerisi:** Mevcut stok durumuna ve alerjen/kısıt koşullarına göre uygun tariflerin listelenmesi ve kontrolü.
- **Stok Takibi:** Malzeme miktarlarının takibi, eksik ürünlerin belirlenmesi ve porsiyon/stok eşleşmesinin doğrulanması.
- **Maliyet Hesabı:** Tarif ve porsiyon bazlı malzeme maliyetlerinin hesaplanması ve bütçe kontrolü.

## Depodaki Dosyalar
- `veri-10.json` ve `veri-20.json`: Sentetik tarif, malzeme, alerjen ve maliyet veri setleri.
- `Tarif-Kontrol.html`: Tarif ve kontrol akışını incelemek için arayüz dosyası.
- `README.md`: Proje kapsamı, sadeleştirme kararları ve kullanım notları.

## Kapsam, Sadeleştirme ve Sınırlılıklar
- Bu sürüm **tek kişilik sadeleştirilmiş MVP** kapsamında hazırlanmıştır; çoklu ekip modülleri, mobil APK paketleme, yerel gömülü model (EmbeddingGemma) veya model ince ayar (fine-tuning) kapsam dışıdır.
- Veri setleri sentetik/örnek verilerden oluşur; gerçek mutfak operasyonuna geçmeden önce stok birimleri, alerjen etiketleri ve birim fiyatlar doğrulanmalıdır.
- API anahtarları, gizli yapılandırmalar veya `.env` dosyaları depoya eklenmez.
