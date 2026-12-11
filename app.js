"use strict";
/* DEHB'de Bir Sonraki Adım — Ebeveyn ve Okul Eylem Atlası (v3.0)
   Özgün eser: How to ADHD (Parent Pilot), Danya Dotan (2026), MIT lisansı.
   Türkçe Atlas Uyarlama ve Genişletme: Doç. Dr. Miraç Barış Usta (OMÜ ÇRS AD).
   Gizlilik ilkesi: Seçilen adımlar ve öğretmen görüşme kartı notları YALNIZCA açık oturum
   belleğinde tutulur; tarayıcı depolamasına (localStorage) hiçbir kişisel/klinik veri yazılmaz. */

(function () {
  const A = window.DEHB_ATLAS;
  if (!A) return;

  const TERCIH_DEPO = "dehb-adim-tercih-v1";
  const LEGACY_KEYS = ["dehb-adimlar-v1", "dehb-ogretmen-kart-v1"];
  const TEMA_RENK = { light: "#ffffff", sepia: "#f4ecdc", dark: "#0e1520" };
  const ADIM_SINIRI = 60;

  const PAPER_MAP = Object.fromEntries(A.kaynaklar.map((k) => [k.id, k]));

  const state = {
    view: "kapak",
    durumId: A.senaryolar[0].id,
    durumYas: "hepsi",
    durumAlan: "hepsi",
    durumAra: "",
    kip: "adim",
    soruSecim: null,
    yasId: A.yasDonemleri[1].id,
    provaId: A.provalar[0].id,
    provaSecim: null,
    provaAdim: 0,
    okulSenaryoId: A.okulSenaryolari[0].id,
    kaynakTema: "hepsi",
    kaynakSira: "yeni",
    kaynakAra: "",
    tema: "light",
    fs: "m"
  };

  // Yalnızca bellek içi oturum verileri (sayfa kapanınca sıfırlanır)
  let adimlarim = [];
  let ogrNot = { guclu: "", gozlem: "", istek: "", gosterge: "", tarih: "" };

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function norm(s) {
    return String(s || "").toLocaleLowerCase("tr-TR");
  }

  function adimMetni(s, kip) {
    if (kip === "kucuk") return s.kucuk;
    if (kip === "baska") return s.baska;
    return s.adim;
  }

  /* ─── Tercihler (YALNIZCA tema & yazı boyutu; eski kişisel veri anahtarları temizlenir) ─── */
  function temizleEskiKayitlar() {
    for (const k of LEGACY_KEYS) {
      try { localStorage.removeItem(k); } catch {}
    }
  }
  function tercihOku() {
    try { return JSON.parse(localStorage.getItem(TERCIH_DEPO) || "{}") || {}; } catch { return {}; }
  }
  function tercihYaz() {
    try { localStorage.setItem(TERCIH_DEPO, JSON.stringify({ tema: state.tema, fs: state.fs })); } catch {}
  }

  function temaUygula(t) {
    const sec = t === "dark" || t === "sepia" ? t : "light";
    state.tema = sec;
    document.documentElement.setAttribute("data-tema", sec);
    const meta = document.getElementById("metaThemeColor");
    if (meta) meta.setAttribute("content", TEMA_RENK[sec]);
    document.querySelectorAll("[data-tema]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.tema === sec));
    });
    tercihYaz();
  }

  function yaziUygula(fs) {
    const sec = fs === "s" || fs === "l" ? fs : "m";
    state.fs = sec;
    document.documentElement.setAttribute("data-fs", sec);
    document.querySelectorAll("[data-fs]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.fs === sec));
    });
    tercihYaz();
  }

  /* ─── Bildirim & Pano ─── */
  let toastTimer = null;
  function bildir(msg) {
    const el = document.getElementById("bildirim");
    el.textContent = msg;
    el.classList.add("gorunur");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("gorunur"), 2800);
  }

  async function kopyala(metin, mesaj) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(metin);
        bildir(mesaj);
        return;
      }
    } catch {}
    bildir("Pano izni alınamadı; metni elle seçip kopyalayabilirsiniz.");
  }

  function doiChipsHtml(ids) {
    const refs = (ids || []).map((id) => PAPER_MAP[id]).filter(Boolean);
    if (!refs.length) return "";
    return `<div class="doi-chips">${refs
      .map(
        (r) =>
          `<a class="doi-link" href="https://doi.org/${encodeURIComponent(r.doi)}" target="_blank" rel="noopener noreferrer">${esc(r.yazar.split(",")[0])} (${r.yil}) · doi:${esc(r.doi)} ↗</a>`
      )
      .join("")}</div>`;
  }

  function acilKutuHtml() {
    return `
      <aside class="acil" aria-label="Acil durum hatları">
        <strong>Acil Ruh Sağlığı, MHRS ve Çocuk Güvenliği Hatları</strong>
        <ul>
          <li><strong>112 Acil Çağrı Merkezi:</strong> Kendine ya da başkasına zarar verme tehlikesi veya acil tıbbi kriz anında beklemeksizin arayın.</li>
          <li><strong>ALO 183 Sosyal Destek Hattı (7/24 ücretsiz):</strong> İhmal, istismar, şiddet bildirimi ve aileye yönelik sosyal destek rehberliği.</li>
          <li><strong>MHRS (182):</strong> Çocuk ve Ergen Ruh Sağlığı (ÇRS) poliklinik değerlendirme randevuları.</li>
        </ul>
      </aside>
    `;
  }

  /* ══════════════ 1. KAPAK ══════════════ */
  function viewKapak() {
    const kayitSet = new Set(adimlarim.map((x) => x.senaryo));
    const denendiSet = new Set(adimlarim.filter((x) => x.durum === "denendi").map((x) => x.senaryo));
    return `
      <section class="cover-plate">
        <div class="cover-top">
          <span>Çocuk ve Ergen Ruh Sağlığı · Ebeveyn ve Okul Eylem Atlası</span>
          <span>v3.0 · 22 PubMed-Doğrulanmış DOI · Çevrimdışı PWA</span>
        </div>

        <div class="cover-hero">
          <div>
            <h1 class="cover-title">DEHB’de Bir Sonraki Adım</h1>
            <p class="cover-sub">Sabah çıkışından ödev masasına, uyku geçişinden LGS/YKS sürecine: yargılamadan, küçük uygulanabilir adımlarla yürüyen kapsamlı ebeveyn ve okul rehberi.</p>
            <p class="cover-byline">Özgün eser: <b>Danya Dotan</b> (How to ADHD, MIT) · Türkçe Atlas Uyarlama &amp; Klinik Genişletme: <b>Doç. Dr. Miraç Barış Usta</b></p>

            <div class="ilk-pusula" aria-label="Rehber özeti ve sınırlar">
              <div class="pusula-kart"><b>Bu atlas nedir?</b>Özgün 8 durumun tamamını koruyup 4 ek klinik durum, 5 yaş dönemi ekseni, 24 saatlik ritim çizelgesi, 6 konuşma provası ve 22 doğrulanmış DOI ile genişleten etkileşimli rehberdir.</div>
              <div class="pusula-kart"><b>Kimin için?</b>4–18 yaş arası çocuğu olan ebeveynler, öğretmenler, okul rehberlik servisleri ve ÇRS asistanları için tasarlandı.</div>
              <div class="pusula-kart"><b>Gizlilik &amp; klinik sınır</b>Tanı koymaz, puan üretmez, tedavinin yerini tutmaz. Seçtiğiniz adımlar ve öğretmen kartı notları tarayıcıya kaydedilmez (yalnızca açık oturumda çalışır).</div>
            </div>

            <div class="dugme-sira" style="margin-top:16px;">
              <button type="button" class="btn ana" data-gez="durumlar">12 Gündelik Durumu Aç</button>
              <button type="button" class="btn" data-gez="yas">Yaşa Göre DEHB (4–18)</button>
              <button type="button" class="btn" data-gez="prova">6 Konuşma Provası</button>
              <button type="button" class="btn" data-gez="okul">Türkiye Okul &amp; RAM</button>
            </div>
          </div>

          <figure class="cover-media">
            <img src="assets/img/kapak-levha.jpg?v=2" alt="DEHB’de günlük durumlar, sakin geçiş ritmi ve aile-okul iş birliği kapak levhası" width="1200" height="675" loading="eager" decoding="async">
            <figcaption>12 gündelik durum · 5 yaş dönemi · 24 saatlik ritim · Türkiye Okul/RAM/BEP yolu</figcaption>
          </figure>
        </div>

        <div class="stat-strip" aria-label="Atlas hızlı geçiş özeti">
          <button type="button" class="stat-tile" data-gez="durumlar"><strong>12</strong><span>Gündelik Durum (8 özgün + 4 Ek)</span></button>
          <button type="button" class="stat-tile" data-gez="yas"><strong>5</strong><span>Yaş Dönemi (4–18 yaş ekseni)</span></button>
          <button type="button" class="stat-tile" data-gez="cizelge"><strong>7</strong><span>24 Saatlik Günlük Ritim Dilimi</span></button>
          <button type="button" class="stat-tile" data-gez="prova"><strong>6</strong><span>Dallanan Konuşma Provası</span></button>
          <button type="button" class="stat-tile" data-gez="kaynakca"><strong>22</strong><span>PubMed-Doğrulanmış DOI</span></button>
        </div>
      </section>

      <section class="panel">
        <div class="panel-title">Şu Anda Hangi Anı Yaşıyorsunuz? — Doğrudan Duruma Geçin</div>
        <div class="durum-noktalar">
          ${A.senaryolar
            .map((s) => {
              const cls = denendiSet.has(s.id) ? " denendi" : kayitSet.has(s.id) ? " kayit" : "";
              return `<button type="button" class="durum-nokta${cls}" data-durum="${s.id}"><span aria-hidden="true">${s.simge}</span><span>${esc(s.baslik)}</span>${s.ek2026 ? '<span class="ek-etiket">Ek</span>' : ""}</button>`;
            })
            .join("")}
        </div>
      </section>

      <section class="three-col">
        <div class="panel">
          <div class="panel-title">1. Anı Anla</div>
          <p class="hint">Kriz anında “inat ediyor” yerine DEHB’nin yürütücü işlev ve zaman ufku merceğinden bakın; önce güvenliği ve sakin tonu koruyun.</p>
        </div>
        <div class="panel">
          <div class="panel-title">2. Tek Küçük Adım Seç</div>
          <p class="hint">Her durumda 3 seçenek bulunur: <b>Denenecek adım</b>, iş çok ağır geldiyse <b>Daha küçük hâli</b> ve <b>Başka bir yol</b>.</p>
        </div>
        <div class="panel">
          <div class="panel-title">3. Dene, Onar ve İş Birliği Kur</div>
          <p class="hint">Mükemmel gün değil, daha az sürtünme hedeflenir; öğretmen kartı ve RAM/BEP yolu okul desteğini tek sayfada toplar.</p>
        </div>
      </section>

      ${acilKutuHtml()}
    `;
  }

  /* ══════════════ 2. DURUMLAR (12 — MASTER-DETAIL) ══════════════ */
  function filteredSenaryolar() {
    const q = norm(state.durumAra.trim());
    return A.senaryolar.filter((s) => {
      if (state.durumYas !== "hepsi" && s.yas !== "hepsi" && s.yas !== state.durumYas) return false;
      if (state.durumAlan !== "hepsi" && s.alan !== state.durumAlan) return false;
      if (!q) return true;
      return norm([s.baslik, s.ozet, s.neden, s.adim, s.cumle, s.alanEtiket, s.yasEtiket].join(" ")).includes(q);
    });
  }

  function viewDurumlar() {
    const liste = filteredSenaryolar();
    if (liste.length && !liste.some((x) => x.id === state.durumId)) {
      state.durumId = liste[0].id;
      state.kip = "adim";
      state.soruSecim = null;
    }
    const s = A.senaryolar.find((x) => x.id === state.durumId) || A.senaryolar[0];
    const kipEtiket = { adim: "Denenecek adım", kucuk: "Daha küçük hâli", baska: "Başka bir yol" };

    const yaslar = [
      ["hepsi", "Her yaş"],
      ["5-9", "5–9 yaş"],
      ["10-13", "10–13 yaş"],
      ["14-18", "14–18 yaş"]
    ];
    const alanlar = [
      ["hepsi", "Tüm alanlar (12)"],
      ["gecis", "Geçiş & Rutin"],
      ["okul", "Okul & Ödev"],
      ["duygu", "Duygu & İlişki"],
      ["saglik", "Uyku & İlaç"]
    ];

    return `
      <div class="view-head">
        <h1>12 Gündelik Durum — Tek Küçük Adım Atlası</h1>
        <p class="hint">Soldan yaşadığınız ana en yakın durumu seçin. Özgün Danya Dotan 8 durumu korunmuş, 4 ek klinik durum <span class="ek-etiket">Ek 2026</span> etiketiyle eklenmiştir.</p>
      </div>

      <section class="panel no-print" style="display:grid; gap:10px; padding:14px 16px;">
        <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
          <input type="search" id="durumAra" class="input" style="flex:1 1 240px;" value="${esc(state.durumAra)}" placeholder="Durumlarda ara (ör. sabah, uyku, ilaç, kardeş, kız çocuk, ödev)..." aria-label="Durumlarda ara">
          <span class="tag">${liste.length} / ${A.senaryolar.length} durum</span>
          ${state.durumAra || state.durumYas !== "hepsi" || state.durumAlan !== "hepsi" ? '<button type="button" class="linkish" data-eylem="durumSifirla">Filtreleri temizle</button>' : ""}
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
          <div class="chips" role="group" aria-label="Yaş filtresi">
            ${yaslar.map(([v, l]) => `<button type="button" class="chip" data-dyas="${v}" aria-pressed="${state.durumYas === v}">${l}</button>`).join("")}
          </div>
          <div class="chips" role="group" aria-label="Alan filtresi">
            ${alanlar.map(([v, l]) => `<button type="button" class="chip" data-dalan="${v}" aria-pressed="${state.durumAlan === v}">${l}</button>`).join("")}
          </div>
        </div>
      </section>

      <div class="atlas-layout">
        <aside class="atlas-index no-print" aria-label="Durum listesi">
          ${
            liste.length
              ? liste
                  .map(
                    (it) => `
                <button type="button" class="idx-card" data-durum="${it.id}" aria-current="${it.id === s.id}">
                  <div class="idx-top">
                    <span class="idx-title"><span aria-hidden="true">${it.simge}</span> ${esc(it.baslik)}</span>
                    ${it.ek2026 ? '<span class="ek-etiket">Ek 2026</span>' : ""}
                  </div>
                  <span class="idx-sub">${esc(it.ozet)}</span>
                  <div style="display:flex; gap:5px; flex-wrap:wrap; margin-top:2px;">
                    <span class="tag">${esc(it.yasEtiket)}</span>
                    <span class="tag">${esc(it.alanEtiket.replace(" · Ek 2026", ""))}</span>
                  </div>
                </button>`
                  )
                  .join("")
              : `<div class="panel"><strong>Eşleşen durum yok.</strong><p class="hint">Filtreleri temizleyip 12 durumun tamamını görebilirsiniz.</p></div>`
          }
        </aside>

        <article class="panel detail-stack" id="durum-detay" aria-live="polite">
          <div style="display:grid; gap:7px; padding-bottom:12px; border-bottom:1px solid var(--line);">
            <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
              <span class="tag tag-accent">${esc(s.yasEtiket)}</span>
              <span class="tag">${esc(s.alanEtiket)}</span>
              ${s.ek2026 ? '<span class="ek-etiket">Ek 2026 · Doç. Dr. Miraç Barış Usta</span>' : '<span class="tag">Özgün durum · Danya Dotan</span>'}
            </div>
            <h2 style="font-size:calc(28px * var(--fs));"><span aria-hidden="true">${s.simge}</span> ${esc(s.baslik)}</h2>
            <p class="hint">${esc(s.ozet)}</p>
          </div>

          <div class="two-col">
            <div class="box">
              <h4>Neden Olabilir?</h4>
              <p>${esc(s.neden)}</p>
            </div>
            <div class="box box-neuro">
              <h4>DEHB Beyni Merceğinden</h4>
              <p>${esc(s.beyinNotu)}</p>
            </div>
          </div>

          <section class="adim-kutu" aria-live="polite">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
              <span class="tag tag-accent">${kipEtiket[state.kip]}</span>
              <span style="font-size:0.78rem; color:var(--muted);">Ağır geldiyse alttan daha küçük hâline geçin</span>
            </div>
            <h2>${esc(adimMetni(s, state.kip))}</h2>
            <div class="soz-kutu">
              <strong style="display:block; font-size:0.74rem; text-transform:uppercase; letter-spacing:0.05em; color:var(--accent); margin-bottom:2px;">Kullanabileceğiniz Söz</strong>
              ${esc(s.cumle)}
            </div>
            <div class="dugme-sira no-print">
              <button type="button" class="btn${state.kip === "adim" ? " secili" : ""}" data-kip="adim">İlk öneri</button>
              <button type="button" class="btn${state.kip === "kucuk" ? " secili" : ""}" data-kip="kucuk">Daha küçük yap</button>
              <button type="button" class="btn${state.kip === "baska" ? " secili" : ""}" data-kip="baska">Başka bir yol</button>
              <button type="button" class="btn ana" data-eylem="adimEkle">+ Oturumluk Adımlarıma Ekle</button>
            </div>
          </section>

          <div class="two-col">
            <div class="box box-good">
              <h4>Ne İşe Yarar? (Sürtünmeyi Azaltır)</h4>
              <ul>${s.iyiYarar.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
            </div>
            <div class="box box-risk">
              <h4>Neyi Artırır? (Kaçınılması Yararlı)</h4>
              <ul>${s.artirir.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
            </div>
          </div>

          <section class="soru-kutu no-print">
            <h3 style="font-size:1.05rem;">Adımı size uyarlamak için tek soru</h3>
            <div class="secenekler iki">
              <button type="button" class="secenek" data-soru="0" aria-pressed="${state.soruSecim === 0}">${esc(s.soru[0])}</button>
              <button type="button" class="secenek" data-soru="1" aria-pressed="${state.soruSecim === 1}">${esc(s.soru[1])}</button>
            </div>
            ${state.soruSecim !== null ? `<div class="yanit-kutu">${esc(s.yanit[state.soruSecim])}</div>` : ""}
          </section>

          ${s.uyari ? `<div class="box box-risk"><h4>Ne Zaman Başka Yardım?</h4><p>${esc(s.uyari)}</p></div>` : ""}

          ${s.okul ? `<div class="box box-mid"><h4>Okul &amp; RAM Köprüsü</h4><p>Bu durum için Türkiye’deki okul rehberliği, RAM, BEP ve tek sayfalık öğretmen görüşme kartına geçebilirsiniz: <button type="button" class="linkish" data-gez="okul">Okul ve RAM sekmesini aç →</button></p></div>` : ""}

          <div class="dugme-sira no-print">
            <button type="button" class="btn" data-eylem="sozKopyala">📋 Sözü kopyala</button>
            <button type="button" class="btn" data-eylem="ozetKopyala">📝 Bakım veren özeti kopyala</button>
            <button type="button" class="btn" data-eylem="yazdir">🖨️ Kartı yazdır / PDF</button>
          </div>

          <div>
            <div class="panel-title" style="margin-bottom:4px;">Dayandığı Kanıtlar</div>
            <p class="hint" style="font-size:0.82rem;">Tek tek adımlar ayrı sınanmış tedaviler değildir; davranışsal ebeveyn eğitimi ve klinik kılavuz ilkelerine dayanır.</p>
            ${doiChipsHtml(s.doiIds)}
          </div>
        </article>
      </div>
    `;
  }

  /* ══════════════ 3. YAŞA GÖRE DEHB GELİŞİM ŞERİDİ ══════════════ */
  function viewYas() {
    const y = A.yasDonemleri.find((x) => x.id === state.yasId) || A.yasDonemleri[0];
    const idx = A.yasDonemleri.findIndex((x) => x.id === y.id);
    const ilgililer = (y.ilgiliDurumlar || []).map((id) => A.senaryolar.find((s) => s.id === id)).filter(Boolean);

    return `
      <div class="view-head">
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
          <h1>Yaşa Göre DEHB Gelişim Ekseni (4–18 Yaş)</h1>
          <span class="ek-etiket">Ek 2026</span>
        </div>
        <p class="hint">DEHB çocukluktan ergenliğe sabit kalmaz; hareketlilik azalsa bile yürütücü işlev, okul ve sosyal talepler değişir. İncelemek istediğiniz yaş dönemini seçin.</p>
      </div>

      <div class="agestrip" role="listbox" aria-label="DEHB yaş dönemleri">
        ${A.yasDonemleri
          .map(
            (d) => `
          <button type="button" class="agebtn" role="option" data-yasdonem="${d.id}" aria-selected="${d.id === y.id}">
            <span class="a">${esc(d.aralik)}</span>
            <span class="n">${esc(d.ad)}</span>
            <span class="bar" title="Yürütücü işlev çevresel talep yoğunluğu"><i style="width:${d.yogunluk}%"></i></span>
          </button>`
          )
          .join("")}
      </div>

      <section class="panel" style="display:grid; gap:16px;">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:12px; padding-bottom:12px; border-bottom:1px solid var(--line);">
          <div>
            <span class="tag tag-accent">${esc(y.aralik)} · Yürütücü İşlev &amp; Çevre Dengesi</span>
            <h2 style="font-size:calc(30px * var(--fs)); margin-top:6px;">${esc(y.ad)}</h2>
            <p class="hint" style="margin-top:4px;">${esc(y.ozet)}</p>
          </div>
          <div class="dugme-sira no-print">
            <button type="button" class="btn kucuk" data-yasdonem="${idx > 0 ? A.yasDonemleri[idx - 1].id : y.id}" ${idx === 0 ? "disabled" : ""}>← Önceki yaş</button>
            <button type="button" class="btn kucuk" data-yasdonem="${idx < A.yasDonemleri.length - 1 ? A.yasDonemleri[idx + 1].id : y.id}" ${idx === A.yasDonemleri.length - 1 ? "disabled" : ""}>Sonraki yaş →</button>
          </div>
        </div>

        <div class="age-grid">
          <div style="display:grid; gap:12px;">
            <div class="two-col">
              <div class="box">
                <h4>Evde Nasıl Görünür?</h4>
                <ul>${y.evde.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
              </div>
              <div class="box">
                <h4>Okulda Nasıl Görünür?</h4>
                <ul>${y.okulda.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
              </div>
            </div>

            <div class="two-col">
              <div class="box">
                <h4>Akran İlişkileri</h4>
                <p>${esc(y.akran)}</p>
              </div>
              <div class="box box-mid">
                <h4>Kız Çocuklarında Sessiz İşaretler</h4>
                <p>${esc(y.kizIsaret)}</p>
              </div>
            </div>

            <div class="box box-good">
              <h4>Bu Yaşta Ebeveynin Altın 3 Stratejisi</h4>
              <ol>${y.altinUc.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
            </div>

            <div class="box box-risk">
              <h4>Kırmızı Bayraklar (Beklemeden ÇRS Başvurusu)</h4>
              <ul>${y.kirmiziBayrak.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
            </div>
          </div>

          <div style="display:grid; gap:12px;">
            <div class="box box-neuro">
              <h4>Nörobiyoloji &amp; Yürütücü İşlev Olgunlaşması</h4>
              <p style="margin-bottom:8px;">${esc(y.beyin.ozet)}</p>
              <p style="padding:9px 11px; border-radius:8px; background:var(--sunk); font-size:0.84rem;"><strong>Uyku &amp; biyolojik saat:</strong> ${esc(y.beyin.uyku)}</p>
            </div>

            <div class="box box-neuro">
              <h4>Uluslararası Kılavuz Basamağı</h4>
              <p>${esc(y.kilavuz)}</p>
            </div>

            <div class="box">
              <h4>Bu Yaşta En Sık Kullanılan Durum Kartları</h4>
              <div class="durum-noktalar" style="margin-top:4px;">
                ${ilgililer.map((s) => `<button type="button" class="durum-nokta" data-durum="${s.id}"><span aria-hidden="true">${s.simge}</span> ${esc(s.baslik)}</button>`).join("")}
              </div>
            </div>

            <div>
              <div class="panel-title" style="margin-bottom:4px;">İlgili Doğrulanmış Kaynaklar</div>
              ${doiChipsHtml(y.doiIds)}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ══════════════ 4. 24 SAATLİK GÜNLÜK RİTİM ÇİZELGESİ ══════════════ */
  function viewCizelge() {
    return `
      <div class="view-head">
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
          <h1>24 Saatlik Günlük DEHB Ritim &amp; Sürtünme Çizelgesi</h1>
          <span class="ek-etiket">Ek 2026</span>
        </div>
        <p class="hint">DEHB’de zorluk gün boyunca eşit dağılmaz; sürtünme özellikle geçiş, açlık, yorgunluk ve uyku pencerelerinde tepe yapar. Her zaman diliminden ilgili durum kartına tek tıkla geçebilirsiniz.</p>
      </div>

      <div class="ritim-list">
        ${A.gunlukRitim
          .map(
            (r) => `
          <article class="ritim-row">
            <div>
              <div class="ritim-saat">${esc(r.saat)}</div>
              <div class="ritim-ad">${esc(r.ad)}</div>
              <div class="meter ${r.renk}" aria-label="Sürtünme düzeyi: ${r.yuk}/5">
                ${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= r.yuk ? "on" : ""}"></i>`).join("")}
              </div>
              <div style="margin-top:4px;"><span class="tag ${r.renk === "bad" ? "tag-bad" : "tag-mid"}">${esc(r.yukEtiket)}</span></div>
            </div>
            <div class="ritim-col">
              <b>Sık Tetikleyici</b>
              <p>${esc(r.tetikleyici)}</p>
            </div>
            <div class="ritim-col">
              <b>Önleyici Düzenleme &amp; Anlık Adım</b>
              <p style="margin-bottom:5px;"><strong>Önceden:</strong> ${esc(r.onleyici)}</p>
              <p><strong>Anında:</strong> ${esc(r.anlikAdim)}</p>
            </div>
            <div class="no-print">
              <button type="button" class="btn kucuk" data-durum="${r.durumId}">Durumu aç →</button>
            </div>
          </article>`
          )
          .join("")}
      </div>

      <div class="panel no-print" style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px;">
        <p class="hint">Bu çizelgeyi buzdolabına asmak veya eşinizle/bakımverenle paylaşmak için tek sayfada yazdırabilirsiniz.</p>
        <button type="button" class="btn ana" data-eylem="yazdir">🖨️ Günlük Çizelgeyi Yazdır / PDF</button>
      </div>
    `;
  }

  /* ══════════════ 5. 6 DALLANAN KONUŞMA PROVASI ══════════════ */
  function viewProva() {
    const p = A.provalar.find((x) => x.id === state.provaId) || A.provalar[0];
    const secilen = state.provaSecim !== null ? p.secenekler[state.provaSecim] : null;

    return `
      <div class="view-head">
        <h1>6 Dallanan Konuşma Provası</h1>
        <p class="hint">Sakin bir anda iki farklı ebeveyn yanıtının olası akışını ve onarım cümlesini deneyin. Puan yok, doğru-yanlış sınavı değil; amaç kriz anında elinizin altında sakin cümleler biriktirmek.</p>
      </div>

      <div class="atlas-layout">
        <aside class="atlas-index" aria-label="Konuşma provaları">
          ${A.provalar
            .map(
              (pr) => `
            <button type="button" class="idx-card" data-provaid="${pr.id}" aria-current="${pr.id === p.id}">
              <div class="idx-top">
                <span class="idx-title">${esc(pr.baslik)}</span>
                ${pr.ek2026 ? '<span class="ek-etiket">Ek 2026</span>' : '<span class="tag">Özgün</span>'}
              </div>
              <span class="idx-sub">${esc(pr.baglam)}</span>
            </button>`
            )
            .join("")}
        </aside>

        <article class="panel detail-stack" aria-live="polite">
          <div>
            <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:6px;">
              ${p.ek2026 ? '<span class="ek-etiket">Ek 2026 · Klinik Senaryo</span>' : '<span class="tag tag-accent">Özgün Danya Dotan Provası</span>'}
            </div>
            <h2 style="font-size:calc(25px * var(--fs));">${esc(p.baslik)}</h2>
            <p class="hint" style="margin-top:4px;">${esc(p.baglam)}</p>
          </div>

          <div class="replik">
            <div>
              <span class="replik-kim">${esc(p.kim)}</span>
              <span class="replik-soz">${esc(p.replik)}</span>
            </div>
          </div>

          <div>
            <div class="panel-title">Bir yanıt seçip olası gidişatı görün:</div>
            <div class="secenekler">
              ${p.secenekler
                .map(
                  (opt, i) => `
                <button type="button" class="secenek" data-provasec="${i}" aria-pressed="${state.provaSecim === i}">
                  <span style="display:block; font-size:0.74rem; color:var(--muted); text-transform:uppercase; letter-spacing:0.04em; margin-bottom:2px;">Seçenek ${i + 1}</span>
                  ${esc(opt.soz)}
                </button>`
                )
                .join("")}
            </div>
          </div>

          ${
            secilen
              ? `
            <div class="box ${state.provaSecim === 0 ? "box-risk" : "box-good"}">
              <h4>Olası Tepki (${esc(secilen.etiket)})</h4>
              <p style="font-family:var(--display); font-size:1.05rem; margin-bottom:7px;"><strong>${esc(secilen.karsi)}</strong></p>
              <p>${esc(secilen.yorum)}</p>
            </div>
            <div class="box box-neuro">
              <h4>Sonra Ne Yapılabilir? — Onarım ve Devam Cümlesi</h4>
              <p>${esc(secilen.sonraki)}</p>
            </div>
            <div class="dugme-sira">
              <button type="button" class="btn" data-provasec="${state.provaSecim === 0 ? 1 : 0}">Öteki yanıtı dene</button>
              <button type="button" class="btn ana" data-durum="${p.durumId}">İlgili durum kartına git →</button>
            </div>
          `
              : `<p class="hint">Yukarıdaki iki yanıttan birine dokunun; tepkiyi ve onarım cümlesini hemen görebilirsiniz.</p>`
          }
        </article>
      </div>
    `;
  }

  /* ══════════════ 6. ANLA (BİLİM, EFSANELER & EŞ TANI) ══════════════ */
  function viewAnla() {
    return `
      <div class="view-head">
        <h1>DEHB’yi Anla: Bilimsel Kanıt, Yanılgılar ve Eş Tanı</h1>
        <p class="hint">Ebeveyn eğitiminin gerçek sınırları, kılavuz basamakları, sık karşılaşılan 8 yanlış inanış ve DEHB’ye sıklıkla eşlik eden 6 klinik tablo.</p>
      </div>

      <section class="two-col">
        ${A.anlaKonular
          .map(
            (k) => `
          <article class="panel" style="display:grid; gap:9px; align-content:start;">
            <h2 style="font-size:1.18rem;"><span aria-hidden="true">${k.simge}</span> ${esc(k.baslik)}</h2>
            <p style="font-size:0.9rem; line-height:1.58;">${esc(k.govde)}</p>
            ${doiChipsHtml(k.doiIds)}
          </article>`
          )
          .join("")}
      </section>

      <section class="panel" style="display:grid; gap:14px;">
        <div>
          <div class="panel-title">Kanıta Dayalı Psikoeğitim · Ek 2026</div>
          <h2>DEHB Hakkında Doğru Bilinen 8 Yanlış</h2>
        </div>
        <div class="two-col">
          ${A.yanilgilar
            .map(
              (m) => `
            <article class="box" style="background:var(--surface); display:grid; gap:7px; align-content:start;">
              <strong style="font-family:var(--display); color:var(--bad); font-size:0.98rem;">${esc(m.yanlis)}</strong>
              <p style="font-size:0.87rem;">${esc(m.dogru)}</p>
              ${doiChipsHtml(m.doiIds)}
            </article>`
            )
            .join("")}
        </div>
      </section>

      <section class="panel" style="display:grid; gap:14px;">
        <div>
          <div class="panel-title">Yalnızca “DEHB’dendir” Deyip Geçmeyin · Ek 2026</div>
          <h2>Sık Eşlik Eden 6 Durum</h2>
          <p class="hint">Amerikan Pediatri Akademisi kılavuzu (Wolraich 2019), eşlik eden durumların sistematik olarak taranmasını temel klinik standart sayar.</p>
        </div>
        <div class="three-col">
          ${A.esTanilar
            .map(
              (e) => `
            <article class="box box-neuro" style="display:grid; gap:6px; align-content:start;">
              <h3 style="font-size:1rem;">${esc(e.ad)}</h3>
              <p style="font-size:0.84rem;"><strong>İşaret:</strong> ${esc(e.ipucu)}</p>
              <p style="font-size:0.84rem; color:var(--muted);"><strong>Ne yapmalı?</strong> ${esc(e.neYapmali)}</p>
            </article>`
            )
            .join("")}
        </div>
      </section>

      ${acilKutuHtml()}
    `;
  }

  /* ══════════════ 7. OKUL, ÇÖZGER, RAM, BEP & ÖĞRETMEN KARTI ══════════════ */
  function viewOkul() {
    const sc = A.okulSenaryolari.find((x) => x.id === state.okulSenaryoId) || A.okulSenaryolari[0];
    return `
      <div class="view-head">
        <h1>Türkiye’de Okul, ÇÖZGER, RAM ve BEP Rehberi</h1>
        <p class="hint">Özel Eğitim Hizmetleri Yönetmeliği (RG 30471) ve ÇÖZGER (RG 30692) çerçevesinde ailelerin en sık sorduğu sorular, 12 maliyetsiz sınıf içi uyarlama ve tek sayfalık öğretmen görüşme kartı.</p>
      </div>

      <!-- Etkileşimli Senaryo Seçici -->
      <section class="panel no-print" style="display:grid; gap:13px;">
        <div>
          <div class="panel-title">Bana Hangi Okul Yolu Gerekir? · Ek 2026</div>
          <h2>Çocuğunuzun Durumuna En Yakın Senaryoyu Seçin</h2>
        </div>
        <div class="chips" role="group" aria-label="Okul yolu senaryoları">
          ${A.okulSenaryolari
            .map((x) => `<button type="button" class="chip" data-okulsc="${x.id}" aria-pressed="${x.id === sc.id}">${esc(x.etiket)}</button>`)
            .join("")}
        </div>
        <div class="box box-neuro" style="display:grid; gap:10px;">
          <div>
            <h3 style="font-size:1.15rem;">${esc(sc.baslik)}</h3>
            <p class="hint" style="margin-top:3px;">${esc(sc.ozet)}</p>
          </div>
          <ol style="margin:0; padding-left:19px; display:grid; gap:6px; font-size:0.89rem;">
            ${sc.adimlar.map((st) => `<li>${esc(st)}</li>`).join("")}
          </ol>
          <div class="two-col">
            <div class="box box-good"><h4>Resmî Belge Durumu</h4><p>${esc(sc.gerekli)}</p></div>
            <div class="box box-mid"><h4>Dikkat Edilecek Nokta</h4><p>${esc(sc.uyari)}</p></div>
          </div>
        </div>
      </section>

      <!-- ÇÖZGER · MEB RAM · BEP Karşılaştırma -->
      <section class="panel" style="display:grid; gap:13px;">
        <div>
          <div class="panel-title">Sık Karıştırılan 3 Süreç · Yönetmelik Dayanaklı</div>
          <h2>ÇÖZGER, MEB RAM ve Okul BEP Farkları</h2>
        </div>
        <div class="three-col">
          ${A.okulBelgeler
            .map(
              (b) => `
            <article class="box" style="display:grid; gap:7px; align-content:start;">
              <span class="tag tag-accent" style="justify-self:start;">${esc(b.rozet)}</span>
              <h3 style="font-size:1.05rem;">${esc(b.baslik)}</h3>
              <p style="font-size:0.85rem;"><strong>Kim verir?</strong> ${esc(b.kim)}</p>
              <p style="font-size:0.85rem;"><strong>Ne sağlar?</strong> ${esc(b.neSaglar)}</p>
              <p style="font-size:0.84rem; color:var(--muted);"><strong>Gizlilik &amp; kritik not:</strong> ${esc(b.not)}</p>
            </article>`
            )
            .join("")}
        </div>
        <div class="box box-mid">
          <h4>Güncel Mevzuat &amp; Sınav Takvimi Hatırlatması</h4>
          <p>Madde numaraları Özel Eğitim Hizmetleri Yönetmeliği (RG 7.7.2018, sayı 30471: Madde 4, 5, 7, 8, 20, 22) ve ÇÖZGER Yönetmeliği’ne (RG 20.2.2019, sayı 30692) dayanır. Uygulama ve LGS/YKS başvuru tarihleri her yıl MEB ve ÖSYM tarafından güncellenir; işlem öncesi güncel kılavuz ve okul rehberliğiyle teyit edin.</p>
        </div>
      </section>

      <!-- Doldurulabilir Öğretmen Görüşme Kartı (100% Bellek İçi!) -->
      <section class="panel" style="display:grid; gap:13px;">
        <div>
          <span class="tag tag-ok">🔒 Yalnızca Açık Oturumda · Tarayıcıya Kaydedilmez</span>
          <h2 style="margin-top:6px;">✍️ Tek Sayfalık Öğretmen Görüşmesi Hazırlık Kartı</h2>
          <p class="hint">Çocuğun adını veya kimlik bilgisini yazmanız gerekmez. Hazırladığınız notu kopyalayabilir ya da temiz bir sayfa olarak yazdırabilirsiniz; sekme kapatıldığında tüm alanlar silinir.</p>
        </div>
        <div class="ogr-form">
          <label>
            <strong>1. Bir güçlü yan</strong>
            <span>Çocuğun sınıfta veya evde iyi yaptığı somut bir şey</span>
            <input type="text" class="input" data-ogr="guclu" value="${esc(ogrNot.guclu)}" placeholder="Ör. Merak ettiği konularda yaratıcı sorular soruyor">
          </label>
          <label>
            <strong>2. Yorumsuz bir gözlem</strong>
            <span>Suçlamadan, ne zaman ve tam olarak ne oluyor?</span>
            <input type="text" class="input" data-ogr="gozlem" value="${esc(ogrNot.gozlem)}" placeholder="Ör. Teneffüs dönüşü ilk 5 dk defteri açmakta zorlanıyor">
          </label>
          <label>
            <strong>3. Bir haftalık tek istek</strong>
            <span>Birlikte denenecek küçük, net sınıf içi düzenleme</span>
            <input type="text" class="input" data-ogr="istek" value="${esc(ogrNot.istek)}" placeholder="Ör. Ders başında sırasına dokunup ilk soruyu işaret etmek">
          </label>
          <label>
            <strong>4. Başarı göstergesi</strong>
            <span>İşe yaradığını 1 hafta sonra neye bakarak anlayacağız?</span>
            <input type="text" class="input" data-ogr="gosterge" value="${esc(ogrNot.gosterge)}" placeholder="Ör. Haftanın 3 günü ilk 5 dakikada kalemi eline alması">
          </label>
          <label class="full">
            <strong>5. Yeniden konuşma tarihi</strong>
            <span>Kısa geri bildirim zamanı</span>
            <input type="text" class="input" data-ogr="tarih" value="${esc(ogrNot.tarih)}" placeholder="Ör. Önümüzdeki Cuma 5 dakikalık kısa geri bildirim">
          </label>
        </div>
        <div class="dugme-sira no-print">
          <button type="button" class="btn ana" data-eylem="ogrKopyala">📋 Görüşme notunu kopyala</button>
          <button type="button" class="btn" data-eylem="yazdir">🖨️ Kartı yazdır / PDF</button>
          <button type="button" class="btn" data-eylem="ogrTemizle">Temizle</button>
        </div>
      </section>

      <!-- 12 Maliyetsiz Sınıf İçi Uyarlama -->
      <section class="panel" style="display:grid; gap:12px;">
        <div>
          <div class="panel-title">Öğretmenle Paylaşılabilecek Pratik Liste · Ek 2026</div>
          <h2>12 Maliyetsiz, Kanıta Dayalı Sınıf İçi Düzenleme</h2>
        </div>
        <div class="check-grid">
          ${A.sinifUyarlamalari
            .map((m, i) => `<div class="check-card"><span class="check-no">${i + 1}</span><span>${esc(m)}</span></div>`)
            .join("")}
        </div>
      </section>
    `;
  }

  /* ══════════════ 8. KAYNAKÇA (22 PUBMED-DOĞRULANMIŞ DOI) ══════════════ */
  function viewKaynakca() {
    const say = (t) => (t === "hepsi" ? A.kaynaklar.length : A.kaynaklar.filter((k) => k.tema === t).length);
    const temalar = [
      ["hepsi", `Tümü (${say("hepsi")})`],
      ["ebeveyn", `Ebeveynlik & Stres (${say("ebeveyn")})`],
      ["kilavuz", `Kılavuz & Tedavi (${say("kilavuz")})`],
      ["okul", `Okul & Öğretmen (${say("okul")})`],
      ["duygu_uyku", `Uyku & Duygu (${say("duygu_uyku")})`],
      ["ekran_ergen", `Ekran & Ergenlik (${say("ekran_ergen")})`]
    ];
    const q = norm(state.kaynakAra.trim());
    let list = A.kaynaklar.filter((k) => {
      if (state.kaynakTema !== "hepsi" && k.tema !== state.kaynakTema) return false;
      if (!q) return true;
      return norm([k.yazar, k.baslik, k.dergi, k.ozet, k.tur, k.temaAd, String(k.yil), k.doi, k.pmid].join(" ")).includes(q);
    });
    if (state.kaynakSira === "eski") list = [...list].reverse();

    return `
      <div class="view-head">
        <h1>Bilimsel Kaynakça ve Mevzuat (22 PubMed-Doğrulanmış DOI)</h1>
        <p class="hint">Tüm makalelerin başlık, yazar, dergi, PMID ve DOI bilgileri PubMed kayıtlarıyla doğrulanmıştır (en güncel 2026 yayınları dâhil).</p>
      </div>

      <section class="panel no-print" style="display:grid; gap:10px; padding:14px 16px;">
        <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
          <input type="search" id="kaynakAra" class="input" style="flex:1 1 250px;" value="${esc(state.kaynakAra)}" placeholder="Yazar, konu veya dergi ara (ör. Daley, Nourredine, uyku, kız, Lancet, RKÇ)..." aria-label="Kaynaklarda ara">
          <span class="tag">${list.length} / ${A.kaynaklar.length} yayın</span>
          ${state.kaynakTema !== "hepsi" || state.kaynakAra || state.kaynakSira !== "yeni" ? '<button type="button" class="linkish" data-eylem="kaynakSifirla">Sıfırla</button>' : ""}
        </div>
        <div class="chips" role="group" aria-label="Kaynak teması">
          ${temalar.map(([v, l]) => `<button type="button" class="chip" data-ktema="${v}" aria-pressed="${state.kaynakTema === v}">${l}</button>`).join("")}
        </div>
        <div class="chips" role="group" aria-label="Sıralama">
          <button type="button" class="chip" data-ksira="yeni" aria-pressed="${state.kaynakSira === "yeni"}">En Yeni Önce (2026 → 2014)</button>
          <button type="button" class="chip" data-ksira="eski" aria-pressed="${state.kaynakSira === "eski"}">Temel Çalışmalar Önce (2014 → 2026)</button>
        </div>
      </section>

      <div class="paper-grid">
        ${
          list.length
            ? list
                .map(
                  (k) => `
              <article class="paper-card">
                <div class="paper-meta">
                  <span class="year-badge">${k.yil}</span>
                  <span class="tag tag-accent">${esc(k.temaAd)}</span>
                  <span class="tag tag-mid">${esc(k.tur)}</span>
                  <span class="tag">PMID ${esc(k.pmid)}</span>
                </div>
                <div class="paper-title">${esc(k.baslik)}</div>
                <div class="paper-cite">${esc(k.yazar)} — <em>${esc(k.dergi)}</em></div>
                <div class="paper-take"><strong>Aile &amp; klinik çıkarımı:</strong> ${esc(k.ozet)}</div>
                <div class="doi-chips">
                  <a class="doi-link" href="https://doi.org/${encodeURIComponent(k.doi)}" target="_blank" rel="noopener noreferrer">doi:${esc(k.doi)} ↗</a>
                  <a class="doi-link" href="https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(k.pmid)}/" target="_blank" rel="noopener noreferrer">PubMed ↗</a>
                </div>
              </article>`
                )
                .join("")
            : `<div class="panel"><strong>Bu süzgeçle eşleşen yayın yok.</strong></div>`
        }
      </div>

      <section class="panel" style="display:grid; gap:10px;">
        <div class="panel-title">Resmî Mevzuat ve Uluslararası Rehber Bağlantıları</div>
        <div class="two-col">
          ${A.resmiKaynaklar
            .map(
              (r) => `
            <a class="box" style="display:grid; gap:4px; text-decoration:none; color:inherit;" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">
              <strong style="color:var(--accent);">${esc(r.ad)} ↗</strong>
              <span style="font-size:0.84rem; color:var(--muted);">${esc(r.aciklama)}</span>
            </a>`
            )
            .join("")}
        </div>
      </section>
    `;
  }

  /* ══════════════ 9. ADIMLARIM (100% BELLEK İÇİ) ══════════════ */
  function viewAdimlarim() {
    if (!adimlarim.length) {
      return `
        <div class="view-head">
          <h1>Adımlarım (Açık Oturum Listesi)</h1>
          <p class="hint">Seçtiğiniz adımlar yalnızca bu açık sekmede bellekte tutulur; sayfa kapatıldığında silinir ve hiçbir yere kaydedilmez.</p>
        </div>
        <section class="panel" style="text-align:center; padding:34px 20px; display:grid; gap:10px; justify-items:center;">
          <div style="font-size:2.1rem;" aria-hidden="true">🌱</div>
          <h2>Bu oturumda henüz adım seçilmedi</h2>
          <p class="hint">12 gündelik durumdan birini seçip “Oturumluk Adımlarıma Ekle” düğmesine basın; ardından haftalık buzdolabı kartınızı yazdırabilir veya panoya kopyalayabilirsiniz.</p>
          <button type="button" class="btn ana" data-gez="durumlar">İlk adımı seç</button>
        </section>
      `;
    }
    return `
      <div class="view-head">
        <h1>Adımlarım (${adimlarim.length} seçili adım)</h1>
        <p class="hint">Yalnızca açık oturum belleğinde tutulur; kalıcı kullanmak için alttan tek sayfada yazdırabilir veya panoya kopyalayabilirsiniz.</p>
      </div>
      <div style="display:grid; gap:10px;">
        ${adimlarim
          .map((it) => {
            const s = A.senaryolar.find((x) => x.id === it.senaryo);
            if (!s) return "";
            return `
            <article class="adim-satir">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <span class="tag ${it.durum === "denendi" ? "tag-ok" : "tag-accent"}">${it.durum === "denendi" ? "Denendi ✓" : "Bu hafta denenecek"}</span>
                <span style="font-size:0.78rem; color:var(--muted);">${esc(s.yasEtiket)}</span>
              </div>
              <h3><span aria-hidden="true">${s.simge}</span> ${esc(s.baslik)}</h3>
              <p>${esc(adimMetni(s, it.kip))}</p>
              <p style="font-size:0.84rem; color:var(--muted);"><strong>Söz:</strong> ${esc(s.cumle)}</p>
              <div class="dugme-sira no-print">
                <button type="button" class="btn kucuk" data-eylem="adimDurum" data-aid="${esc(it.id)}">${it.durum === "denendi" ? "Yeniden denenecek" : "Denedik ✓"}</button>
                <button type="button" class="btn kucuk" data-durum="${s.id}">Duruma dön</button>
                <button type="button" class="btn kucuk" data-eylem="adimSil" data-aid="${esc(it.id)}">Kaldır</button>
              </div>
            </article>`;
          })
          .join("")}
      </div>
      <div class="dugme-sira no-print">
        <button type="button" class="btn ana" data-eylem="yazdir">🖨️ Haftalık kartı yazdır / PDF</button>
        <button type="button" class="btn" data-eylem="adimKopyala">📋 Adımlarımı kopyala</button>
        <button type="button" class="btn" data-eylem="adimTemizle">Listeyi temizle</button>
      </div>
    `;
  }

  /* ─── Anlık Atlas İçi Arama (/ veya Ctrl+K) ─── */
  function buildSearchIndex() {
    const items = [];
    A.senaryolar.forEach((s) => items.push({ tur: "Durum", baslik: `${s.simge} ${s.baslik}`, alt: s.ozet, hay: norm(`${s.baslik} ${s.ozet} ${s.neden} ${s.adim} ${s.yasEtiket}`), go: () => openDurum(s.id) }));
    A.yasDonemleri.forEach((y) => items.push({ tur: "Yaş", baslik: `${y.aralik} · ${y.ad}`, alt: y.ozet, hay: norm(`${y.aralik} ${y.ad} ${y.ozet} ${y.kizIsaret} ${y.kilavuz}`), go: () => { state.yasId = y.id; go("yas"); } }));
    A.gunlukRitim.forEach((r) => items.push({ tur: "Çizelge", baslik: `${r.saat} · ${r.ad}`, alt: r.tetikleyici, hay: norm(`${r.saat} ${r.ad} ${r.tetikleyici} ${r.onleyici}`), go: () => go("cizelge") }));
    A.provalar.forEach((p) => items.push({ tur: "Prova", baslik: p.baslik, alt: p.baglam, hay: norm(`${p.baslik} ${p.baglam} ${p.replik}`), go: () => { state.provaId = p.id; state.provaSecim = null; go("prova"); } }));
    A.okulSenaryolari.forEach((o) => items.push({ tur: "Okul & RAM", baslik: o.baslik, alt: o.ozet, hay: norm(`${o.etiket} ${o.baslik} ${o.ozet} ${o.gerekli}`), go: () => { state.okulSenaryoId = o.id; go("okul"); } }));
    A.kaynaklar.forEach((k) => items.push({ tur: "Kaynak", baslik: `${k.yazar.split(",")[0]} (${k.yil}) — ${k.baslik}`, alt: k.ozet, hay: norm(`${k.yazar} ${k.baslik} ${k.dergi} ${k.ozet} ${k.doi} ${k.yil}`), go: () => { state.kaynakAra = k.yazar.split(" ")[0]; state.kaynakTema = "hepsi"; go("kaynakca"); } }));
    return items;
  }
  const SEARCH_ITEMS = buildSearchIndex();
  let lastSearchMatches = [];

  function openSearch() {
    const modal = document.getElementById("searchModal");
    modal.hidden = false;
    const inp = document.getElementById("searchInput");
    inp.value = "";
    renderSearchResults("");
    inp.focus();
  }
  function closeSearch() {
    document.getElementById("searchModal").hidden = true;
  }
  function renderSearchResults(q) {
    const nq = norm(q.trim());
    lastSearchMatches = nq ? SEARCH_ITEMS.filter((it) => it.hay.includes(nq)).slice(0, 18) : SEARCH_ITEMS.slice(0, 10);
    const box = document.getElementById("searchResults");
    if (!lastSearchMatches.length) {
      box.innerHTML = `<div style="padding:14px; color:var(--muted); font-size:0.88rem;">Eşleşen içerik bulunamadı. Farklı bir sözcük deneyin (ör. uyku, LGS, kız, ödev, Daley).</div>`;
      return;
    }
    box.innerHTML = lastSearchMatches
      .map(
        (it, i) => `
      <button type="button" class="sb-item" data-sr="${i}">
        <strong><span class="tag tag-accent">${esc(it.tur)}</span> ${esc(it.baslik)}</strong>
        <span>${esc(it.alt)}</span>
      </button>`
      )
      .join("");
  }

  /* ─── Gizlilik Penceresi ─── */
  function openModal(baslik, html) {
    document.getElementById("pencere-kok").innerHTML = `
      <div class="perde" data-eylem="modalKapat"></div>
      <div class="pencere" role="dialog" aria-modal="true" aria-labelledby="p-bas">
        <div class="pencere-ust"><h2 id="p-bas" style="font-size:1.2rem;">${esc(baslik)}</h2><button type="button" class="kapat" data-eylem="modalKapat" aria-label="Kapat">×</button></div>
        <div class="pencere-govde">${html}</div>
      </div>`;
  }
  function closeModal() {
    document.getElementById("pencere-kok").innerHTML = "";
  }

  /* ─── Çizim & Hash Yönlendirme ─── */
  const VIEWS = {
    kapak: viewKapak,
    ana: viewKapak,
    durumlar: viewDurumlar,
    yas: viewYas,
    cizelge: viewCizelge,
    prova: viewProva,
    anla: viewAnla,
    okul: viewOkul,
    kaynakca: viewKaynakca,
    adimlarim: viewAdimlarim
  };

  function updateNavBadges() {
    const tabAdim = document.getElementById("tab-adimlarim");
    if (tabAdim) tabAdim.textContent = adimlarim.length ? `Adımlarım (${adimlarim.length})` : "Adımlarım";
    const active = state.view === "ana" ? "kapak" : state.view;
    document.querySelectorAll("[data-gez]").forEach((b) => {
      const on = b.dataset.gez === active;
      b.setAttribute("aria-selected", String(on));
    });
  }

  function render(scrollTop) {
    const ana = document.getElementById("ana");
    ana.innerHTML = (VIEWS[state.view] || viewKapak)();
    updateNavBadges();
    if (scrollTop) {
      window.scrollTo(0, 0);
    }
    updateReadProgress();
  }

  function go(view, push = true) {
    const v = view === "ana" ? "kapak" : VIEWS[view] ? view : "kapak";
    state.view = v;
    if (push) {
      try { history.pushState(null, "", "#" + v); } catch {}
    }
    render(true);
  }

  function openDurum(id, push = true) {
    if (!A.senaryolar.some((s) => s.id === id)) return go("durumlar", push);
    state.durumId = id;
    state.kip = "adim";
    state.soruSecim = null;
    state.view = "durumlar";
    if (push) {
      try { history.pushState(null, "", "#durum-" + id); } catch {}
    }
    render(true);
  }

  function readHash() {
    const h = decodeURIComponent((location.hash || "").replace(/^#/, "")).trim();
    if (h.startsWith("durum-")) return openDurum(h.slice(6), false);
    if (h && VIEWS[h]) return go(h, false);
    go("kapak", false);
  }

  function updateReadProgress() {
    const bar = document.getElementById("readProgBar");
    if (!bar) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    bar.style.width = Math.min(100, Math.max(0, (window.scrollY / max) * 100)) + "%";
  }

  /* ─── Olay Dinleyicileri ─── */
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-gez],[data-durum],[data-tema],[data-fs],[data-dyas],[data-dalan],[data-kip],[data-soru],[data-yasdonem],[data-provaid],[data-provasec],[data-okulsc],[data-ktema],[data-ksira],[data-eylem],[data-sr]");
    if (!el) return;
    const d = el.dataset;

    if (d.tema) return temaUygula(d.tema);
    if (d.fs) return yaziUygula(d.fs);
    if (d.sr !== undefined) {
      const m = lastSearchMatches[Number(d.sr)];
      closeSearch();
      if (m) m.go();
      return;
    }
    if (d.gez) return go(d.gez);
    if (d.durum) {
      const sameView = state.view === "durumlar";
      state.durumId = d.durum;
      state.kip = "adim";
      state.soruSecim = null;
      if (sameView) {
        try { history.replaceState(null, "", "#durum-" + d.durum); } catch {}
        render(false);
        if (window.innerWidth < 960) {
          const det = document.getElementById("durum-detay");
          if (det) det.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else {
        openDurum(d.durum);
      }
      return;
    }
    if (d.dyas) { state.durumYas = d.dyas; return render(false); }
    if (d.dalan) { state.durumAlan = d.dalan; return render(false); }
    if (d.kip) { state.kip = d.kip; return render(false); }
    if (d.soru !== undefined) { state.soruSecim = Number(d.soru); return render(false); }
    if (d.yasdonem) { state.yasId = d.yasdonem; return render(true); }
    if (d.provaid) { state.provaId = d.provaid; state.provaSecim = null; return render(false); }
    if (d.provasec !== undefined) { state.provaSecim = Number(d.provasec); return render(false); }
    if (d.okulsc) { state.okulSenaryoId = d.okulsc; return render(false); }
    if (d.ktema) { state.kaynakTema = d.ktema; return render(false); }
    if (d.ksira) { state.kaynakSira = d.ksira; return render(false); }

    const s = A.senaryolar.find((x) => x.id === state.durumId) || A.senaryolar[0];
    switch (d.eylem) {
      case "durumSifirla":
        state.durumYas = "hepsi"; state.durumAlan = "hepsi"; state.durumAra = ""; return render(false);
      case "kaynakSifirla":
        state.kaynakTema = "hepsi"; state.kaynakSira = "yeni"; state.kaynakAra = ""; return render(false);
      case "adimEkle":
        if (adimlarim.length >= ADIM_SINIRI) return bildir(`Oturum listesi dolu (${ADIM_SINIRI}).`);
        adimlarim = [{ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), senaryo: s.id, kip: state.kip, durum: "denenecek" }, ...adimlarim];
        updateNavBadges();
        return bildir("Oturumluk Adımlarım listesine eklendi");
      case "adimDurum":
        adimlarim = adimlarim.map((x) => x.id === d.aid ? { ...x, durum: x.durum === "denendi" ? "denenecek" : "denendi" } : x);
        return render(false);
      case "adimSil":
        adimlarim = adimlarim.filter((x) => x.id !== d.aid);
        return render(false);
      case "adimTemizle":
        adimlarim = [];
        return render(false);
      case "adimKopyala": {
        const lines = adimlarim.map((k) => {
          const sn = A.senaryolar.find((x) => x.id === k.senaryo);
          return sn ? `- [${k.durum === "denendi" ? "x" : " "}] ${sn.baslik}: ${adimMetni(sn, k.kip)}` : "";
        }).filter(Boolean);
        return kopyala("DEHB'de Bu Hafta Denenecek Adımlarım (Kişisel veri içermez)\n" + lines.join("\n"), "Adımlar panoya kopyalandı");
      }
      case "sozKopyala":
        return kopyala(s.cumle, "Kullanılabilecek söz panoya kopyalandı");
      case "ozetKopyala":
        return kopyala(`Bakım veren için genel not (Kişisel veri içermez)\nDurum: ${s.baslik}\nDenenecek adım: ${adimMetni(s, state.kip)}\nKullanılabilecek söz: ${s.cumle}\nNot: Genel psikoeğitim içeriğidir; paylaşmadan önce düzenleyin.`, "Bakım veren özeti panoya kopyalandı");
      case "ogrKopyala": {
        const txt = [
          "ÖĞRETMEN GÖRÜŞMESİ HAZIRLIK KARTI",
          `1. Bir güçlü yan: ${ogrNot.guclu || "(belirtilmedi)"}`,
          `2. Yorumsuz gözlem: ${ogrNot.gozlem || "(belirtilmedi)"}`,
          `3. Bir haftalık tek istek: ${ogrNot.istek || "(belirtilmedi)"}`,
          `4. Başarı göstergesi: ${ogrNot.gosterge || "(belirtilmedi)"}`,
          `5. Yeniden konuşma tarihi: ${ogrNot.tarih || "(belirtilmedi)"}`,
          "",
          "Kaynak: DEHB'de Bir Sonraki Adım (hypothermia15.github.io/dehb-sonraki-adim)"
        ].join("\n");
        return kopyala(txt, "Öğretmen görüşme kartı panoya kopyalandı");
      }
      case "ogrTemizle":
        ogrNot = { guclu: "", gozlem: "", istek: "", gosterge: "", tarih: "" };
        render(false);
        return bildir("Görüşme kartı temizlendi");
      case "yazdir":
        return window.print();
      case "gizlilik":
        return openModal(
          "Gizlilik, Veri Kaydetmeme ve Klinik Sınırlar",
          `<p><strong>Denetim sizde · Sıfır kişisel veri:</strong> Hesap gerekmez. Seçtiğiniz adımlar ve doldurduğunuz öğretmen görüşme kartı <strong>tarayıcıya kalıcı olarak kaydedilmez</strong>; yalnızca açık oturum belleğinde tutulur ve sayfa kapatıldığında silinir. <code>localStorage</code> yalnızca okuma temanızı ve yazı boyutu tercihinizi saklar.</p>
           <p><strong>Klinik sınır:</strong> Bu atlas bilgilendirme ve psikoeğitim amaçlıdır; tanı koymaz, ilaç dozu önermez, hekim muayenesinin yerini tutmaz. Acil güvenlik riskinde <strong>112</strong>, ihmal/istismar/şiddet şüphesinde <strong>ALO 183</strong> ile iletişime geçin.</p>`
        );
      case "modalKapat":
        return closeModal();
    }
  });

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "searchInput") return renderSearchResults(t.value);
    if (t.id === "durumAra") {
      state.durumAra = t.value;
      const pos = t.selectionStart;
      render(false);
      const el = document.getElementById("durumAra");
      if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch {} }
      return;
    }
    if (t.id === "kaynakAra") {
      state.kaynakAra = t.value;
      const pos = t.selectionStart;
      render(false);
      const el = document.getElementById("kaynakAra");
      if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch {} }
      return;
    }
    if (t.dataset && t.dataset.ogr && Object.prototype.hasOwnProperty.call(ogrNot, t.dataset.ogr)) {
      ogrNot[t.dataset.ogr] = t.value;
    }
  });

  document.getElementById("araAc").addEventListener("click", openSearch);
  document.getElementById("searchClose").addEventListener("click", closeSearch);
  document.getElementById("searchModal").addEventListener("click", (e) => {
    if (e.target.id === "searchModal") closeSearch();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeSearch(); closeModal(); return; }
    const tag = (document.activeElement && document.activeElement.tagName) || "";
    if ((e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
      e.preventDefault();
      openSearch();
    }
  });

  window.addEventListener("scroll", updateReadProgress, { passive: true });
  window.addEventListener("popstate", readHash);

  // Başlatma
  temizleEskiKayitlar();
  const trc = tercihOku();
  temaUygula(trc.tema || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  yaziUygula(trc.fs || "m");
  readHash();

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
