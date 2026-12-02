import type { Locale } from "./config";

/*
 * "Editions" bölümünün içeriği (Shopify Editions Winter '26 düzeninin iskeleti).
 * Metinler Zecosia'ya uyarlanmış yer tutuculardır.
 */

export type Row = { label: string; text: string };

export type Visual =
  | { kind: "fan"; cards: string[]; badge: string; more: string }
  | { kind: "canvas"; prompt: string; placeholder: string }
  | { kind: "duo"; items: { label: string; text: string; prompt: string; tone: number }[] }
  | { kind: "products"; store: string }
  | { kind: "tags"; tags: string[] }
  | { kind: "table"; rows: Row[] };

export type Feature = { label?: string; text?: string; visual?: Visual };
export type Group = { heading: string; features: Feature[] };

export type Chapter = {
  id: string;
  nav: string;
  title: string;
  statement: string;
  /** Painting placeholder paleti (Painting.tsx'teki PALETTES indeksi) */
  tone: number;
  /** Gerçek tablo (public/paintings). Varsa WebGL ile çizilir. */
  image?: string;
  video?: boolean;
  /** Uzun bölümler: bej alan + gruplar */
  groups?: Group[];
  /** Kısa bölümler: tablonun üstünde krem panel + bej tablo */
  panel?: { items: { label: string; text: string; tone: number }[]; rows: Row[] };
  /** Son bölüm: siyah, çizgili, uzun tablo */
  finale?: { caption: string; rows: Row[] };
};

export type EditionsDict = {
  nav: { brand: string; season: string; editions: string; search: string; site: string; cta: string };
  logo: [string, string, string, string]; // satır1, satır2-önce, "ai", satır2-sonra, (satır3 aşağıda)
  logoLast: string;
  tagline: string;
  count: string;
  legal: [string, string, string];
  cta: string;
  playLabel: string;
  /** Tablodaki telefonun ekranı */
  phone: { ask: string; answer: string; save: string };
  chapters: Chapter[];
};

const tr: EditionsDict = {
  nav: {
    brand: "Zecosia Editions",
    season: "Kış '26",
    editions: "Sürümler",
    search: "Ara",
    site: "zecosia.com",
    cta: "Ücretsiz indir",
  },
  logo: ["Yeni", "Gardır", "ai", "op"],
  logoLast: "Sezonu",
  tagline: "Gardırobun için yeni bir dönem.",
  count: "80+ yeni özellik",
  legal: ["© Zecosia", "Kullanım Koşulları", "Gizlilik Politikası"],
  cta: "Detaylar",
  playLabel: "Videoyu oynat",
  phone: {
    ask: "Yarın ofis, akşam yemek var. Ne giysem?",
    answer: "Lacivert blazer, krem tişört, koyu jean. Akşam ceketi değiştir.",
    save: "Kaydet",
  },
  chapters: [
    {
      id: "asistan",
      nav: "Asistan",
      title: "Asistan",
      statement: "Gardırobunu en az senin kadar iyi tanıyan yapay zekâ stil asistanı.",
      tone: 0,
      image: "/paintings/bronzino-young-man.webp",
      video: true,
      groups: [
        {
          heading: "Öneriler, her sabah hazır",
          features: [
            {
              label: "Akıllı öneriler",
              text: "Asistan; hava durumu, takvimin ve gardırobundaki parçalara bakarak her sabah sana özel kombin önerileri hazırlar.",
              visual: {
                kind: "fan",
                badge: "Yeni",
                more: "Kombini gör",
                cards: [
                  "Yağmurlu pazartesi için katmanlı kombin",
                  "Ofisten akşam yemeğine tek kombin",
                  "Sunum günü: güven veren renkler",
                  "Hafta sonu kahvesi, rahat ve şık",
                  "İlk buluşma için üç öneri",
                  "Cuma rahatlığı, toplantıya hazır",
                ],
              },
            },
          ],
        },
        {
          heading: "Kombin, anlatman yeterli",
          features: [
            {
              label: "Sohbetle kombin",
              text: "Ne giymek istediğini anlat; asistan kombini gardırobundaki parçalardan senin için kursun.",
              visual: {
                kind: "canvas",
                placeholder: "Bir kombin iste…",
                prompt: "Hafta sonu kır düğünü için şık ama rahat bir kombin",
              },
            },
            {
              visual: {
                kind: "duo",
                items: [
                  {
                    label: "Fotoğraftan parça ekleme",
                    text: "Kıyafetin fotoğrafını çek; arka plan temizlensin, kategori ve renk otomatik algılansın.",
                    prompt: "Bu ceketi gardırobuma ekle",
                    tone: 3,
                  },
                  {
                    label: "Eksik parça analizi",
                    text: "Gardırobundaki boşlukları bul, en çok yeni kombin açacak parçayı öğren.",
                    prompt: "Hangi parça en çok kombin açar?",
                    tone: 5,
                  },
                ],
              },
            },
          ],
        },
        {
          heading: "Gardırop, düzenli",
          features: [
            {
              label: "Dijital gardırop",
              text: "Tüm parçalarını kategori, renk, sezon ve markaya göre düzenle; aradığını saniyeler içinde bul.",
              visual: { kind: "products", store: "zecosia" },
            },
          ],
        },
        {
          heading: "Tekrarlar, kısayolda",
          features: [
            {
              label: "Kayıtlı komutlar",
              text: "Sık kullandığın istekleri kısayol olarak kaydet, favorilerini toplulukla paylaş ve yenilerini keşfet.",
              visual: {
                kind: "tags",
                tags: [
                  "/ofis-kombini", "/yagmurlu-gun", "/seyahat-valizi", "/ilk-bulusma", "/hafta-sonu",
                  "/renk-uyumu", "/sezon-gecisi", "/minimal", "/dugun-davetlisi", "/spor-sonrasi",
                  "/kapsul-gardirop", "/yaz-tatili", "/is-gorusmesi", "/konser", "/brunch",
                  "/katmanli", "/tek-renk", "/aksesuar", "/gece-cikisi", "/bahar",
                ],
              },
            },
            {
              visual: {
                kind: "table",
                rows: [
                  { label: "Geniş görünüm", text: "Asistan tam ekrana geçer; daha büyük kombinleri tek bakışta gör." },
                  { label: "Sesli asistan", text: "Hazırlanırken elin dolu mu? Asistanla sesli konuş." },
                  { label: "Stil hafızası", text: "Sevdiğin ve sevmediğin parçaları hatırlar, önerilerini ona göre şekillendirir." },
                  { label: "Hatırlatıcılar", text: "Kuru temizlemeye verdiğin parçaları ve iade tarihlerini hatırlatır." },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "kombin",
      nav: "Kombin",
      title: "Kombin",
      statement: "Parçaları sürükle bırak, kombinini saniyeler içinde oluştur ve kaydet.",
      tone: 1,
      groups: [
        {
          heading: "Tuval, sınırsız",
          features: [
            {
              label: "Kombin tuvali",
              text: "Parçaları serbestçe yerleştir, katmanla, büyüt; kombinin tam istediğin gibi görünsün.",
              visual: { kind: "canvas", placeholder: "Kombine isim ver…", prompt: "Pazartesi toplantısı — lacivert blazer" },
            },
            {
              visual: {
                kind: "duo",
                items: [
                  { label: "Takvime ekle", text: "Kombinlerini günlere ata, haftanı önceden planla.", prompt: "Bu kombini perşembeye ekle", tone: 2 },
                  { label: "Paylaşılabilir kartlar", text: "Kombinini tek dokunuşla arkadaşlarına gönder.", prompt: "Kombini hikâye formatında paylaş", tone: 4 },
                ],
              },
            },
          ],
        },
      ],
    },
    ...shortChapters("tr"),
    {
      id: "entegrasyon",
      nav: "Entegrasyon",
      title: "Entegrasyon",
      statement: "Mağazalar ve markalar için gardıroplara doğrudan bağlanmanın yepyeni yolu.",
      tone: 11,
      finale: {
        caption: "Zecosia API ile ürünlerin, kullanıcıların gardırobunda kombinlenebilir parçalara dönüşsün.",
        rows: [
          { label: "Ürün kataloğu API", text: "Ürünlerini tek seferde aktar; kategori ve renkler otomatik eşleşsin." },
          { label: "Satın alma sonrası ekleme", text: "Siparişi tamamlanan ürün, müşterinin gardırobuna kendiliğinden eklensin." },
          { label: "Stil etiketi önerileri", text: "Ürünlerine yapay zekâ ile stil, sezon ve kullanım etiketleri ekle." },
          { label: "Web kancaları", text: "Gardıroba ekleme, favori ve kombin olaylarını gerçek zamanlı al." },
          { label: "Kombin widget'ı", text: "Ürün sayfana 'bununla ne giyilir' önerilerini tek satır kodla ekle." },
          { label: "İade analitiği", text: "Hangi ürünlerin gardıropta az kullanıldığını gör, iadeleri azalt." },
          { label: "Beden eşleştirme", text: "Kullanıcının gardırobundaki bedenlere göre doğru beden öner." },
          { label: "Sandbox ortamı", text: "Gerçek kullanıcıları etkilemeden entegrasyonunu test et." },
          { label: "SDK'lar", text: "iOS, Android ve web için hazır kütüphanelerle hızlı başla." },
          { label: "Kullanım limitleri", text: "Paneldeki şeffaf limitlerle API kullanımını takip et." },
        ],
      },
    },
  ],
};

const en: EditionsDict = {
  nav: {
    brand: "Zecosia Editions",
    season: "Winter '26",
    editions: "Editions",
    search: "Search",
    site: "zecosia.com",
    cta: "Download free",
  },
  logo: ["The", "Ward", "ai", "robe"],
  logoLast: "Edition",
  tagline: "A new era for your wardrobe.",
  count: "80+ new features",
  legal: ["© Zecosia", "Terms of Service", "Privacy Policy"],
  cta: "Learn more",
  playLabel: "Play video",
  phone: {
    ask: "Office tomorrow, dinner after. What should I wear?",
    answer: "Navy blazer, cream tee, dark denim. Swap the jacket for dinner.",
    save: "Save",
  },
  chapters: [
    {
      id: "asistan",
      nav: "Assistant",
      title: "Assistant",
      statement: "The AI stylist who knows your wardrobe at least as well as you do.",
      tone: 0,
      image: "/paintings/bronzino-young-man.webp",
      video: true,
      groups: [
        {
          heading: "Suggestions, ready every morning",
          features: [
            {
              label: "Smart suggestions",
              text: "The assistant looks at the weather, your calendar and your wardrobe to prepare personal outfit ideas every morning.",
              visual: {
                kind: "fan",
                badge: "New",
                more: "See outfit",
                cards: [
                  "A layered look for a rainy Monday",
                  "One outfit from office to dinner",
                  "Presentation day: confident colors",
                  "Weekend coffee, relaxed and sharp",
                  "Three ideas for a first date",
                  "Casual Friday, meeting-ready",
                ],
              },
            },
          ],
        },
        {
          heading: "Outfits, just describe them",
          features: [
            {
              label: "Chat to style",
              text: "Describe what you want to wear and the assistant builds the outfit from pieces you already own.",
              visual: {
                kind: "canvas",
                placeholder: "Ask for an outfit…",
                prompt: "A smart but comfortable look for a countryside wedding",
              },
            },
            {
              visual: {
                kind: "duo",
                items: [
                  {
                    label: "Add pieces from photos",
                    text: "Snap a photo; the background is removed and category and color are detected automatically.",
                    prompt: "Add this jacket to my wardrobe",
                    tone: 3,
                  },
                  {
                    label: "Gap analysis",
                    text: "Find the gaps in your wardrobe and the one piece that unlocks the most outfits.",
                    prompt: "Which piece unlocks the most outfits?",
                    tone: 5,
                  },
                ],
              },
            },
          ],
        },
        {
          heading: "Wardrobe, organized",
          features: [
            {
              label: "Digital wardrobe",
              text: "Organize every piece by category, color, season and brand, and find anything in seconds.",
              visual: { kind: "products", store: "zecosia" },
            },
          ],
        },
        {
          heading: "Routines, one shortcut away",
          features: [
            {
              label: "Saved prompts",
              text: "Turn your favorite requests into shortcuts, share them with the community and discover new ones.",
              visual: {
                kind: "tags",
                tags: [
                  "/office-look", "/rainy-day", "/travel-pack", "/first-date", "/weekend",
                  "/color-match", "/season-switch", "/minimal", "/wedding-guest", "/post-gym",
                  "/capsule", "/summer-trip", "/interview", "/concert", "/brunch",
                  "/layered", "/monochrome", "/accessories", "/night-out", "/spring",
                ],
              },
            },
            {
              visual: {
                kind: "table",
                rows: [
                  { label: "Wide mode", text: "The assistant goes full screen so you can see bigger outfits at a glance." },
                  { label: "Voice assistant", text: "Hands full while getting ready? Talk to the assistant." },
                  { label: "Style memory", text: "Remembers what you love and what you don't, and shapes suggestions around it." },
                  { label: "Reminders", text: "Keeps track of dry cleaning pickups and return deadlines." },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "kombin",
      nav: "Outfits",
      title: "Outfits",
      statement: "Drag, drop and save a complete outfit in seconds.",
      tone: 1,
      groups: [
        {
          heading: "Canvas, unlimited",
          features: [
            {
              label: "Outfit canvas",
              text: "Place, layer and resize pieces freely until the outfit looks exactly right.",
              visual: { kind: "canvas", placeholder: "Name your outfit…", prompt: "Monday meeting — navy blazer" },
            },
            {
              visual: {
                kind: "duo",
                items: [
                  { label: "Add to calendar", text: "Assign outfits to days and plan your week ahead.", prompt: "Add this outfit to Thursday", tone: 2 },
                  { label: "Shareable cards", text: "Send your outfit to friends with a single tap.", prompt: "Share as a story", tone: 4 },
                ],
              },
            },
          ],
        },
      ],
    },
    ...shortChapters("en"),
    {
      id: "entegrasyon",
      nav: "Developer",
      title: "Developer",
      statement: "A completely new way for stores and brands to connect directly to wardrobes.",
      tone: 11,
      finale: {
        caption: "With the Zecosia API your products become pieces people can style in their own wardrobe.",
        rows: [
          { label: "Product catalog API", text: "Import products in one go; categories and colors are mapped automatically." },
          { label: "Post-purchase add", text: "Completed orders appear in the customer's wardrobe automatically." },
          { label: "Style tag suggestions", text: "Add AI-generated style, season and occasion tags to your products." },
          { label: "Webhooks", text: "Receive wardrobe-add, favorite and outfit events in real time." },
          { label: "Outfit widget", text: "Add 'what to wear with it' to product pages with one line of code." },
          { label: "Return analytics", text: "See which products rarely get worn and reduce returns." },
          { label: "Size matching", text: "Recommend the right size based on the sizes in a shopper's wardrobe." },
          { label: "Sandbox", text: "Test your integration without affecting real users." },
          { label: "SDKs", text: "Get started fast with ready-made libraries for iOS, Android and web." },
          { label: "Rate limits", text: "Track API usage with transparent limits in your dashboard." },
        ],
      },
    },
  ],
};

/* Kısa bölümler (krem panel + bej tablo) — iki dilde ortak iskelet */
function shortChapters(locale: Locale): Chapter[] {
  const T = locale === "tr";
  const mk = (
    id: string,
    nav: [string, string],
    statement: [string, string],
    tone: number,
    items: [[string, string], [string, string]][],
    rows: [[string, string], [string, string]][],
  ): Chapter => ({
    id,
    nav: T ? nav[0] : nav[1],
    title: T ? nav[0] : nav[1],
    statement: T ? statement[0] : statement[1],
    tone,
    panel: {
      items: items.map(([l, t], i) => ({ label: T ? l[0] : l[1], text: T ? t[0] : t[1], tone: (tone + i + 2) % 12 })),
      rows: rows.map(([l, t]) => ({ label: T ? l[0] : l[1], text: T ? t[0] : t[1] })),
    },
  });

  return [
    mk("kesfet", ["Keşfet", "Discover"], ["Sana benzeyen insanların kombinlerinden ilham al.", "Get inspired by outfits from people with your style."], 2,
      [
        [["Kişisel akış", "Personal feed"], ["Tarzına, bedenine ve iklimine göre seçilmiş kombinler.", "Outfits picked for your style, size and climate."]],
        [["Kombini kopyala", "Copy the look"], ["Beğendiğin kombini kendi parçalarınla yeniden oluştur.", "Recreate any look you like with pieces you own."]],
      ],
      [
        [["Kaydedilenler", "Saved"], ["Beğendiğin kombinleri koleksiyonlarda topla.", "Collect the looks you love in collections."]],
        [["Trendler", "Trends"], ["Bu hafta çevrende öne çıkan renkleri ve parçaları gör.", "See the colors and pieces trending around you this week."]],
      ]),
    mk("takvim", ["Takvim", "Calendar"], ["Haftanı kombinlerle planla, sabahları düşünmekle vakit kaybetme.", "Plan your week in outfits and skip the morning guesswork."], 3,
      [
        [["Haftalık plan", "Weekly plan"], ["Her güne bir kombin ata, hava durumuna göre otomatik güncellensin.", "Assign a look to each day; it updates with the forecast."]],
        [["Etkinlik eşleştirme", "Event matching"], ["Takvimindeki toplantı ve davetlere uygun kombin önerileri.", "Outfit ideas matched to meetings and invitations on your calendar."]],
      ],
      [
        [["Tekrar uyarısı", "Repeat alerts"], ["Aynı kişilerle buluşurken aynı kombini giymeni engeller.", "Avoid wearing the same look in front of the same people."]],
        [["Takvim senkronu", "Calendar sync"], ["Google ve Apple takvimleriyle çift yönlü senkron.", "Two-way sync with Google and Apple calendars."]],
      ]),
    mk("alisveris", ["Alışveriş", "Shopping"], ["Sadece gardırobuna gerçekten yakışacak parçaları satın al.", "Only buy pieces that truly fit your wardrobe."], 4,
      [
        [["Uyum skoru", "Fit score"], ["Bir ürünün mevcut parçalarınla kaç kombin oluşturduğunu gör.", "See how many outfits a product creates with what you own."]],
        [["Fiyat takibi", "Price tracking"], ["İstek listendeki ürünlerde indirim olunca haber al.", "Get notified when wishlist items go on sale."]],
      ],
      [
        [["Benzer parça uyarısı", "Duplicate warning"], ["Zaten sahip olduğun bir parçaya çok benzeyen ürünü işaretler.", "Flags products that are too similar to something you own."]],
        [["Mağaza bağlantıları", "Store links"], ["Desteklenen mağazalardan alınan ürünler otomatik eklenir.", "Purchases from supported stores are added automatically."]],
      ]),
    mk("seyahat", ["Seyahat", "Travel"], ["Valizini gidilecek yere, hava durumuna ve programına göre hazırla.", "Pack for the destination, the weather and the plan."], 5,
      [
        [["Akıllı valiz", "Smart packing"], ["En az parçayla en çok kombini çıkaran valiz listesi.", "A packing list that gets the most outfits from the fewest pieces."]],
        [["Gün gün plan", "Day-by-day"], ["Seyahatin her günü için hazır kombinler.", "Ready outfits for every day of your trip."]],
      ],
      [
        [["Hava durumu", "Weather"], ["Varış noktasının tahminine göre öneriler.", "Suggestions based on the destination forecast."]],
        [["Çevrimdışı mod", "Offline mode"], ["Valiz listen internet olmadan da yanında.", "Your packing list works without a connection."]],
      ]),
    mk("topluluk", ["Topluluk", "Community"], ["Kombinlerini paylaş, arkadaşlarından fikir al.", "Share your outfits and get a second opinion from friends."], 6,
      [
        [["Oylama", "Polls"], ["İki kombin arasında kaldığında arkadaşlarına sor.", "Torn between two looks? Ask your friends."]],
        [["Ortak gardırop", "Shared wardrobe"], ["Ev arkadaşın ya da partnerinle parçaları paylaş.", "Share pieces with a roommate or partner."]],
      ],
      [
        [["Gizli profil", "Private profile"], ["Kombinlerini sadece seçtiğin kişiler görsün.", "Only the people you choose see your looks."]],
        [["Stil eşleşmesi", "Style match"], ["Tarzı sana benzeyen kişileri keşfet.", "Discover people with a style like yours."]],
      ]),
    mk("bakim", ["Bakım", "Care"], ["Kıyafetlerini daha uzun ömürlü kılmak için akıllı bakım hatırlatmaları.", "Smart care reminders that make your clothes last longer."], 7,
      [
        [["Etiket okuyucu", "Label reader"], ["Bakım etiketinin fotoğrafını çek, talimatlar kaydedilsin.", "Snap the care label and the instructions are saved."]],
        [["Yıkama planı", "Laundry plan"], ["Hangi parçaların birlikte yıkanabileceğini öğren.", "Learn which pieces can be washed together."]],
      ],
      [
        [["Terzi notları", "Tailor notes"], ["Tadilat ve tamir geçmişini parça bazında tut.", "Keep alteration and repair history per piece."]],
        [["Sezon saklama", "Seasonal storage"], ["Sezon dışı parçaları kaldırırken hatırlatma al.", "Get reminders when storing off-season pieces."]],
      ]),
    mk("istatistik", ["İstatistik", "Insights"], ["Gardırobunun gerçekte nasıl kullanıldığını gör.", "See how your wardrobe is actually used."], 8,
      [
        [["Giyim başına maliyet", "Cost per wear"], ["Her parçanın kullanım başına maliyetini otomatik hesapla.", "Automatically calculate cost per wear for every piece."]],
        [["Unutulan parçalar", "Forgotten pieces"], ["Aylardır giymediğin parçaları yeniden hatırla.", "Rediscover pieces you haven't worn in months."]],
      ],
      [
        [["Renk dağılımı", "Color breakdown"], ["Gardırobunun renk paletini tek ekranda gör.", "See your wardrobe's palette on one screen."]],
        [["Yıllık özet", "Year in review"], ["Yılın en çok giyilen parçaları ve kombinleri.", "Your most-worn pieces and outfits of the year."]],
      ]),
    mk("surdurulebilirlik", ["Döngü", "Circular"], ["Kullanmadığın parçalara ikinci bir hayat ver.", "Give the pieces you don't wear a second life."], 9,
      [
        [["Tek tıkla satış", "One-tap resale"], ["Parçanı ikinci el platformlarına hazır ilanla gönder.", "List a piece on resale platforms with a ready-made listing."]],
        [["Bağış noktaları", "Donation points"], ["Yakınındaki bağış ve geri dönüşüm noktalarını bul.", "Find donation and recycling points near you."]],
      ],
      [
        [["Etki skoru", "Impact score"], ["Daha az alıp daha çok giyerek ne kadar tasarruf ettiğini gör.", "See what you save by buying less and wearing more."]],
        [["Takas", "Swap"], ["Toplulukla parça takası yap.", "Swap pieces with the community."]],
      ]),
    mk("gizlilik", ["Gizlilik", "Privacy"], ["Gardırobun sadece sana ait; verilerin her zaman senin kontrolünde.", "Your wardrobe is yours alone, and so is your data."], 10,
      [
        [["Cihazda işleme", "On-device processing"], ["Fotoğraf analizi mümkün olduğunda cihazında yapılır.", "Photo analysis runs on your device whenever possible."]],
        [["Veri dışa aktarma", "Data export"], ["Tüm gardırobunu tek dosya olarak indir.", "Download your entire wardrobe as a single file."]],
      ],
      [
        [["Face ID kilidi", "Face ID lock"], ["Uygulamayı biyometrik doğrulamayla kilitle.", "Lock the app with biometric authentication."]],
        [["Hesap silme", "Account deletion"], ["Hesabını ve tüm verilerini tek adımda sil.", "Delete your account and all data in one step."]],
      ]),
  ];
}

export function getEditions(locale: Locale): EditionsDict {
  return locale === "tr" ? tr : en;
}
