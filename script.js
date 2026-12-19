/* =========================================================
   SİÜHBS - Siirt Üniversitesi Hastanesi Bilgi Yönetim Sistemi
   Tek sayfa uygulama (SPA) mantığı
   Not: Bu bir ön yüz (frontend) projesidir. Kullanıcılar ve
   randevular tarayıcının localStorage alanında tutulur. Gerçek bir
   sistemde bu veriler sunucuda, şifreler ise hash'lenerek saklanmalıdır.
   ========================================================= */

/* ---------------- VERİLER ---------------- */
const BOLUMLER = [
    { id: "dahiliye",   ad: "Dahiliye",                 ikon: "fa-stethoscope",       aciklama: "İç hastalıklarının tanı, tedavi ve takibi; diyabet, tansiyon ve kronik hastalıklar." },
    { id: "kardiyoloji", ad: "Kardiyoloji",             ikon: "fa-heart-pulse",       aciklama: "Kalp ve damar hastalıkları, EKG, efor testi ve ekokardiyografi hizmetleri." },
    { id: "cocuk",      ad: "Çocuk Sağlığı ve Hastalıkları", ikon: "fa-baby",         aciklama: "0-18 yaş grubu çocukların büyüme takibi, aşı ve hastalık tedavileri." },
    { id: "kadin",      ad: "Kadın Hastalıkları ve Doğum", ikon: "fa-person-pregnant", aciklama: "Gebelik takibi, doğum, jinekolojik muayene ve tedavi hizmetleri." },
    { id: "ortopedi",   ad: "Ortopedi ve Travmatoloji", ikon: "fa-bone",              aciklama: "Kemik, eklem ve kas hastalıkları, kırık tedavisi ve spor yaralanmaları." },
    { id: "goz",        ad: "Göz Hastalıkları",         ikon: "fa-eye",               aciklama: "Görme muayenesi, katarakt, glokom ve retina hastalıkları." },
    { id: "kbb",        ad: "Kulak Burun Boğaz",        ikon: "fa-ear-listen",        aciklama: "Kulak, burun, boğaz ve baş-boyun bölgesi hastalıkları ile işitme testleri." },
    { id: "noroloji",   ad: "Nöroloji",                 ikon: "fa-brain",             aciklama: "Baş ağrısı, epilepsi, inme ve sinir sistemi hastalıklarının tedavisi." },
    { id: "cerrahi",    ad: "Genel Cerrahi",            ikon: "fa-kit-medical",        aciklama: "Karın bölgesi, sindirim sistemi ve yumuşak doku cerrahisi." },
    { id: "dermatoloji", ad: "Dermatoloji",             ikon: "fa-hand-dots",         aciklama: "Cilt, saç ve tırnak hastalıklarının tanı ve tedavisi." },
    { id: "psikiyatri", ad: "Psikiyatri",               ikon: "fa-comment-medical",   aciklama: "Ruh sağlığı değerlendirmesi, danışmanlık ve tedavi hizmetleri." },
    { id: "uroloji",    ad: "Üroloji",                  ikon: "fa-droplet",           aciklama: "Böbrek, mesane ve idrar yolu hastalıkları ile erkek sağlığı." }
];

const DOKTORLAR = [
    { id: 1,  unvan: "Prof. Dr.",       ad: "Mehmet Aydın",     bolum: "dahiliye" },
    { id: 2,  unvan: "Uzm. Dr.",        ad: "Zeynep Kaya",      bolum: "dahiliye" },
    { id: 3,  unvan: "Doç. Dr.",        ad: "Ali Rıza Demirtaş", bolum: "kardiyoloji" },
    { id: 4,  unvan: "Dr. Öğr. Üyesi",  ad: "Elif Şahin",       bolum: "kardiyoloji" },
    { id: 5,  unvan: "Prof. Dr.",       ad: "Hatice Yıldırım",  bolum: "cocuk" },
    { id: 6,  unvan: "Uzm. Dr.",        ad: "Burak Çelik",      bolum: "cocuk" },
    { id: 7,  unvan: "Doç. Dr.",        ad: "Merve Arslan",     bolum: "kadin" },
    { id: 8,  unvan: "Uzm. Dr.",        ad: "Fatma Doğan",      bolum: "kadin" },
    { id: 9,  unvan: "Prof. Dr.",       ad: "Hasan Koç",        bolum: "ortopedi" },
    { id: 10, unvan: "Dr. Öğr. Üyesi",  ad: "Emre Kurt",        bolum: "ortopedi" },
    { id: 11, unvan: "Doç. Dr.",        ad: "Selin Öztürk",     bolum: "goz" },
    { id: 12, unvan: "Uzm. Dr.",        ad: "Okan Aslan",       bolum: "goz" },
    { id: 13, unvan: "Dr. Öğr. Üyesi",  ad: "Kerem Polat",      bolum: "kbb" },
    { id: 14, unvan: "Uzm. Dr.",        ad: "Esra Güneş",       bolum: "kbb" },
    { id: 15, unvan: "Prof. Dr.",       ad: "İbrahim Tekin",    bolum: "noroloji" },
    { id: 16, unvan: "Uzm. Dr.",        ad: "Gizem Akın",       bolum: "noroloji" },
    { id: 17, unvan: "Doç. Dr.",        ad: "Murat Erdoğan",    bolum: "cerrahi" },
    { id: 18, unvan: "Uzm. Dr.",        ad: "Serkan Bulut",     bolum: "cerrahi" },
    { id: 19, unvan: "Dr. Öğr. Üyesi",  ad: "Ayşegül Kılıç",    bolum: "dermatoloji" },
    { id: 20, unvan: "Uzm. Dr.",        ad: "Cem Özdemir",      bolum: "dermatoloji" },
    { id: 21, unvan: "Doç. Dr.",        ad: "Nur Yalçın",       bolum: "psikiyatri" },
    { id: 22, unvan: "Uzm. Dr.",        ad: "Tolga Karaca",     bolum: "psikiyatri" },
    { id: 23, unvan: "Prof. Dr.",       ad: "Murat Aras",      bolum: "uroloji" },
    { id: 24, unvan: "Uzm. Dr.",        ad: "Deniz Avcı",       bolum: "uroloji" }
];

// Doktorlar sayfasında en başta gösterilen baş hekim kartı
// (Adını ve mesajını buradan değiştirebilirsiniz. Fotoğrafı: img/doktorlar/bashekim.jpg)
const BAS_HEKIM = {
    id: "bashekim",
    unvan: "Prof. Dr.",
    ad: "Osman Karaburç",
    gorev: "Baş Hekim",
    mesaj: "Siirt Üniversitesi Hastanesi olarak; uzman kadromuz, modern altyapımız ve hasta odaklı hizmet anlayışımızla bölgemizin sağlığı için çalışıyoruz. Hastanemize gösterdiğiniz güven için teşekkür eder, sağlıklı günler dilerim."
};

const DUYURULAR = [
    { tarih: "2026-12-10", etiket: "Duyuru",  baslik: "Online randevu sistemi yenilendi", metin: "SİÜHBS üzerinden artık bölüm, doktor ve saat seçerek birkaç adımda randevu alabilirsiniz." },
    { tarih: "2026-12-05", etiket: "Sağlık",  baslik: "Grip aşısı uygulamaları başladı", metin: "65 yaş üstü ve kronik hastalığı olan vatandaşlarımız aile hekimleri veya polikliniklerimize başvurabilir." },
    { tarih: "2026-11-28", etiket: "Etkinlik", baslik: "Dünya Diyabet Günü semineri", metin: "Dahiliye bölümümüzün düzenlediği bilgilendirme semineri konferans salonumuzda gerçekleştirildi." }
];

const DEMO_TAHLILLER = [
    { tarih: "2026-11-20", test: "Hemoglobin (HGB)",  sonuc: "13.8 g/dL",  referans: "12.0 - 16.0", durum: "normal" },
    { tarih: "2026-11-20", test: "Açlık Kan Şekeri",  sonuc: "112 mg/dL",  referans: "70 - 100",    durum: "yuksek" },
    { tarih: "2026-11-20", test: "Total Kolesterol",  sonuc: "186 mg/dL",  referans: "< 200",       durum: "normal" },
    { tarih: "2026-11-20", test: "D Vitamini",        sonuc: "14 ng/mL",   referans: "30 - 100",    durum: "dusuk" },
    { tarih: "2026-11-20", test: "TSH",               sonuc: "2.1 mIU/L",  referans: "0.4 - 4.0",   durum: "normal" }
];

const SAATLER = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"];
const SAYFALAR = ["anasayfa", "doktorlar", "birimler", "hakkimizda", "giris", "randevu", "hesabim"];
const GIRIS_GEREKLI = ["hesabim"];

/* ---------------- YARDIMCI FONKSİYONLAR ---------------- */
const $ = (s, k = document) => k.querySelector(s);
const $$ = (s, k = document) => [...k.querySelectorAll(s)];

// Türkçe karakterleri sadeleştirerek arama yapar (ç->c, ğ->g ...)
function sadelestir(metin) {
    return metin.toLocaleLowerCase("tr")
        .replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i")
        .replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u").trim();
}

function basHarfler(ad) {
    return ad.split(" ").filter(Boolean).map(p => p[0]).slice(0, 2).join("").toLocaleUpperCase("tr");
}

/* ---------------- DOKTOR FOTOĞRAFLARI ----------------
   img/doktorlar/<id>.jpg / .jpeg / .png / .webp aranır (fotoğrafları bu klasöre koyun).
   Fotoğrafı olmayan doktorlarda baş harfler gösterilir. */

// Klasördeki fotoğraf için sırayla denenecek uzantılar
const FOTO_UZANTILARI = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG"];

function fotoHtml(d, sinif) {
    return `<img class="${sinif}" src="img/doktorlar/${d.id}.${FOTO_UZANTILARI[0]}" data-id="${d.id}" data-uzanti="0" data-harf="${basHarfler(d.ad)}" alt="${d.unvan} ${d.ad}" onerror="fotoHata(this)">`;
}

function fotoHata(img) {
    // 1) Klasörde başka uzantıyla kayıtlı olabilir: sıradaki uzantıyı dene
    const sira = Number(img.dataset.uzanti);
    if (!Number.isNaN(sira) && sira + 1 < FOTO_UZANTILARI.length) {
        img.dataset.uzanti = sira + 1;
        img.src = `img/doktorlar/${img.dataset.id}.${FOTO_UZANTILARI[sira + 1]}`;
        return;
    }
    // 2) Hiçbir uzantıda fotoğraf yoksa baş harfleri göster
    const harf = document.createElement("span");
    harf.className = img.className + " foto-yok";
    harf.textContent = img.dataset.harf;
    img.replaceWith(harf);
}

function bolumBul(id) { return BOLUMLER.find(b => b.id === id); }
function doktorBul(id) { return DOKTORLAR.find(d => d.id === Number(id)); }

function tarihYaz(iso, secenek = { day: "numeric", month: "long", year: "numeric", weekday: "long" }) {
    const [y, a, g] = iso.split("-").map(Number);
    return new Date(y, a - 1, g).toLocaleDateString("tr-TR", secenek);
}

function isoTarih(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function guvenliMetin(m) {
    const div = document.createElement("div");
    div.textContent = m;
    return div.innerHTML;
}

// T.C. Kimlik No algoritma kontrolü
function tcGecerliMi(tc) {
    if (!/^[1-9][0-9]{10}$/.test(tc)) return false;
    const d = tc.split("").map(Number);
    const tek = d[0] + d[2] + d[4] + d[6] + d[8];
    const cift = d[1] + d[3] + d[5] + d[7];
    const onuncu = ((tek * 7 - cift) % 10 + 10) % 10;
    const onbirinci = d.slice(0, 10).reduce((a, b) => a + b, 0) % 10;
    return d[9] === onuncu && d[10] === onbirinci;
}

/* ---------------- DEPOLAMA (localStorage) ---------------- */
const bellek = {};
const depo = {
    al(anahtar, varsayilan) {
        try {
            const v = localStorage.getItem(anahtar);
            return v ? JSON.parse(v) : varsayilan;
        } catch { return bellek[anahtar] ?? varsayilan; }
    },
    yaz(anahtar, deger) {
        try { localStorage.setItem(anahtar, JSON.stringify(deger)); }
        catch { bellek[anahtar] = deger; }
    },
    sil(anahtar) {
        try { localStorage.removeItem(anahtar); sessionStorage.removeItem(anahtar); }
        catch { delete bellek[anahtar]; }
    }
};

function kullanicilar() { return depo.al("siuhbs_kullanicilar", []); }
function randevular() { return depo.al("siuhbs_randevular", []); }

// İlk açılışta deneme hesabını ve örnek bir geçmiş randevuyu oluştur
function demoVerisiHazirla() {
    const k = kullanicilar();
    if (!k.some(x => x.tc === "12345678950")) {
        k.push({ tc: "12345678950", ad: "Ayşe", soyad: "Demir", tel: "0532 000 00 00", dogum: "1995-04-12", sifre: "123456" });
        depo.yaz("siuhbs_kullanicilar", k);
        const r = randevular();
        r.push({ id: Date.now(), tc: "12345678950", doktorId: 2, bolum: "dahiliye", tarih: "2026-11-18", saat: "10:30", sikayet: "Kontrol", durum: "aktif" });
        depo.yaz("siuhbs_randevular", r);
    }
}

/* ---------------- OTURUM ---------------- */
let aktifKullanici = null;

function oturumYukle() {
    let tc = null;
    try { tc = JSON.parse(localStorage.getItem("siuhbs_oturum")) || JSON.parse(sessionStorage.getItem("siuhbs_oturum")); }
    catch { tc = bellek.siuhbs_oturum || null; }
    aktifKullanici = tc ? kullanicilar().find(k => k.tc === tc) || null : null;
    ustMenuGuncelle();
}

function oturumAc(kullanici, hatirla) {
    aktifKullanici = kullanici;
    try {
        (hatirla ? localStorage : sessionStorage).setItem("siuhbs_oturum", JSON.stringify(kullanici.tc));
    } catch { bellek.siuhbs_oturum = kullanici.tc; }
    ustMenuGuncelle();
}

function oturumKapat() {
    aktifKullanici = null;
    depo.sil("siuhbs_oturum");
    delete bellek.siuhbs_oturum;
    ustMenuGuncelle();
    bildirim("Güvenli bir şekilde çıkış yaptınız.", "bilgi");
    git("anasayfa");
}

function ustMenuGuncelle() {
    const girisli = !!aktifKullanici;
    $("#girisBtn").hidden = girisli;
    $("#kullaniciMenu").hidden = !girisli;
    $("#mobilGirisLink").textContent = girisli ? "Hesabım" : "Giriş Yap";
    $("#mobilGirisLink").setAttribute("href", girisli ? "#hesabim" : "#giris");
    if (girisli) {
        $("#kullaniciHarf").textContent = aktifKullanici.ad[0].toLocaleUpperCase("tr");
        $("#kullaniciAdKisa").textContent = aktifKullanici.ad;
    }
}

/* ---------------- YÖNLENDİRME (SAYFA GEÇİŞLERİ) ---------------- */
let bekleyen = {};          // bir sonraki sayfa için seçenekler (sekme, kaydırma vb.)
let girisSonrasi = null;    // giriş yaptıktan sonra dönülecek sayfa

function git(sayfa, secenekler = {}) {
    bekleyen = secenekler;
    const hedef = "#" + sayfa;
    if (location.hash === hedef) sayfaGoster();
    else location.hash = hedef;
}

function sayfaGoster() {
    let sayfa = location.hash.replace("#", "") || "anasayfa";
    if (!SAYFALAR.includes(sayfa)) sayfa = "anasayfa";
    if (sayfa !== "giris") girisSonrasi = null;

    if (GIRIS_GEREKLI.includes(sayfa) && !aktifKullanici) {
        girisSonrasi = { sayfa, secenekler: bekleyen };
        bildirim("Bu sayfayı görüntülemek için giriş yapmalısınız.", "bilgi");
        bekleyen = {};
        history.replaceState(null, "", "#giris");
        sayfa = "giris";
    }
    if (sayfa === "giris" && aktifKullanici) {
        history.replaceState(null, "", "#hesabim");
        sayfa = "hesabim";
    }

    $$(".sayfa").forEach(s => (s.hidden = s.id !== "sayfa-" + sayfa));
    $$(".menu-link").forEach(l => l.classList.toggle("aktif", l.dataset.link === sayfa));
    $("#menu").classList.remove("acik");
    $("#kullaniciMenu").classList.remove("acik");

    // Sayfaya özel hazırlıklar
    if (sayfa === "randevu") randevuSayfasiHazirla();
    if (sayfa === "hesabim") hesapSayfasiHazirla(bekleyen.sekme);
    if (sayfa === "giris") girisSekmesi(bekleyen.kayit ? "kayitFormu" : "girisFormu");
    if (sayfa === "doktorlar") doktorlariListele();

    const kaydir = bekleyen.kaydir;
    bekleyen = {};
    if (kaydir && document.getElementById(kaydir)) {
        setTimeout(() => document.getElementById(kaydir).scrollIntoView({ behavior: "smooth" }), 60);
    } else {
        window.scrollTo({ top: 0, behavior: "auto" });
    }
    document.title = sayfaBasligi(sayfa) + " | SİÜHBS";
}

function sayfaBasligi(s) {
    return { anasayfa: "Ana Sayfa", doktorlar: "Doktorlarımız", birimler: "Tıbbi Birimler", hakkimizda: "Hakkımızda", giris: "Giriş Yap", randevu: "Randevu Al", hesabim: "Hesabım" }[s];
}

/* ---------------- ANA SAYFA ---------------- */
function duyurulariListele() {
    $("#duyuruListesi").innerHTML = DUYURULAR.map((d, i) => {
        const [y, a, g] = d.tarih.split("-").map(Number);
        const ay = new Date(y, a - 1, g).toLocaleDateString("tr-TR", { month: "short" });
        return `
        <article class="duyuru-kart" data-duyuru="${i}">
            <div class="duyuru-tarih"><strong>${g}</strong><span>${ay}</span></div>
            <div>
                <span class="rozet">${d.etiket}</span>
                <h4>${d.baslik}</h4>
                <p>${d.metin}</p>
            </div>
        </article>`;
    }).join("");
}

function birimKarti(b) {
    const sayi = DOKTORLAR.filter(d => d.bolum === b.id).length;
    return `
    <div class="birim-kart">
        <div class="ikon"><i class="fa-solid ${b.ikon}"></i></div>
        <h3>${b.ad}</h3>
        <p>${b.aciklama}</p>
        <div class="birim-alt">
            <small><i class="fa-solid fa-user-doctor"></i> ${sayi} hekim</small>
            <button class="metin-link" data-birim-doktor="${b.id}" type="button">Doktorlar <i class="fa-solid fa-arrow-right"></i></button>
        </div>
    </div>`;
}

function birimleriListele() {
    $("#oneCikanBirimler").innerHTML = BOLUMLER.slice(0, 8).map(birimKarti).join("");
    $("#birimListesi").innerHTML = BOLUMLER.map(birimKarti).join("");
}

function sayaclariBaslat() {
    const sayaclar = $$("[data-sayac]");
    const calistir = el => {
        const hedef = Number(el.dataset.sayac);
        const baslangic = performance.now();
        const sure = 1400;
        const adim = an => {
            const ilerleme = Math.min((an - baslangic) / sure, 1);
            el.textContent = Math.floor(hedef * (1 - Math.pow(1 - ilerleme, 3)));
            if (ilerleme < 1) requestAnimationFrame(adim);
        };
        requestAnimationFrame(adim);
    };
    if (!("IntersectionObserver" in window)) { sayaclar.forEach(s => (s.textContent = s.dataset.sayac)); return; }
    const gozlemci = new IntersectionObserver(girdiler => {
        girdiler.forEach(g => { if (g.isIntersecting) { calistir(g.target); gozlemci.unobserve(g.target); } });
    }, { threshold: .5 });
    sayaclar.forEach(s => gozlemci.observe(s));
}

/* ---------------- ARAMA ---------------- */
const ARAMA_SAYFALARI = [
    { ad: "Online Randevu Al", ikon: "fa-calendar-check", sayfa: "randevu" },
    { ad: "Tahlil Sonuçları (E-Sonuç)", ikon: "fa-vial", sayfa: "hesabim", sekme: "tahliller" },
    { ad: "Hakkımızda", ikon: "fa-circle-info", sayfa: "hakkimizda" },
    { ad: "İletişim ve Ulaşım", ikon: "fa-location-dot", sayfa: "hakkimizda", kaydir: "iletisim" },
    { ad: "Hasta Girişi / Kayıt", ikon: "fa-user", sayfa: "giris" }
];

let aramaSecili = -1;

function aramaYap(sorgu) {
    const kutu = $("#aramaSonuc");
    const s = sadelestir(sorgu);
    if (s.length < 2) { kutu.classList.remove("acik"); return; }

    const doktorSonuc = DOKTORLAR.filter(d => sadelestir(d.ad).includes(s) || sadelestir(bolumBul(d.bolum).ad).includes(s)).slice(0, 5);
    const bolumSonuc = BOLUMLER.filter(b => sadelestir(b.ad).includes(s)).slice(0, 4);
    const sayfaSonuc = ARAMA_SAYFALARI.filter(p => sadelestir(p.ad).includes(s));

    let html = "";
    if (bolumSonuc.length) {
        html += `<div class="grup-baslik">Bölümler</div>` + bolumSonuc.map(b =>
            `<a href="#doktorlar" data-arama-bolum="${b.id}"><i class="fa-solid ${b.ikon}"></i> ${b.ad}</a>`).join("");
    }
    if (doktorSonuc.length) {
        html += `<div class="grup-baslik">Doktorlar</div>` + doktorSonuc.map(d =>
            `<a href="#randevu" data-arama-doktor="${d.id}">${fotoHtml(d, "arama-foto")} ${d.unvan} ${d.ad} <small>${bolumBul(d.bolum).ad}</small></a>`).join("");
    }
    if (sayfaSonuc.length) {
        html += `<div class="grup-baslik">Hizmetler</div>` + sayfaSonuc.map(p =>
            `<a href="#${p.sayfa}" ${p.sekme ? `data-sekme="${p.sekme}"` : ""} ${p.kaydir ? `data-kaydir="${p.kaydir}"` : ""}><i class="fa-solid ${p.ikon}"></i> ${p.ad}</a>`).join("");
    }
    kutu.innerHTML = html || `<div class="bos"><i class="fa-regular fa-face-frown"></i> "${guvenliMetin(sorgu)}" için sonuç bulunamadı.</div>`;
    kutu.classList.add("acik");
    aramaSecili = -1;
}

function aramaKapat() {
    $("#aramaSonuc").classList.remove("acik");
}

/* ---------------- DOKTORLAR ---------------- */
function doktorlariListele() {
    const ara = sadelestir($("#doktorAra").value);
    const bolum = $("#doktorBolumFiltre").value;
    const liste = DOKTORLAR.filter(d =>
        (!bolum || d.bolum === bolum) &&
        (!ara || sadelestir(d.unvan + " " + d.ad).includes(ara) || sadelestir(bolumBul(d.bolum).ad).includes(ara))
    );
    // Baş hekim kartı: bölüm filtresi yokken ve arama ona uyuyorsa en başta gösterilir
    const basHekimGoster = !bolum && (!ara || sadelestir(`${BAS_HEKIM.unvan} ${BAS_HEKIM.ad} ${BAS_HEKIM.gorev}`).includes(ara));
    const toplam = liste.length + (basHekimGoster ? 1 : 0);
    $("#doktorSayisi").textContent = `${toplam} doktor listeleniyor`;
    $("#doktorListesi").innerHTML = (basHekimGoster ? basHekimKarti() : "") + (liste.length ? liste.map(d => {
        const b = bolumBul(d.bolum);
        return `
        <div class="doktor-kart">
            <div class="doktor-ust">${fotoHtml(d, "doktor-avatar")}</div>
            <div class="doktor-govde">
                <span class="unvan">${d.unvan}</span>
                <h3>${d.ad}</h3>
                <p class="brans"><i class="fa-solid ${b.ikon}"></i> ${b.ad}</p>
                <button class="btn btn-dolu" data-randevu-doktor="${d.id}" type="button"><i class="fa-regular fa-calendar-plus"></i> Randevu Al</button>
            </div>
        </div>`;
    }).join("") : (basHekimGoster ? "" : `<div class="bos-durum"><i class="fa-solid fa-user-doctor"></i>Aramanıza uygun doktor bulunamadı.</div>`));
}

function basHekimKarti() {
    const d = BAS_HEKIM;
    return `
        <div class="doktor-kart bas-hekim">
            <div class="doktor-ust">
                <span class="bas-hekim-rozet"><i class="fa-solid fa-star"></i> ${d.gorev}</span>
                ${fotoHtml(d, "doktor-avatar")}
            </div>
            <div class="doktor-govde">
                <span class="unvan">${d.unvan}</span>
                <h3>${d.ad}</h3>
                <p class="brans"><i class="fa-solid fa-hospital-user"></i> ${d.gorev}</p>
                <button class="btn btn-dolu" data-bashekim-mesaj type="button"><i class="fa-regular fa-envelope-open"></i> Baş Hekimin Mesajı</button>
            </div>
        </div>`;
}

function basHekimMesaji() {
    const d = BAS_HEKIM;
    modalAc(`
        <div class="bas-hekim-mesaj">
            ${fotoHtml(d, "doktor-avatar")}
            <span class="etiket-koyu">${d.gorev}</span>
            <h3>${d.unvan} ${d.ad}</h3>
            <p>${d.mesaj}</p>
        </div>`);
}

function filtreSecenekleriDoldur() {
    $("#doktorBolumFiltre").insertAdjacentHTML("beforeend", BOLUMLER.map(b => `<option value="${b.id}">${b.ad}</option>`).join(""));
}

/* ---------------- GİRİŞ / KAYIT ---------------- */
function girisSekmesi(formId) {
    $$(".sekme").forEach(s => s.classList.toggle("aktif", s.dataset.form === formId));
    $$(".kimlik-form").forEach(f => f.classList.toggle("aktif", f.id === formId));
    $$(".kimlik-form .hata").forEach(h => (h.textContent = ""));
    $$(".kimlik-form .form-grup").forEach(g => g.classList.remove("hatali"));
}

function alanHata(inputId, mesaj) {
    const grup = document.getElementById(inputId).closest(".form-grup");
    grup.classList.toggle("hatali", !!mesaj);
    grup.querySelector(".hata").textContent = mesaj || "";
    return !mesaj;
}

function girisYap(e) {
    e.preventDefault();
    const tc = $("#gTc").value.trim();
    const sifre = $("#gSifre").value;
    let gecerli = true;
    gecerli &= alanHata("gTc", !tc ? "T.C. kimlik numarası zorunludur." : !tcGecerliMi(tc) ? "Geçerli bir T.C. kimlik numarası girin." : "");
    gecerli &= alanHata("gSifre", !sifre ? "Şifre zorunludur." : "");
    if (!gecerli) return;

    const kullanici = kullanicilar().find(k => k.tc === tc);
    if (!kullanici || kullanici.sifre !== sifre) {
        alanHata("gSifre", "T.C. kimlik numarası veya şifre hatalı.");
        return;
    }
    oturumAc(kullanici, $("#gHatirla").checked);
    e.target.reset();
    bildirim(`Hoş geldiniz, ${kullanici.ad} ${kullanici.soyad}!`);
    const donus = girisSonrasi || { sayfa: "hesabim", secenekler: {} };
    girisSonrasi = null;
    git(donus.sayfa, donus.secenekler);
}

function kayitOl(e) {
    e.preventDefault();
    const v = id => $("#" + id).value.trim();
    let gecerli = true;
    gecerli &= alanHata("kAd", v("kAd").length < 2 ? "Adınızı girin." : "");
    gecerli &= alanHata("kSoyad", v("kSoyad").length < 2 ? "Soyadınızı girin." : "");
    gecerli &= alanHata("kTc", !tcGecerliMi(v("kTc")) ? "Geçerli bir T.C. kimlik numarası girin." :
        kullanicilar().some(k => k.tc === v("kTc")) ? "Bu T.C. kimlik numarası ile kayıt zaten var." : "");
    gecerli &= alanHata("kTel", !/^0?5\d{9}$/.test(v("kTel").replace(/\s/g, "")) ? "Telefonu 05xx xxx xx xx biçiminde girin." : "");
    gecerli &= alanHata("kDogum", !v("kDogum") ? "Doğum tarihinizi seçin." : new Date(v("kDogum")) > new Date() ? "Doğum tarihi ileri bir tarih olamaz." : "");
    gecerli &= alanHata("kSifre", v("kSifre").length < 6 ? "Şifre en az 6 karakter olmalıdır." : "");
    gecerli &= alanHata("kSifre2", v("kSifre2") !== v("kSifre") ? "Şifreler eşleşmiyor." : "");
    const kvkk = $("#kKvkk").checked;
    $("#kKvkkHata").textContent = kvkk ? "" : "Devam etmek için KVKK metnini onaylamalısınız.";
    if (!gecerli || !kvkk) return;

    const yeni = {
        tc: v("kTc"),
        ad: v("kAd").charAt(0).toLocaleUpperCase("tr") + v("kAd").slice(1),
        soyad: v("kSoyad").toLocaleUpperCase("tr"),
        tel: v("kTel"),
        dogum: v("kDogum"),
        sifre: v("kSifre")
    };
    const liste = kullanicilar();
    liste.push(yeni);
    depo.yaz("siuhbs_kullanicilar", liste);
    e.target.reset();
    oturumAc(yeni, false);
    bildirim("Kaydınız oluşturuldu. Hoş geldiniz!");
    const donus = girisSonrasi || { sayfa: "hesabim", secenekler: {} };
    girisSonrasi = null;
    git(donus.sayfa, donus.secenekler);
}

/* ---------------- RANDEVU SİHİRBAZI ---------------- */
const secim = { bolum: null, doktor: null, tarih: null, saat: null };
let aktifAdim = 1;

function randevuSayfasiHazirla() {
    const girisli = !!aktifKullanici;
    $("#randevuKilit").hidden = girisli;
    $("#randevuSihirbaz").hidden = !girisli;
    if (!girisli) { girisSonrasi = { sayfa: "randevu", secenekler: { ...bekleyen } }; return; }

    bolumSecenekleri();
    if (bekleyen.doktor) {
        const d = doktorBul(bekleyen.doktor);
        secim.bolum = d.bolum;
        secim.doktor = d.id;
        secim.tarih = null;
        secim.saat = null;
        bolumSecenekleri();
        doktorSecenekleri();
        tarihleriGoster();
        adimaGit(3);
    } else if (bekleyen.bolum) {
        secim.bolum = bekleyen.bolum;
        secim.doktor = secim.tarih = secim.saat = null;
        bolumSecenekleri();
        doktorSecenekleri();
        adimaGit(2);
    } else {
        Object.keys(secim).forEach(k => (secim[k] = null));
        bolumSecenekleri();
        adimaGit(1);
    }
}

function adimaGit(n) {
    aktifAdim = n;
    $$(".adim").forEach(a => {
        const no = Number(a.dataset.adim);
        a.classList.toggle("aktif", no === n);
        a.classList.toggle("tamam", no < n);
    });
    $$(".adim-icerik").forEach(i => i.classList.toggle("aktif", Number(i.dataset.adimIcerik) === n));
    if (n === 4) ozetGoster();
    const sihirbaz = $("#randevuSihirbaz");
    if (sihirbaz.getBoundingClientRect().top < 0) sihirbaz.scrollIntoView({ behavior: "smooth" });
}

function bolumSecenekleri() {
    $("#rBolumListesi").innerHTML = BOLUMLER.map(b => `
        <button class="secim-kart ${secim.bolum === b.id ? "secili" : ""}" data-r-bolum="${b.id}" type="button">
            <span class="mini-ikon"><i class="fa-solid ${b.ikon}"></i></span>
            <span>${b.ad}</span>
        </button>`).join("");
}

function doktorSecenekleri() {
    const liste = DOKTORLAR.filter(d => d.bolum === secim.bolum);
    $("#rDoktorListesi").innerHTML = liste.map(d => `
        <button class="secim-kart ${secim.doktor === d.id ? "secili" : ""}" data-r-doktor="${d.id}" type="button">
            ${fotoHtml(d, "mini-ikon mini-avatar")}
            <span>${d.ad}<small>${d.unvan}</small></span>
        </button>`).join("");
}

// Yarından itibaren ilk 10 hafta içi gün
function uygunTarihler() {
    const liste = [];
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    while (liste.length < 10) {
        d.setDate(d.getDate() + 1);
        const gun = d.getDay();
        if (gun !== 0 && gun !== 6) liste.push(isoTarih(d));
    }
    return liste;
}

// Örnek doluluk: bazı saatleri sabit bir formülle "dolu" gösterir
function ornekDoluMu(doktorId, tarih, saat) {
    const metin = `${doktorId}-${tarih}-${saat}`;
    let h = 0;
    for (const c of metin) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return h % 4 === 0;
}

function saatDoluMu(doktorId, tarih, saat) {
    return ornekDoluMu(doktorId, tarih, saat) ||
        randevular().some(r => r.doktorId === doktorId && r.tarih === tarih && r.saat === saat && r.durum === "aktif");
}

function tarihleriGoster() {
    const tarihler = uygunTarihler();
    if (!secim.tarih || !tarihler.includes(secim.tarih)) secim.tarih = tarihler[0];
    $("#rTarihler").innerHTML = tarihler.map(t => `
        <button class="tarih-btn ${secim.tarih === t ? "secili" : ""}" data-r-tarih="${t}" type="button">
            <small>${tarihYaz(t, { weekday: "short" })}</small>
            <strong>${Number(t.slice(8))}</strong>
            <small>${tarihYaz(t, { month: "short" })}</small>
        </button>`).join("");
    saatleriGoster();
}

function saatleriGoster() {
    const bosVar = SAATLER.some(s => !saatDoluMu(secim.doktor, secim.tarih, s));
    $("#rSaatler").innerHTML = SAATLER.map(s => {
        const dolu = saatDoluMu(secim.doktor, secim.tarih, s);
        return `<button class="saat-btn ${secim.saat === s ? "secili" : ""}" data-r-saat="${s}" type="button" ${dolu ? "disabled" : ""}>${s}</button>`;
    }).join("") + (bosVar ? "" : `<p class="saat-bilgi">Bu tarihte boş saat bulunmuyor, lütfen başka bir gün seçin.</p>`);
    $("#saatDevam").disabled = !secim.saat;
}

function ozetGoster() {
    const d = doktorBul(secim.doktor);
    const b = bolumBul(secim.bolum);
    $("#rOzet").innerHTML = ozetHtml(b, d, secim.tarih, secim.saat, `${aktifKullanici.ad} ${aktifKullanici.soyad}`);
}

function ozetHtml(b, d, tarih, saat, hasta) {
    return `
        <div class="ozet-satir"><i class="fa-solid ${b.ikon}"></i><div><small>Bölüm</small><strong>${b.ad}</strong></div></div>
        <div class="ozet-satir">${fotoHtml(d, "ozet-foto")}<div><small>Doktor</small><strong>${d.unvan} ${d.ad}</strong></div></div>
        <div class="ozet-satir"><i class="fa-regular fa-calendar"></i><div><small>Tarih</small><strong>${tarihYaz(tarih)}</strong></div></div>
        <div class="ozet-satir"><i class="fa-regular fa-clock"></i><div><small>Saat</small><strong>${saat}</strong></div></div>
        ${hasta ? `<div class="ozet-satir"><i class="fa-regular fa-user"></i><div><small>Hasta</small><strong>${guvenliMetin(hasta)}</strong></div></div>` : ""}`;
}

function randevuOnayla() {
    if (saatDoluMu(secim.doktor, secim.tarih, secim.saat)) {
        bildirim("Seçtiğiniz saat az önce doldu, lütfen başka bir saat seçin.", "hata-b");
        secim.saat = null;
        saatleriGoster();
        adimaGit(3);
        return;
    }
    const ayniGun = randevular().some(r => r.tc === aktifKullanici.tc && r.bolum === secim.bolum && r.tarih === secim.tarih && r.durum === "aktif");
    if (ayniGun) {
        bildirim("Aynı gün aynı bölümden ikinci bir randevu alamazsınız.", "hata-b");
        return;
    }
    const yeni = {
        id: Date.now(),
        tc: aktifKullanici.tc,
        doktorId: secim.doktor,
        bolum: secim.bolum,
        tarih: secim.tarih,
        saat: secim.saat,
        sikayet: $("#rSikayet").value.trim(),
        durum: "aktif"
    };
    const liste = randevular();
    liste.push(yeni);
    depo.yaz("siuhbs_randevular", liste);
    $("#rSikayet").value = "";

    const d = doktorBul(yeni.doktorId);
    const b = bolumBul(yeni.bolum);
    modalAc(`
        <div class="modal-basari">
            <div class="buyuk-ikon"><i class="fa-solid fa-check"></i></div>
            <h3>Randevunuz oluşturuldu!</h3>
            <p>Randevu numaranız: <strong>#${String(yeni.id).slice(-6)}</strong></p>
            <div class="ozet-kart">${ozetHtml(b, d, yeni.tarih, yeni.saat)}</div>
            <p>Lütfen randevu saatinizden 15 dakika önce kimliğinizle birlikte hastanede olunuz.</p>
            <div class="modal-butonlar">
                <a href="#hesabim" class="btn btn-dolu" data-modal-kapat>Randevularım</a>
                <a href="#anasayfa" class="btn btn-cizgi-koyu" data-modal-kapat>Ana Sayfa</a>
            </div>
        </div>`);
    Object.keys(secim).forEach(k => (secim[k] = null));
    adimaGit(1);
    bolumSecenekleri();
}

/* ---------------- HESABIM ---------------- */
function hesapSayfasiHazirla(sekme) {
    const k = aktifKullanici;
    if (!k) return;
    $("#pHarf").textContent = k.ad[0].toLocaleUpperCase("tr");
    $("#pAd").textContent = `${k.ad} ${k.soyad}`;
    $("#pTc").textContent = `T.C.: ${k.tc.slice(0, 3)}*****${k.tc.slice(-3)}`;
    $("#pTel").textContent = k.tel || "-";
    $("#pDogum").textContent = k.dogum ? tarihYaz(k.dogum, { day: "numeric", month: "long", year: "numeric" }) : "-";
    hesapSekmesi(sekme || "randevular");
    randevuTablosu();
    tahlilTablosu();
}

function hesapSekmesi(ad) {
    $$(".hesap-sekme[data-hesap]").forEach(s => s.classList.toggle("aktif", s.dataset.hesap === ad));
    $$(".hesap-panel").forEach(p => p.classList.toggle("aktif", p.dataset.panel === ad));
}

function randevuTablosu() {
    const bugun = isoTarih(new Date());
    const liste = randevular()
        .filter(r => r.tc === aktifKullanici.tc)
        .sort((a, b) => (b.tarih + b.saat).localeCompare(a.tarih + a.saat));

    if (!liste.length) {
        $("#randevuTablo").innerHTML = `<div class="bos-durum"><i class="fa-regular fa-calendar-xmark"></i>Henüz randevunuz bulunmuyor.<br><br><a href="#randevu" class="btn btn-dolu kucuk">Hemen Randevu Al</a></div>`;
        return;
    }
    $("#randevuTablo").innerHTML = `
        <div class="tablo-sarici"><table>
            <thead><tr><th>Tarih / Saat</th><th>Bölüm</th><th>Doktor</th><th>Durum</th><th></th></tr></thead>
            <tbody>${liste.map(r => {
                const d = doktorBul(r.doktorId);
                const gecmis = r.tarih < bugun;
                const durum = r.durum === "iptal" ? ["iptal", "İptal Edildi"] : gecmis ? ["gecmis", "Tamamlandı"] : ["aktif", "Aktif"];
                return `<tr>
                    <td><strong>${tarihYaz(r.tarih, { day: "numeric", month: "short", year: "numeric" })}</strong><br><small>${r.saat}</small></td>
                    <td>${bolumBul(r.bolum).ad}</td>
                    <td><span class="tablo-doktor">${fotoHtml(d, "tablo-foto")} ${d.unvan} ${d.ad}</span></td>
                    <td><span class="durum ${durum[0]}">${durum[1]}</span></td>
                    <td>${durum[0] === "aktif" ? `<button class="iptal-btn" data-iptal="${r.id}" type="button">İptal Et</button>` : ""}</td>
                </tr>`;
            }).join("")}</tbody>
        </table></div>`;
}

function randevuIptalSor(id) {
    const r = randevular().find(x => x.id === Number(id));
    const d = doktorBul(r.doktorId);
    modalAc(`
        <h3>Randevuyu iptal et</h3>
        <p><strong>${tarihYaz(r.tarih)}</strong> saat <strong>${r.saat}</strong> tarihli, ${d.unvan} ${d.ad} randevunuzu iptal etmek istediğinize emin misiniz?</p>
        <div class="modal-butonlar">
            <button class="btn btn-dolu" data-iptal-onay="${r.id}" type="button" style="background:#dc2626;box-shadow:none">Evet, İptal Et</button>
            <button class="btn btn-cizgi-koyu" data-modal-kapat type="button">Vazgeç</button>
        </div>`);
}

function randevuIptalEt(id) {
    const liste = randevular().map(r => r.id === Number(id) ? { ...r, durum: "iptal" } : r);
    depo.yaz("siuhbs_randevular", liste);
    modalKapat();
    randevuTablosu();
    bildirim("Randevunuz iptal edildi.", "bilgi");
}

function tahlilTablosu() {
    const veri = aktifKullanici.tc === "12345678950" ? DEMO_TAHLILLER : [];
    if (!veri.length) {
        $("#tahlilTablo").innerHTML = `<div class="bos-durum"><i class="fa-solid fa-flask-vial"></i>Henüz sonuçlanmış bir tahliliniz bulunmuyor.</div>`;
        return;
    }
    const etiket = { normal: "Normal", yuksek: "Yüksek", dusuk: "Düşük" };
    $("#tahlilTablo").innerHTML = `
        <div class="tablo-sarici"><table>
            <thead><tr><th>Tarih</th><th>Test</th><th>Sonuç</th><th>Referans</th><th>Durum</th></tr></thead>
            <tbody>${veri.map(t => `<tr>
                <td>${tarihYaz(t.tarih, { day: "numeric", month: "short", year: "numeric" })}</td>
                <td><strong>${t.test}</strong></td>
                <td>${t.sonuc}</td>
                <td>${t.referans}</td>
                <td><span class="durum ${t.durum}">${etiket[t.durum]}</span></td>
            </tr>`).join("")}</tbody>
        </table></div>
        <p class="kucuk-not" style="margin-top:16px"><i class="fa-solid fa-circle-info"></i> Sonuçlarınızı mutlaka hekiminizle birlikte değerlendiriniz.</p>`;
}

/* ---------------- MODAL ---------------- */
const MODAL_METINLERI = {
    kvkk: `<h3>KVKK Aydınlatma Metni</h3>
        <p>6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında; kimlik, iletişim ve sağlık verileriniz yalnızca sağlık hizmetlerinin yürütülmesi amacıyla işlenmektedir.</p>
        <p>Verileriniz, yasal zorunluluklar dışında üçüncü kişilerle paylaşılmaz. Kanunun 11. maddesi kapsamındaki haklarınız için hastanemize yazılı olarak başvurabilirsiniz.</p>`,
    haklar: `<h3>Hasta Hakları</h3><ul>
        <li>Hizmetten genel olarak faydalanma hakkı</li>
        <li>Bilgilendirilme ve bilgi isteme hakkı</li>
        <li>Sağlık kuruluşunu ve personelini seçme hakkı</li>
        <li>Mahremiyete saygı gösterilmesi hakkı</li>
        <li>Tedaviyi reddetme ve durdurma hakkı</li>
        <li>Başvuru, şikâyet ve dava hakkı</li></ul>`,
    ziyaret: `<h3>Ziyaret Saatleri</h3>
        <p><strong>Hafta içi:</strong> 13:00 - 15:00 ve 19:00 - 20:00</p>
        <p><strong>Hafta sonu:</strong> 13:00 - 16:00</p>
        <p>Yoğun bakım ünitelerinde ziyaret, hekim izniyle ve tek kişi olarak yapılabilir. Hasta odalarına 12 yaş altı çocuklarla ziyaret önerilmez.</p>`,
    gizlilik: `<h3>Gizlilik Politikası</h3><p>SİÜHBS üzerinden paylaştığınız bilgiler gizli tutulur ve yalnızca yetkili sağlık personeli tarafından görüntülenebilir.</p>`,
    cerez: `<h3>Çerez Politikası</h3><p>Bu site; oturumunuzu hatırlamak ve tercihlerinizi saklamak için tarayıcınızın yerel depolama alanını kullanır. Reklam veya takip amaçlı çerez kullanılmaz.</p>`,
    sifre: `<h3>Şifremi Unuttum</h3><p>Şifrenizi yenilemek için kimliğinizle birlikte hasta kabul birimine başvurabilir veya <strong>0 (484) 000 00 00</strong> numaralı çağrı merkezimizi arayabilirsiniz.</p>`
};

function modalAc(html) {
    $("#modalIcerik").innerHTML = html;
    $("#modal").hidden = false;
    document.body.style.overflow = "hidden";
}

function modalKapat() {
    $("#modal").hidden = true;
    document.body.style.overflow = "";
}

/* ---------------- BİLDİRİM (TOAST) ---------------- */
function bildirim(mesaj, tur = "basari") {
    const ikon = { basari: "fa-circle-check", "hata-b": "fa-circle-exclamation", bilgi: "fa-circle-info" }[tur];
    const el = document.createElement("div");
    el.className = `bildirim ${tur === "basari" ? "" : tur}`;
    el.innerHTML = `<i class="fa-solid ${ikon}"></i><span>${guvenliMetin(mesaj)}</span>`;
    $("#bildirimler").appendChild(el);
    setTimeout(() => { el.classList.add("cik"); setTimeout(() => el.remove(), 350); }, 3200);
}

/* ---------------- OLAY DİNLEYİCİLERİ ---------------- */
function olaylariBagla() {
    window.addEventListener("hashchange", sayfaGoster);

    // Tüm tıklamalar tek yerden yönetilir (event delegation)
    document.addEventListener("click", e => {
        const t = e.target;

        // Modal içindeki kapatma
        const kapat = t.closest("[data-modal-kapat]");
        if (kapat) modalKapat();

        // Footer / bilgi modalları
        const modalLink = t.closest("[data-modal]");
        if (modalLink) { e.preventDefault(); modalAc(MODAL_METINLERI[modalLink.dataset.modal]); return; }
        if (t.closest(".kvkk-ac")) { e.preventDefault(); modalAc(MODAL_METINLERI.kvkk); return; }

        // Duyuru detayı
        const duyuru = t.closest("[data-duyuru]");
        if (duyuru) {
            const d = DUYURULAR[duyuru.dataset.duyuru];
            modalAc(`<span class="etiket-koyu">${d.etiket} · ${tarihYaz(d.tarih, { day: "numeric", month: "long", year: "numeric" })}</span><h3>${d.baslik}</h3><p>${d.metin}</p>`);
            return;
        }

        // Arama sonuçlarından bölüm / doktor seçimi
        const aBolum = t.closest("[data-arama-bolum]");
        if (aBolum) { e.preventDefault(); $("#doktorBolumFiltre").value = aBolum.dataset.aramaBolum; $("#doktorAra").value = ""; aramaKapat(); git("doktorlar"); return; }
        const aDoktor = t.closest("[data-arama-doktor]");
        if (aDoktor) { e.preventDefault(); aramaKapat(); git("randevu", { doktor: aDoktor.dataset.aramaDoktor }); return; }

        // Birim kartından doktor listesine
        const birimDoktor = t.closest("[data-birim-doktor]");
        if (birimDoktor) { $("#doktorBolumFiltre").value = birimDoktor.dataset.birimDoktor; $("#doktorAra").value = ""; git("doktorlar"); return; }

        // Baş hekim mesajı
        if (t.closest("[data-bashekim-mesaj]")) { basHekimMesaji(); return; }

        // Doktor kartından randevu
        const rDoktorBtn = t.closest("[data-randevu-doktor]");
        if (rDoktorBtn) {
            git("randevu", { doktor: rDoktorBtn.dataset.randevuDoktor });
            return;
        }

        // Sayfa içi bağlantılar (#anasayfa, #giris ...)
        const link = t.closest('a[href^="#"]');
        if (link && link.getAttribute("href").length > 1) {
            e.preventDefault();
            const sayfa = link.getAttribute("href").slice(1);
            const sec = {};
            if (link.dataset.sekme) sec.sekme = link.dataset.sekme;
            if (link.dataset.kaydir) sec.kaydir = link.dataset.kaydir;
            if (link.dataset.kayit) sec.kayit = true;
            aramaKapat();
            git(sayfa, sec);
            return;
        }
        if (link) e.preventDefault();

        // Arama kutusu dışına tıklanınca kapat
        if (!t.closest("#aramaFormu")) aramaKapat();
        // Kullanıcı menüsü dışına tıklanınca kapat
        if (!t.closest("#kullaniciMenu")) $("#kullaniciMenu").classList.remove("acik");
    });

    // Mobil menü
    $("#menuAc").addEventListener("click", () => $("#menu").classList.toggle("acik"));

    // Kullanıcı açılır menüsü
    $("#kullaniciBtn").addEventListener("click", () => $("#kullaniciMenu").classList.toggle("acik"));
    $("#cikisBtn").addEventListener("click", oturumKapat);
    $("#cikisBtn2").addEventListener("click", oturumKapat);

    // Arama
    const input = $("#aramaInput");
    input.addEventListener("input", () => aramaYap(input.value));
    input.addEventListener("focus", () => input.value && aramaYap(input.value));
    input.addEventListener("keydown", e => {
        const ogeler = $$("#aramaSonuc a");
        if (!ogeler.length) return;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            aramaSecili = (aramaSecili + (e.key === "ArrowDown" ? 1 : -1) + ogeler.length) % ogeler.length;
            ogeler.forEach((o, i) => o.classList.toggle("secili", i === aramaSecili));
        } else if (e.key === "Enter" && aramaSecili >= 0) {
            e.preventDefault();
            ogeler[aramaSecili].click();
        } else if (e.key === "Escape") aramaKapat();
    });
    $("#aramaFormu").addEventListener("submit", e => {
        e.preventDefault();
        const ilk = $("#aramaSonuc a");
        const deger = input.value.trim();
        if (!deger) { input.focus(); return; }
        aramaKapat();
        if (ilk && $$("#aramaSonuc a").length === 1) { ilk.click(); return; }
        $("#doktorBolumFiltre").value = "";
        $("#doktorAra").value = deger;
        git("doktorlar");
    });

    // Doktor filtreleri
    $("#doktorAra").addEventListener("input", doktorlariListele);
    $("#doktorBolumFiltre").addEventListener("change", doktorlariListele);

    // Giriş / kayıt
    $$(".sekme").forEach(s => s.addEventListener("click", () => girisSekmesi(s.dataset.form)));
    $("#girisFormu").addEventListener("submit", girisYap);
    $("#kayitFormu").addEventListener("submit", kayitOl);
    $$(".sifre-goster").forEach(b => b.addEventListener("click", () => {
        const inp = b.parentElement.querySelector("input");
        const gizli = inp.type === "password";
        inp.type = gizli ? "text" : "password";
        b.innerHTML = `<i class="fa-regular ${gizli ? "fa-eye-slash" : "fa-eye"}"></i>`;
    }));
    $("#demoDoldur").addEventListener("click", () => {
        $("#gTc").value = "12345678950";
        $("#gSifre").value = "123456";
    });
    $("#sifremiUnuttum").addEventListener("click", e => { e.preventDefault(); modalAc(MODAL_METINLERI.sifre); });
    ["gTc", "kTc", "kTel"].forEach(id => $("#" + id).addEventListener("input", e => {
        e.target.value = e.target.value.replace(id === "kTel" ? /[^\d\s]/g : /\D/g, "");
    }));

    // Randevu sihirbazı
    $("#rBolumListesi").addEventListener("click", e => {
        const b = e.target.closest("[data-r-bolum]");
        if (!b) return;
        if (secim.bolum !== b.dataset.rBolum) { secim.doktor = secim.tarih = secim.saat = null; }
        secim.bolum = b.dataset.rBolum;
        bolumSecenekleri();
        doktorSecenekleri();
        adimaGit(2);
    });
    $("#rDoktorListesi").addEventListener("click", e => {
        const d = e.target.closest("[data-r-doktor]");
        if (!d) return;
        if (secim.doktor !== Number(d.dataset.rDoktor)) { secim.tarih = secim.saat = null; }
        secim.doktor = Number(d.dataset.rDoktor);
        doktorSecenekleri();
        tarihleriGoster();
        adimaGit(3);
    });
    $("#rTarihler").addEventListener("click", e => {
        const t = e.target.closest("[data-r-tarih]");
        if (!t) return;
        secim.tarih = t.dataset.rTarih;
        secim.saat = null;
        tarihleriGoster();
    });
    $("#rSaatler").addEventListener("click", e => {
        const s = e.target.closest("[data-r-saat]");
        if (!s || s.disabled) return;
        secim.saat = s.dataset.rSaat;
        saatleriGoster();
    });
    $("#saatDevam").addEventListener("click", () => secim.saat && adimaGit(4));
    $$("[data-geri]").forEach(b => b.addEventListener("click", () => adimaGit(Math.max(1, aktifAdim - 1))));
    $("#randevuOnayla").addEventListener("click", randevuOnayla);

    // Hesabım
    $$(".hesap-sekme[data-hesap]").forEach(s => s.addEventListener("click", () => hesapSekmesi(s.dataset.hesap)));
    $("#randevuTablo").addEventListener("click", e => {
        const b = e.target.closest("[data-iptal]");
        if (b) randevuIptalSor(b.dataset.iptal);
    });
    $("#modalIcerik").addEventListener("click", e => {
        const b = e.target.closest("[data-iptal-onay]");
        if (b) randevuIptalEt(b.dataset.iptalOnay);
    });

    // İletişim formu
    $("#iletisimFormu").addEventListener("submit", e => {
        e.preventDefault();
        const ad = $("#iAd").value.trim(), eposta = $("#iEposta").value.trim(), mesaj = $("#iMesaj").value.trim();
        if (!ad || !/^\S+@\S+\.\S+$/.test(eposta) || mesaj.length < 5) {
            bildirim("Lütfen tüm alanları doğru şekilde doldurun.", "hata-b");
            return;
        }
        e.target.reset();
        bildirim("Mesajınız iletildi. En kısa sürede dönüş yapacağız.");
    });

    // Modal kapatma
    $("#modalKapat").addEventListener("click", modalKapat);
    $("#modal").addEventListener("click", e => { if (e.target.id === "modal") modalKapat(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("#modal").hidden) modalKapat(); });

    // Kaydırma: header gölgesi ve yukarı butonu
    window.addEventListener("scroll", () => {
        $("#ustBar").classList.toggle("golgeli", window.scrollY > 20);
        $("#yukariBtn").classList.toggle("goster", window.scrollY > 500);
    });
    $("#yukariBtn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------------- BAŞLAT ---------------- */
document.addEventListener("DOMContentLoaded", () => {
    $("#yil").textContent = new Date().getFullYear();
    demoVerisiHazirla();
    duyurulariListele();
    birimleriListele();
    filtreSecenekleriDoldur();
    doktorlariListele();
    oturumYukle();
    olaylariBagla();
    sayfaGoster();
    sayaclariBaslat();
});
