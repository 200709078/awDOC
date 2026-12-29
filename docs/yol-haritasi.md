# awDOC yol haritası

Kelime işlemci (Microsoft Word / Google Dokümanlar tarzı). Kullanıcının istekleri ve öneriler tarihiyle buraya
yazılır; kullanıcı açıkça istemeden uygulanmaz. Kullanıcı 2026-11-17'de "başla" dedi; 1. aşama (iskelet) aynı gün bitti.

## Play Console önerileri (2026-12-29, üretim sürüm kontrol panelinden; öneri, kodlanmadı)

Kullanıcı: "diğer uygulamalarda da buna benzer öneriler varsa dikkate alalım gerekli olanları". Yayını
engellemiyorlar; kullanıcı istemeden uygulanmaz. Kilitlenme ve ANR yok.
- **Kenardan kenara ekran (Android 15, SDK 35+):** Play `EdgeToEdge.enable()` çağırmayan her uygulamaya bu uyarıyı
  veriyor. Uygulama Capacitor 8 (hedef SDK 36); Capacitor'ın SystemBars'ı içeriği sistem çubuklarının dışında
  tutuyor, telefonda çubuk altında kalan içerik görülmedi. Değerlendirme: şimdilik gerekli değil; Android 15+ bir
  cihazda (çentikli, gezinme çubuklu) bir kez bakılmalı.
- **R8 (minify) kapalı:** isteğe bağlı; paketin çoğu web dosyası olduğundan kazanç küçük, Capacitor eklentileri için
  keep kuralları ve cihazda deneme gerekir. Değerlendirme: gerekli değil.
- **Kaldırılmış API:** `AwDocNativePlugin.applySystemBars` `Window.setStatusBarColor` / `setNavigationBarColor`
  kullanıyor (awPDF'teki gibi); Android 15+'ta etkisiz, eskilerde çalışır. Kenardan kenara düzene geçilirse yerine
  çubukların arkasına renk çizilir. Değerlendirme: düşük öncelik.

## Debian paketi ve lintian (2026-12-28, kullanıcı isteği: drAW'daki düzeltmeler drAW2D, drAW3D, awPDF, awDOC ve awCELL'e de)

drAW'da yapılanın aynısı (Pardus Yazılım Merkezi başvurusu hazırlığı; bkz. drAW `docs/yol-haritasi.md`).
- `lintian` (Debian trixie, Docker'da) resmî 0.1.1 deb'inde: E boş kısa açıklama, telif dosyası yok, libc6 bağımlılığı
  yok, çalıştırılabilir `.so` dosyaları, soyulmamış `libvulkan.so.1`; ayrıca Electron'dan gelen `dir-or-file-in-opt` ve
  `embedded-library`.
- Düzeltmeler (`package.json` `build`): `deb.fpm` ile Türkçe kısa ve uzun açıklama (Play'de ve web'de yayında olduğu
  yazılı); `build/linux/copyright` (DEP-5; MIT, Electron/Chromium lisanslarının yeri; iletişim Adem VAROL
  <ademvarol@madematik.com>) → `/usr/share/doc/awdoc/copyright`; `deb.depends`'e `libc6`;
  `scripts/after-pack-linux.cjs` (afterPack, yalnız Linux; drAW, drAW2D, drAW3D, awPDF, awDOC, awCELL'de aynı dosya):
  uygulama klasöründen grup/herkes yazma iznini kaldırır, `.so` dosyalarını 0644 yapıp soyar; `files`'a
  `!node_modules/@capacitor/**` (Capacitor yalnız Android'de, `dist/`'e zaten gömülü).
- Sonra: yalnız Electron'un iki hatası kalır (`/opt`'a kurulum, gömülü Chromium kitaplıkları). Kullanıcı kararı
  (2026-12-28): olduğu gibi kalır; Pardus deposundaki ~32 Electron uygulaması da böyle. Paketlenmiş uygulama
  denetlendi (açılış, temel işlevler).
- Bir sonraki sürümle GitHub paketlerine girer.

## Kararlar (2026-11-17)

- **Ad: awDOC** (kullanıcı kararı). "awWord" düşünülmüştü; "Word" Microsoft markası olduğu için Google Play
  riskine karşı awPDF / awCELL düzeninde awDOC seçildi.
- **Görünüm:** Önce sürekli (sayfasız) görünüm, A4 sayfa görünümü sonra eklenir (kullanıcı kararı).
- **Dosya türleri:** `.doc`, `.docx`, LibreOffice (`.odt`) sonraki sürümlere kalır; altyapı bunların sonradan
  eklenebileceği biçimde kurulur (kullanıcı kararı).
- **Odak: öğretmen yolu** (kullanıcı kararı): genel bir kelime işlemci tabanı ve onu öne çıkaran öğretmen /
  sınav kâğıdı özellikleri. Uygulama genel kullanım (dilekçe, rapor, ödev) için de tam çalışır. Aşağıdaki
  "Odak" bölümüne bakın.

## GitHub deposu (2026-11-17, kullanıcı isteği: "github ayarları da diğerleri gibi olsun")

`github.com/200709078/awDOC` açıldı. Ayarlar drAW ailesi, awPDF ve awCELL ile aynı: açık (public) depo, ana dal
`main`, Issues/Wiki/Projects açık, dal koruması ve Pages yok, Actions'ta bütün eylemler serbest, iş akışı izni
okuma. Dört imza secret'ı da var: `ANDROID_KEYSTORE_BASE64` ve `ANDROID_KEY_ALIAS` Claude yükledi,
`ANDROID_KEYSTORE_PASSWORD` ve `ANDROID_KEY_PASSWORD`'ü kullanıcı girdi (2026-11-17). İlk commit iskeletle birlikte gönderildi.

## Teknik öneriler (2026-11-17, öneri)

- **Paketler (kullanıcı onayı 2026-11-17):** kardeşlerle aynı; GitHub Releases'te sürüm numarasız adlarla
  `awDOC-linux-x86_64.AppImage`, `awDOC-linux-amd64.deb`, `awDOC-win-x64.exe`, `awDOC-android.apk` ve
  `SHA256SUMS.txt`; Play için `awDOC-android.aab` (`play-Android` artifact'ı). Web sürümü `madematik.com/awDOC/`.
- **İlk commit:** yol haritası iskeletle birlikte gönderilir (kullanıcı kararı 2026-11-17).
- **Sürüm yok, yalnız commit (kullanıcı kararı 2026-11-17):** "Sadece commit yap. Bütün aşamalar bitmeden sürüm
  yayınlamayalım." Aşamalar (1–6) bitene kadar sürüm etiketi, GitHub sürümü, canlıya alma ve Play yok; işler
  yalnız yerelde commit'lenir, push kullanıcı isteyince yapılır. İskeletin ilk commit'i bu karardan hemen önce
  `main`'e gönderilmişti (sürüm iş akışı çalışmadı).
- **Web sürümü canlıda (kullanıcı isteği 2026-11-17):** Kullanıcı `public_html/public/awDOC` klasörünü açıp
  yüklenmesini istedi; iskelet `npm run deploy` ile madematik.com/awDOC/'a çıktı ve kullanıcı çalıştığını doğruladı.
  Bu, "sürüm yok" kuralının istisnasıdır: paket sürümü (etiket, GitHub Releases, Play) yine aşamalar bitince.
  Web'e sonraki yüklemeler de kullanıcı isteyince yapılır. madematik.com'daki Projelerim listesine ekleme
  ayrıca sorulacak.

- Kardeşlerle aynı altyapı: TypeScript + Vite; Electron (Linux `.deb`/AppImage, Windows `.exe`), Capacitor
  (Android `.apk`, Play için `.aab`). `release.yml` ve `scripts/release-assets.mjs` aileyle birebir aynı; ortak
  imza anahtarı; ortak araç çubuğu stili (▾ gruplar, ☰/✕); Hakkında penceresi; reklam yok.
  Canlı adres `madematik.com/awDOC/`.
- **Düzenleyici çekirdeği: TipTap (ProseMirror), MIT.** `contenteditable` üzerine sıfırdan yazılmaz.
- **Kendi dosya biçimi: `.awd`** (öneri; awCELL'in `.awc`'si gibi). İçinde belgenin ProseMirror JSON'u,
  sürüm numarası ve gömülü resimler bulunur.
- **Dosya biçimi altyapısı:** Belge modeli tek (ProseMirror JSON). Her dosya türü `src/formats/` altında
  aynı arayüzü uygulayan bir bağdaştırıcıdır: `{ id, uzantılar, mime, oku(bayt) → belge, yaz(belge) → bayt }`.
  Aç / Kaydet / Farklı kaydet menüleri bu kayıttan beslenir. İlk sürümde yalnız `.awd`, `.txt`, `.html` ve
  PDF'e aktarma (yazdırma) olur; `.docx` / `.odt` / `.doc` sonradan bağdaştırıcı olarak eklenir, düzenleyiciye
  dokunmadan.
  - `.docx`: açmak için `mammoth` (bazı biçimler kaybolur), kaydetmek için `docx` kütüphanesi.
  - `.odt`: ZIP içinde XML; tarayıcıda yazılabilir.
  - `.doc` (eski ikili biçim): tarayıcıda güvenilir okuyucu yok. Masaüstünde (Electron) bilgisayarda kurulu
    LibreOffice ile arka planda dönüştürülebilir (Pardus'ta kurulu gelir); web ve Android'de açık soru.
- Yazım denetimi: Electron'da Chromium'un Türkçe sözlüğü; web ve Android'de tarayıcınınki.

## Önerilen aşamalar (2026-11-17, öneri)

1. **İskelet:** Vite + TS, Electron, Capacitor, sürüm iş akışı, Hakkında, araç çubuğu, deploy betiği.
   **Uygulandı (2026-11-17).** Ayrıntı aşağıda, "1. aşama: iskelet".
2. **Çekirdek düzenleyici (sürekli görünüm):** paragraf ve başlık stilleri; K/İ/A/üstü çizili; yazı tipi,
   boyut, renk, vurgu; hizalama, satır aralığı, girinti; madde ve numaralı listeler; tablo; resim; bağlantı;
   bul-değiştir; geri al/yinele; kelime sayısı; `.awd` kaydet/aç, otomatik kaydetme, son belgeler;
   yazdır / PDF'e aktar. **Uygulandı (2026-11-17).** Ayrıntı aşağıda, "2. aşama".
3. **A4 sayfa görünümü:** kenar boşlukları, sayfa sonu, üst/alt bilgi, sayfa numarası, yatay/dikey sayfa.
   **Uygulandı (2026-11-17).** Ayrıntı aşağıda, "3. aşama".
4. **Öğretmen özellikleri:** formül düzenleyici, soru bloğu (otomatik numara, puan, A–E şıklar yan yana /
   alt alta), sınav başlığı şablonu, iki sütunlu kâğıt, cevap anahtarı, A/B kitapçığı, drAW2D/drAW3D ve
   awPDF'ten görsel ekleme, soru bankası. Formül ve soru bloğu sürekli görünümde de çalışır; iki sütun ve
   "soru bölünmesin" A4 aşamasından sonra gelir. Sıra (kullanıcı kararı 2026-11-17): önce formül ve soru bloğu.
   **Başladı (2026-11-17):** formül ve soru bloğu uygulandı. Ayrıntı aşağıda, "4. aşama".
5. **Dosya dönüştürme:** `.docx`, `.odt`, `.doc` bağdaştırıcıları.
6. **İleri genel özellikler:** içindekiler, dipnot, yorumlar, izlenen değişiklikler, adres-mektup birleştirme.

## Odak: öğretmen yolu (2026-11-17, kullanıcı kararı)

Kullanıcı genel kullanımın da sürüp sürmeyeceğini sordu; yanıt: evet. Öğretmen yolu genel kelime işlemcinin
yerine geçmez, üstüne eklenir. Çekirdek (aşama 1–3) ve dosya türleri iki yolda da aynıdır; fark yalnız sıradadır:
öğretmen özellikleri (aşama 4) öne, ileri genel özellikler (aşama 6) sonraya alınır.

Tasarım kuralı (öneri): öğretmen araçları genel kullanımı karıştırmaz. Yeni belge açarken "Boş belge" ve
"Sınav kâğıdı" seçilir; boş belgede araç çubuğu sade kalır, soru/şık araçları yalnız sınav kâğıdında ya da kendi
grubunda ("Sınav ▾") görünür. Formül her belgede kullanılabilir.

Teknik: soru bloğu, şık dizisi ve formül ProseMirror'da ayrı düğüm türleridir; çekirdek yeniden yazılmaz.
`.docx`'e aktarırken bu düğümler sıradan paragraf / tablo / resme çevrilir (ayrıntı aşama 5'te).

## 1. aşama: iskelet (2026-11-17, uygulandı)

Kullanıcı "başla" dedi (2026-11-17). Yapılanlar:

- **Altyapı:** TypeScript + Vite, TipTap 3.32.2 (StarterKit + hizalama), Electron 44, Capacitor 8. Android projesi
  ve Electron kabuğu awPDF'ten alındı. `release.yml` ve `release-assets.mjs` kardeşlerle birebir aynı. Simge
  ailenin biçiminde (mavi A, kırmızı W, kıvrık köşeli sayfa, altta DOC).
- **Düzenleyici (sürekli görünüm):** A4 genişliğinde beyaz kâğıt, telefonda kâğıt ekranı doldurur. Hazır olanlar:
  - kalın, italik, altı çizili, üstü çizili,
  - normal metin ve Başlık 1–3,
  - madde işaretli ve numaralı liste,
  - dört hizalama,
  - geri al / yinele.
- **Araç çubuğu (ortak stil):**
  - Sıra: Yeni, Aç, Kaydet, Geri Al, Yinele, Yazı ▾, Paragraf ▾, Liste ▾, Hizalama ▾, Yazdır, Farklı
    Kaydet, Tam Ekran, Koyu Tema; ☰ menüsünün sonunda Hakkında. Sığmayanlar sondan başlayarak ☰'ye geçer;
    menüde gruplar yerinde açılır.
  - Yazı ▾ seçimden sonra açık kalır.
  - Grup düğmesi durumu gösterir: hizalama ve başlık simgesi değişir, etkin biçimde nokta çıkar.
  - Telefonda (520 pikselden dar) belge adı gizlenir; kaydedilmemiş değişiklik Kaydet düğmesindeki noktadan
    anlaşılır.
- **Dosyalar:**
  - `.awd` (UTF-8 JSON, sürüm numaralı) açılır ve kaydedilir; `.txt` açılır.
  - "Kaydet" açılan dosyanın üzerine yazar: Chromium'da, masaüstünde ve Android'de. Yazamazsa nereye
    kaydedileceğini sorar. Düz metin dosyasının üzerine yazmaz, `.awd` olarak yer sorar.
  - Kaydedilmemiş değişiklik varken önce sorar. Bozuk ya da tanınmayan dosya açık belgeye dokunmaz.
  - Dosya biçimi altyapısı `src/formats/`: `.docx`, `.odt`, `.doc` buraya eklenecek.
- **Kısayollar:** Ctrl+S, Ctrl+Shift+S, Ctrl+O, Ctrl+N, Ctrl+P, F11. Ctrl+Shift+S TipTap'te "üstü çizili"
  kısayoluydu; Farklı Kaydet öne alındı, üstü çizilinin kısayolu yok.
- **Denendi:**
  - Playwright testleri (45).
  - Electron'da kaynak koddan ve paketlenmiş hâliyle: komut satırından açma, Ctrl+S ile aynı dosyaya yazma.
  - Telefonda (deneme sürümü, 2026-11-17): Türkçe klavye ve önerileri, Yazı ▾ açıkken klavyenin açık kalması,
    sistemin kaydetme ekranı, ikinci Kaydet'in aynı dosyaya yazması, açma, geri düğmesi.
  - Gerçek tahtada ve Windows'ta henüz denenmedi.
- **Bekleyenler (hepsi yapıldı):** sürüm 0.1.0
  (2026-11-18), madematik.com/projelerim/awdoc (2026-11-19), Play kapalı testi (2026-11-19).

## 2. aşama: çekirdek düzenleyici (2026-11-17'de başladı)

Kullanıcı web yüklemesinden sonra "2. aşamaya geç" dedi. Alt adımlar, her biri test edilip ayrı commit'lenir:

1. **Yazı tipi, boyut, yazı rengi, vurgu: uygulandı (2026-11-17).**
   - Yazı ▾ bölümlü bir pencere oldu: K/İ/A/S; "Boyut: 12" başlıklı Küçült/Büyüt (Word'ün 8–72 listesinde
     adım adım); yazı rengi; vurgu.
   - Renkler ailenin kuralına göre hazır kutucuklar. Sistemin renk seçicisi yalnız "Diğer renk…" ile açılır.
     Seçili renk halkayla gösterilir; A simgesinin alt çizgisi yazının rengini alır.
   - Yeni Yazı Tipi ▾ grubu: Calibri (belgenin yazı tipi), Arial, Times New Roman, Verdana, Georgia, Comic
     Sans MS, Courier New. Adlar kendi yazı tipleriyle yazılır. Linux'ta karşılıkları kullanılır (Carlito,
     Liberation).
   - Başlıkta boyut başlığın kendi boyutundan başlar.
2. **Satır aralığı ve girinti: uygulandı (2026-11-17).**
   - Hizalama ▾ üç bölümlü oldu: hizalama, girinti (Azalt/Artır), satır aralığı (1,0 / 1,15 varsayılan /
     1,5 / 2,0).
   - Tab girintiyi artırır, listede maddeyi bir öncekinin altına alır; Shift+Tab geri alır. Tab artık odağı
     belgeden çıkarmaz.
   - Bir girinti 1,27 cm, en çok 8. Belgenin varsayılan satır aralığı Word'deki gibi 1,15 oldu (önce 1,5'ti).
   - Girinti ve satır aralığı paragrafla birlikte `.awd`'ye kaydedilir.
3. **Bağlantı, bul-değiştir, kelime sayısı: uygulandı (2026-11-17).**
   - **Bul (Ctrl+F) ve Bul ve Değiştir (Ctrl+H):** araç çubuğunun altında açılan çubuk.
     - Türkçe harflere uyumlu: I/ı/İ/i aynı sayılır, büyük/küçük harf ayrılmaz.
     - Bütün eşleşmeler sarı, o anki turuncu işaretlenir; "3 / 10" sayacı var. Enter sonrakine, Shift+Enter
       öncekine gider; Esc kapatır.
     - "Değiştir" önce eşleşmeyi seçip gösterir, ikinci basışta değiştirir. "Tümünü Değiştir" kaç yeri
       değiştirdiğini söyler.
   - **Bağlantı (Ctrl+K):** seçili yazıyı bağlantı yapar; seçim yoksa görünen yazıyı da sorar. Bağlantının
     üstündeyken düzenler, açar ya da kaldırır.
     - "madematik.com" https:// ile, e-posta adresi mailto: ile tamamlanır.
     - Yalnız web ve e-posta adresleri kabul edilir (javascript:, file: gibi adresler reddedilir).
   - **Kelime Sayısı (Ctrl+Shift+G, ☰ menüsünde):** kelime, boşluklu/boşluksuz karakter ve paragraf sayısını
     gösterir; seçim varsa yalnız seçili bölümü sayar.
4. **Tablo: uygulandı (2026-11-17).**
   - Tablo ▾ grubu. "Tablo Ekle…" penceresi satır ve sütun sayısını, isteğe bağlı başlık satırını sorar.
   - Bölümler:
     - Satır: üste ekle, alta ekle, sil.
     - Sütun: sola ekle, sağa ekle, sil.
     - Hücre: birleştir, böl, başlık satırı.
     - Tabloyu sil.
   - Tablo dışındayken bu araçlar devre dışıdır. Simgeler yanlış anlaşılabileceği için hepsi adıyla durur.
   - Tab hücreler arasında gezer. Sütun kenarı sürüklenerek genişletilir. Hücreler sürüklenerek seçilip
     birleştirilir.
   - Word'ün "Tablo Kılavuzu" gibi siyah çizgili sade görünüm.
   - Düz metne kaydederken bir satır tek satır olur, hücreler sekmeyle ayrılır.
5. **Resim: uygulandı (2026-11-17).**
   - Resim düğmesiyle seçilir; panodan yapıştırılır (ekran görüntüsü), sayfaya sürüklenip bırakılır; Aç ile
     ya da pencereye bırakılan resim de belgeye girer.
   - Resim satır içinde durur (Word'ün varsayılanı); Hizalama ▾ onu sola, ortaya, sağa alır.
   - Seçilince köşelerinde dört tutamaç çıkar; sürükleyince oranı bozulmadan büyür ya da küçülür. Tutamaçlar
     dokunmatik ekran için büyük, yazdırılmaz.
   - Belgeye konmadan önce hazırlanır: telefon fotoğrafının yönü düzeltilir, en uzun kenar en çok 1600
     piksel olur; fotoğraf JPEG, saydam olabilecek resim PNG olarak saklanır. Sayfa genişliğini (600 piksel)
     aşmadan başlar.
   - Okunamayan resimde uyarı çıkar. SVG alınmaz (içinde betik olabilir).
   - `.awd` içinde veri olarak durur, böylece belge tek dosyadır. Çok resimli belgeler büyürse
     `.awd` ZIP'e geçebilir (sürüm 2).
6. **Otomatik kaydetme ve son belgeler: uygulandı (2026-11-17).**
   - **Kurtarma kopyası (her zaman):** kaydedilmemiş değişiklik varken yazmaya 2 saniye ara verilince belgenin
     kopyası yalnız bu cihaza (IndexedDB) yazılır. Uygulama kapanır, çöker ya da telefon onu kapatırsa bir
     sonraki açılışta "Kaydedilmemiş belge bulundu" diye sorulur (Geri Yükle / Sil). Belge kaydedilince,
     yeni belge açılınca ya da Sil seçilince kopya silinir.
   - **Otomatik Kaydet (☰ menüsünde anahtar, varsayılan açık):** bir `.awd` dosyasından gelen ya da
     kaydedilmiş belge, yazmaya 4 saniye ara verilince kendi dosyasına sessizce yazılır. Adsız belgede ve
     düz metinde bir şey yapmaz. Yazamazsa bir kez uyarır; o belgede Kaydet ile devam edilir. Seçim cihazda
     saklanır. Varsayılan açık kalır (kullanıcı kararı 2026-11-17, "hepsine evet").
   - **Son Belgeler (☰ menüsünde):** açılan ve kaydedilen son 12 belge, tarihleriyle. Dokununca belge yeniden
     açılır (önce kaydedilmemiş değişiklik sorulur). Dosya silinmiş ya da izin kalkmışsa söylenir ve listeden
     çıkar. Yeniden bulma: tarayıcıda dosya tutamacı (Chromium), masaüstünde kabuğun verdiği kalıcı kimlik
     (`belgeler.json`), Android'de kalıcı izinli içerik adresi.
   - Electron denemesi artık kendi geçici profilinde çalışır (`AWDOC_USER_DATA`). Önceki denemelerin
     kullanıcının profilinde bıraktığı izler silindi.
7. **PDF'e aktarma: uygulandı (2026-11-17).**
   - "PDF Olarak Kaydet" (☰ menüsünde). Masaüstünde Electron'un kendi PDF üreticisiyle: yer sorulur, A4,
     yalnız belge basılır, kenar boşlukları yazdırmadaki gibi.
   - Web'de ve Android'de doğrudan PDF yazan bir yol yok: yazdırma penceresi açılır ve "PDF olarak kaydet"i
     seçmesi söylenir. Önerilen dosya adı belgenin adıdır.
   - Yazdırmada ve PDF'te imleç, arama işaretleri ve resim tutamaçları görünmez.

**2. aşama bitti (2026-11-17).** Playwright testleri 80, Electron denemesi (kaynaktan) geçiyor. Gerçek tahtada,
Windows'ta ve telefonda 2. aşama henüz denenmedi (telefon 1. aşamada denendi). Sırada 3. aşama: A4 sayfa
görünümü.

**2. aşamadan sonra (kullanıcı kararı 2026-11-17, "hepsine evet"):** Otomatik Kaydet varsayılan açık kalır;
2. aşama GitHub'a gönderildi ve madematik.com/awDOC/'a yüklendi; 3. aşamaya geçildi.

## 3. aşama: A4 sayfa görünümü (2026-11-17, uygulandı)

Kullanıcı 2. aşamanın sonunda "hepsine evet" dedi (3. aşamaya geç). Yapılanlar:

- **Sayfa görünümü:** belge A4 kâğıtlar hâlinde, kâğıtların arasında gri boşlukla görünür. Sayfaya sığmayan
  satır bir sonraki sayfanın başına geçer: paragraf satır satır, tablo satır satır bölünür (tablo satırı ikiye
  bölünmez; bir sayfadan uzun tek satır ya da resim olduğu yerde kalır). Yazdıkça, sildikçe hemen yeniden dizilir.
- **Sürekli görünüm** kalır; ikisi arasında Sayfa ▾ içinden geçilir, seçim cihazda hatırlanır. Genişliği 900
  pikselden az ekranlar (telefon) sürekli görünümle açılır, geniş ekranlar sayfa görünümüyle.
- **Masaüstünde sürekli görünüm de sayfanın genişliğinde ve kenar boşluklarındadır:** satırlar kâğıttakiyle aynı
  yerden kırılır, sayfalar bu görünümde de bilinir (Sayfa ▾ kaç sayfa olduğunu yazar).
- **Yazdırma ve PDF ekrandaki sayfaları aynen basar:** sayfa ekranda nerede bölünüyorsa kâğıtta da orada bölünür
  (masaüstü ve tarayıcı PDF'i ile denendi). Telefonun dar sürekli görünümünde bölmeyi yazdırma kendisi yapar.
- **Sayfa sonu (Ctrl+Enter ya da Sayfa ▾):** sonrası yeni sayfada başlar. Sürekli görünümde kesikli bir çizgi
  ("Sayfa sonu"), sayfa görünümünde sayfanın son satırının altında küçük bir işaret. Seçilip silinebilir. Liste
  ve tablo içinde çalışmaz (yalnız belgenin kendi paragrafları arasında).
- **Sayfa Düzeni… penceresi (Sayfa ▾):** dikey / yatay; kenar boşlukları (Normal 2,5 cm, Dar 1,27 cm, Geniş
  2,5 / 5 cm ya da cm olarak elle, 0,5–8 cm); üst bilgi ve alt bilgi (her sayfada bir satır, ortada); sayfa
  numarası (yok, altta ortada, altta sağda, üstte sağda) ve biçimi ("1", "1 / 3", "Sayfa 1"). Dikey / Yatay
  Sayfa ▾ içinde ayrıca tek dokunuşla değişir.
- **Sayfa ayarı belgenin içinde saklanır** (`.awd` dosyasında, kurtarma kopyasında); Ctrl+Z ile geri alınır.
  Eski `.awd` dosyaları varsayılan sayfayla (A4 dikey, 2,5 cm) açılır. Dosyadaki bozuk değerler varsayılana ya
  da sınıra döner.
- Varsayılan kenar boşlukları Word'deki gibi 2,5 cm oldu (önceden yazdırmada 2 / 2,5 cm idi).
- **Bulunup düzeltilen bir yarış (her yerde):** End ya da Shift+Home'dan hemen sonra basılan bir kısayol
  (Ctrl+Enter, Enter, Tab, Ctrl+B…) eski imleç yerinde çalışabiliyordu; artık önce klavyenin yaptığı seçim okunur.
- Testler: 8 yeni Playwright testi (toplam 88); Electron denemesi sayfa düzenini kaydeder, sayfa sonuyla iki
  sayfalık PDF üretir; PDF'te üst bilgi ve "1/2", "2/2" var.

**Bilinen sınırlar (sonraya):**
- Tablonun başlık satırı yeni sayfada tekrarlanmaz; bir sayfadan uzun tek tablo satırı bölünmez.
- Üst / alt bilgi düz, tek satır, ortalı metin; "ilk sayfada farklı" yok; içine resim ya da tarih konamaz.
- Sayfa görünümünü küçültme / büyütme (yakınlaştırma) yok: telefonda sayfa görünümü yana kaydırılır.
- Kâğıt yalnız A4 (A5, Letter yok).
- Çok uzun belgede (50+ sayfa) her tuşta sayfalara bölme ölçümü masaüstünde ~12 ms sürer; tahtada yavaşlık
  görülürse yalnız düzenlenen sayfadan sonrasını yeniden ölçmek mümkün.

**Denenmedi:** gerçek tahta, Windows, telefon (Android'in yazdırmasında üst / alt bilgi ve sayfa numarası).

## 4. aşama: öğretmen özellikleri (2026-11-17'de başladı)

Kullanıcı 3. aşamanın sonunda "evet. devam et" dedi. Sıra (kullanıcı kararı): önce formül ve soru bloğu.
Alt adımlar (öneri, 2. aşamadaki gibi her biri ayrı commit):

1. **Formül: uygulandı (2026-11-17).**
   - **Düzenleyici:** Görsel formül düzenleyici MathLive (MIT; 0.111.4, sabit sürüm). LaTeX bilmeden yazılır:
     `/` kesir, `^` üs, `_` alt indis, `sqrt` kök, `pi` π. Ondalık ayırıcı virgül (3,5).
   - **Pencere:** Formül penceresinde sık kullanılanlar paleti var: kesir, üs, kök, mutlak değer, ±, ×, ÷, ≤, ≥,
     ≠, π, ∞, derece, açı, üçgen, paralel, dik, küme işaretleri, ∑, ∫, lim, log, sin/cos, Yunan harfleri, matris.
   - **LaTeX kutusu:** LaTeX bilenler için ayrı bir kutu var.
   - **Klavye:** "Klavye" düğmesi MathLive'ın matematik klavyesini açar (tahta ve telefon için); klavye ekranın
     altında, pencere üstünde durur. Dokunmatik ekranda alana dokununca kendiliğinden de açılır.
   - **Açma ve kapatma:** Araç çubuğunda "Formül" (√x) ya da Alt+= (Word'deki gibi; Türkçe klavyede
     Alt+Shift+0) ile açılır. Enter ya da klavyenin ↵ tuşu formülü ekler.
   - **Düzenleme:** Formüle çift tıklamak ya da seçip Enter'a basmak onu açar. Boşaltılan formül silinir.
     Değişiklik Ctrl+Z ile geri alınır.
   - **Belgede:** Formül satırın içinde, yazının boyutunda durur; her belgede kullanılabilir. Dosyada LaTeX
     olarak saklanır (`formula` düğümü, `latex` özniteliği). Düz metne LaTeX olarak yazılır. Word'e
     aktarırken MathML'e çevrilecek (5. aşama; MathLive bunu yapabiliyor).
   - **Yükleme:** MathLive büyük (sıkıştırılmış 223 KB); yalnız ilk formül görülünce ya da yazılınca yüklenir,
     uygulamanın açılışı yavaşlamaz. Yazı tipleri uygulamanın içinde, internet gerekmez.
   - **Bulunup düzeltilen sorun:** Electron'un PDF'inde sayfanın en üstündeki formülün üssü bir önceki
     sayfanın altına da basılıyordu (yazdırmada formül kendi kutusunun içine boyanır, `contain: paint`).
   - **Arayüz dili:** MathLive'ın arayüzü Türkçe değil. İngilizce menüsü gizlendi; klavyedeki birkaç
     açıklama İngilizce kalır.
2. **Soru bloğu: uygulandı (2026-11-17).**
   - **Sınav ▾ grubu (araç çubuğunda):**
     - Soru ekle: "Çoktan seçmeli soru" (A–E beş şık hazır gelir) ve "Açık uçlu soru".
     - Şıklar: şık ekle / sil (en çok altı, A–F); şıklar alt alta, yan yana ya da iki sütun.
     - Soru: puan, yukarı / aşağı taşıma, silme.
     - Grubun başlığı toplam puanı gösterir.
   - **Soru yapısı:**
     - Kendi bloğudur; metni paragraf, liste, tablo, resim ve formül içerebilir.
     - Numarası (1., 2.…) belgedeki sırasından kendiliğinden gelir, taşıyınca ve silince güncellenir.
     - Puan sağ üstte "(10 puan)" olarak durur.
     - Şık harfleri (A), B)…) kendiliğinden gelir.
     - İmlecin olduğu sorunun solunda ekranda ince mavi bir çizgi var (basılmaz).
   - **Yazarken:**
     - Şıkta Enter sonraki boş şıkka geçer, son şıktan sonra yeni şık açar.
     - Son boş şıkta (ya da altı şık doluyken) Enter sorudan çıkar.
     - Tab / Shift+Tab şıklar arasında gezer.
     - Boş şıkta Backspace şıkkı siler.
     - Soru ekleyince altına bir paragraf konur; boş paragrafta eklenen soru onun yerini alır.
   - **Sayfa bölünmesi:** Sayfa sonuna gelen sorunun ilk satırı numarasıyla birlikte, şık da harfiyle
     birlikte sonraki sayfaya geçer. Yan yana / iki sütunlu şıklar bölünmez.
   - **Yazdırma ve PDF:** Numara, harf ve puan basılır (Electron PDF'inde denendi).
   - **Dosyalar:** Dosyada `question` (`points`), `choices` (`layout`) ve `choice` düğümleri olarak saklanır.
     Düz metne "1. … A) …" olarak yazılır.
3. **Soru bölünmesin, doğru şık, cevap anahtarı: uygulandı (2026-11-17).**
   - **Soru bölünmesin:** Sayfaya sığan soru iki sayfaya bölünmez; sayfa sonuna gelirse bütünüyle sonraki
     sayfaya geçer. Bir sayfadan uzun soru satır satır bölünür. Her soru için böyle; ayrı bir seçenek yok.
   - **Doğru şık (Sınav ▾ → Cevaplar):** İmlecin olduğu şık doğru cevap olarak işaretlenir; sorunun öbür
     şıklarındaki işaret kalkar, aynı şıkta yeniden basınca işaret kalkar. İşaretli şıkkın harfi ekranda
     yeşil halkayla görünür, hiçbir zaman basılmaz.
   - **"Doğru cevapları göster":** Tahtaya yansıtırken işaretler gizlenebilir; seçim cihazda hatırlanır.
     İşaretleyince işaretler kendiliğinden görünür olur.
   - **Cevap anahtarı:** Belgenin sonuna sayfa sonuyla ayrı bir sayfada eklenir: "1. C 2. B 3. —"
     (— açık uçlu soru, ? doğru şıkkı işaretlenmemiş soru). Canlıdır: soru eklenince, taşınınca ya da doğru
     şık değişince kendiliğinden güncellenir. Basılır. İkinci kez istenince yenisi eklenmez, var olana gidilir.
   - **Düz metin:** "Cevap Anahtarı: 1. C, 2. B" satırı.
4. **Sınav kâğıdı şablonu: uygulandı (2026-11-17).** Sınav ▾ → "Sınav kâğıdı…".
   - **Pencere:** Öğretim yılı (kendiliğinden; Eylül'de değişir), okul, sınıf, ders, sınav adı ve öğretmen
     girilir. Bilgiler cihazda hatırlanır; yıl her seferinde bu öğretim yılıdır.
   - **"Yeni sınav kâğıdı":** Kaydedilmemiş değişiklik varsa önce sorar, sonra yeni belge açar. İçinde:
     - Ortada kalın, Türkçe büyük harfle iki satır başlık: "2026-2027 EĞİTİM-ÖĞRETİM YILI … LİSESİ" ve
       "10. SINIF MATEMATİK DERSİ 1. DÖNEM 1. YAZILI SINAVI".
     - Öğrenci tablosu: Adı Soyadı, Numarası, Sınıfı, Puanı.
     - Açıklama satırı ve beş şıklı ilk soru; imleç sorunun içinde bekler.
     - Sonda sağa yaslı "Başarılar dilerim.", öğretmen adı ve "… Öğretmeni".
     - Kenar boşlukları 1,5 cm, altta ortada "1 / 3" biçiminde sayfa numarası.
   - **"Başlığı bu belgeye ekle":** Başlığı ve tabloyu var olan belgenin başına koyar.
   - Hepsi sıradan paragraf ve tablodur; sonradan değiştirilebilir.
   - **Öneri (sonraya):** Okul logosu, birden çok şablon (yazılı, quiz, çalışma kâğıdı).
5. **İki sütunlu kâğıt: incelendi, kullanıcıya soruldu (2026-11-17).** Sınav kâğıdında başlık ve öğrenci
   tablosu tam genişlikte, sorular iki sütunda olmalı; ilk sayfada sütunlar başlığın altından, kısa başlar.
   ProseMirror belgeyi tek akış olarak tutar; sayfa sayfa iki sütuna bölmenin yolları:
   - **(a) Tarayıcının sütunları (CSS `column-height` + `column-wrap`):** Chromium 145+ destekliyor
     (Electron'un Chromium 152'si, testlerin Chromium 156'sı evet; Firefox hayır). Ama her sütun satırı aynı
     yükseklikte olmak zorunda: başlığın altında kısa başlayan ilk sayfa olmaz. Yalnız "bütün belge iki
     sütun" (başlık da sütunda) mümkün.
   - **(b) Kendi sayfalamamızla:** Belge yarım genişlikte tek sütun dizilir, her sütun sayfası ekranda
     yerine kaydırılarak (CSS `transform`) gösterilir; yazdırmada tarayıcının sütunları. Başlık tam
     genişlikte kalabilir. Ama imleç, yukarı / aşağı ok ve seçim kaydırılmış metinde ara sıra garip
     davranabilir; iki sütuna bölünen uzun paragraf bölünemez. Büyük iş (birkaç gün), riskli.
   - **(c) Yalnız yazdırmada iki sütun:** Ekranda tek sütun (sütun genişliğinde), kâğıtta ve PDF'te iki
     sütun. Kolay, ama ekran kâğıdı birebir göstermez.
   - **(d) Sorular için "yan yana iki soru" bloğu:** İki soruyu yan yana koyan bir düzen (tablo gibi).
     Kolay ve sağlam; ama sorular bir sütundan öbürüne kendiliğinden akmaz.
   **Öneri (Claude):** önce (d) ya da (c), (b) sonraya. Karar kullanıcının.
   - Kullanıcı başlığı üst bilgiye koymayı sordu (2026-11-17). Yanıt: olur. Ancak bunun için zengin üst bilgi
     ve "ilk sayfada farklı" gerekir. Ekranda sütun satırları eşit yükseklikte olduğu için 2. ve sonraki
     sayfalarda da üstte yer ayrılır; orası boş kalır ya da kısa bir tekrar başlığı olur.
   - **Kullanıcı kararı (2026-11-17): (d) yan yana iki soru.** Uygulandı:
     - Sınav ▾ → "Yan yana iki soru" iki açık uçlu soruyu yan yana ekler.
     - "Sonraki soruyla yan yana" yazılmış bir soruyu bir sonrakiyle eşler; "Yan yana olmaktan çıkar"
       ayırır.
     - Numaralar soldan sağa sürer.
     - Taşıma çifti birlikte taşır. Çiftten silinen sorunun eşi tek başına kalır.
     - Çift sayfa sonunda bölünmez, bütünüyle sonraki sayfaya geçer (bir sayfadan uzunsa da bölünmez).
     - Dosyada `questionRow` düğümüdür.
     - Zengin üst bilgi ve gerçek iki sütun (a/b) sonraya.
6. **Görseller (kullanıcı kararı 2026-11-17: "önerdiğin sırayla devam et"):** Kullanıcı görsel eklemenin yalnız
   drAW'lardan mı olacağını sordu. Yanıt: hayır. Her resim 2. aşamadan beri dosyadan, yapıştırarak ve
   sürükleyerek ekleniyor. Sıra:
   a. **Resim düzenleme: uygulandı (2026-11-17).** "Resim" düğmesi **Resim ▾** grubu oldu:
      - **Resim ekle…**
      - **Yerleşim (seçili resim):** satır içinde, ortada tek başına, solda yazı sağında, sağda yazı solunda.
        Yazının yanındaki resim sayfa sonunu aşarsa paragrafla birlikte sonraki sayfaya geçer.
      - **Kırp…:** Resmin üstünde köşelerinden ve kenarlarından sürüklenen, ortasından taşınan çerçeve.
        "Tümü" geri alır. Kırpılan resim yeni bir resim olur, genişliği orantılı küçülür; Ctrl+Z eskisini getirir.
      - **Resim altı yazısı:** Resmin paragrafının altına ortalı, küçük ve eğik bir paragraf. Belge boyunca
        "Şekil 1:", "Şekil 2:" diye kendiliğinden numaralanır; yanındaki resmin altına iner. Düz metne
        "Şekil 1: …" olarak yazılır.
   b. **awPDF'ten bölge yakalama: denendi, çalışıyor (2026-11-17).**
      - **Masaüstü ve web:** awPDF → "Bölgeyi Görsel Al" → çerçeve → "Kopyala", sonra awDOC'ta Ctrl+V. Bunun
        için kod değişikliği gerekmedi; iki uygulama birlikte açılıp uçtan uca denendi.
      - **Android (uygulandı):** Telefonda uygulamalar arası resim panosu güvenilir olmadığı için awDOC
        Android'de **"Paylaş" ile gelen resmi** kabul ediyor (manifestte `image/*` için `ACTION_SEND`, izin
        yok). awPDF'in bölge penceresindeki Paylaş, galeri ve kamera uygulamasının paylaşımı awDOC'u gösterir;
        resim belgede imlecin yerine girer. Adı uzantısız gelen resim türünden uzantı alır. Derleniyor; telefonda
        denenmedi (telefon bağlı değildi).
   c. **drAW2D / drAW3D'den "Görüntüyü kopyala": yayında (drAW2D 0.1.9, drAW3D 0.1.7; 2026-11-18).**
      İki uygulamanın Dosya ▾ menüsüne eklendi. Görüntü panoya gider, awDOC'a Ctrl+V ile yapıştırılır
      (drAW2D → awDOC uçtan uca denendi).
   d. Telefonda kamera: Android'de kameranın "Paylaş"ı (b) ile awDOC'a resim gönderiyor; uygulama içinden
      doğrudan kamera açmak sonraya.
7. **A/B kitapçığı: uygulandı (2026-11-17).** Sınav ▾ → Cevaplar → "B kitapçığı…".
   - **Pencere:** "Soruların sırası karışsın" ve "Şıkların sırası karışsın" seçenekleri (ikisi de açık gelir).
   - **Yeni belge:** B yeni bir belge olarak açılır ("<ad> - B"). A kendi dosyasında kalır; kaydedilmemiş
     değişiklik varsa önce sorulur.
   - **Ne karışır:**
     - Yalnız arka arkaya duran sorular kendi aralarında karışır; aralarındaki boş satırlar yerinde kalır.
     - Bölüm başlığı ya da yazı soruları ayrı parçalara böler.
     - Başlık, öğrenci tablosu, açıklama ve cevap anahtarı yerinde kalır.
     - Yan yana çift birlikte taşınır.
   - **Doğru şık:** Doğru şık işareti şıkla birlikte taşınır, B'nin cevap anahtarı kendiliğinden B'ye göre olur.
   - **Etiket:** Üst bilgiye "B Kitapçığı" eklenir (varsa var olanın yanına).
   - **Karıştırma:** Sıra hiçbir zaman A ile aynı çıkmaz.
   - **Yetersiz soru:** Tek açık uçlu soruda yapılmaz; nedeni söylenir.
8. **Soru bankası: uygulandı (2026-11-17).** Sınav ▾ → Soru bankası.
   - **"Bankaya ekle…":** İmlecin olduğu soruyu (yan yana çiftse ikisini) ya da belgedeki bütün soruları
     saklar. Konu isteğe bağlıdır; önceki konular önerilir. Aynı soru ikinci kez saklanmaz.
   - **Saklanan:** Soru, belgedeki hâliyle saklanır (resim, formül, doğru şık, puan dahil).
   - **"Soru bankası…" penceresi:**
     - En yeniler üstte; her soruda ön yazı, konu, "4 şıklı" ya da "açık uçlu" ve tarih.
     - Arama Türkçe harflere duyarlı (Bul'daki gibi); konuya göre süzme.
     - "Ekle" soruyu imlecin olduğu yerin altına koyar, pencere açık kalır.
     - "Sil" ikinci basışta siler.
     - "Listedekileri yeni belgede aç" süzülen soruları yeni bir belgeye döker.
   - **Cihazlar arası taşıma:** Banka yalnız bu cihazda (IndexedDB, `awDOC` veritabanı sürüm 2, `questions`
     deposu). Başka cihaza taşımak için: "Listedekileri yeni belgede aç" → `.awd` olarak kaydet; öbür cihazda o
     belgeyi açıp "Bankaya ekle… → Belgedeki bütün sorular".
   - Gizlilik sayfası cihazda saklananların tam listesiyle güncellendi.

**4. aşama durumu (2026-11-17):** formül, soru bloğu, soru bölünmesin, doğru şık, cevap anahtarı, sınav kâğıdı
şablonu, yan yana iki soru, resim düzenleme, Android'de paylaşılan resim, B kitapçığı ve soru bankası bitti.
Kalanlar: gerçek iki sütun (zengin üst bilgiyle; kullanıcıyla konuşulacak), telefonda uygulama içinden kamera.
Kullanıcı kararı: karşılama ekranı bunlardan sonra konuşulacak.

## Karşılama (giriş) ekranı (2026-11-17, kullanıcı isteği; henüz kodlanmayacak)

Kullanıcı: awPDF'teki karşılama / giriş ekranı awDOC'a da (ve awCELL'e) eklensin; "henüz kodlama".
awPDF'te bu ekran şöyle: ortada yalnız logo (ad yazısı yok), altında ana iş düğmeleri (ana düğme mavi), en altta
"Son Dosyalar" listesi ve "Listeyi Temizle". Ekran dosya açık değilken görünür (`#emptyState`).
- **Öneri (Claude):** düğmeler **Yeni Belge** (ana düğme), **Aç**; ileride 4. aşamayla **Sınav Kâğıdı** ve 5. aşamayla
  **Word Aç**; altında awDOC'un Son Belgeler listesi (bugün ☰ menüsünde). Bugün awDOC doğrudan boş belgeyle açılıyor:
  ekran açılışta mı gelsin, yoksa yalnız belge kapatılınca mı, karar kullanıcının. Açılıştaki kurtarma kopyası
  sorusu ekranla çakışmamalı.
- Ailede ortak görünüm için awCELL'dekiyle birlikte yapılır.
- **Ayrıntılı öneri (2026-11-17, kullanıcı "not olarak ekle" dedi; kodlama yok):**
  - Görünüm awPDF'teki gibi: yalnız logo, mavi ana düğme, çerçeveli öbür düğmeler, altta Son Belgeler ve
    "Listeyi Temizle".
  - Düğmeler: **Yeni Belge** (ana), **Sınav Kâğıdı** (şablon penceresini açar), **Aç**. Dönüştürme düğmeleri
    (**Word → PDF**, **PDF → Word**, **Word Aç**) `.docx` okuyup yazmayı gerektirir; 5. aşamayla gelir.
  - Ne zaman: açılışta. Uygulama bir dosyayla açılırsa ("Birlikte aç", Android "Paylaş") görünmez. ☰
    menüsünde "Giriş ekranı" ile dönülür.
  - "Kaydedilmemiş belge bulundu" sorusu ayrı pencere yerine giriş ekranında kart olur (Geri Yükle / Sil).
  - Tahmini iş: yarım gün (açılışta imlecin belgede olmasını bekleyen testler de düzenlenir).
  - **Kullanıcı kararı (2026-11-17):** awDOC'ta A/B kitapçığı ve soru bankası bittikten sonra yeniden
    konuşulacak.
- **Kullanıcı kararı (2026-11-17): "awDOC karşılama ekranını awPDF gibi yapalım"; ardından "geri düğmesi
  davranışı da awPDF deki gibi olsun mümkün olduğunca".** **Uygulandı (2026-11-17):**
  - **Ekran:** awPDF'in ilk ekranının düzeni: logo, aynı genişlikte alt alta düğmeler. **Yeni Belge** (mavi),
    **Sınav Kâğıdı** (şablon penceresi), **Belge Aç**.
  - **Kurtarma kartı:** Kaydedilmemiş iş varsa kart olarak çıkar (Geri Yükle / Sil). Kart dururken başka
    belge açılırsa eski pencereyle yine sorulur, kopya kaybolmaz.
  - **Son Belgeler** ve **Listeyi Temizle**; altta "Açılışta bu ekranı göster" kutusu (cihazda hatırlanır).
  - **Açılış:** Uygulama bu ekranla açılır. Bir dosyayla açılırsa ekran kendiliğinden kapanır ("Birlikte
    aç", komut satırı, Android "Paylaş").
  - **Kapanma:** Yeni belge, açılan dosya, son belge, geri yüklenen iş, sınav şablonu ya da bir araçla
    yapılan değişiklik ekranı kapatır.
  - **☰ → "Giriş Ekranı":** Ekranı açık belgenin üstüne açar; "Belgeye Dön" geri getirir.
  - **Android geri düğmesi (awPDF'teki sırayla):**
    1. Açık pencere.
    2. ☰ menüsü.
    3. Bul çubuğu.
    4. Tam ekran.
    5. Belgenin üstüne açılmış giriş ekranı (belgeye döner).
    6. Belgenin kendisi kapanır: kaydedilmemiş değişiklik sorulur, sonra giriş ekranı gelir.
    7. Giriş ekranındayken uygulama arka plana geçer (belge kaybolmaz).
  - **Dönüştürme düğmeleri:** Word → PDF, PDF → Word 5. aşamayla gelir.
  - **Testler:** Öbür testler giriş ekranı kapalı başlar (Playwright `storageState`); ekranın ve geri
    düğmesinin kendi testleri (`tests/welcome.spec.ts`, Android köprüsü taklidi `tests/helpers/android-bridge.ts`)
    açık başlar. Telefonda henüz denenmedi (APK derlendi; telefon bağlantısı kesildi).

## Kapatma sorusunda Kaydet (2026-11-18, kullanıcı bildirdi: "seçenekler arasında kaydet yok")

Masaüstünde kaydedilmemiş değişiklikle kapatırken sorulan soru yalnız "Kaydetmeden kapat / Vazgeç" idi.
Artık **Kaydet** / **Kaydetmeden kapat** / **Vazgeç**.
- Kaydet seçilince kabuk sayfaya "kaydet ve kapat" der (`window:save-and-close`, preload
  `windowControls.onSaveAndClose`).
- Sayfa `session.save()` ile kaydeder, sonra pencereyi kapatır. Kayıt yeri sorusunda vazgeçilirse pencere açık
  kalır.
- Electron denemesine eklendi: Vazgeç pencereyi tutar; Kaydet dosyaya yazar ve kapatır. awCELL'de de aynısı.

## Giriş ekranında belge gerektiren araçlar pasif (2026-11-18, kullanıcı isteği: giriş ekranları eşitlensin; uygulandı)

Kullanıcı awPDF'te giriş ekranında araç çubuğunun görünüp belge gerektiren araçların pasif olduğunu, awDOC'ta
ise etkin olduğunu fark etti; awPDF'in kuralına geçildi.
- **Etkin kalanlar:** Yeni, Aç, Son Belgeler, Tam Ekran, Koyu Tema, Otomatik Kaydet, Giriş Ekranı, Hakkında;
  Sınav ▾ grubunda yalnız "Sınav kâğıdı…".
- **Pasif olanlar:** Öbür bütün araçlar ve onların kısayolları (Ctrl+S, Ctrl+P, Ctrl+F, Alt+=…). Ctrl+N ve
  Ctrl+O çalışır.
- **Kural:** Bir araç ancak `onWelcome` işaretliyse giriş ekranında çalışır. Bir grup, içinde böyle bir araç
  yoksa pasiftir.
- **Testler:** `tests/welcome.spec.ts` (127 test geçti); Electron denemesi geçti.
- **awCELL'de de aynısı:** Yazılı menüler ve logo kalktı, son dosyalar geldi (bkz. awCELL yol haritası).

## Kaydedilmemiş değişiklikler penceresi her yerde aynı (2026-11-18, kullanıcı isteği)

Kullanıcı: "kaydedilmemiş değişiklikler var ekranı hepsinde farklı farklı sanırım. bütün hepsinde awCELL deki gibi çıksın bu ekran", "sadece Kaydetme butonu hafif kırmızı olsun" (kırmızımsı). awCELL, awDOC ve awPDF'te uygulandı (drAW ailesinde bu pencere yok, otomatik kaydederler):

- Pencere awCELL'deki gibi küçük ve sade: başlık "Kaydedilmemiş değişiklikler", ileti `"<ad>" içinde kaydedilmemiş değişiklikler var.`, tek satırda **Vazgeç · Kaydetme · Kaydet** (Kaydet uygulamanın ana rengiyle, Kaydetme açık kırmızı; telefonda da tek satır).
- Masaüstünde (Electron) pencere kapatılırken artık sistemin kendi soru kutusu değil, uygulamanın bu penceresi çıkar (`will-prevent-unload` → `window:close-requested`; sayfa sorar, sonra `window:close-now`). awPDF'te kapanışta Kaydet seçeneği de böylece geldi; birden çok kaydedilmemiş sekme varsa her biri sırayla gösterilip sorulur.
- Tarayıcıda sekme/pencere kapatılırken tarayıcının kendi uyarısı çıkar; o değiştirilemez.

## Bütün aşamalar bitecek ve yayınlanacak (2026-11-18, kullanıcı kararı)

Kullanıcı: "bütün aşamaları bitir ve yayınla." Sorulan iki karar:

- **Gerçek iki sütun:** kendi sayfalamamızla (b). Ekranda, kâğıtta ve PDF'te birebir iki sütun; sorular bir
  sütundan öbürüne akar; başlık ve öğrenci tablosu tam genişlikte.
- **`.doc`:** masaüstünde LibreOffice kuruluysa `.docx`'e çevrilip açılır (awPDF'teki Word → PDF gibi); web ve
  Android'de ne yapılacağı söylenir. Kaydetme `.docx` olarak.

Sıra: 5. aşama (`.docx`, `.odt`, `.doc`) → 6. aşama (içindekiler, dipnot, yorumlar, izlenen değişiklikler,
adres-mektup birleştirme) → 4. aşamanın kalanları (gerçek iki sütun, Android'de uygulama içinden kamera; kamera
sistem kamera uygulamasıyla, yeni izin istemeden) → sürüm (GitHub, web, Play dosyaları).

## 5. aşama: dosya dönüştürme (2026-11-18, uygulandı)

- **`.docx` (Word) ve `.odt` (LibreOffice):** her yerde (web, masaüstü, Android) açılır ve kaydedilir; kütüphane
  yok, dosyalar elle yazılıp okunur (`src/formats/docx.ts`, `odt.ts`, ortak parçalar `office.ts`; zip için `fflate`).
  Taşınanlar: başlıklar, kalın/eğik/altı çizili/üstü çizili, yazı tipi, boyut, renk, vurgu, hizalama, satır aralığı,
  girinti, iç içe madde ve numaralı listeler (başlangıç numarası), birleştirilmiş hücreli tablolar ve başlık
  satırı, resimler (satır içi, ortada, sağda/solda yazıyla), bağlantılar, satır sonu, sekme, sayfa sonu, sayfa
  (A4 dikey/yatay, kenar boşlukları, üst/alt bilgi, sayfa numarası yeri ve biçimi).
- **Formüller:** Word'e Word'ün kendi formülü (OMML), LibreOffice'e formül nesnesi (MathML, yanında LaTeX)
  olarak yazılır; ikisi de LaTeX olarak geri okunur (`src/math/convert.ts`).
- **Sorular:** Word ve LibreOffice'te soru yoktur: "1. … (10 puan)", "A) …" satırları, yan yana şıklar sekmeyle,
  eşli sorular çizgisiz tablo, cevap anahtarı ve şekil yazıları düz yazı olur. Böyle bir belgede Kaydet `.docx`'in
  üstüne yazmaz, awDOC dosyası olarak sorar; "Word Olarak Kaydet" / "LibreOffice Olarak Kaydet" bir kopya yazar.
  Soru içermeyen `.docx` / `.odt` Kaydet ile kendi biçiminde kaydedilir. Otomatik Kaydet yalnız awDOC dosyalarında.
- **`.doc`:** masaüstünde LibreOffice ile `.docx`'e çevrilip açılır (`electron/office.ts`, awPDF'ten); web ve
  Android'de ne yapılacağı söylenir; Android'de "Birlikte aç" listesinde yok.
- **Denendi:** yazılan dosyalar LibreOffice 25.2'de açılıp PDF'e çevrildi (her şey yerinde); LibreOffice'in kendi
  yazdığı `.docx` / `.odt` / `.doc` dosyaları awDOC'ta açıldı (`tests/office.spec.ts`; LibreOffice'in resimleri
  sardığı `mc:AlternateContent` da okunur). Bilinen fark: Word gibi, iki yana yaslı paragrafta satır sonundan
  önceki satır yayılır.

## 6. aşama: ileri genel özellikler (2026-11-18, uygulandı)

Araç çubuğunda Word'deki gibi iki yeni grup: **Başvurular ▾** (İçindekiler, Dipnot, Adres-Mektup) ve **Gözden Geçir ▾**
(Yorum Ekle, Yorumlar, Değişiklikleri İzle, Kabul Et / Reddet, Tümünü Kabul Et / Reddet).

- **İçindekiler:** başlıklar (Başlık 1–3) sayfa numaralarıyla, noktalı çizgiyle; başlık eklenip değiştikçe ve sayfalar
  kaydıkça kendiliğinden yenilenir; bir satıra tıklayınca o başlığa gidilir. Word'e gerçek TOC alanı olarak yazılır
  (Word açılışta sayfa numaralarını güncellemeyi önerir), LibreOffice'e kendi dizini olarak.
- **Dipnot:** metinde üst simge numara; yazısı sayfa görünümünde ve kâğıtta o sayfanın altında (kısa çizginin altında).
  Sayfalama dipnotlara yer ayırır: dipnotun satırı notuyla birlikte sığmazsa ikisi birlikte sonraki sayfaya geçer.
  Sürekli görünümde ve telefonda "Dipnotlar" belgenin sonunda listelenir. Numaraya dokununca düzenlenir / silinir.
  Word'de `footnotes.xml`, LibreOffice'te `text:note`.
- **Yorumlar:** seçili yazıya yorum; yazan adı bir kez sorulur ve hatırlanır (`awDOC.yazar`). Yorumlar paneli sağda:
  yorumlanan yazı, Çözüldü / Yeniden aç, Sil; yorumlu yazıya dokununca panel o yorumda açılır. Kâğıda basılmaz.
  Word'ün ve LibreOffice'in kendi yorumları olarak yazılır ve okunur (yazar, tarih, metin, kapsadığı yazı).
- **Değişiklikleri İzle:** açıkken yazılan yeşil altı çizili (eklendi), silinen kırmızı üstü çizili (silindi) kalır;
  Backspace silinenin önüne geçer, seçilenin üstüne yazınca eski silinmiş, yeni eklenmiş görünür; Geri Al ikisini
  birden geri alır. Kabul Et / Reddet imleçteki ya da seçimdeki değişikliğe, Tümü bütün belgeye. Paragraf bölme/birleştirme
  izlenmez. Word'de `w:ins` / `w:del` (ve "izle" ayarı), LibreOffice'te `text:tracked-changes`.
- **Adres-Mektup:** veri dosyası `.csv` (Türkçe Excel'in `;`'si dahil), sekmeli `.txt` ya da awCELL `.awc`; ilk satır sütun
  adları. Sütuna dokununca imlece «Ad» gibi bir alan girer; Birleştir her satır için belgenin bir kopyasını yeni bir
  belgede açar, kopyalar ayrı sayfalarda. Kopyalar arasındaki sayfa sonu "yeni kopya"dır: soru, şekil ve dipnot
  numaraları orada yeniden başlar, her kopyanın cevap anahtarı kendi sorularını listeler (öğrenciye özel sınav kâğıdı).
  Word'de MERGEFIELD, LibreOffice'te «Ad» yazısı olarak saklanır.
- **Denendi:** hepsi Word / LibreOffice dosyasına yazılıp geri okundu; LibreOffice 25.2 yazdığımız dosyaları açtı ve
  kendi yazdığı dosyalardan yorum, değişiklik ve dipnotlar geri geldi.

## 4. aşamanın kalanları (2026-11-18, uygulandı)

- **Gerçek iki sütun (kullanıcının seçimi: kendi sayfalamamız):** Sayfa ▾ → "İki sütun (buradan sonra)" imlecin olduğu
  bloktan önce bir işaret koyar (yeniden basınca kalkar); Sınav Kâğıdı penceresinde "Sorular iki sütun" kutusu da var
  (hatırlanır). İşaretten öncesi (başlık, öğrenci tablosu, açıklama) sayfa genişliğinde, sonrası iki sütunda: sorular
  sol sütunu doldurur, sığmayan bütünüyle sağ sütuna, sonra sonraki sayfaya geçer (bölünmez). Ekranda bloklar yarım
  genişlikte dizilip sütun ve sayfa yerlerine kaydırılır; kâğıtta tarayıcının sütunları aynı yerlerden kırılır (ekranla
  aynı sayfa sayısı denendi). Sütunlarda Ctrl+Enter sütun sonudur. Word'e bölüm sonu + iki sütunlu bölüm, LibreOffice'e
  iki sütunlu bölüm olarak yazılır ve geri okunur (LibreOffice'te iki sütun olarak açıldı). Sınır: sütunlu bölümde
  dipnotlar sayfanın altına değil belgenin sonuna yazılır; telefonda (sayfasız) tek sütun gösterilir.
- **Telefonda kamera:** Resim ▾ → "Kameradan çek…" (yalnız Android): sistemin kamera uygulaması açılır, çekilen fotoğraf
  belgeye girer. İzin istemez (CAMERA izni tanımlanmadı; fotoğrafı kamera uygulaması çeker), yalnız bir FileProvider
  eklendi.

Bütün aşamalar (1–6) bitti; sürüm ve yayın kullanıcı isteğiyle aynı gün.

## Yayın 0.1.0 (2026-11-18, kullanıcı isteği: "bütün aşamaları bitir ve yayınla")

- GitHub sürümü v0.1.0 (apk, deb, AppImage, exe; iş akışı elle başlatıldı, etiketi iş akışı açtı; ilk koşuda Linux
  testlerinde kırpma testi bir kez kırıldı, yerelde 40/40 geçiyordu, ikinci koşu geçti).
- Web: madematik.com/awDOC (0.1.0), gizlilik sayfası güncel (kamera, yazar adı, veri dosyaları, .doc).
- Google Play: uygulama 2026-11-19'da oluşturuldu (paket `com.madematik.awdoc`, imza awPDF ile aynı anahtar,
  84:F7:8D:F0…). Mağaza metinleri ve görseller `docs/play/` (kopyası `~/Belgeler/Play/awDOC/`). Kapalı test – Alpha:
  100 (0.1.0), Türkiye, testçi listesi awTesters; aynı gün incelemeden geçti.
- **Üretim erişimi reddedildi (2026-12-05):** Play "daha fazla test gerekiyor" dedi. İnceleme tarihinden sonra en az 12
  testçiyle 14 gün daha kapalı test, sonra Kontrol panelinden yeniden başvuru (en erken ~2026-12-19).
- madematik.com Projelerim'de awDOC sayfası yayında (`projelerim/awdoc`, 2026-11-19; kullanıcı SQL'i yükledi).


## `.txt` dosyalarını açma (2026-12-06, kullanıcı sorusu: "awDOC txt de açsa nasıl olur?"; yalnız not — kullanıcı: "not alalım ama uygulamayalım henüz")

Bugün: Aç menüsü `.txt`'yi her yerde açar (web, masaüstü, Android); her satır bir paragraf olur, okuma yalnız UTF-8.
Kaydet `.txt`'nin üzerine yazmaz, `.awd` olarak yer sorar; Farklı Kaydet `.txt` yazar. Sistemin "Birlikte aç"
listesinde awDOC `.txt` için çıkmaz: masaüstünde yalnız `.awd` ilişkilendirilmiş, Android'de `.awd`, `.docx`, `.odt`.

Öneri (Claude):

1. **"Birlikte aç" listesine girsin, varsayılanı çalmasın.** Linux paketinde `.desktop` dosyasının `MimeType`'ına
   `text/plain` (Pardus'ta dosya yöneticisinin "Birlikte aç" listesinde çıkar; varsayılan metin düzenleyici değişmez).
   Android'de VIEW intent filtresine `text/plain` (sistem "Bir kez / Her zaman" diye sorar). Windows'ta ilişkilendirme
   yok: electron-builder'ın NSIS ilişkilendirmesi `.txt`'nin varsayılanını Not Defteri'nden alır. `.docx`/`.odt`
   için de aynı yol düşünülebilir (Word/LibreOffice'in yerini almadan).
2. **Türkçe karakterler:** eski Not Defteri dosyaları ANSI (Windows-1254) ya da UTF-16 olabilir; bugün ş, ğ, ı, İ bozuk
   çıkar. Önce BOM (UTF-8, UTF-16 LE/BE), sonra geçerli UTF-8, olmazsa Windows-1254 ile okunsun. Kaydederken UTF-8; satır
   sonu dosyadaki gibi (CRLF ise CRLF).
3. **Not Defteri gibi kaydetme:** belge yalnız düz paragraflardan oluşuyorsa Kaydet `.txt`'nin üzerine yazsın. Biçim
   (kalın, başlık, tablo, resim, soru…) eklendiyse sorsun: "awDOC belgesi olarak kaydet" (önerilen) ya da "yine de
   .txt'ye yaz (biçimler kaybolur)".
4. **Büyük dosyalar:** çok satırlı bir günlük dosyası on binlerce paragraf olur, sayfa görünümü yavaşlar; birkaç MB'tan
   büyük `.txt` için uyarı (ya da sürekli görünümde açma).

**Eşitleme (2026-12-13, kullanıcı isteği; sonraki sürümlerde yayınlanır):** Beş uygulamada (awCELL, drAW2D, drAW3D, awDOC,
awPDF) ☰ düğmesinin adı aynı: kapalıyken **"Menüyü Aç"**, açıkken **"Menüyü Kapat"** (ipucu ve ekran okuyucu; önce awCELL
"Menüyü aç/kapat", drAW2D, drAW3D ve awPDF "Diğer Araçlar" diyordu). Araç çubuğu ve menü düğmelerinin üstüne gelince
grileşmesi yalnız fareyle olur (`@media (hover: hover)`): dokunmatikte dokunulan düğme gri kalıyordu. drAW'da ☰ hâlâ
"Diğer Araçlar" (kullanıcı drAW'ı bu eşitlemenin dışında tuttu).

## Yayın 0.1.1 (2026-12-19, kullanıcı isteği: "önce 0.1.1'i kapalı teste çıkar, sonra başvur")

- İçerik: dokunmatik ekranda dokunulan araç çubuğu düğmesi gri kalmıyor (`:hover` yalnız `@media (hover: hover)`).
- GitHub sürümü v0.1.1 (iş akışı elle başlatıldı, etiketi iş akışı açtı). AAB imzası 84:F7:8D:F0… denetlendi.
- Play: Kapalı test – Alpha'ya 101 (0.1.1) yüklendi ve 2026-12-19'da incelemeye gönderildi. İnceleme geçince üretim
  erişimine yeniden başvurulacak (ilk başvuru 2026-12-05'te "daha fazla test gerekiyor" diye reddedildi; 14 günlük ek
  test 2026-12-19'da doldu). 0.1.1 aynı gün 21:38'de incelemeden geçti; üretim erişimine ikinci başvuru 2026-12-19
  21:42'de gönderildi (yanıt e-postayla, genellikle ≤7 gün). Web (madematik.com/awDOC) 0.1.1'e çıkarıldı ve
  Projelerim'deki indirme kayıtları 0.1.1 oldu (2026-12-19, kullanıcı SQL'i yükledi).
- **Üretim (2026-12-21):** üretim erişimi onaylandı. Kullanıcı: "awDOC testleri bitmiş. onu da üretime alalım." Üretime
  101 (0.1.1) kitaplıktan eklendi, %100; ülkeler: tümü (178, 2026-11-17 kararı); not 0.1.0'ın tanıtım notu (ilk üretim
  sürümü). 2026-12-21'de incelemeye gönderildi (Claude, telefondaki Chrome'dan) ve aynı gün yayına girdi: üretimde
  101 (0.1.1), 178 ülke.

## Pardus Yazılım Merkezi başvurusu (2026-12-29)

Kullanıcı: "evet hazırla, sürümleri de çıkar. her yerde de yayınla. her birinin pardusa gönderme mesajlarını da hazırla
göreyim. benden onay almadan pardusa gönderme." drAW'ın başvurusu 2026-12-29'da webden gönderildi (ayrıntılar drAW'ın
yol haritasında); bu uygulamanınki hazırdı; kullanıcı onayıyla ("diğer uygulamaların formlarını da gönderelim beklemeyelim") **2026-12-29 09:35 (ilk deneme 09:29'da sunucunun kendi hatasıyla kaydedilmedi: `{"status": 500, "error": "db_error"}`) webden gönderildi**, sunucu "Başarılı !" yanıtı verdi. Pardus art arda gönderimi sınırlıyor; formlar 15 dakika arayla gönderildi. Gönderilen öneriler hiçbir yerde listelenmez; yanıt ademvarol@madematik.com'a gelir.

- README: indirme bağlantıları (Google Play, web dahil) ve "Pardus'ta kurulum ve kaldırma" bölümü eklendi.
- Paket: awDOC 0.1.2 çıktı (GitHub, web, USB, Play incelemede, Projelerim SQL'i). GitHub deb'inde izinler 0755/0644, Türkçe açıklama, telif dosyası var; lintian'da yalnız
  `dir-or-file-in-opt` ve `embedded-library` kaldı (kullanıcı kararıyla kalıyor).
- Kaldırma denemesi (bu bilgisayarda): `apt remove awdoc` ve `apt purge awdoc` programı, komutu ve menü kaydını siler;
  `~/.config/awDOC` yerinde kalır; son sürüm temiz kuruldu, yazılabilir dosya yok, `.desktop` geçerli.
- Öneri formu (apps.pardus.org.tr/suggestapp, webden): Uygulama Adı awDOC; Web Sitesi madematik.com; Adınız Adem VAROL;
  E-Posta ademvarol@madematik.com (telefon formda yok, yazılmaz). "Neden" taslağı (435 karakter, sınır 500;
  drAW'ın onaylanan metniyle aynı kalıpta, kullanıcıya gösterilecek):
  "awDOC, ücretsiz ve açık kaynaklı (MIT) bir kelime işlemcidir; Word (.docx) ve LibreOffice (.odt) dosyalarını açıp kaydetme, tablo, resim ve formül ekleme, soru bloğu ve sınav kâğıdı şablonu, iki sütunlu sayfa ve PDF olarak kaydetme gibi özellikler sunar. Reklam ve veri toplama yoktur. Android sürümü Google Play'de, web sürümü madematik.com/awDOC adresinde yayınlanmıştır. Kaynak kodu ve deb paketi: https://github.com/200709078/awDOC"
