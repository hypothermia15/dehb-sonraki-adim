# Türkçe uyarlama

Bu depo, Danya Dotan'ın [How to ADHD (Parent Pilot)](https://github.com/danyadotan/how-to-adhd) çalışmasının (MIT lisansı) Türkçe uyarlamasıdır. Özgün telif bildirimi `LICENSE` dosyasında aynen durur. Özgün yazar bu uyarlamayı incelemiş ya da onaylamış değildir.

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
