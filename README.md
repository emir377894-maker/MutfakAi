# MutfakAI

Gastronomi öğrencileri ve küçük mutfaklar için tarif, stok ve maliyet yönetimi prototipi.

[Web uygulamasını aç](https://emir377894-maker.github.io/MutfakAi/)

## Özellikler
- 30 tarife özel kuş bakışı yemek illüstrasyonu. Favoriler cihazda saklanır; rastgele tarif seçimi mevcut filtreye uyar.
- 30 hazır tarif: gramaj, porsiyon, alerjen, hazırlama, teknik noktalar ve maliyet.
- 40 örnek stok malzemesi; ekleme, düzenleme, silme ve cihazda saklama.
- Seçilen malzemelere ve porsiyon sayısına göre en fazla üç kural tabanlı tarif önerisi. Eksik seçim, yetersiz miktar ve geçmiş tarih ayrı gösterilir. Tam yapılabilen tarifler filtrelenebilir.
- Chef AI: tarif, stok ve maliyet sorularına cihazda yerel yanıt. İsteğe bağlı Gemini bağlantısı çalışmazsa yerel yanıt gösterilir.
- Tarif detayında Colab’dan depoya eklenen benzer tarif sonuçları.
- Menü Planlayıcı: Birkaç tarifi farklı porsiyonlarla birleştirir; ortak gramajları, alışveriş eksiklerini, kayıtlı alerjenleri ve toplam malzeme maliyetini gösterir. Menü cihazda saklanır.
- Hazırlık Modu: porsiyona göre ölçeklenen malzeme listesi, adım takibi ve cihazda saklanan ilerleme.
- Menü Planlayıcı’nın alışveriş eksikleri TXT olarak indirilebilir.
- Tarif Karşılaştır: iki tarifi eşit porsiyonda maliyet, stok, alışveriş eksikleri ve kayıtlı alerjenler açısından karşılaştırır.
- Önce Kullan: tarihi yaklaşan stokları listeler ve yeterli miktarı bulunan malzemeleri kullanan tarifleri öne çıkarır.
- Chef Lab: kişisel reçete oluşturma ve Flavor DNA öz değerlendirmesi.
- Chef Vault: kişisel reçeteleri saklama, TXT ve JSON dışa aktarma.
- Chef Archive: 25 temel sos, fond, hamur ve mereng reçetesi.
- Kronometre, koyu mod ve kısmi İngilizce arayüz.

## Kullanıcı problemi
Mutfakta mevcut malzemeleri değerlendirmek ve porsiyon maliyetini hesaplamak zaman alır. MutfakAI bu bilgileri tek bir arayüzde birleştirir. Kullanıcı eksik malzemeleri görebilir ve kendi reçetelerini düzenleyebilir. Örnek veriler eğitim amaçlıdır.

## Üç kullanıcı görevi
1. Domates ve peynir seçerek tarif önerisi al, eksikleri ve alerjenleri incele.
2. Bir tarifin porsiyon maliyetini görüntüle.
3. Stokta bir malzemenin miktarını güncelle ve öneriyi tekrar çalıştır.

## Teknik yapı
Statik HTML, CSS ve JavaScript; GitHub Pages. Kişisel reçeteler ve stok tarayıcının localStorage alanında tutulur. Yerel yanıt stok verisini göndermez. Kullanıcı Gemini seçeneğini seçip onaylarsa soru ve stok verisi yapılandırılmış AI hizmetine gönderilir. Tarayıcı verilerinin temizlenmesi kayıtları silebilir.

## AI ve değerlendirme
- [Agent Skill taslağı](skills/mutfak-asistani/SKILL.md)
- [EmbeddingGemma notebook taslağı](notebooks/embeddinggemma.ipynb)
- [25 test vakası](docs/test-seti.csv)
- [Karşılaştırma tablosu](docs/karsilastirma.csv)
- [AI kullanım kaydı](docs/ai-log.md)
- [Değişiklik geçmişi](CHANGELOG.md)

## Sınırlılıklar
Gemini için bir Worker adresi yapılandırıldı; gerçek servis yanıtı ve Gemini/Claude karşılaştırma sonuçları bu sürümde doğrulanmadı. Colab benzerlik çıktısı depoda; notebook’un model kimliği ve aynı çıktıyı yeniden ürettiği doğrulanmalı. Android APK ve ayrı tanıtım sitesi henüz yok. Bu sürüm orijinal Expo/EAS mimarisinden farklı bir web prototipidir. Tarayıcı ve cihaz testleri ile kullanıcı testleri tamamlanmalıdır. Tarifler, stok ve fiyatlar örnek veridir; gerçek alerjen güvenliği ve gıda tazeliği ayrıca doğrulanmalıdır. API anahtarları depoya eklenmez.
