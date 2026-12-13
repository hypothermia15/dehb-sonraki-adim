# Türkçe uyarlama

Bu depo, Danya Dotan'ın [How to ADHD (Parent Pilot)](https://github.com/danyadotan/how-to-adhd) çalışmasının (MIT lisansı) Türkçe uyarlamasıdır. Özgün telif bildirimi `LICENSE` dosyasında aynen durur; Türkçe uyarlamanın telif bildirimi `NOTICE.md` dosyasındadır. Özgün yazar bu uyarlamayı incelemiş ya da onaylamış değildir.

Uyarlayan: Doç. Dr. Miraç Barış Usta (çocuk ve ergen psikiyatrisi).

Durum: **yayında**. Klinik içerik uyarlayanca 22 Kasım 2026'da onaylandı. Aynı gün metinler dil açısından gözden geçirildi (cümle yapısı ve noktalama; olgular değişmedi) ve "Ödev bir türlü başlamıyor" durumuna "ne zaman başka yardım" ölçütü eklendi.

## Özgün eserden alınanlar

- Sekiz durum ve her birinin yapısı: neden olabilir, denenecek adım, daha küçük hâli, başka bir yol, kullanılabilecek söz, adımı kişiselleştiren tek soru.
- "Adımlarım" (yalnızca tarayıcıda saklanan liste), bakım veren için genel özet, kısa konuşma provası.
- Gizlilik ilkesi: hesap yok, sunucu yok, istatistik yok.

Durum metinleri özgün eserin İngilizce yüzünden çevrildi; Türkçede anlaşılır olması için yeniden yazıldı ve yer yer genişletildi.

## Çıkarılanlar

| Ne | Neden |
|---|---|
| Özgün yazarın telefon, e-posta ve özgeçmiş bölümü | Kişisel bilgi; uyarlamayla ilgisi yok |
| İsrail acil ve destek hatları | Türkiye'de geçerli değil |
| Uzun İbranice rehber (`guide.html`) ve altı İbranice PDF | Yalnızca İbranice; içeriği kaynaklarıyla denetlenmedi |
| "Bridget" karakteri, görselleri, tanıtım turu ve seslendirme düzeneği | Görsellerin ayrı lisansı belirtilmemiş; ürüne özgü |
| Pilot geri bildirim formu | Yanıtları özgün yazarın pilot çalışmasına yönlendiriyordu |
| İbranice/İngilizce dil seçimi | Tek dilli Türkçe sürüm |
| CDC ve CHADD bağlantıları | Yerine doğrulanmış kaynak listesi kondu |

## Eklenenler

- **Okul ve RAM:** Özel Eğitim Hizmetleri Yönetmeliği'ne (Resmî Gazete 7.7.2018, sayı 30471) göre RAM başvurusu, BEP ve destek eğitim odası; öğretmen görüşmesi için beş maddelik hazırlık listesi.
- **Anla:** altı kısa başlık (ebeveyn eğitiminin kanıtı, yanlış bilinenler, tedavi ve ilaç, okul, eşlik eden durumlar, ne zaman başvurmalı).
- **Ne zaman başka yardım** kutuları: özgün eserde üç durumda vardı; arkadaşlık ve ergen durumlarına da eklendi, okul reddi ve sabah durumlarında genişletildi.
- **Acil durum kutusu:** 112 Acil Çağrı Merkezi ve ALO 183.
- Her durumun altında adımların kanıt düzeyini açıklayan dipnot.

## Kaynakların doğrulanması

- Beş dergi makalesinin künyesi ve başlığı Kasım 2026'da PubMed kayıtlarıyla doğrulandı (Daley 2014, Daley 2018, Evans 2018, Faraone 2021, Wolraich 2019).
- Daley 2014, Daley 2018, Faraone 2021 ve Evans 2018'den aktarılan bulgular PubMed özetlerinden alındı; tam metinler okunmadı.
- Wolraich 2019'un yaşa göre tedavi önerileri 22 Kasım 2026'da kılavuzun PubMed Central'daki metniyle (PMC7067282, yazar nüshası) karşılaştırıldı: Tablo 1'deki 5a, 5b, 5c ve 7 numaralı öneriler okundu ve sayfadaki cümleler yaş aralıklarıyla birlikte buna göre yeniden yazıldı. Önerilerin gövde metni ve kılavuzun 2020 tarihli düzeltmesi okunmadı.
- NICE NG87 yalnızca kılavuz olarak anıldı; içeriğinden ayrıntı aktarılmadı.
- Yönetmelik maddeleri (4, 5, 7, 8, 20, 22) Aile ve Sosyal Hizmetler Bakanlığı sitesindeki metinden okundu. 22 Kasım 2026'da altı madde Millî Eğitim Bakanlığı sitesindeki metinle (orgm.meb.gov.tr, 2021 tarihli dosya) yeniden karşılaştırıldı ve altısı da doğrulandı; iki cümle metne göre kesinleştirildi (ilk başvuruyu 18 yaşından büyük bireyin kendisi de yapabilir; destek eğitim odası özel yetenekli öğrencileri de kapsar). mevzuat.gov.tr bu ortamdan açılamadı; 2021'den sonraki değişiklikler denetlenmedi. Okunan metinde DEHB için ayrı bir tanım yoktur; bu yüzden sayfada "DEHB tanısı tek başına belirli bir eğitim hizmetini getirmez" denmiştir.
- ALO 183 bilgisi (7 gün 24 saat, yurt içinden ücretsiz, ihmal-istismar-şiddet bildirimi ve rehberlik) Bakanlığın sayfasından alındı.

## Sınırlar

Sekiz durumdaki tek tek adımlar ayrı ayrı sınanmış tedaviler değildir; davranışsal ebeveyn eğitimi programlarında kullanılan genel ilkelere dayanır. Sayfa tanı koymaz, tedavi önermez, hekim muayenesinin yerini tutmaz.

## 7 Aralık 2026 Ek Güncellemesi

- **Veri kaydetmeme & İlk ekran pusulası:** Öğretmen görüşme kartı (`dehb-ogretmen-kart-v1`) ve seçilen adımların (`dehb-adimlar-v1`) `localStorage` kaydı kaldırılarak yalnızca açık oturum belleğinde çalışan yapıya geçildi; `Adımlarım` sekmesindeki gizlilik metni eşitlendi, ilk ekrana *"Bu ne · Kimin için · Nasıl kullanılır ve sınırlar"* pusulası, `sw.js` (`v6`) ve `CITATION.cff` eklendi.

## 11 Aralık 2026 Atlas Genişletme Güncellemesi (v3.0)

- **Ruhsal Gelişim Atlası editoryal mimarisi:** Özgün Danya Dotan (MIT) 8 durumu, 3 kipli adım kutusu, tek soru özelleştirmesi, konuşma provası ve telif/lisans bildirimleri eksiksiz korunarak arayüz 9 görünümlü bir **Ebeveyn ve Okul Eylem Atlası**na dönüştürüldü (`Kapak`, `Durumlar (12)`, `Yaş (5)`, `Günlük Çizelge`, `Prova (6)`, `Anla`, `Okul & RAM`, `Kaynakça (22)`, `Adımlarım`) ve `/` / `Ctrl+K` anlık atlas içi arama modalı eklendi.
- **`Ek 2026` etiketiyle eklenen Türkçe klinik modüller (Doç. Dr. Miraç Barış Usta):**
  - **4 yeni gündelik klinik durum:** *Uyku saati gelince gece uzuyor*, *İlaç etki sonu zor geçiyor ya da içmek istemiyor*, *Kardeş kavgası ve dürtüsel tepkiler* ve *Sessiz dalgınlık ve ‘içsel yük’ (özellikle kızlarda)*; tüm 12 duruma *DEHB Beyni Merceğinden* ve *Ne İşe Yarar / Neyi Artırır?* karşılaştırma panelleri eklendi.
  - **Yaşa Göre DEHB Gelişim Ekseni (4–18 yaş):** 5 yaş dönemi (`4–6`, `7–9`, `10–12`, `13–15`, `16–18`) boyunca ev/okul/akran görünümü, kızlarda sessiz işaretler, beyin/uyku olgunlaşması, kılavuz basamakları ve kırmızı bayraklar.
  - **24 Saatlik Günlük Ritim & Sürtünme Çizelgesi:** 7 zaman diliminde sürtünme düzeyi, sık tetikleyici, önleyici düzenleme ve anlık adım (yazdırılabilir).
  - **6 Dallanan Konuşma Provası:** Özgün *Ödev başlamıyor* provası korunarak 5 yeni klinik prova eklendi (*Ekran kapatma*, *Sabah evden çıkış*, *Öğretmenden gergin mesaj*, *Ergenin kapıyı kapatması*, *Kriz sonrası onarım*).
  - **Anla & Türkiye Okul/RAM Genişletmesi:** Doğru bilinen 8 yanlış, sık eşlik eden 6 durum, 4 etkileşimli okul yolu senaryosu, ÇÖZGER (RG 30692) · MEB RAM (RG 30471) · Okul BEP karşılaştırma kartları ve 12 maliyetsiz sınıf içi uyarlama.
- **Kaynak doğrulama (5 → 22 PubMed-Doğrulanmış DOI):** Önceki 5 köşe taşı kaynağın (Daley 2014, Daley 2018, Evans 2018, Wolraich 2019, Faraone 2021) yanında 17 yeni makalenin (2019–2026; tamamı `<= 7 Aralık 2026` yayım tarihli) başlık, yazar, dergi, PMID ve DOI künyeleri 11 Aralık 2026'da NCBI PubMed E-utilities üzerinden doğrulandı.
- **Veri kaydetmeme güvencesi:** `app.js` başlatmada eski `dehb-adimlar-v1` ve `dehb-ogretmen-kart-v1` anahtarlarını temizler; `localStorage` yalnızca `dehb-adim-tercih-v1` (tema + yazı boyutu) saklar. Satır içi `<script>` kaldırılarak Service Worker (`dehb-sonraki-adim-v7`) doğrudan `app.js` içinden kaydedilir.
