"use strict";
/* DEHB'de Bir Sonraki Adım — Ebeveyn ve Okul Eylem Atlası (v3.0)
   Özgün eser: How to ADHD (Parent Pilot), Danya Dotan (2026), MIT lisansı.
   Türkçe Atlas Uyarlama ve Genişletme: Doç. Dr. Miraç Barış Usta (OMÜ ÇRS AD).
   Değişiklikler ve kaynak doğrulamaları UYARLAMA.md dosyasındadır. */

window.DEHB_ATLAS = {
  senaryolar: [
    /* ─── Özgün Danya Dotan 8 Durumu (Türkçe uyarlama korundu + kanıt/beyin katmanı eklendi) ─── */
    {
      id: "sabah",
      yas: "5-9",
      yasEtiket: "4–12 yaş",
      alan: "gecis",
      alanEtiket: "Geçiş & Rutin",
      ek2026: false,
      simge: "☀️",
      baslik: "Sabahlar kavgayla başlıyor",
      ozet: "Vakit daralınca her küçük geçiş bir çekişmeye dönüyor.",
      neden: "Geçişler ve art arda gelen yönergeler, başlamayı gözünde büyütebilir. Sabah, zaman baskısı ve düşük uyanıklığın en yoğun olduğu saattir.",
      beyinNotu: "DEHB’de zaman ufku kısadır ve sabah prefrontal ‘başlatma motoru’ henüz tam ısınmamıştır; çok basamaklı sözel komutlar çalışma belleğini hızla doldurur.",
      adim: "Tek bir iş seçin: ayakkabıyı giymek. Yanına oturun ve birlikte başlamayı önerin.",
      kucuk: "Bir ayakkabıyı kapının yanına koyun. Şimdilik bu kadarı yeter.",
      baska: "İki seçenek sunun: önce sağ ayakkabı mı, sol mu?",
      cumle: "“Başlamak zor görünüyor. Yalnızca bir ayakkabıyı giyelim, ben buradayım.”",
      iyiYarar: [
        "Giysi ve çantayı akşamdan sakin saatte kapı önüne hazırlamak",
        "Uzun komut dizisi yerine görsel 4 adımlı sabah sırası (duvar kartı)",
        "Geç kalınan sabah öğretme değil yalnızca sakin çıkış anıdır"
      ],
      artirir: [
        "Kapı eşiğinde ‘Kaç kere söyledim, hep geç kalıyoruz!’ nutukları",
        "Üç görevi tek cümlede arka arkaya sıralamak",
        "Sabah kavgasına ekran/hafta sonu cezasıyla tehdit eklemek"
      ],
      soru: ["Vakit dar", "Acelemiz olmayan günlerde de oluyor"],
      yanit: [
        "Bu sabahlık beklentilerden birini bırakın ve sesinizi sakin tutun. Geç kalınan bir sabah, öğretme zamanı değildir.",
        "Sakin bir saatte “tek iş seçme”yi birlikte prova edin. Sabah düzenini resimli bir sıraya dökmek yardımcı olabilir."
      ],
      uyari: "Sıkıntı çok yoğunsa ya da okula gitmeme haftalardır sürüyorsa okulun rehberlik servisiyle ve çocuğu izleyen uzmanla görüşün.",
      doiIds: ["daley2018", "marquetdoleac2024", "xian2025"]
    },
    {
      id: "odev",
      yas: "10-13",
      yasEtiket: "7–15 yaş",
      alan: "okul",
      alanEtiket: "Okul & Ödev",
      ek2026: false,
      simge: "✏️",
      baslik: "Ödev bir türlü başlamıyor",
      ozet: "Defter açık, zaman geçiyor, ilk adım gelmiyor.",
      neden: "Bir işe başlamak, işi sürdürmekten daha çok destek isteyebilir. “Yapamıyor” ile “başlayamıyor” aynı şey değildir.",
      beyinNotu: "Uzun ve belirsiz görevler DEHB beyninde yüksek zihinsel sürtünme (‘başlama duvarı’) yaratır; ilk somut soru görününce dopamin ve hareket başlatma eşiği düşer.",
      adim: "Masaya tek bir sayfa koyun ve başlanacak tek bir soruyu birlikte seçin.",
      kucuk: "Defterin doğru sayfasını açın. Henüz yanıtlamak gerekmiyor.",
      baska: "Sorun: “Soruyu birlikte mi okuyalım, yoksa ben mi sesli okuyayım?”",
      cumle: "“Hepsini şimdi bitirmek zorunda değiliz. Yalnızca nereden başlayacağımızı seçiyoruz.”",
      iyiYarar: [
        "Okul sonrası 30–45 dk zihinsel toparlanma ve hareket molası sonrası oturmak",
        "Görünür zamanlayıcıyla 10–15 dakikalık kısa çalışma + net bitişli 5 dk mola",
        "Yanında sessiz eşlik (‘body doubling’) ve çabayı anında fark etmek"
      ],
      artirir: [
        "Tüm kitapları ve ödev listesini aynı anda masaya yığmak",
        "Ödev bitene kadar saatlerce masadan kalkmasına izin vermemek",
        "Yanlış cevabı yüksek sesle silip baştan yazdırmaya zorlamak"
      ],
      soru: ["Başlamak zor", "Sürdürmek zor"],
      yanit: [
        "Sonuç beklemeden 90 saniyelik sabit bir başlangıç düzeni deneyin: masa, kalem, tek soru.",
        "Kısa bir çalışma aralığı ve önceden kararlaştırılmış bir mola kullanın. Molanın ne zaman biteceği baştan belli olsun."
      ],
      uyari: "Ödev kavgası haftalardır her akşam sürüyorsa ya da okul başarısı belirgin düşüyorsa sınıf öğretmeniyle (eşlik eden okuma/matematik güçlüğü yönünden) ve çocuğu izleyen hekimle görüşün.",
      okul: true,
      doiIds: ["evans2018", "marquetdoleac2024", "liu2025"]
    },
    {
      id: "ekran",
      yas: "14-18",
      yasEtiket: "6–18 yaş",
      alan: "gecis",
      alanEtiket: "Geçiş & Rutin",
      ek2026: false,
      simge: "📱",
      baslik: "Ekran kapanınca tartışma başlıyor",
      ozet: "Telefondan başka bir işe geçiş herkesi geriyor.",
      neden: "Keyif veren bir etkinlik birden kesilince direnç güçlü olabilir. Tartışmayı çoğu zaman kesilme biçimi çıkarır.",
      beyinNotu: "Kısa videolar ve hızlı oyunlar anlık dopamin ödülü verir; aniden kesilince ödül devresindeki düşüş ani öfke ve tartışma tepkisi doğurur (Carter 2026).",
      adim: "Sakin bir anda, bir sonraki geçiş için ortak bir işaret kararlaştırın.",
      kucuk: "Bitirmeden önce nasıl bir uyarının işine yarayacağını sorun. Önce dinleyin.",
      baska: "Doğal bir durma noktasında anlaşın: videonun, bölümün ya da şarkının sonu.",
      cumle: "“Kapatmanın seni hazırlıksız yakalamasını istemiyorum. Nasıl bitireceğimizi birlikte kararlaştıralım.”",
      iyiYarar: [
        "5 dakika kala görsel/sözlü ön haber ve doğal bitiş noktası (maç/bölüm sonu)",
        "Ekran kapatıldıktan hemen sonra kısa bir köprü etkinlik (su içme, hafif atıştırmalık)",
        "Cihazların uyku saatinden en az 45–60 dk önce yatak odası dışına park edilmesi"
      ],
      artirir: [
        "Uyarı vermeden tableti/telefonu elinden çekip almak veya fişi çekmek",
        "Kriz anında ‘Bir hafta telefon yok!’ gibi sürdürülemeyecek cezalar koymak",
        "Ödev ve uyku kurallarını ekran açıkken tartışmaya açmak"
      ],
      soru: ["Zaten bir anlaşmamız var", "Hiç anlaşmamız yok"],
      yanit: [
        "Anlaşmayı tartışma bittikten sonra, sakin bir zamanda yeniden konuşun. İşlemeyen maddeyi birlikte değiştirin.",
        "Sınır koymadan önce ihtiyaçları ve beklentileri konuşun: o neye ihtiyaç duyuyor, siz neye?"
      ],
      uyari: "Ekran kullanımı uyku düzenini, okul devamını ya da özbakımı haftalarca bozuyor ve kapatma anlarında şiddetli öfke/saldırganlık gelişiyorsa ÇRS uzmanından değerlendirme alın.",
      doiIds: ["carter2026", "steinberg2026", "daley2018"]
    },
    {
      id: "tasma",
      yas: "hepsi",
      yasEtiket: "Her yaş",
      alan: "duygu",
      alanEtiket: "Duygu & İlişki",
      ek2026: false,
      simge: "🌧️",
      baslik: "Duygusal taşma",
      ozet: "Sesler yükseliyor, an herkese fazla geliyor.",
      neden: "Taşma sırasında açıklamaları ve istekleri işlemek zorlaşır. O anda öğretilen şey akılda kalmaz.",
      beyinNotu: "Yoğun emosyonel taşmada limbik alarm sistemi devrededir ve mantık yürüten prefrontal kontrol geçici olarak kapanır; ebeveynin sakin tonu ortak regülasyon çıpasıdır (Pham 2026).",
      adim: "Sözü ve gürültüyü azaltın. Herkesin güvende olduğundan emin olun ve sakin biçimde yanında kalın.",
      kucuk: "On saniye boyunca açıklamayı bırakın. Nefes alın ve güvenliği gözden geçirin.",
      baska: "Soru sormadan sessiz bir yer ya da sakin bir eşlik önerin.",
      cumle: "“Buradayım. Biraz kolaylaşınca konuşuruz.”",
      iyiYarar: [
        "Sesi alçaltmak, cümleleri 5 kelimenin altına indirmek ve güvenli alanı korumak",
        "Kriz tamamen geçtikten 20–30 dakika sonra kısa ve suçlamasız onarım konuşması",
        "Taşma öncesindeki tetikleyicileri (açlık, gürültü, ilaç etki sonu, yorgunluk) fark etmek"
      ],
      artirir: [
        "Ağlama veya bağırma sırasında ‘Neden böyle yapıyorsun?’ diye uzun sorgulama",
        "Sesini daha da yükselterek sözünü bastırmaya çalışmak",
        "Sakinleştiği anda olayı tekrar tekrar yüzüne vurmak"
      ],
      soru: ["Herkes güvende", "Yaralanma tehlikesi var"],
      yanit: [
        "Şimdi az söz kullanın. Olanları sakinleşince konuşup onarın.",
        "Biri o anda tehlikedeyse 112’yi arayın. Bu sayfaya güvenerek beklemeyin."
      ],
      uyari: "Çocuğun kendine ya da başkasına zarar verme tehlikesi varsa 112 Acil Çağrı Merkezi’ni arayın.",
      doiIds: ["breaux2026", "pham2026", "lee2022"]
    },
    {
      id: "ogretmen",
      yas: "hepsi",
      yasEtiket: "Her yaş",
      alan: "okul",
      alanEtiket: "Okul & Ödev",
      ek2026: false,
      simge: "🏫",
      baslik: "Öğretmenle konuşmak",
      ozet: "Suçlamaya dönüşmeyen bir görüşmeyle iş birliği kurmak.",
      neden: "Tek ve açık bir istek, birlikte çalışmayı ve gidişatı gözden geçirmeyi kolaylaştırır. Uzun bir şikâyet listesi iki tarafı da savunmaya iter.",
      beyinNotu: "Ebeveyn ve öğretmen gözlemleri arasındaki uyum doğası gereği orta düzeydedir; iki tarafın farklı şeyler görmesi çelişki değil ortam taleplerinin farklılığıdır (Fu 2026).",
      adim: "Suçlamadan tek bir gözlem paylaşın ve bir haftalık bir deneme isteyin.",
      kucuk: "Olguya dayanan tek bir açılış cümlesi yazın.",
      baska: "Uzun yazışmalar yerine kısa bir telefon görüşmesi ya da yüz yüze on dakika isteyin.",
      cumle: "“Son zamanlarda işe başlamak zorlaşıyor. Bir hafta boyunca aynı başlangıç işaretini deneyip neyin işe yaradığına bakabilir miyiz?”",
      iyiYarar: [
        "Görüşmeye çocuğun 1 güçlü yanıyla başlayıp 1 somut sınıf içi istek belirlemek",
        "Okul rehber öğretmenini (PDR) görüşmeye yapıcı köprü olarak davet etmek",
        "1–2 hafta sonrası için kısa geri bildirim tarihi kararlaştırmak"
      ],
      artirir: [
        "Sınıf WhatsApp grubunda veya kapı önünde ayaküstü gergin tartışma açmak",
        "Aynı görüşmede 8 farklı şikâyeti sıralamak",
        "Öğretmeni savunmaya iten ‘Siz anlamıyorsunuz’ dili kullanmak"
      ],
      soru: ["İlişkimiz iyi", "İletişim gergin"],
      yanit: [
        "Gelecek hafta birlikte bakacağınız küçük bir gösterge belirleyin: örneğin dersin ilk beş dakikasında işe başlama.",
        "Yansız bir gözlemle başlayın ve öğretmenin kendi gözlemini sorun. Görüşmeye okulun rehberlik servisini de katabilirsiniz."
      ],
      okul: true,
      doiIds: ["fu2026", "evans2018", "wolraich2019"]
    },
    {
      id: "arkadas",
      yas: "10-13",
      yasEtiket: "6–15 yaş",
      alan: "duygu",
      alanEtiket: "Duygu & İlişki",
      ek2026: false,
      simge: "🫂",
      baslik: "Arkadaşlıklar karışık",
      ozet: "Kırgınlık, dışlanma ya da durumu okumakta zorlanma.",
      neden: "Öğüt vermeden önce duyguyu tanımak çoğu zaman daha çok işe yarar. Hemen çözüm sunmak, çocuğa anlatmayı bıraktırabilir.",
      beyinNotu: "Dürtüsel söz kesme, oyun kurallarına hızlı tepki veya sosyal ipuçlarını kaçırma akran sürtüşmesi yaratabilir; okul temelli sosyal destek ve evde yargısız dinleme koruyucudur (Bussanich 2026).",
      adim: "Tek bir açık uçlu soru sorun ve düzeltmeye çalışmadan dinleyin.",
      kucuk: "“Bu can sıkıcı olmalı” deyin. Sonra durun ve dinleyin.",
      baska: "Hemen konuşmak yerine olanı çizmeyi önerin.",
      cumle: "“Seni dinlememi mi istersin, yoksa ne yapılabileceğini birlikte mi düşünelim?”",
      iyiYarar: [
        "Önce duyguyu yansıtmak, ardından çocuğun kendi fikrini sormak",
        "Kalabalık kaotik gruplar yerine 1–2 arkadaşla kısa, yapılandırılmış oyun buluşmaları",
        "Kendi ilgi alanına uyan (satranç, yüzme, robotik, müzik) küçük kulüp ortamları"
      ],
      artirir: [
        "‘Sen de kesin bir şey yapmışsındır’ diyerek hemen çocuğu sorgulamak",
        "Çocuğun yerine başka velileri öfkeyle aramak (zorbalık yoksa)",
        "Sosyal kırgınlığı ‘Abartıyorsun, yarın barışırsınız’ diyerek küçümsemek"
      ],
      soru: ["Konuşmak istiyor", "Konuşmak istemiyor"],
      yanit: [
        "En zor gelen kısmın hangisi olduğunu sorun.",
        "Alan tanıyın ve kapıyı açık bırakın: “İstediğinde buradayım.”"
      ],
      uyari: "Zorbalık ya da sürekli dışlanma kuşkusu varsa okul yönetimi ve rehberlik servisiyle gecikmeden görüşün.",
      doiIds: ["bussanich2026", "breaux2026", "faraone2024"]
    },
    {
      id: "okul",
      yas: "5-9",
      yasEtiket: "5–14 yaş",
      alan: "okul",
      alanEtiket: "Okul & Ödev",
      ek2026: false,
      simge: "🎒",
      baslik: "Okula gitmek istemiyor",
      ozet: "“Gitmiyorum” diyor ve evden çıkmak olanaksız görünüyor.",
      neden: "Kaçınmanın pek çok nedeni olabilir. Tek bir açıklama varsaymayın: ayrılma, sınıftaki bir güçlük, bir arkadaş ya da bedensel bir yakınma.",
      beyinNotu: "DEHB’ye eşlik eden kaygı bozuklukları ve gizli okuma/yazma güçlükleri çoğu zaman sabah karın/baş ağrısı ve okul reddi biçiminde kendini gösterir (Denis 2026).",
      adim: "Sakin bir zamanda hangi kısmın en zor olduğunu sorun: evden çıkmak mı, ayrılmak mı, sınıfta olmak mı?",
      kucuk: "Yalnızca şunu sorun: “Sabahın en zor kısmı hangisi?” Düzeltmeden dinleyin.",
      baska: "Okul gününü birlikte çizin ve zor gelen tek bir bölümü işaretleyin.",
      cumle: "“Bunun zor olduğuna inanıyorum. Anlamak istiyorum. Destek için okulla birlikte çalışabiliriz.”",
      iyiYarar: [
        "Okul gününün hangi 10 dakikasının korkuttuğunu somutlaştırıp okulla birlikte çözmek",
        "Sabah vedasını kısa, öngörülebilir ve aynı sırayla tutmak",
        "Eşlik eden öğrenme güçlüğü, kaygı veya akran zorbalığını erken taramak"
      ],
      artirir: [
        "Çocuğun korkusunu ‘Naz yapıyorsun’ diyerek yok saymak",
        "Plan kurmadan haftalarca evde kalmasına izin verip dönüş eşiğini büyütmek",
        "Kapı önünde ağlarken uzun ikna konuşmalarına girmek"
      ],
      soru: ["Ayrılmak zor", "Okul günü zor"],
      yanit: [
        "Okulla birlikte kısa ve hep aynı olan bir vedalaşma düzeni kurmayı konuşun.",
        "Güçlüğün tam olarak ne olduğunu bulmak için sınıf öğretmeninden ve rehberlik servisinden yardım isteyin."
      ],
      uyari: "Zorbalık, istismar ya da belirgin kaygı kuşkusu varsa okulla ve bir çocuk ve ergen ruh sağlığı uzmanıyla gecikmeden görüşün. Okula gitmeme uzadıkça dönüş zorlaşır.",
      okul: true,
      doiIds: ["denis2026", "wolraich2019", "evans2018"]
    },
    {
      id: "ergen",
      yas: "14-18",
      yasEtiket: "12–18 yaş",
      alan: "duygu",
      alanEtiket: "Duygu & İlişki",
      ek2026: false,
      simge: "💬",
      baslik: "Ergen çocuğum kendini kapatıyor",
      ozet: "“Beni rahat bırak” tek yanıt gibi geliyor.",
      neden: "Ergenlerle konuşurken özerklik, mahremiyet ve zamanlama belirleyicidir. Ne zaman konuşulacağını o seçerse konuşma olasılığı artar.",
      beyinNotu: "Ergenlikte sosyal utanç duyarlılığı ve özerklik ihtiyacı zirvededir; sürekli hatırlatma ve denetim ergen tarafından ‘yetersiz görülme’ olarak algılanıp kapanmayı artırır.",
      adim: "Kısa bir konuşma için izin isteyin ve zamanını onun seçmesine bırakın.",
      kucuk: "Açık bir cümle bırakın: “İstediğinde buradayım.”",
      baska: "Karşı karşıya oturmak yerine kısa bir araba yolculuğu ya da yürüyüş deneyin.",
      cumle: "“Şimdi yanıt vermek zorunda değilsin. Ulaşabileceğin bir yerde olduğumu bilmeni istiyorum.”",
      iyiYarar: [
        "Göz göze sorgu yerine yan yana (yürüyüş, araba, mutfak) kısa ve yargısız sohbet",
        "‘Ders çalış’ demeden önce ‘Bu hafta en çok ne seni yordu?’ diye merak etmek",
        "Sınav, tedavi ve rutin kararlarına genci ortak etmek (AAP 2019)"
      ],
      artirir: [
        "Odasına girip ders/oda dağınıklığı üzerinden uzun sorgulamalar başlatmak",
        "Arkadaşları veya kardeşleriyle kıyaslamak",
        "İçe kapanmayı yalnızca ‘saygısızlık’ olarak yorumlayıp cezalandırmak"
      ],
      soru: ["Bu yeni başladı", "Bir süredir böyle"],
      yanit: [
        "Neyin değiştiğini ve nasıl hissettiğini üstelemeden, merakla sorun.",
        "Anlatması için baskı yapmadan bağ kurun. Kaygınız sürüyorsa bir uzmandan destek alın."
      ],
      uyari: "İçe kapanmaya uyku ve iştah değişikliği, okuldan kopma, umutsuzluk ya da kendine zarar verme sözleri eşlik ediyorsa beklemeden bir çocuk ve ergen ruh sağlığı uzmanına başvurun.",
      doiIds: ["wolraich2019", "pham2026", "ryu2026"]
    },

    /* ─── Ek 2026: 4 Yüksek İhtiyaçlı Klinik Durum (Doç. Dr. Miraç Barış Usta) ─── */
    {
      id: "uyku",
      yas: "hepsi",
      yasEtiket: "5–18 yaş",
      alan: "saglik",
      alanEtiket: "Uyku & İlaç · Ek 2026",
      ek2026: true,
      simge: "🌙",
      baslik: "Uyku saati gelince gece uzuyor",
      ozet: "Yatakta dönüyor, susuyor, konuşacak her şey tam 22:00’de aklına geliyor.",
      neden: "DEHB’li çocuk ve ergenlerde biyolojik saat (sirkadiyen ritim) sıklıkla geç kayar ve gün içi bastırılan düşünceler akşam sessizliğinde hızlanır.",
      beyinNotu: "2025–2026 meta-analiz ve RKÇ’leri (Xian 2025; Malkani 2026) DEHB’de uyku düzensizliğinin yaygın olduğunu ve davranışsal uyku rutinlerinin gündüz dikkat ile duyguyu doğrudan iyileştirdiğini gösterir.",
      adim: "Yatmadan 45 dakika önce ekranları kapatıp her gece aynı sırada 3 kısa sakinleşme adımı kurun (loş ışık → ılık duş/diş → 10 dk sesli kitap/sohbet).",
      kucuk: "Bu gece yalnızca tek bir değişiklik yapın: telefon ve tableti yatak odası dışında şarja takın.",
      baska: "‘Aklına gelenleri yarın unutma kutusuna (deftere) yazalım’ diyerek zihnini yatağa girmeden boşaltmasına yardım edin.",
      cumle: "“Zihnin hâlâ hızlı çalışıyor, bunu biliyorum. Aklındakileri kısa bir kâğıda bırakalım, ışığı kısıp bedenine dinlenme şansı verelim.”",
      iyiYarar: [
        "Hafta sonu dâhil uyanma saatini olabildiğince yakın tutmak ve sabah gün ışığı almak",
        "Uyku öncesinde 20–30 dk önceden öngörülebilir, sakin ve karanlık geçiş",
        "Akşam saatlerinde kafeinli içeceklerden (kola, buzlu çay, enerji içeceği) kaçınmak"
      ],
      artirir: [
        "Yatakta uyuması için ‘Hemen gözünü kapat!’ baskısı kurmak (uyarılma artar)",
        "Uyuyamayınca tablet veya telefonla oyalanmasına izin vermek",
        "Ertesi günün sınav veya ödev kaygılarını yatak kenarında konuşmak"
      ],
      soru: ["Uykuya dalması 45+ dk sürüyor", "Sabah uyanmak çok zor"],
      yanit: [
        "Yatma saatini geçici olarak gerçekten uykusunun geldiği saate yaklaştırıp 15’er dakika öne çekmek (uyku kısıtlama/kaydırma ilkesi) yatak savaşını azaltır; inatçıysa hekiminizle ilaç zamanlamasını gözden geçirin.",
        "Sabah perdeleri hemen açmak, su/hareketle uyandırmak ve hafta sonu 2 saatten fazla geç kalkmamak biyolojik saati sabitler."
      ],
      uyari: "Horlama/nefes durması, şiddetli gece korkuları, bacaklarda huzursuzluk veya ilaç başlandıktan sonra belirgin uykusuzluk varsa mutlaka hekiminize bildirin.",
      doiIds: ["xian2025", "malkani2026", "hornsey2026", "martin2019"]
    },
    {
      id: "ilac",
      yas: "10-13",
      yasEtiket: "6–18 yaş",
      alan: "saglik",
      alanEtiket: "Uyku & İlaç · Ek 2026",
      ek2026: true,
      simge: "💊",
      baslik: "İlaç etki sonu zor geçiyor ya da içmek istemiyor",
      ozet: "Akşamüzeri ani sinirlilik, iştahsızlık veya ‘İlaç içince ben değilim’ hissi.",
      neden: "Bazı çocuklarda akşam ilacın etkisi çekilirken geçici yorgunluk/sinirlilik (‘geri tepme / rebound’) yaşanabilir; ergenlerde ise ‘kontrol edilme’ hissi direnç yaratabilir.",
      beyinNotu: "2026 Lancet Psychiatry doz-etki ağ meta-analizi (Nourredine 2026), en yüksek dozun değil bireysel klinik yanıt–yan etki dengesinin esas olduğunu gösterir; bu ayarlama yalnızca hekimle yapılır.",
      adim: "İlaç saatini ve akşamüzeri geçişini 1 hafta gözlemleyin; akşam 16:00–18:00 arasına proteinli atıştırmalık ve 20 dk düşük beklentili dinlenme koyun.",
      kucuk: "Çocuğa yargısız tek bir soru sorun: “İlaç gün içinde sana nerede iyi geliyor, nerede rahatsız ediyor?”",
      baska: "Notlarınızı (hangi saatte iştahsızlık, ağlama ya da baş ağrısı olduğunu) kısa maddeler hâlinde bir sonraki ÇRS kontrolüne götürün.",
      cumle: "“Bedeninde ne hissettiğin benim için çok önemli. Bunu kendi başımıza değiştirmeyelim ama doktoruna senin sözlerinle birlikte anlatalım.”",
      iyiYarar: [
        "İlacı hekimin önerdiği saatte, sabah doyurucu bir kahvaltıyla almak",
        "Akşamüzeri etki çekilirken ağır ödev veya sorgulama yerine yemek ve dinlenme",
        "Yan etki (iştah, uyku, huzursuzluk, tik artışı) gözlemlerini hekime somut aktarmak"
      ],
      artirir: [
        "Hekime danışmadan ilacı aniden kesmek veya dozu kendi başına artırıp azaltmak",
        "‘İlacını içmediğin için böyle oldun!’ diyerek çocuğu etiketlemek",
        "Çocuğun ‘kendimi tuhaf/donuk hissediyorum’ geri bildirimini ciddiye almamak"
      ],
      soru: ["Akşamüzeri sinirlilik / iştahsızlık oluyor", "Çocuk veya ergen ilacı istemiyor"],
      yanit: [
        "Akşamüzeri düşük şeker ve yorgunluk geri tepmeyi ağırlaştırır; okuldan dönüşte hemen ara öğün ve sessiz mola verin, saat/formülasyon ayarı için hekiminize danışın.",
        "Özellikle 12 yaş üstünde tedaviye gencin onayı ve katılımı kılavuz önerisidir (Wolraich 2019); hekim görüşmesinde çocuğa doğrudan söz alanı açın."
      ],
      uyari: "Göğüs ağrısı, bayılma, belirgin çarpıntı, aşırı içe kapanma, duygu durumunda ani yükselme/çöküş veya yeni başlayan tiklerde ilacı hekiminizle gecikmeden değerlendirin.",
      doiIds: ["nourredine2026", "wolraich2019", "faraone2024"]
    },
    {
      id: "kardes",
      yas: "5-9",
      yasEtiket: "5–13 yaş",
      alan: "duygu",
      alanEtiket: "Duygu & İlişki · Ek 2026",
      ek2026: true,
      simge: "⚡",
      baslik: "Kardeş kavgası ve dürtüsel tepkiler",
      ozet: "Küçük bir oyuncak ya da söz saniyeler içinde bağırma ve itişmeye dönüyor.",
      neden: "Dürtü freni zayıfken çocuk adaletsizlik algıladığı anda düşünmeden tepki verir; kardeşin kışkırtması ve ebeveynin ‘Kim başlattı?’ yargılaması alevi büyütür.",
      beyinNotu: "Davranışsal ebeveyn eğitimi meta-analizleri (Daley 2014; Marquet-Doléac 2024), çatışma anında dedektiflik yapmak yerine önceden net sınır koymanın ve olumlu ortak anları anında fark etmenin ev içi gerginliği belirgin azalttığını gösterir.",
      adim: "‘Kim başlattı?’ diye sormadan önce iki çocuğu güvenli mesafeye ayırın: “İkiniz de şu an çok kızgınsınız; 5 dakika ayrı odalarda soğuyalım.”",
      kucuk: "Yalnızca tek bir kısa sınır cümlesi kullanın: “Vurmak yok. Ellerimizi indiriyoruz.”",
      baska: "Ortak oyun başlamadan önce 10 saniyede kuralı ve sırayı (zamanlayıcıyla) görünür yapın.",
      cumle: "“Kimin haklı olduğunu şimdi değil, ikiniz de sakinleşince dinleyeceğim. Önce ikinizin de güvende olması önemli.”",
      iyiYarar: [
        "Günde 10 dakika her çocukla ayrı ayrı birebir oyun zamanı (‘özel zaman’)",
        "Kavga olmadığı sıradan 5 dakikayı yakalayıp somutça övmek (‘Sıranı beklediğini gördüm’)",
        "Aynı anda iki kardeşin de sözünü sakinleştikten sonra eşit süreyle dinlemek"
      ],
      artirir: [
        "Kavgada ‘Sen abisin/ablasın, alttan al!’ veya ‘Kardeşin gibi uslu ol’ kıyaslamaları",
        "Öfkenin zirvesinde mahkeme kurup suçlu aramak",
        "DEHB’li çocuğa hep ‘sorun çıkaran’ rolünü yapıştırmak"
      ],
      soru: ["Fiziksel itişme oluyor", "Sürekli laf atma ve kıskançlık var"],
      yanit: [
        "Fiziksel sınır nettir ve tartışılmaz: anında sakin biçimde araya girip ayırın; konuşma ancak bedenler sakinleşince başlar.",
        "Kıskançlık çoğu zaman ‘dikkat açlığı’ işaretidir; her iki çocuğa günlük kısa birebir ilgi ayırmak sürtüşmeyi hızla azaltır."
      ],
      uyari: "Kardeşler arasında sürekli fiziksel yaralanma riski, yoğun öfke nöbetleri veya karşıt olma–karşı gelme belirtileri günlük yaşamı kilitliyorsa ÇRS değerlendirmesi alın.",
      doiIds: ["daley2014", "daley2018", "marquetdoleac2024", "breaux2026"]
    },
    {
      id: "sessiz",
      yas: "10-13",
      yasEtiket: "7–18 yaş",
      alan: "duygu",
      alanEtiket: "Kızlar & Sessiz DEHB · Ek 2026",
      ek2026: true,
      simge: "🫧",
      baslik: "Sessiz dalgınlık ve ‘içsel yük’ (özellikle kızlarda)",
      ozet: "Okulda hiç sorun çıkarmıyor ama zihni dağılıyor, eve gelince yorgunluktan ağlıyor.",
      neden: "Dikkat eksikliği baskın görünümde dışarıdan taşkınlık yoktur; çocuk tüm gün hata yapmamak için kendini sıkar (maskeler) ve eve tükenecek düzeyde yorgun döner.",
      beyinNotu: "2026 kapsam derlemesi (Ryu 2026), kızlarda ve kadınlarda DEHB’nin sıklıkla içselleştirilmiş dalgınlık, mükemmeliyetçi kaygı ve özgüven kaybı arkasında gizlenip geç tanındığını gösterir.",
      adim: "Okuldan eve dönüşte ilk 30–45 dakikayı sorgusuz, ödevsiz ‘sessiz toparlanma süresi’ olarak koruyun.",
      kucuk: "‘Bugün okul nasıldı, ne ödev var?’ yerine yalnızca “Hoş geldin, biraz dinlenmek ister misin?” deyin.",
      baska: "‘Tembel değilim ama beynim çabuk yoruluyor’ diyebileceği yargısız bir dil kurun; büyük işleri görünür küçük kontrol listesine bölün.",
      cumle: "“Okulda kendini toparlamak için bütün gün çok emek verdiğini görüyorum. Önce biraz nefes al, sonra tek bir işe birlikte bakalım.”",
      iyiYarar: [
        "‘Büyük resim’ yerine 3 maddelik kısa yazılı kontrol listesi ve görsel hatırlatıcılar",
        "Eşlik eden kaygı, özgüven aşınması ve uyku yorgunluğunu erken fark etmek",
        "Öğretmene ‘sınıfta sessiz olması zorlanmadığı anlamına gelmiyor’ bilgisini nazikçe iletmek"
      ],
      artirir: [
        "‘Zekisin ama çalışsan yaparsın, potansiyelini harcıyorsun’ eleştirileri",
        "Sessiz ve uyumlu göründüğü için destek ihtiyacını ertelemek",
        "Akşam ağlamasını ‘fazla hassaslık’ diye geçiştirmek"
      ],
      soru: ["Okulda sessiz ama evde ağlıyor", "Sınavda bildiklerini süreden/dikkatten kaçırıyor"],
      yanit: [
        "Gün boyu kendini sıkmanın yarattığı duygusal boşalmadır; eve dönüşte baskısız dinlenme süresi ve akşam beklentilerini sadeleştirmek çok rahatlatır.",
        "Okuma hızı, çalışma belleği ve eşlik eden kaygı/disleksi açısından ÇRS değerlendirmesi ve sınıf içi uyarlama görüşmesi planlayın."
      ],
      uyari: "Sürekli yetersizlik duygusu, belirgin kaygı/depresif çökkünlük veya okuldan kopma varsa ‘sakin çocuk’ diyerek beklemeden ÇRS uzmanına başvurun.",
      okul: true,
      doiIds: ["ryu2026", "denis2026", "fu2026", "faraone2024"]
    }
  ],

  /* ─── Yaşa Göre DEHB Gelişim Şeridi (Ruhsal Gelişim Atlası 'Yaş' görünümünden esinle) ─── */
  yasDonemleri: [
    {
      id: "4-6",
      aralik: "4–6 yaş",
      ad: "Okul Öncesi",
      yogunluk: 58,
      ozet: "Motor hareketlilik, geçişlerde zorlanma ve dürtüsel tepkiler belirgindir; bu dönemde birinci basamak ilaç değil yapılandırılmış ebeveyn eğitimidir.",
      evde: [
        "Yönergeleri yarıda bırakma, tehlikeyi öngörmeden tırmanma/koşma ve hızlı duygusal taşma.",
        "Oyun veya ekrandan yemeğe/uykuya geçerken yoğun direnç."
      ],
      okulda: [
        "Kreş/anasınıfı halka zamanında oturmada zorlanma, sırasını bekleyememe.",
        "Masa başı etkinlikleri çabuk bırakıp başka oyuncağa geçme."
      ],
      akran: "Oyuncak paylaşma ve sıra bekleme anlarında dürtüsel itişme; niyet kötü olmasa da akran şikâyetleri başlayabilir.",
      kizIsaret: "Aşırı konuşkanlık, hayal dünyasına dalma veya küçük hayal kırıklıklarında yoğun ağlama olarak da görülebilir.",
      kirmiziBayrak: [
        "Kreşten/okuldan sürekli uzaklaştırma veya tehlikeli kaza riski",
        "Konuşma gecikmesi, göz teması/ortak dikkat azlığı (OSB/GDB ayırıcı tanısı!)",
        "Ciddi uyku bozukluğu ve ailenin tükenmişliği"
      ],
      beyin: {
        ozet: "Prefrontal inhibisyon devreleri henüz erken gelişim aşamasındadır; bu yaşta ‘dur’ freni dışsal yetişkin iskeleleriyle (görsel sıra, fiziksel yakınlık, anında geri bildirim) çalışır.",
        uyku: "Uyku ihtiyacı yüksektir (10–13 saat); yorgun okul öncesi çocukta dikkat dağınıklığı ve hiperaktivite iki kat artar."
      },
      kilavuz: "AAP Kılavuzu (Wolraich 2019): 4–5 yaşta ilk seçenek kanıta dayalı davranışsal ebeveyn eğitimi ve sınıf içi davranışsal desteklerdir. İlaç yalnızca davranışsal destek yetersiz kalır ve orta–ağır işlev kaybı sürerse uzman değerlendirmesiyle düşünülür.",
      altinUc: [
        "Tek seferde tek, kısa ve olumlu yönerge verin (‘Koşma’ yerine ‘Yürüyerek gel’).",
        "İstenen davranışı geciktirmeden, o saniye somutça övün.",
        "Resimli sabah/akşam rutini ve günde 10 dk çocuk liderliğinde özel oyun zamanı kurun."
      ],
      ilgiliDurumlar: ["sabah", "tasma", "okul", "kardes", "uyku"],
      doiIds: ["wolraich2019", "daley2014", "daley2018", "martin2019"]
    },
    {
      id: "7-9",
      aralik: "7–9 yaş",
      ad: "İlkokul Başlangıcı",
      yogunluk: 78,
      ozet: "Okuma-yazma ve sınıf kurallarıyla yürütücü işlev talebi aniden yükselir; ödev kavgası, eşya kaybetme ve eşlik eden öğrenme güçlükleri bu pencerede görünür olur.",
      evde: [
        "Sabah hazırlanma ve akşam ödev masasına oturma saatlerinin aile çatışmasına dönmesi.",
        "Kalemlik, hırka, ödev defteri unutma; çok basamaklı ev işlerini yarım bırakma."
      ],
      okulda: [
        "Tahtadan kopyalamada yavaşlık, dikkatsiz işlem hataları, parmak kaldırmadan konuşma.",
        "Okuma akıcılığında veya matematikte zorlanma (Özgül Öğrenme Güçlüğü mutlaka taranmalıdır!)."
      ],
      akran: "Oyun kurallarını değiştirmeye çalışma, yenilgiye tahammülsüzlük veya söz kesme nedeniyle kırgınlıklar.",
      kizIsaret: "Tahtaya bakarken dalıp gitme, yönergeleri kaçırıp sessizce arkadaşının defterine bakarak telafi etme.",
      kirmiziBayrak: [
        "1. ve 2. sınıf sonunda okuma akıcılığı/hecelemede belirgin geri kalma",
        "Sabah karın/baş ağrısıyla başlayan okul reddi",
        "‘Ben aptalım / yapamıyorum’ biçiminde erken özgüven çöküşü"
      ],
      beyin: {
        ozet: "Çalışma belleği ve sürdürülen dikkat ağları hızlı olgunlaşır ancak DEHB’de kortikal olgunlaşma ortalama 2–3 yıl geriden gelebilir; bu gecikme ‘çocuğun yaşına göre daha küçük adımlar’ gerektirir.",
        uyku: "Düzenli 9–11 saat uyku ve okul sonrası fiziksel hareket (Liu 2025) akşam yürütücü işlevini belirgin destekler."
      },
      kilavuz: "AAP Kılavuzu (Wolraich 2019) & Nourredine (2026): 6–11 yaşta çok bileşenli yaklaşım (bireyselleştirilmiş doz-etki dengesiyle ilaç tedavisi + ebeveyn eğitimi + sınıf içi davranışsal destek) en güçlü işlevsel kazanımı sağlar.",
      altinUc: [
        "Ödevde 10–15 dakikalık parçalar ve görünür zamanlayıcı kullanın.",
        "Öğretmenle dönem başında tek bir somut sınıf kolaylaştırıcısında anlaşın.",
        "Okuma/yazma zorluğu varsa ‘dikkatsizlik’ deyip geçmeden ÖÖB açısından ÇRS uzmanına bildirin."
      ],
      ilgiliDurumlar: ["sabah", "odev", "ogretmen", "okul", "kardes", "ilac"],
      doiIds: ["wolraich2019", "nourredine2026", "marquetdoleac2024", "liu2025", "fu2026"]
    },
    {
      id: "10-12",
      aralik: "10–12 yaş",
      ad: "Ortaokul Geçişi",
      yogunluk: 88,
      ozet: "Tek sınıf öğretmeninden çoklu branş öğretmenine geçiş, ders yükü ve sosyal karmaşıklık artar; dışsal hiperaktivite azalsa bile organizasyon ve içsel huzursuzluk belirginleşir.",
      evde: [
        "Proje ve sınavları son geceye bırakma (‘zaman körlüğü’), ekran kapatmada sert sürtüşmeler.",
        "Akşam saatlerinde yorgunlukla artan duygusal hassasiyet ve kardeş çekişmeleri."
      ],
      okulda: [
        "Farklı derslerin ödev ve materyallerini takip edememe, yazılı sınavda süreyi yetiştirememe.",
        "Sınıfta kıpırdanma azalabilir ama ‘dersten kopma’ ve not tutamama artar."
      ],
      akran: "Akran grupları karmaşıklaşır; ince sosyal imaları kaçırma veya dışlanma kırgınlığı derinleşebilir (Bussanich 2026).",
      kizIsaret: "Dersleri yüksek çabayla iyi tutup akşam evde ağlama, baş ağrısı ve mükemmeliyetçi kaygı geliştirme (Ryu 2026).",
      kirmiziBayrak: [
        "Ortaokula geçişte notlarda ani düşüş ve ders bırakma",
        "Akran zorbalığı, yalnızlaşma veya belirgin kaygı belirtileri",
        "Gece geç saatlere sarkan ekran ve uyku kaybı"
      ],
      beyin: {
        ozet: "Ortaokulda planlama, önceliklendirme ve uzun vadeli görev yönetimi (üst yürütücü işlevler) beklenir; ancak prefrontal–parietal ağlar henüz bu yükü desteksiz taşımaya hazır değildir.",
        uyku: "Ergenlik öncesi biyolojik saat kaymaya başlar; yatak odası dışı şarj kuralı bu yaşta oturtulursa lise çok daha rahat geçer."
      },
      kilavuz: "Evans (2018) & Wolraich (2019): Bu dönemde organizasyon becerisi eğitimi (çanta/ajanda/haftalık plan), öğretmen–rehberlik iş birliği ve gerekiyorsa düzenli tıbbi izlem birlikte yürütülür.",
      altinUc: [
        "Haftada bir Pazar akşamı 10 dakikalık ‘haftalık bakış’ rutini kurun.",
        "Ekran kurallarını kriz anında değil sakin saatte birlikte yazın.",
        "Akran kırgınlığında önce dinleyin, çözüm önermeden önce izin isteyin."
      ],
      ilgiliDurumlar: ["odev", "ekran", "arkadas", "ogretmen", "sessiz", "uyku", "ilac"],
      doiIds: ["evans2018", "bussanich2026", "ryu2026", "carter2026", "denis2026"]
    },
    {
      id: "13-15",
      aralik: "13–15 yaş",
      ad: "Erken Ergenlik & LGS",
      yogunluk: 94,
      ozet: "LGS sınav baskısı, kimlik arayışı ve akran onayı birleşir; ebeveynin ‘denetçi’ rolünden ‘danışman/ortak’ rolüne geçmesi ilişkiyi korur.",
      evde: [
        "‘Beni rahat bırak’ tepkisi, oda kapısının kapanması ve sürekli uyarıya karşı yoğun direnç.",
        "Gece geç uyuyup sabah kalkamama, telefon/sosyal medya başında zaman kaybı."
      ],
      okulda: [
        "Deneme sınavlarında süre yetiştirememe, dikkat hatasından soru kaçırma ve sınav kaygısı.",
        "Uzun projelerde başlama felci ve ‘nasıl olsa yapamayacağım’ kaçınması."
      ],
      akran: "Akran onayı çok kıymetlidir; dürtüsel risk alma veya sosyal medyada karşılaştırma kaynaklı özgüven dalgalanmaları görülebilir.",
      kizIsaret: "Sosyal maskeleme ve içsel tükenmişlik zirve yapabilir; yeme, uyku ve duygudurum belirtileri mutlaka gözlenmelidir.",
      kirmiziBayrak: [
        "Süreğen umutsuzluk, yoğun kaygı, kendine zarar verme sözleri veya izolasyon",
        "LGS sürecinde yoğun bedensel yakınmalar ve okula/denemeye gidememe",
        "Riskli madde/nikotin/oyun bağımlılığı sinyalleri"
      ],
      beyin: {
        ozet: "Ergen beyninde ödül ve duygu devreleri (ventral striatum/amigdala) çok hızlı güçlenirken prefrontal fren sistemi henüz gelişimini sürdürür; bu nedenle ergenler anlık ödüle ve eleştiriye çok duyarlıdır.",
        uyku: "Sirkadiyen faz gecikmesi fizyolojiktir (melatonin daha geç salınır); buna gece ekranı eklendiğinde kronik uyku borcu gelişir (Xian 2025; Carter 2026)."
      },
      kilavuz: "AAP Kılavuzu (Wolraich 2019): 12–18 yaşta tedavi ve ilaç planına gencin doğrudan onayı ve katılımı esastır; 8. sınıfta LGS sınav tedbiri gerekiyorsa güz döneminde ÇÖZGER/RAM/e-Okul kayıtları teyit edilmelidir.",
      altinUc: [
        "Konuşma için izin ve zaman seçimi verin; yan yana (yürüyüş/araba) iletişim kurun.",
        "Sınav planında haftalık gerçekçi hedefleri gençle birlikte belirleyin.",
        "Ebeveynin kendi kaygısını yönetmesi ergenin duygu taşmasını belirgin azaltır (Pham 2026)."
      ],
      ilgiliDurumlar: ["ergen", "ekran", "odev", "sessiz", "uyku", "ilac", "tasma"],
      doiIds: ["wolraich2019", "pham2026", "carter2026", "ryu2026", "xian2025"]
    },
    {
      id: "16-18",
      aralik: "16–18 yaş",
      ad: "Lise, YKS & Özerklik",
      yogunluk: 90,
      ozet: "YKS hazırlığı, öz-yönetim ve erişkinliğe geçiş dönemidir; dışsal ebeveyn kontrolünü yavaşça gencin kendi araçlarına (takvim, ilaç sorumluluğu, yardım isteme) devretme zamanıdır.",
      evde: [
        "Ders çalışma düzeni ve gelecek kaygısı etrafında ebeveyn–genç gerilimi.",
        "Gece çalışma–gündüz uyuma döngüsü, erteleme ve mükemmeliyetçi kilitlenme."
      ],
      okulda: [
        "Uzun deneme sınavlarında odak kopması, son dakikalarda basit dikkatsizlik hataları.",
        "Kendi başına kaynak planlama ve uzun süreli tekrar programını sürdürme güçlüğü."
      ],
      akran: "Derin arkadaşlıklar ve romantik ilişkilerde dürtüsellik, reddedilme hassasiyeti veya aşırı uyum çabası.",
      kizIsaret: "Akademik olarak yüksek performans gösterse bile içeride kronik tükenmişlik, kaygı ve depresif belirtiler birikebilir.",
      kirmiziBayrak: [
        "Depresif çökkünlük, intihar/kendine zarar verme düşüncesi (beklemeden 112 / ÇRS!)",
        "Sınav baskısıyla uyku/yeme çöküşü veya izinsiz ilaç/uyarıcı kullanımı",
        "Üniversiteye geçerken tıbbi takibin ve kendi kendine yönetimin tamamen kopması"
      ],
      beyin: {
        ozet: "Prefrontal olgunlaşma 20’li yaşların ortasına kadar sürer; bu yaşta genç artık dışsal takvim, odak blokları, uyku hijyeni ve gerektiğinde destek isteme becerilerini (‘öz-savunuculuk’) öğrenebilir.",
        uyku: "Sınav yılı gece sabahlama dikkat ve bellek konsolidasyonunu ağır biçimde bozar; düzenli uyku ekstra 2 saat soru çözmekten daha yüksek net korur."
      },
      kilavuz: "Faraone (2024) & Wolraich (2019): Lise sonunda erişkin bakıma düzenli geçiş planlanmalıdır. YKS’de resmi sınav tedbiri gerekiyorsa ÖSYM başvuru kılavuzu takviminden aylar önce geçerli sağlık kurulu raporu hazırlanmalı; üniversitede Engelli Öğrenci Birimi desteği bilinmelidir.",
      altinUc: [
        "Günlük mikro-denetim yerine haftalık 15 dk ‘neye ihtiyacın var?’ check-in’i yapın.",
        "İlaç takibi, randevu ve takvim sorumluluğunu kademeli olarak gence devredin.",
        "Değerini sınav netine değil çabasına ve ruh sağlığına bağladığınızı açıkça söyleyin."
      ],
      ilgiliDurumlar: ["ergen", "sessiz", "ekran", "uyku", "ilac", "tasma"],
      doiIds: ["faraone2024", "nourredine2026", "wolraich2019", "breaux2026", "carter2026"]
    }
  ],

  /* ─── 24 Saatlik Günlük Ritim & Sürtünme Çizelgesi ─── */
  gunlukRitim: [
    {
      saat: "07:00 – 08:15",
      ad: "Sabah Uyanış & Evden Çıkış",
      yuk: 5,
      yukEtiket: "Çok Yüksek Sürtünme",
      renk: "bad",
      tetikleyici: "Zaman baskısı, uykudan kopamama, ardışık giyinme/kahvaltı/çanta adımları.",
      onleyici: "Giysi ve çantayı akşamdan kapı yanına koyun; 4 adımlı görsel sabah sırası ve sabit 10 dk tampon süre bırakın.",
      anlikAdim: "Tek iş seçin (yalnızca ayakkabı); geç kalınan sabah öğretme değil sakin çıkış anıdır.",
      durumId: "sabah"
    },
    {
      saat: "08:30 – 12:30",
      ad: "Okul Sabah Dersleri",
      yuk: 3,
      yukEtiket: "Orta–Yüksek Yük",
      renk: "mid",
      tetikleyici: "Uzun sözlü anlatım, tahtadan hızlı not geçirme, teneffüsten derse dönüşte odaklanma.",
      onleyici: "Öğretmenle ön/sakin sıra, yazılı kısa yönerge ve teneffüs sonrası nazik başlama işareti üzerinde anlaşın.",
      anlikAdim: "Okuldan şikâyet gelirse tek gözlem + 1 haftalık tek düzenleme teklifiyle iş birliği kurun.",
      durumId: "ogretmen"
    },
    {
      saat: "12:30 – 15:00",
      ad: "Öğle Arası, Akran & Öğleden Sonra",
      yuk: 3,
      yukEtiket: "Sosyal & Enerji Dalgalanması",
      renk: "mid",
      tetikleyici: "Kalabalık teneffüs/kantin gürültüsü, oyun kuralları sürtüşmesi, iştahsızlık nedeniyle kan şekeri düşüşü.",
      onleyici: "Beslenme çantasına kolay yenen proteinli ara öğün koyun; sınıf içinde kısa hareket görevleri (kâğıt dağıtma) destekler.",
      anlikAdim: "Akran kırgınlığı yaşandıysa önce duyguyu dinleyin, hemen öğüt veya suçlama vermeyin.",
      durumId: "arkadas"
    },
    {
      saat: "15:00 – 16:30",
      ad: "Okul Sonrası Toparlanma (‘Düşük Pil’)",
      yuk: 4,
      yukEtiket: "Yüksek Yorgunluk / Maskeleme Boşalması",
      renk: "bad",
      tetikleyici: "Gün boyu kendini tutmanın yorgunluğu, açlık ve eve girer girmez ‘Ödevin ne?’ sorgusu.",
      onleyici: "Eve dönüşte ilk 30–45 dk sorgusuz yemek + hareket/sessiz dinlenme zamanı (ödevden önce egzersiz yürütücü işlevi güçlendirir; Liu 2025).",
      anlikAdim: "“Hoş geldin, önce bir şeyler yiyip biraz nefes al” diyerek akşamın tonunu koruyun.",
      durumId: "sessiz"
    },
    {
      saat: "16:30 – 18:30",
      ad: "Ödev & Ekran Geçişi",
      yuk: 5,
      yukEtiket: "Çok Yüksek Sürtünme",
      renk: "bad",
      tetikleyici: "‘Başlama duvarı’, uzun görevlerin gözde büyümesi ve ekrandan ödeve ani kopuş.",
      onleyici: "Masada yalnızca tek defter + 15 dk görünür zamanlayıcı + net bitişli 5 dk mola; ekran için 5 dk ön uyarı ve doğal durma noktası.",
      anlikAdim: "Hepsini değil yalnızca ilk 1 soruyu birlikte seçin; ekran kapatmada ortak kararlaştırılmış işareti kullanın.",
      durumId: "odev"
    },
    {
      saat: "18:30 – 20:30",
      ad: "Akşam Yemeği, Kardeşler & İlaç Etki Sonu",
      yuk: 4,
      yukEtiket: "Duygusal Taşma Penceresi",
      renk: "bad",
      tetikleyici: "İlaç etkisinin çekilmesi (rebound), akşam yorgunluğu, kardeş kavgası ve ev içi gürültü.",
      onleyici: "Akşam beklentilerini sadeleştirin; besleyici akşam yemeği, günde 10 dk birebir olumlu zaman ve önceden net oyun kuralları.",
      anlikAdim: "Ses yükseldiğinde sözü azaltın, güvenliği sağlayın; sakinleşince kısa onarım konuşması yapın.",
      durumId: "tasma"
    },
    {
      saat: "20:30 – 22:30",
      ad: "Ekransız Geçiş & Uyku",
      yuk: 4,
      yukEtiket: "Sirkadiyen Gecikme Riski",
      renk: "mid",
      tetikleyici: "Mavi ışık/telefon, yatakta hızlanan düşünceler ve ‘Bir şey daha söyleyeceğim’ uzamaları.",
      onleyici: "Yatmadan 45–60 dk önce cihazları oda dışına park edin; loş ışık + 3 sabit sakinleşme adımı + ‘düşünce kutusu’.",
      anlikAdim: "Yatakta baskı kurmadan ışığı kısın; 15 dk sonra hâlâ uyanıksa sakin, ekransız bir sesli hikâyeye geçin.",
      durumId: "uyku"
    }
  ],

  /* ─── 6 Dallanan Konuşma Provası (1. Prova özgün Danya Dotan, 2–6 Ek 2026) ─── */
  provalar: [
    {
      id: "prova-odev",
      ek2026: false,
      durumId: "odev",
      baslik: "1. Ödev başlamıyor (Özgün prova)",
      baglam: "Saat 17:30. Defter masada açık ama 20 dakikadır tek satır yazılmamış.",
      kim: "🧑‍🎓 Çocuk",
      replik: "“Yapmayacağım! Çok fazla.”",
      secenekler: [
        {
          soz: "“Tartışmayı bırak ve hemen başla.”",
          etiket: "Baskıyı artıran yanıt",
          karsi: "“Ne kadar zor olduğunu anlamıyorsun!”",
          yorum: "Gerginlik yükseldiğinde isteği küçültmeyi ve ilişkiyi onarmayı deneyin. Bu olası bir yanıttır, bir öngörü değildir.",
          sonraki: "Onarmak için bir cümle yeter: “Az önce sert konuştum. Yeniden deneyelim: yalnızca defteri açalım.” Ebeveynin geri adım atması otoriteyi zayıflatmaz. Çocuğa onarmanın nasıl yapıldığını gösterir."
        },
        {
          soz: "“Yalnızca defteri birlikte açsak olur mu?”",
          etiket: "Adımı küçülten yanıt",
          karsi: "“Tamam, ama yalnızca açacağım.”",
          yorum: "Küçük bir istek bir başlangıç noktası sunar. İş birliğini garanti etmez ama ‘başlama duvarını’ alçaltır.",
          sonraki: "Defter açıldıysa durun ve bunu görün: “Açtın, başladık.” Sonraki adımı ondan isteyin: “Hangi sorudan başlayalım?” Bugün tek soruyla bitse de başlangıç kurulmuştur."
        }
      ]
    },
    {
      id: "prova-ekran",
      ek2026: true,
      durumId: "ekran",
      baslik: "2. Ekran kapatma anı",
      baglam: "Akşam yemeği hazır; çocuk oyunun ortasında kulaklıkla ekrana kilitlenmiş.",
      kim: "🎮 Çocuk",
      replik: "“Dur! Sadece 5 dakika daha, şimdi çıkarsam puanım gidecek!”",
      secenekler: [
        {
          soz: "“Yeter artık, hep aynı hikâye!” (Cihazı elinden almak)",
          etiket: "Ani kesme yanıtı",
          karsi: "“Nefret ediyorum senden, hiçbir şeyi bitirmeme izin vermiyorsun!” (Bağırarak masaya gelmeyi reddediyor)",
          yorum: "Uyarı vermeden yüksek dopaminli bir etkinliği kesmek limbik öfke tepkisini tetikler; yemek saati tamamen krize döner.",
          sonraki: "Onarım cümlesi: “Elinden çekip almak doğru değildi, seni hazırlıksız yakaladım. Bir dahaki sefere 5 dakika önce gelip elini omzuna koyacağım; maç bitince kapatmak için anlaşalım mı?”"
        },
        {
          soz: "“Bu elin bitmesine kaç dakika var? Bittiğinde kapatıp masaya geliyorsun, anlaştık mı?”",
          etiket: "Doğal durma noktası yanıtı",
          karsi: "“Üç dakika falan... Tamam, bitince kapatıyorum.”",
          yorum: "Doğal durma noktası tanımak çocuğa kontrol hissi verir ve geçiş sürtüşmesini belirgin biçimde düşürür.",
          sonraki: "El bittiğinde yanında durup kısa bir köprü kurun: “Sözünde durdun, kapattın. Gel birlikte bardakları koyalım.” Sürekli uzuyorsa sakin bir saatte zamanlayıcı kuralını netleştirin."
        }
      ]
    },
    {
      id: "prova-sabah",
      ek2026: true,
      durumId: "sabah",
      baslik: "3. Sabah evden çıkış krizi",
      baglam: "Servise 6 dakika var. Çorapların biri yok, çocuk koridorda yere oturmuş ağlıyor.",
      kim: "🎒 Çocuk",
      replik: "“Bulamıyorum işte! Her şey ters gidiyor, okula gitmeyeceğim!”",
      secenekler: [
        {
          soz: "“Akşamdan yerine koysaydın! Her sabah seni beklemek zorunda mıyız?”",
          etiket: "Aceleyle eleştiren yanıt",
          karsi: "“Bağırma bana!” (Montunu yere fırlatıp odasına kapanıyor)",
          yorum: "Geç kalınan bir sabah ders verme anı değildir; eleştiri stresi artırır ve motor/planlama becerisini iyice kilitler.",
          sonraki: "Onarım cümlesi: “Ben de geç kalacağız diye gerildim ve sesimi yükselttim, özür dilerim. Şu an tek derdimiz çıkmak; yedek çorabı getireyim, önce sağ ayağını giyelim.”"
        },
        {
          soz: "“Şu an her şey üst üste geldi, çok zor. Çorabı ben getireyim, sen yalnızca ayakkabının tekini kapıya koy.”",
          etiket: "Yükü azaltan sakin yanıt",
          karsi: "“Tamam... ama yeşil çorabı getir.”",
          yorum: "Ebeveynin sakin tonu ve işi tek bir küçük parçaya indirmesi çocuğun sinir sistemini hızla normale çeker.",
          sonraki: "Kapıdan çıktıktan sonra hiçbir öğüt vermeden günü uğurlayın. Akşam sakin bir saatte ‘sabah çorap sepeti’ düzenini birlikte kurun."
        }
      ]
    },
    {
      id: "prova-ogretmen",
      ek2026: true,
      durumId: "ogretmen",
      baslik: "4. Öğretmenden gelen gergin mesaj",
      baglam: "Öğretmen mesaj attı: “Bugün yine dersin düzenini bozdu, defterini açmadı, artık baş edemiyorum.”",
      kim: "🏫 Öğretmen",
      replik: "“Sınıfta 30 kişi var, sürekli onunla ilgilenemiyorum.”",
      secenekler: [
        {
          soz: "“Siz de hiç anlayış göstermiyorsunuz, DEHB’li bir çocuğa böyle davranılmaz!”",
          etiket: "Savunmacı/suçlayıcı yanıt",
          karsi: "“Elimden geleni yapıyorum, önce evde disiplin sağlayın.” (İletişim kopuyor)",
          yorum: "Yorgun bir öğretmeni eleştirmek iki tarafı da savunmaya iter ve en çok çocuğun sınıf içi desteğine zarar verir.",
          sonraki: "Onarım cümlesi: “Kalabalık sınıfta işinizin ne kadar zor olduğunu biliyorum, az önce kaygıyla sert yazdım. Sizin yükünüzü azaltacak tek bir küçük iş birliği denemek istiyorum; 10 dakika görüşebilir miyiz?”"
        },
        {
          soz: "“Sizi yorduğunu duyduğuma üzüldüm, kalabalık sınıfta çok zor. Bu hafta yalnızca derse başlarken sırasına dokunmak gibi tek bir şey denesek, haftaya baksak olur mu?”",
          etiket: "İş birliği kuran yanıt",
          karsi: "“Aslında teneffüsten sonra odaklanması en zor an... Bunu bir hafta deneyebiliriz.”",
          yorum: "Öğretmenin zorluğunu kabul edip tek ve somut bir haftalık deneme önermek savunmayı indirir ve ortak çözüm alanı açar (Fu 2026).",
          sonraki: "Görüşme sonrası okul rehberlik servisiyle (PDR) de bilgi paylaşın; 1 hafta sonra ‘Nasıl gitti?’ diye kısa ve nazik bir geri bildirim mesajı atın."
        }
      ]
    },
    {
      id: "prova-ergen",
      ek2026: true,
      durumId: "ergen",
      baslik: "5. Ergenin kapıyı kapatması",
      baglam: "15 yaşındaki ergen deneme sınavı sonrası odasına kapandı; masada kitaplar dağınık.",
      kim: "🎧 Ergen",
      replik: "“Beni rahat bırak, hep notlarımı soruyorsun, zaten hiçbir şey yapamıyorum!”",
      secenekler: [
        {
          soz: "“Telefonu elinden bırakıp çalışsan yaparsın! Bu gidişle sınavı nasıl kazanacaksın?”",
          etiket: "Kaygıyla öğüt veren yanıt",
          karsi: "“İşte bu yüzden seninle konuşmuyorum!” (Kulaklığı takıp kapıyı kilitliyor)",
          yorum: "Utanç ve yetersizlik hissinin üstüne gelecek kaygısı eklemek ergeni tamamen kapatır.",
          sonraki: "Onarım cümlesi (kapıdan sakin bir sesle veya kısa mesajla): “Az önce kendi kaygımdan dolayı üstüne geldim, haklısın. Notunu konuşmak zorunda değiliz; çay getirdim, istediğin zaman buradayım.”"
        },
        {
          soz: "“Bugün seni gerçekten çok yormuş. Şimdi konuşmak zorunda değilsin; akşam istersen biraz yürüyelim mi, yoksa yalnız kalmak mı daha iyi?”",
          etiket: "Özerklik ve alan tanıyan yanıt",
          karsi: "“Şimdi değil... belki akşam yürüyebiliriz.”",
          yorum: "Zamanlamayı gence bırakmak savunma duvarını indirir; yan yana yürüyüşte konuşma olasılığı katlanır.",
          sonraki: "Yürüyüşte ilk 10 dakika sınavı hiç açmayın; konu kendiliğinden açıldığında ‘Bu süreçte benden ne yapmamı ya da ne yapmamamı istersin?’ diye sorun."
        }
      ]
    },
    {
      id: "prova-onarim",
      ek2026: true,
      durumId: "tasma",
      baslik: "6. Kriz sonrası onarım anı",
      baglam: "25 dakika önce büyük bir bağrışma yaşandı; ikiniz de sert sözler söylediniz. Şimdi ortam sessiz.",
      kim: "🌧️ Çocuk (sessiz, gözlerini kaçırıyor)",
      replik: "“Ben hep her şeyi mahvediyorum, kötü bir çocuğum.”",
      secenekler: [
        {
          soz: "“Evet ama sen de beni çok kızdırdın, bir daha yapmazsan kavga çıkmaz.”",
          etiket: "Suçluluğu pekiştiren yanıt",
          karsi: "Sessizce başını öne eğip içine kapanıyor.",
          yorum: "Kriz sonrası utanç yüklemek davranışı düzeltmez; aksine DEHB’li çocukta ‘ben bozuğum’ inancını ve bir sonraki taşma riskini büyütür.",
          sonraki: "Onarım cümlesi: “Kötü bir çocuk değilsin; ikimiz de çok gerildik. Benim bağırmam da doğru değildi. Bir dahaki sefere sinirimiz yükselince ‘mola işareti’ yapalım mı?”"
        },
        {
          soz: "“Kötü bir çocuk değilsin. Zor bir andı, ben de sesimi yükselttim ve üzgünüm. Şimdi güvendeyiz; bir dahaki sefere o an gelince ne yapalım?”",
          etiket: "Bağı onaran yanıt",
          karsi: "“Bana sarılır mısın? Bir dahaki sefere biraz odamda bekleyeyim.”",
          yorum: "Ebeveynin kendi payını sakin biçimde sahiplenmesi çocuğa utançsız sorumluluk almayı ve duygusal onarımı modellemenin en güçlü yoludur (Pham 2026; Lee 2022).",
          sonraki: "Kısa bir fiziksel yakınlık sonrası konuyu kapatın ve olağan akışa dönün; aynı olayı gece yatarken tekrar açmayın."
        }
      ]
    }
  ],

  /* ─── Anla Bölümü: 6 Bilimsel Başlık + 8 Doğru Bilinen Yanlış + 6 Eş Tanı ─── */
  anlaKonular: [
    {
      simge: "🧭",
      baslik: "Kanıt ne diyor: ebeveyn eğitimi neyi değiştirir?",
      govde: "Davranışsal ebeveyn eğitimi, DEHB’de önerilen ilaç dışı yaklaşımların başında gelir. 32 randomize çalışmayı birleştiren meta-analizde kör değerlendirmelerde ebeveynlik uygulamaları anlamlı düzeyde düzelmiş ve davranım sorunları azalmış; buna karşın DEHB’nin çekirdek dikkat/hiperaktivite belirtilerindeki azalma kör ölçümlerde gösterilememiştir (Daley ve ark. 2014). Güncel RKÇ derlemeleri (Marquet-Doléac 2024) ve farkındalık temelli ebeveynlik meta-analizleri (Lee 2022) ebeveyn stresinin ve ev içi çatışmanın belirgin azaldığını doğrular. Ebeveyn için anlamı açıktır: bu atlastaki adımlar evdeki sürtünmeyi azaltır ve günlük işleri yürütmeyi kolaylaştırır; çekirdek belirtiler için tek başına tıbbi değerlendirmenin yerine geçmez (Daley ve ark. 2018).",
      doiIds: ["daley2014", "daley2018", "marquetdoleac2024", "lee2022"]
    },
    {
      simge: "🧠",
      baslik: "DEHB beyni ve yürütücü işlev: ‘yapmıyor’ değil ‘o anda başlatamıyor’",
      govde: "Dünya DEHB Federasyonu uluslararası uzlaşı bildirisi (27 ülkeden 80 yazarın onayladığı 208 sonuç; Faraone 2021) ve 2024 Nature Reviews Disease Primers sentezine (Faraone 2024) göre DEHB, yüksek kalıtsallığa sahip, çoklu beyin ağlarını ilgilendiren bir nörogelişimsel durumdur. Başlayamamak, unutmak, zamanı kestirememek veya yerinde duramamak tembellik ya da kötü ebeveynlik sonucu değildir. Bu ayrım davranışı mazur göstermez; aksine ceza yerine hangi dışsal iskelenin (görsel sıra, küçük adım, kısa mola) işe yarayacağını gösterir.",
      doiIds: ["faraone2021", "faraone2024"]
    },
    {
      simge: "🩺",
      baslik: "Tedavi ve ilaç: yaşa göre kılavuz basamakları",
      govde: "Tedavi planını çocuğu değerlendiren hekim, aile ve (ergenlikte) gençle birlikte yapar. Amerikan Pediatri Akademisi kılavuzu (Wolraich 2019): 4–5 yaşta ilk seçenek davranışsal ebeveyn eğitimi ve sınıf içi düzenlemelerdir; ilaç yalnızca bunlar yetersiz kalır ve orta–ağır işlev kaybı sürerse düşünülür. 6–11 yaşta ilaç tedavisi ebeveyn eğitimi ve sınıf desteğiyle birlikte önerilir. 12–18 yaşta ilaç gencin onayıyla önerilir, davranışsal destekler teşvik edilir. 2026 Lancet Psychiatry doz-etki ağ meta-analizi (Nourredine 2026) yüksek doz yerine bireyselleştirilmiş etkinlik–yan etki dengesini vurgular. İlaca başlamak, dozu değiştirmek ya da kesmek için hekime danışmadan adım atmayın.",
      doiIds: ["wolraich2019", "nourredine2026", "faraone2024"]
    },
    {
      simge: "🏫",
      baslik: "Okulda ve sınıfta ne işe yarar?",
      govde: "Psikososyal tedavileri sınıflayan sistematik derleme (Evans 2018) ve 2025–2026 okul meta-analizleri (Bussanich 2026; Liu 2025; Fu 2026), sınıf içi davranış yönetimi, organizasyon becerisi eğitimi ve düzenli fiziksel egzersizin okul yürütücü işlevlerini desteklediğini gösterir. Uygulamadaki karşılığı sadedir: öğretmenle tek bir hedefte anlaşmak, günlük kısa geri bildirimle izlemek ve 1 hafta sonra birlikte gözden geçirmek. Türkiye’deki resmî RAM, BEP ve Destek Eğitim Odası yolları için Okul ve RAM sekmesine bakın.",
      doiIds: ["evans2018", "fu2026", "bussanich2026", "liu2025"]
    },
    {
      simge: "🧩",
      baslik: "Yanında başka bir şey olabilir mi? (Eş tanı kuralı)",
      govde: "DEHB nadiren tek başına bulunur: kaygı bozuklukları, özgül öğrenme güçlüğü (disleksi/diskalkuli), uyku düzensizliği, duygu düzenleme güçlüğü, OSB özellikleri veya tik bozuklukları sıkça eşlik eder (Wolraich 2019; Denis 2026; Xian 2025). Okul reddi, belirgin içe kapanma, okuma-yazma zorluğu veya yeni başlayan öfke patlamaları ‘DEHB’dendir’ denip geçilmemeli, çocuğu izleyen ÇRS uzmanıyla paylaşılmalıdır.",
      doiIds: ["wolraich2019", "denis2026", "xian2025", "breaux2026"]
    },
    {
      simge: "🚩",
      baslik: "Ne zaman beklemeden başvurmalı?",
      govde: "Kendine ya da başkasına zarar verme sözü/davranışı, haftalardır süren okula gitmeme, uyku/iştah/enerjide belirgin ve süren çöküş, istismar/ihmal/zorbalık kuşkusu veya ilaç kullanan çocukta yeni ve rahatsız edici bir belirti (çarpıntı, bayılma, ağır içe kapanma) varsa beklemeden bir Çocuk ve Ergen Ruh Sağlığı uzmanına başvurun. Acil can güvenliği tehlikesinde 112’yi arayın.",
      doiIds: ["wolraich2019", "faraone2024"]
    }
  ],

  yanilgilar: [
    {
      yanlis: "“İstediği oyuna saatlerce odaklanıyor; demek ki DEHB değil, canı istemiyor.”",
      dogru: "DEHB dikkat yokluğu değil dikkat düzenleme farklılığıdır. Yüksek merak ve anlık ödül sunan oyunlarda derin odaklanma (‘hiperodak’) görülürken düşük ödüllü ödevlerde başlatma freni zorlanır.",
      doiIds: ["faraone2024", "carter2026"]
    },
    {
      yanlis: "“Daha sert kural ve ceza uygularsak hemen düzelir.”",
      dogru: "Sert ve öngörülemez ceza ev içi çatışmayı, kaygıyı ve karşı gelmeyi artırır. Kanıta dayalı ebeveyn eğitiminde tutarlı, kısa, sakin sınırlar ve anında olumlu geri bildirim çok daha etkilidir.",
      doiIds: ["daley2014", "marquetdoleac2024"]
    },
    {
      yanlis: "“Kız çocukları sınıfta sessiz oturuyorsa DEHB olmaz.”",
      dogru: "Kız çocuklarında dikkat eksikliği baskın ve içselleştirilmiş görünüm çok sıktır; dışarıdan uyumlu görünürken içeride yoğun yorgunluk, kaygı ve özgüven kaybı birikebilir.",
      doiIds: ["ryu2026", "fu2026"]
    },
    {
      yanlis: "“DEHB ilaçları çocuğun kişiliğini değiştirir ya da bağımlılık yapar.”",
      dogru: "Hekim gözetiminde doğru dozda kullanılan DEHB ilaçları çocuğun kişiliğini silmez; aksine uluslararası veriler düzenli tedavi edilen gençlerde madde kötüye kullanımı ve kaza riskinin azaldığını gösterir.",
      doiIds: ["faraone2021", "nourredine2026"]
    },
    {
      yanlis: "“DEHB tanısı alırsa mutlaka ÇÖZGER ve RAM raporu çıkarmak gerekir.”",
      dogru: "Hayır. Türkiye’de DEHB tanısı tek başına özel eğitim raporu zorunluluğu getirmez. Çoğu çocukta ÇRS poliklinik izlemi ve okul rehberlik servisiyle basit sınıf düzenlemeleri yeterlidir.",
      doiIds: ["wolraich2019"]
    },
    {
      yanlis: "“Uyku sorunu sadece inatçılıktır; erken yatırırsak uyur.”",
      dogru: "DEHB’li çocuklarda sirkadiyen ritim gecikmesi ve uykuya dalma güçlüğü biyolojik olarak sıktır; yatakta baskı yerine ekransız geçiş, sabah gün ışığı ve yapılandırılmış uyku rutini işe yarar.",
      doiIds: ["xian2025", "malkani2026", "hornsey2026"]
    },
    {
      yanlis: "“Evde çok hareketli ama öğretmen ‘sınıfta iyi’ diyor; demek ki sorun bende.”",
      dogru: "Anne-baba ve öğretmen puanlamaları arasındaki uyum doğası gereği orta düzeydedir; bazı çocuklar okulda kendini tutup eve gelince yorgunlukla boşalır. İki ortam birlikte değerlendirilmelidir.",
      doiIds: ["fu2026"]
    },
    {
      yanlis: "“Spor ve hareket ödevden zaman çalar.”",
      dogru: "2025 meta-analizi, düzenli fiziksel egzersizin okul çağındaki DEHB’li çocuklarda yürütücü işlevleri (inhibisyon, çalışma belleği, bilişsel esneklik) anlamlı biçimde güçlendirdiğini gösterir.",
      doiIds: ["liu2025"]
    }
  ],

  esTanilar: [
    {
      ad: "Özgül Öğrenme Güçlüğü (Disleksi / Diskalkuli)",
      ipucu: "Ödev kavgasının arkasında ‘dikkatsizlik’ değil yavaş okuma, hece atlama veya basamak/çarpım karıştırma yatıyor olabilir.",
      neYapmali: "Okuma-yazma ve temel matematik akıcılığını öğretmenle kontrol edip ÇRS uzmanına bildirin; gerekirse RAM/BEP ile sınav uyarlaması planlanır."
    },
    {
      ad: "Kaygı Bozuklukları & Okul Reddi",
      ipucu: "Sabah karın/baş ağrısı, hata yapma korkusuyla ödeve hiç başlamama veya sınıfta söz almaktan kaçınma.",
      neYapmali: "DEHB ile kaygı birlikte olduğunda sert baskı iki sorunu da büyütür (Denis 2026); sakin güvence + kademeli maruz bırakma için ÇRS desteği alın."
    },
    {
      ad: "Uyku Düzensizliği & Sirkadiyen Gecikme",
      ipucu: "Yatakta 45+ dk dönme, sabah uyanamama ve gündüz sinirlilik/dalma.",
      neYapmali: "Önce davranışsal uyku hijyeni (ekransız 45 dk, sabit uyanma saati) uygulanır; sürerse ilaç zamanlaması ve uyku hekimle gözden geçirilir (Xian 2025)."
    },
    {
      ad: "Duygu Düzenleme Güçlüğü & Karşıt Olma",
      ipucu: "Küçük hayal kırıklıklarında orantısız öfke patlaması, kurallara sürekli sert itiraz ve uzun süre sakinleşememe.",
      neYapmali: "Kriz anında sözü azaltın, sakin anda onarın; davranışsal ebeveyn eğitimi ve duygu düzenleme desteği (Breaux 2026) evdeki gerilimi belirgin azaltır."
    },
    {
      ad: "Otizm Spektrum (OSB) & Duyusal Hassasiyet",
      ipucu: "Gürültü, ışık, giysi etiketi rahatsızlığı, mecazları anlamada zorluk, katı rutin ihtiyacı.",
      neYapmali: "DEHB ve OSB sıklıkla örtüşür; duyusal ortamı sadeleştirmek (kulaklık, sessiz mola) iki profilde de büyük rahatlama sağlar."
    },
    {
      ad: "Tik Bozuklukları",
      ipucu: "İstemsiz göz kırpma, omuz silkme, boğaz temizleme sesleri (stresle ve yorgunlukla dalgalanır).",
      neYapmali: "Tikleri uyarıp ‘Yapma’ demeyin; sakin biçimde görmezden gelin ve eşlik eden tikleri mutlaka ÇRS hekiminizle paylaşın."
    }
  ],

  /* ─── Türkiye Okul, ÇÖZGER, RAM & BEP Rehberi ─── */
  okulSenaryolari: [
    {
      id: "sadece-sinif",
      etiket: "Akademik iyi · Sınıfta zorlanıyor",
      baslik: "DEHB var ama dersleri anlıyor; yalnızca sınıfta odaklanma/başlama zor",
      ozet: "En sık görülen tablo: çoğu çocukta ÇÖZGER veya RAM raporu çıkarmak GEREKMEZ.",
      adimlar: [
        "ÇRS poliklinik takibinizi sürdürün; öğretmen görüşme kartına 1 güçlü yan + 1 somut sınıf içi istek yazın.",
        "Sınıf öğretmeni ve okul rehberlik servisiyle 10–15 dakikalık çözüm odaklı görüşme yapın.",
        "Ön/sakin sıra, yazılı kısa yönerge, ödev parçalama veya kısa hareket görevi gibi maliyetsiz 1–2 düzenlemeyi 1 hafta deneyin.",
        "1–2 hafta sonra kısa geri bildirimle işe yarayanı koruyun, işlemeyeni birlikte revize edin."
      ],
      gerekli: "Resmî kurul raporu şart değildir; hekim takibi + okul rehberlik servisi iş birliği çoğu kez yeterlidir.",
      uyari: "Öğretmenle iş birliği kurulmasına karşın akademik düşüş derinleşiyorsa altta yatan öğrenme güçlüğü yönünden ÇRS ve RAM değerlendirmesi gündeme alınır."
    },
    {
      id: "eslik-oob",
      etiket: "Okuma / Yazma / Matematik güçlüğü de var",
      baslik: "DEHB’ye ek olarak belirgin okuma, yazma veya matematik zorluğu (ÖÖB)",
      ozet: "Okuma akıcılığı, yazım veya aritmetikte belirgin geri kalma varsa resmî RAM + BEP + Destek Eğitim Odası hakkı devreye girer.",
      adimlar: [
        "Öğretmenden çocuğun okuma/yazma/matematik performansına dair kısa yazılı gözlem alın ve ÇRS polikliniğine başvurun (görme/işitme taramasını unutmayın).",
        "Özel eğitim ve rehabilitasyon desteği gerekiyorsa yetkili hastane kurulunca ÇÖZGER değerlendirmesi yapılır.",
        "İkamet edilen ilçedeki MEB Rehberlik ve Araştırma Merkezi’ne (RAM) başvurulur (Özel Eğitim Hizmetleri Yönetmeliği Madde 7–8).",
        "Okulda BEP Geliştirme Birimi (veli doğal üyedir — Madde 5 & 22) ile BEP ve haftalık ücretsiz Destek Eğitim Odası planlanır."
      ],
      gerekli: "Destek eğitim odası, özel eğitim desteği ve resmî sınav uyarlamaları için ÇÖZGER + MEB RAM + Okul BEP gerekir.",
      uyari: "BEP çocuğun diplomasını düşürmez; aksine potansiyelini engel olmadan gösterebilmesi için yasal uyarlama hakkıdır."
    },
    {
      id: "okul-reddi",
      etiket: "Okula gitmek istemiyor / Zorbalık",
      baslik: "Sabah karın ağrısı, yoğun okul kaçınması veya akran zorbalığı şüphesi",
      ozet: "Okul reddi uzadıkça okula dönüş zorlaşır; ilk 1–2 haftada okul ve ÇRS eş zamanlı harekete geçmelidir.",
      adimlar: [
        "Sakin bir saatte okul gününün hangi bölümünün zorlaştığını (ayrılma, ders, teneffüs, belirli bir akran) yargısız dinleyin.",
        "Okul rehberlik servisi ve idareyle hemen görüşerek okul içi güvenliği, akran ilişkilerini ve sınıf içi yükü inceleyin.",
        "Eşlik eden kaygı, depresif belirti veya maskelenen öğrenme güçlüğü yönünden ÇRS polikliniğinden randevu alın (MHRS 182).",
        "Okula dönüşü küçük, öngörülebilir basamaklarla (kısa vedalaşma rutini, okulda güvenli yetişkin noktası) planlayın."
      ],
      gerekli: "İlk adım resmî rapor değil; okul rehberlik servisi + ÇRS uzmanı koordinasyonu ve güvenli kademeli dönüş planıdır.",
      uyari: "Zorbalık, fiziksel tehdit veya ihmal/istismar şüphesi varsa okul idaresine yazılı bildirim yapın; acil destek için ALO 183’ü arayın."
    },
    {
      id: "lgs-yks",
      etiket: "Ortaokul / Lise · LGS & YKS",
      baslik: "LGS veya YKS sürecinde süre yetiştirememe ve sınav tedbirleri",
      ozet: "Merkezi sınavlarda ek süre, ayrı salon veya büyük punto tedbiri için başvuru takviminden aylar önce hazırlık şarttır.",
      adimlar: [
        "Sınav yılından en az 6–12 ay önce (ör. 8. sınıf güz dönemi veya 11. sınıf sonu) ÇRS hekiminizle sınav uyarlama ihtiyacını görüşün.",
        "Gerekli görülürse geçerli Sağlık Kurulu Raporu (18 yaş altı ÇÖZGER / 18+ Engelli Raporu) ve MEB RAM/e-Okul kayıtlarını güncelleyin.",
        "İlgili yılın MEB (LGS) veya ÖSYM (YKS) başvuru kılavuzundaki ‘Sınav Tedbir Hizmeti / Engelli Aday’ son tarihlerini okul rehberliğiyle teyit edin.",
        "Üniversiteye geçişte her fakültede yer alan Engelli Öğrenci Birimi üzerinden ders ve sınav erişilebilirliğini sürdürün."
      ],
      gerekli: "Merkezi sınav tedbirleri için güncel yılın MEB/ÖSYM kılavuz koşullarına uygun geçerli Sağlık Kurulu Raporu ve RAM/okul kayıtları gerekir.",
      uyari: "Sınav başvuru dönemi kapandıktan sonra son haftalarda ek süre/ayrı salon tanımlanamaz; erken planlama kritiktir."
    }
  ],

  okulBelgeler: [
    {
      rozet: "Sağlık Bakanlığı · Tıbbi Kurul",
      baslik: "ÇÖZGER (Özel Gereksinim Raporu)",
      kim: "Yetkili devlet, şehir veya üniversite hastanelerinin Çocuk Özel Gereksinim Sağlık Kurulu (RG 30692, 2019).",
      neSaglar: "Engellilik yüzdesi değil 7 gereksinim düzeyinden birini tanımlar. Özel eğitim/rehabilitasyon ve RAM desteğinin tıbbi dayanağıdır.",
      not: "DEHB tanısı tek başına ÇÖZGER zorunlu kılmaz. 18 yaş altı çocukluk dönemine özgüdür, süreli raporlar süre dolunca otomatik biter; KVKK kapsamında gizlidir."
    },
    {
      rozet: "MEB · İlçe Merkezi",
      baslik: "MEB RAM Eğitsel Değerlendirme",
      kim: "İkamet edilen ilçedeki Rehberlik ve Araştırma Merkezi (Özel Eğitim Hizmetleri Yönetmeliği, RG 30471, Madde 7–8).",
      neSaglar: "İlk başvuruyu veli, okul yönetimi ya da 18+ bireyin kendisi yapabilir; değerlendirmede veli görüşü alınır. Kaynaştırma, BEP ve özel eğitim desteğini belirler.",
      not: "DEHB tanısı tek başına belirli bir eğitim hizmetini kendiliğinden getirmez; karar RAM’daki eğitsel performans değerlendirmesiyle verilir."
    },
    {
      rozet: "Okul İçi · Ortak Plan",
      baslik: "BEP & Destek Eğitim Odası",
      kim: "Okul BEP Geliştirme Birimi: okul yöneticisi, rehber öğretmen, sınıf/branş öğretmeni ve VELİ (Madde 4, 5, 20, 22).",
      neSaglar: "Yıllık hedefler, sınıf/sınav ortam uyarlamaları ve öğrencinin kendi okulunda ücretsiz birebir Destek Eğitim Odası saatlerini düzenler.",
      not: "Veli BEP toplantısına katılma ve programın bir örneğini isteme hakkına sahiptir (Madde 5). BEP diplomayı geçersiz kılmaz veya düşürmez."
    }
  ],

  sinifUyarlamalari: [
    "Öğretmene yakın, kapı ve pencere gürültüsünden uzak sakin sırada oturtma",
    "Çok basamaklı sözlü yönergeleri en fazla 2–3 kısa madde hâlinde tahtaya yazma",
    "Teneffüs dönüşü ilk 2 dakikada nazik, özel bir başlama işareti (sıraya hafif dokunuş)",
    "Uzun çalışma kâğıtlarını iki yarım sayfaya bölerek ‘başlama duvarını’ alçaltma",
    "Ders içinde yapılandırılmış kısa hareket görevi (kâğıt dağıtma, tahta silme, evrak götürme)",
    "Tahta notlarını hızlı geçiremiyorsa hazır özet veya fotoğraf paylaşımı",
    "Görsel zamanlayıcı ve sınav ortasında kalan süreyi sessizce hatırlatma",
    "Sınıf önünde küçük düşürücü uyarı yerine birebir, sakin ve kısa geri bildirim",
    "Yazım estetiği yerine akademik düşünce ve içeriği değerlendirme",
    "Büyük projeleri haftalık 3 ara kontrol tarihine bölme",
    "Haftalık tek bir olumlu hedefi izleyip küçük ilerlemeyi anında fark etme",
    "BEP/RAM kaydı varsa sınavda ek süre, sade punto veya ayrı sessiz ortam sağlama"
  ],

  /* ─── 22 PubMed-Doğrulanmış Bilimsel Kaynak (tamamı <= 11 Aralık 2026) ─── */
  kaynaklar: [
    {
      id: "carter2026",
      yil: 2026,
      tema: "ekran_ergen",
      temaAd: "Ekran & Ergenlik",
      tur: "Meta-Analiz · GRADE",
      yazar: "Carter B, Khambhayta A, Passaretta F, ve ark.",
      baslik: "Problematic Smartphone and Social Media Use Associated Mental Health Outcomes in Children and Young People With ADHD or ASD: A Systematic Review, Meta-Analysis and GRADE",
      dergi: "Acta Paediatr. 2026",
      pmid: "43147842",
      doi: "10.1111/apa.70826",
      ozet: "DEHB veya OSB’li gençlerde sorunlu akıllı telefon ve sosyal medya kullanımı uyku bozukluğu, kaygı ve duygusal sıkıntılarla güçlü biçimde ilişkilidir; ani yasak yerine önceden kararlaştırılmış, yatak odası dışı cihaz sınırları koruyucudur."
    },
    {
      id: "steinberg2026",
      yil: 2026,
      tema: "ekran_ergen",
      temaAd: "Ekran & Ergenlik",
      tur: "Meta-Analiz",
      yazar: "Steinberg JS, Sun J, Venturo-Conerly KE, ve ark.",
      baslik: "Effectiveness of Digital Interventions for Youth Anxiety, Depression, ADHD, and Misconduct: A Systematic Review and Meta-Analysis",
      dergi: "Child Psychiatry Hum Dev. 2026",
      pmid: "43043598",
      doi: "10.1007/s10578-026-02105-4",
      ozet: "Yapılandırılmış dijital destek araçları gençlerde kaygı ve DEHB becerilerine erişimi artırabilir; ancak tek başına ebeveyn–çocuk ilişkisinin ve yüz yüze klinik değerlendirmenin yerini almaz."
    },
    {
      id: "nourredine2026",
      yil: 2026,
      tema: "kilavuz",
      temaAd: "Kılavuz & Tedavi",
      tur: "Ağ Meta-Analizi",
      yazar: "Nourredine M, Jurek L, Hamza T, Cipriani A, ve ark.",
      baslik: "Pharmacological interventions for ADHD: a systematic review and dose-effect network meta-analysis",
      dergi: "Lancet Psychiatry. 2026;13(6):485–495",
      pmid: "42134365",
      doi: "10.1016/S2215-0366(26)00091-X",
      ozet: "DEHB ilaçlarında etkinlik belirli doz aralıklarında platoya ulaşır; ‘daha yüksek doz daha iyidir’ yaklaşımı yerine hekim kontrolünde bireyselleştirilmiş etkinlik–yan etki dengesi esastır."
    },
    {
      id: "fu2026",
      yil: 2026,
      tema: "okul",
      temaAd: "Okul & Öğretmen",
      tur: "Meta-Analiz",
      yazar: "Fu QQ, Chen DH, Shen ZP, ve ark.",
      baslik: "Parent-teacher agreement on ADHD symptom ratings: a systematic review and meta-analysis",
      dergi: "Front Psychiatry. 2026;17:1770305",
      pmid: "42865956",
      doi: "10.3389/fpsyt.2026.1770305",
      ozet: "Ebeveyn ve öğretmen değerlendirmeleri arasındaki uyum doğal olarak düşük–ortadır; ev ve okul talepleri farklı olduğundan sağlıklı tanı ve takip için iki kaynaktan ayrı bilgi alınmalıdır."
    },
    {
      id: "bussanich2026",
      yil: 2026,
      tema: "okul",
      temaAd: "Okul & Öğretmen",
      tur: "Meta-Analiz",
      yazar: "Bussanich G, Harrison JR, Peltier C, ve ark.",
      baslik: "School-Based Social Skills Interventions for Youth With ADHD: A Systematic Review and Meta-Analysis",
      dergi: "J Atten Disord. 2026;30(4):427–448",
      pmid: "40905635",
      doi: "10.1177/10870547251364578",
      ozet: "Okul ortamında ve gerçek akran etkileşimleri içinde verilen sosyal beceri destekleri, soyut derslerden daha iyi biçimde arkadaşlık ilişkilerine aktarılır."
    },
    {
      id: "ryu2026",
      yil: 2026,
      tema: "ekran_ergen",
      temaAd: "Ekran & Ergenlik",
      tur: "Kapsam Derlemesi",
      yazar: "Ryu S, Kim S, Zylowska L, Seo J.",
      baslik: "Mapping the Landscape of ADHD Research in Girls and Women: A Scoping Review and Network Analysis",
      dergi: "J Atten Disord. 2026",
      pmid: "42478540",
      doi: "10.1177/10870547261468155",
      ozet: "Kız çocukları ve kadınlarda DEHB daha çok sessiz dalgınlık, içsel huzursuzluk ve eşlik eden kaygı/depresyonla seyrettiği için hiperaktif erkek kalıbına uymadığında yıllarca gecikmeli tanınabilir."
    },
    {
      id: "pham2026",
      yil: 2026,
      tema: "ebeveyn",
      temaAd: "Ebeveynlik & Stres",
      tur: "Klinik Kohort",
      yazar: "Pham SN, Breaux R, Langberg JM, Becker SP.",
      baslik: "Parent Profiles as Predictors of Emotion Dysregulation in Adolescence: Comparing Youth With and Without ADHD",
      dergi: "J Clin Child Adolesc Psychol. 2026;55(5):827–843",
      pmid: "42314032",
      doi: "10.1080/15374416.2026.2687065",
      ozet: "DEHB’li ergenlerin duygu taşmalarında ebeveynin kendi duygusal tepkilerini yatıştırabilmesi ve onarım kurabilmesi güçlü bir koruyucu etkendir."
    },
    {
      id: "breaux2026",
      yil: 2026,
      tema: "duygu_uyku",
      temaAd: "Uyku & Duygu",
      tur: "Derleme",
      yazar: "Breaux R, Majusiak C, Cash AR, ve ark.",
      baslik: "Review of Emotion Regulation Psychosocial Interventions for Children and Adolescents with ADHD",
      dergi: "Brain Sci. 2026;16(6):560",
      pmid: "42352569",
      doi: "10.3390/brainsci16060560",
      ozet: "DEHB’de duygu düzenleme becerilerini ve ebeveyn–çocuk ortak regülasyonunu hedefleyen psikososyal müdahaleler öfke patlamalarını ve ev içi çatışmayı azaltır."
    },
    {
      id: "malkani2026",
      yil: 2026,
      tema: "duygu_uyku",
      temaAd: "Uyku & Duygu",
      tur: "RKÇ",
      yazar: "Malkani MK, Sheridan AMC, Crichton AJ, ve ark.",
      baslik: "Does Delivery Mode Matter? A Randomised Controlled Trial of the Sleeping Sound Intervention: Predicting Sleep Outcomes in Children With ADHD",
      dergi: "J Atten Disord. 2026;30(7):835–856",
      pmid: "41292355",
      doi: "10.1177/10870547251393071",
      ozet: "Sleeping Sound RKÇ’si, DEHB’li çocuklarda yapılandırılmış kısa davranışsal uyku müdahalesinin hem yüz yüze hem çevrimiçi olarak uyku sorunlarını anlamlı biçimde azalttığını gösterir."
    },
    {
      id: "hornsey2026",
      yil: 2026,
      tema: "duygu_uyku",
      temaAd: "Uyku & Duygu",
      tur: "Nitel Çalışma",
      yazar: "Hornsey SJ, Rowsell A, Hill CM, ve ark.",
      baslik: "Parent and carer perspectives on behavioural sleep management strategies for children with ADHD",
      dergi: "Sleep Med. 2026;147:109138",
      pmid: "42470898",
      doi: "10.1016/j.sleep.2026.109138",
      ozet: "Ebeveyn deneyimlerine göre tek tip katı uyku listeleri değil, çocuğun duyusal tercihine ve aile temposuna uyarlanan küçük, sürdürülebilir akşam rutinleri gerçek yaşamda tutunur."
    },
    {
      id: "denis2026",
      yil: 2026,
      tema: "ebeveyn",
      temaAd: "Ebeveynlik & Stres",
      tur: "Meta-Analiz",
      yazar: "Denis I, Côté L, Turcotte S, ve ark.",
      baslik: "Parenting Practices in Families of Children With Comorbid ADHD and Anxiety Disorders: A Systematic Review and Meta-Analysis",
      dergi: "Child Care Health Dev. 2026;52(1):e70219",
      pmid: "41405384",
      doi: "10.1111/cch.70219",
      ozet: "DEHB ve kaygı birlikte bulunduğunda ebeveynler sıkça aşırı kontrol ile aşırı kaçınmaya destek arasında sıkışır; sıcak ama net, kademeli cesaretlendirici yaklaşım en koruyucu dengedir."
    },
    {
      id: "xian2025",
      yil: 2025,
      tema: "duygu_uyku",
      temaAd: "Uyku & Duygu",
      tur: "Meta-Analiz",
      yazar: "Xian P, Sheng X, Liu S, ve ark.",
      baslik: "Sleep dysregulation in ADHD children: a systematic review and meta-analysis",
      dergi: "Psychol Med. 2025;55:e321",
      pmid: "41147210",
      doi: "10.1017/S0033291725102158",
      ozet: "DEHB’li çocuklarda uykuya dalma gecikmesi, gece uyanmaları ve gündüz uykululuğu belirgin biçimde yüksektir; uyku değerlendirmesi her DEHB takibinin ayrılmaz parçası olmalıdır."
    },
    {
      id: "liu2025",
      yil: 2025,
      tema: "okul",
      temaAd: "Okul & Öğretmen",
      tur: "Meta-Analiz",
      yazar: "Liu R, Wen Z, Han D, Wang J.",
      baslik: "Effects of exercise interventions on executive function in school-aged children with ADHD: a systematic review and meta-analysis",
      dergi: "BMC Public Health. 2025;25(1):3265",
      pmid: "41034843",
      doi: "10.1186/s12889-025-24335-2",
      ozet: "Düzenli fiziksel egzersiz, okul çağındaki DEHB’li çocuklarda inhibisyon, çalışma belleği ve bilişsel esnekliği anlamlı ölçüde iyileştirir; ödev öncesi kısa hareket arası öğrenmeyi hızlandırır."
    },
    {
      id: "faraone2024",
      yil: 2024,
      tema: "kilavuz",
      temaAd: "Kılavuz & Tedavi",
      tur: "Uluslararası Primer",
      yazar: "Faraone SV, Bellgrove MA, Brikell I, Cortese S, ve ark.",
      baslik: "Attention-deficit/hyperactivity disorder",
      dergi: "Nat Rev Dis Primers. 2024;10(1):11",
      pmid: "38388701",
      doi: "10.1038/s41572-024-00495-0",
      ozet: "DEHB yaşam boyu değişebilen, genetik ve çevresel etkenlerle şekillenen bir nörogelişimsel durumdur; kanıta dayalı tıbbi tedavi, ebeveyn eğitimi ve okul uyarlamalarının birleşimi en yüksek yaşam kalitesini sağlar."
    },
    {
      id: "marquetdoleac2024",
      yil: 2024,
      tema: "ebeveyn",
      temaAd: "Ebeveynlik & Stres",
      tur: "Sistematik Derleme",
      yazar: "Marquet-Doléac J, Biotteau M, Chaix Y.",
      baslik: "Behavioral Parent Training for School-Aged Children With ADHD: A Systematic Review of Randomized Control Trials",
      dergi: "J Atten Disord. 2024;28(3):377–393",
      pmid: "38083879",
      doi: "10.1177/10870547231211595",
      ozet: "Okul çağındaki DEHB’li çocuklarda davranışsal ebeveyn eğitimi RKÇ’leri ebeveynlik güvenini artırır, ev içi çatışmayı ve ikincil davranım güçlüklerini azaltır."
    },
    {
      id: "lee2022",
      yil: 2022,
      tema: "ebeveyn",
      temaAd: "Ebeveynlik & Stres",
      tur: "Meta-Analiz",
      yazar: "Lee CSC, Ng KH, Chan PCK.",
      baslik: "Effectiveness of mindfulness parent training on parenting stress and children's ADHD-related behaviors: A systematic review and meta-analysis",
      dergi: "Hong Kong J Occup Ther. 2022;35(1):3–24",
      pmid: "35847187",
      doi: "10.1177/15691861211073826",
      ozet: "Ebeveynin kendi stresini ve ani tepkiselliğini azaltmaya yönelik farkındalık temelli ebeveyn eğitimi hem ebeveyn tükenmişliğini hafifletir hem de çocuğun davranışlarını olumlu etkiler."
    },
    {
      id: "faraone2021",
      yil: 2021,
      tema: "kilavuz",
      temaAd: "Kılavuz & Tedavi",
      tur: "Uluslararası Uzlaşı",
      yazar: "Faraone SV, Banaschewski T, Coghill D, ve ark.",
      baslik: "The World Federation of ADHD International Consensus Statement: 208 Evidence-based conclusions about the disorder",
      dergi: "Neurosci Biobehav Rev. 2021;128:789–818",
      pmid: "33549739",
      doi: "10.1016/j.neubiorev.2021.01.022",
      ozet: "27 ülkeden 80 araştırmacının onayladığı 208 kanıta dayalı sonuç, DEHB hakkındaki damgalayıcı mitleri çürütür ve erken, kanıta dayalı bakımın yaşam boyu koruyucu değerini ortaya koyar."
    },
    {
      id: "wolraich2019",
      yil: 2019,
      tema: "kilavuz",
      temaAd: "Kılavuz & Tedavi",
      tur: "Uluslararası Kılavuz",
      yazar: "Wolraich ML, Hagan JF, Allan C, ve ark.",
      baslik: "Clinical Practice Guideline for the Diagnosis, Evaluation, and Treatment of Attention-Deficit/Hyperactivity Disorder in Children and Adolescents",
      dergi: "Pediatrics. 2019;144(4):e20192528",
      pmid: "31570648",
      doi: "10.1542/peds.2019-2528",
      ozet: "Amerikan Pediatri Akademisi kılavuzu: 4–5 yaşta birinci basamak ebeveyn eğitimi, 6–11 yaşta ilaç + ebeveyn/okul desteği, 12–18 yaşta gencin onayıyla ilaç + davranışsal destek ve eş tanı taraması önerir."
    },
    {
      id: "martin2019",
      yil: 2019,
      tema: "duygu_uyku",
      temaAd: "Uyku & Duygu",
      tur: "Sistematik Derleme",
      yazar: "Martin CA, Papadopoulos N, Chellew T, ve ark.",
      baslik: "Associations between parenting stress, parent mental health and child sleep problems for children with ADHD and ASD: Systematic review",
      dergi: "Res Dev Disabil. 2019;93:103463",
      pmid: "31446370",
      doi: "10.1016/j.ridd.2019.103463",
      ozet: "Çocuğun uyku güçlüğü ile ebeveyn stresi ve ruh sağlığı karşılıklı beslenen bir döngü oluşturur; uyku rutinini düzeltmek tüm ailenin nefes almasını sağlar."
    },
    {
      id: "daley2018",
      yil: 2018,
      tema: "ebeveyn",
      temaAd: "Ebeveynlik & Stres",
      tur: "Uygulayıcı Derlemesi",
      yazar: "Daley D, Van Der Oord S, Ferrin M, ve ark.",
      baslik: "Practitioner Review: Current best practice in the use of parent training and other behavioural interventions in the treatment of children and adolescents with attention deficit hyperactivity disorder",
      dergi: "J Child Psychol Psychiatry. 2018;59(9):932–947",
      pmid: "29083042",
      doi: "10.1111/jcpp.12825",
      ozet: "Davranışsal ebeveyn eğitimi çok bileşenli DEHB bakımının temel direğidir; net beklentiler, anında olumlu pekiştirme, tutarlı sakin sınırlar ve ebeveyn–çocuk ilişkisinin güçlendirilmesi ana mekanizmalardır."
    },
    {
      id: "evans2018",
      yil: 2018,
      tema: "okul",
      temaAd: "Okul & Öğretmen",
      tur: "Sistematik Derleme",
      yazar: "Evans SW, Owens JS, Wymbs BT, Ray AR.",
      baslik: "Evidence-Based Psychosocial Treatments for Children and Adolescents With Attention Deficit/Hyperactivity Disorder",
      dergi: "J Clin Child Adolesc Psychol. 2018;47(2):157–198",
      pmid: "29257898",
      doi: "10.1080/15374416.2017.1390757",
      ozet: "Davranışsal ebeveyn yönetimi, sınıf içi davranış yönetimi ve ortaokul–lise organizasyon becerileri eğitimi DEHB’de en yüksek kanıt düzeyine sahip psikososyal yaklaşımlardır."
    },
    {
      id: "daley2014",
      yil: 2014,
      tema: "ebeveyn",
      temaAd: "Ebeveynlik & Stres",
      tur: "Meta-Analiz",
      yazar: "Daley D, van der Oord S, Ferrin M, ve ark.",
      baslik: "Behavioral interventions in attention-deficit/hyperactivity disorder: a meta-analysis of randomized controlled trials across multiple outcome domains",
      dergi: "J Am Acad Child Adolesc Psychiatry. 2014;53(8):835–847",
      pmid: "25062591",
      doi: "10.1016/j.jaac.2014.05.013",
      ozet: "32 RKÇ’yi birleştiren köşe taşı meta-analiz: davranışsal müdahaleler kör ölçümlerde olumlu ebeveynliği artırır ve davranım sorunlarını azaltır; çekirdek DEHB belirtileri için tek başına yeterli değildir."
    }
  ],

  resmiKaynaklar: [
    {
      ad: "Özel Eğitim Hizmetleri Yönetmeliği (Resmî Gazete 7.7.2018, Sayı 30471)",
      aciklama: "RAM başvurusu (Madde 7–8), aile katılımı (Madde 5), BEP (Madde 4, 20, 22) ve Destek Eğitim Odası (Madde 4).",
      url: "https://aile.gov.tr/eyhgm/mevzuat/ulusal-mevzuat/yonetmelikler/ozel-egitim-hizmetleri-yonetmeligi/"
    },
    {
      ad: "ÇÖZGER Yönetmeliği (Resmî Gazete 20.2.2019, Sayı 30692)",
      aciklama: "Çocuklar İçin Özel Gereksinim Değerlendirmesi Hakkında Yönetmelik — 18 yaş altı 7 düzeyli özel gereksinim derecelendirmesi.",
      url: "https://www.resmigazete.gov.tr/eskiler/2019/02/20190220-2.htm"
    },
    {
      ad: "NICE Guideline NG87 — Attention deficit hyperactivity disorder: diagnosis and management",
      aciklama: "İngiltere Ulusal Sağlık ve Bakım Mükemmelliği Enstitüsü (NICE) tanı, psikoeğitim ve basamaklı bakım kılavuzu.",
      url: "https://www.nice.org.uk/guidance/ng87"
    },
    {
      ad: "T.C. Aile ve Sosyal Hizmetler Bakanlığı — ALO 183 Sosyal Destek Hattı",
      aciklama: "7 gün 24 saat yurt içinden ücretsiz; ihmal, istismar, şiddet bildirimi ve aile rehberliği.",
      url: "https://www.aile.gov.tr/alo-183/alo183pages/hakkinda/"
    }
  ]
};
