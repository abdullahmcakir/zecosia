import type { Locale } from "./config";

/**
 * About büyük metninin parçaları: düz yazı, satır içi ikon, çerçeveli ifade veya görsel yuvası.
 * Görsel yuvaları (a, b) About bileşenindeki ABOUT_IMAGES'tan beslenir.
 */
export type AboutSeg =
  | string
  | { icon: "sparkle" | "eye" }
  | { box: string }
  | { img: "a" | "b" | "c" | "d" | "e" | "f" };

const tr = {
  meta: {
    title: "Zecosia",
    description: "Zecosia ile gardırobunu keşfet.",
  },
  looks: {
    // Görsel olarak gizli; SEO ve ekran okuyucular için
    srTitle: "Kombinler",
  },
  hero: {
    badge: "Her sabah, sana özel bir kombin",
    titleLine1: "Bugün ne giysem?",
    titleEm: "Gardırobuna",
    titleRest: "sor.",
    subtitle:
      "Kıyafetlerini bir kez ekle. Zecosia her sabah gününe uygun kombini hazırlasın, dolabındaki parçalardan hiç denemediğin kombinler çıkarsın.",
    occasionsLabel: "Her durum için kombinler",
    occasions: ["Ofis", "Hafta sonu", "İlk buluşma", "Düğün", "Seyahat", "Akşam yemeği", "Yağmurlu gün", "Brunch"],
  },  about: {
    srTitle: "Zecosia hakkında",
    statement: [
      ["Zecosia", { icon: "sparkle" }, "ile gardırobun", { img: "c" }, { box: "seni tanıyan bir stiliste" }, "dönüşür.", { img: "a" }],
      [
        "Dolabındaki her parçayı",
        { img: "f" },
        "görür, her sabah",
        { img: "d" },
        "gününe uygun kombini hazırlar ve",
        { img: "b" },
        "hiç denemediğin kombinleri ortaya çıkarır.",
        { img: "e" },
      ],
    ] as AboutSeg[][],
    noteTitle: "Bugünün kombini:",
    noteItems: ["Keten gömlek", "Kahve chino", "Taba loafer", "Lacivert triko"],
    photoAlt: "Günün kombininden bir detay",
  },
  chat: {
    srTitle: "Zecosia ile bir sabah",
    contact: "Zecosia",
    timeDay: "Bugün",
    timeClock: "07:30",
    delivered: "İletildi",
    ask: "Akşam yemeğim var, bugün ne giysem?",
    botPick: "Dolabına baktım, şunları seçtim:",
    outfitTitle: "Akşam yemeği · 19:30",
    love: "Bu tam olmuş.",
    checklistTitle: "Çıkmadan önce",
    checklist: ["Keten gömlek", "Kahve chino", "Taba loafer", "Lacivert triko"],
    reminder: "Yarın 07:30'da yeni kombin",
    app: {
      title: "Gardırobum",
      count: "12 parça",
      chips: ["Tümü", "Üst", "Alt", "Ayakkabı", "Aksesuar"],
      selected: "parça seçildi",
      cta: "Kombini oluştur",
      tabs: ["Bugün", "Gardırop", "Kombinler", "Profil"],
    },
    captions: ["Sadece sor.", "Gardırobunun tamamını tanır.", "Gününe göre kombin hazırlar.", "Her sabah, yeniden."],
  },
  features: {
    title: "Çek. Anlat. Giyin.",
    subtitle: "Gardırobunu tanıyan stil asistanı, cebinde.",
    snap: {
      word: "Çek",
      rest: "gardırobuna ekle.",
      desc: "Kıyafetini yatağa ya da masaya bırak, fotoğrafını çek. Zecosia parçaları tek tek tanır, arka planı temizler ve türü, rengi, kumaşıyla gardırobuna ekler.",
      scanning: "Taranıyor",
      found: "4 parça bulundu",
      title: "Yeni parçalar",
      added: "Eklendi",
      items: [
        { id: "right-outfit", name: "Oxford gömlek", tag: "Üst · Açık mavi" },
        { id: "loafers", name: "Penny loafer", tag: "Ayakkabı · Taba" },
        { id: "sweater", name: "Yün triko", tag: "Üst · Lacivert" },
        { id: "watch", name: "Deri kordon saat", tag: "Aksesuar · Kahve" },
      ],
    },
    voice: {
      before: "Anlat",
      after: "kombinin hazır.",
      desc: "Gününü anlat: sabah toplantısı, akşam yemeği, hafta sonu kahvesi. Zecosia planını ve gardırobunu birlikte düşünür, sana uygun kombini hazırlar.",
      title: "Anlat",
      try: "Şunu dene",
      example: "“Cumartesi düğüne gidiyorum”",
      transcript: "Yarın sabah sunumum var, akşam da arkadaşlarla yemeğe çıkacağım. Rahat ama şık bir şey olsun.",
    },
  },
  how: {
    titleLine1: "Gardırobun",
    titleLine2: "Zecosia'da nasıl çalışır",
    subtitle: "Dağınık bir dolaptan her sabah hazır kombine, üç adımda.",
    tag: "+1 parça",
    cards: [
      { title: "Gardırobunu kur", lines: ["Kıyafetlerini fotoğrafla.", "Dolabın hep cebinde."] },
      { title: "Her sabah bir kombin", lines: ["Planına göre.", "Havaya göre."] },
      { title: "Ne giydiğini hatırla", lines: ["Haftanı bir bakışta gör.", "Kendini tekrar etmeden giyin."] },
    ],
    wardrobe: { label: "Gardırop", count: "48", unit: "parça", sub: "Bu ay 12 yeni kombin", add: "Ekle", edit: "Düzenle", badge: "Yeni" },
    week: {
      title: "Bu hafta",
      tabs: ["Kombinler", "Geçmiş"],
      days: [
        { day: "Pzt", note: "Ofis", items: ["right-outfit", "loafers"] },
        { day: "Sal", note: "Spor sonrası kahve", items: ["jeans", "sweater"] },
        { day: "Çar", note: "Sunum", items: ["left-outfit", "flats"] },
        { day: "Per", note: "Akşam yemeği", items: ["right-outfit", "watch"] },
      ],
    },
  },
  faq: {
    eyebrow: "SSS",
    title: "Sık sorulan sorular",
    items: [
      { q: "Kıyafetlerimi nasıl eklerim?", a: "Kıyafetlerini yatağa ya da masaya bırakıp fotoğrafını çekmen yeterli. Zecosia parçaları tek tek tanır, arka planı temizler ve türü, rengi ve kumaşıyla gardırobuna ekler." },
      { q: "Kombin önerileri neye göre hazırlanıyor?", a: "Gününü, planlarını ve gardırobundaki parçaları birlikte düşünür. Zamanla hangi parçaları sevdiğini ve ne sıklıkla giydiğini öğrenir, önerileri de buna göre kişiselleşir." },
      { q: "Kadın ve erkek gardırobu için uygun mu?", a: "Evet. Zecosia her tarz ve her gardırop için çalışır. Paylaşılan bir dolap için birden fazla gardırop da oluşturabilirsin." },
      { q: "Bana yeni kıyafet almamı mı öneriyor?", a: "Hayır. Zecosia dolabında zaten olan parçalarla çalışır. Amaç daha fazla almak değil, sahip olduklarını daha iyi kullanmak." },
      { q: "Fotoğraflarım güvende mi?", a: "Fotoğrafların yalnızca gardırobunu oluşturmak için kullanılır ve başkalarıyla paylaşılmaz. İstediğin zaman parçalarını ve hesabını silebilirsin." },
      { q: "Hangi cihazlarda kullanabilirim?", a: "Zecosia iOS ve Android için kullanılabilir. App Store ya da Google Play'den indirebilirsin." },
    ],
  },
  footer: {
    eyebrow: "Yarın sabah için",
    titleLead: "Her sabah,",
    titleEm: "yeniden.",
    subtitle: "Gardırobun hazır. Sen sadece günü seç.",
    columns: [
      {
        title: "Keşfet",
        links: [
          { label: "Zecosia nedir?", href: "#about" },
          { label: "Özellikler", href: "#features" },
          { label: "Nasıl çalışır?", href: "#how" },
          { label: "Sık sorulanlar", href: "#faq" },
        ],
      },
      {
        title: "Takip et",
        links: [
          { label: "Instagram", href: "#" },
          { label: "TikTok", href: "#" },
          { label: "Pinterest", href: "#" },
        ],
      },
    ],
    contactTitle: "Bize yaz",
    contactBody: "Bir fikrin, sorun ya da sadece merhaban mı var? Dinliyoruz.",
    contactCta: "İletişime geç",
    backToTop: "Başa dön",
    links: ["Gizlilik", "Koşullar", "İletişim"],
    rights: "Tüm hakları saklıdır.",
  },
  why: {
    srTitle: "Neden Zecosia?",
    items: [
      {
        title: "Bir moda uygulaması değil. Senin gardırobun.",
        body: [
          "Zecosia dolabında zaten olan parçalarla çalışır. Sana alışveriş listesi değil, kombin önerir.",
          "Ne kadar çok parça eklersen seni o kadar iyi tanır.",
        ],
      },
      {
        title: "Tek tip öneri yok.",
        body: [
          "Stilini, renk paletini, hangi parçayı ne sıklıkla giydiğini öğrenir.",
          "Her sabah önüne gelen kombin başkasının değil, senin.",
        ],
      },
      {
        title: "Unutulan parçalar geri döner.",
        body: [
          "Dolabın arkasında kalmış o ceketi hatırlıyor musun? Zecosia hatırlıyor.",
          "Az giydiğin parçaları yeni kombinlerle yeniden gün yüzüne çıkarır.",
        ],
      },
    ],
    sticker: "Keşfet",
    cta: "Gardırobunu tanımaya hazır mısın?",
    ctaLink: "Erken erişim",
    footer: "Her sabah, yeniden.",
  },
};

export type Dictionary = typeof tr;

const en: Dictionary = {
  meta: {
    title: "Zecosia",
    description: "Discover your wardrobe with Zecosia.",
  },
  looks: {
    srTitle: "Looks",
  },
  hero: {
    badge: "A new outfit, every morning",
    titleLine1: "What should I wear?",
    titleEm: "Ask",
    titleRest: "your wardrobe.",
    subtitle:
      "Add your clothes once. Zecosia styles the right outfit for your day every morning, and finds combinations in your closet you've never tried.",
    occasionsLabel: "Outfits for every occasion",
    occasions: ["Office", "Weekend", "First date", "Wedding", "Travel", "Dinner", "Rainy day", "Brunch"],
  },  about: {
    srTitle: "About Zecosia",
    statement: [
      ["Zecosia", { icon: "sparkle" }, "turns your wardrobe", { img: "c" }, "into", { box: "a stylist that knows you" }, ".", { img: "a" }],
      [
        "It sees",
        { img: "f" },
        "every piece in your closet, styles the right outfit each morning",
        { img: "d" },
        "and",
        { img: "b" },
        "uncovers combinations you've never tried.",
        { img: "e" },
      ],
    ] as AboutSeg[][],
    noteTitle: "Today's outfit:",
    noteItems: ["Linen shirt", "Brown chinos", "Tan loafers", "Navy knit"],
    photoAlt: "A detail from today's outfit",
  },
  chat: {
    srTitle: "A morning with Zecosia",
    contact: "Zecosia",
    timeDay: "Today",
    timeClock: "07:30",
    delivered: "Delivered",
    ask: "Dinner tonight, what should I wear?",
    botPick: "I looked through your closet and picked these:",
    outfitTitle: "Dinner · 7:30 pm",
    love: "This is the one.",
    checklistTitle: "Before you head out",
    checklist: ["Linen shirt", "Brown chinos", "Tan loafers", "Navy knit"],
    reminder: "New outfit tomorrow, 7:30",
    app: {
      title: "My wardrobe",
      count: "12 pieces",
      chips: ["All", "Tops", "Bottoms", "Shoes", "Accessories"],
      selected: "pieces selected",
      cta: "Create outfit",
      tabs: ["Today", "Wardrobe", "Outfits", "Profile"],
    },
    captions: ["Just ask.", "It knows your whole wardrobe.", "It styles your day.", "Every morning, again."],
  },
  features: {
    title: "Snap. Tell. Wear.",
    subtitle: "A stylist that knows your wardrobe, in your pocket.",
    snap: {
      word: "Snap",
      rest: "your closet in.",
      desc: "Lay your clothes on the bed or a table and take a photo. Zecosia recognizes each piece, cleans up the background and adds it to your wardrobe with its type, color and fabric.",
      scanning: "Scanning",
      found: "4 pieces found",
      title: "New pieces",
      added: "Added",
      items: [
        { id: "right-outfit", name: "Oxford shirt", tag: "Top · Light blue" },
        { id: "loafers", name: "Penny loafers", tag: "Shoes · Tan" },
        { id: "sweater", name: "Wool knit", tag: "Top · Navy" },
        { id: "watch", name: "Leather strap watch", tag: "Accessory · Brown" },
      ],
    },
    voice: {
      before: "Tell it",
      after: "and you're dressed.",
      desc: "Describe your day: a morning meeting, dinner out, weekend coffee. Zecosia thinks through your plans and your wardrobe together and puts the right outfit together.",
      title: "Tell",
      try: "Try saying",
      example: "“I'm going to a wedding on Saturday”",
      transcript: "I have a presentation tomorrow morning, then dinner with friends in the evening. Something relaxed but sharp.",
    },
  },
  how: {
    titleLine1: "How your wardrobe",
    titleLine2: "works on Zecosia",
    subtitle: "From a messy closet to a ready outfit every morning, in three steps.",
    tag: "+1 piece",
    cards: [
      { title: "Build your wardrobe", lines: ["Snap your clothes.", "Your closet, always with you."] },
      { title: "An outfit every morning", lines: ["Fit for your plans.", "Fit for the weather."] },
      { title: "Remember what you wore", lines: ["See your week at a glance.", "Dress without repeating yourself."] },
    ],
    wardrobe: { label: "Wardrobe", count: "48", unit: "pieces", sub: "12 new outfits this month", add: "Add", edit: "Edit", badge: "New" },
    week: {
      title: "This week",
      tabs: ["Outfits", "History"],
      days: [
        { day: "Mon", note: "Office", items: ["right-outfit", "loafers"] },
        { day: "Tue", note: "Coffee after gym", items: ["jeans", "sweater"] },
        { day: "Wed", note: "Presentation", items: ["left-outfit", "flats"] },
        { day: "Thu", note: "Dinner", items: ["right-outfit", "watch"] },
      ],
    },
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    items: [
      { q: "How do I add my clothes?", a: "Just lay your clothes on the bed or a table and take a photo. Zecosia recognizes each piece, cleans up the background and adds it to your wardrobe with its type, color and fabric." },
      { q: "How are outfit suggestions made?", a: "It considers your day, your plans and the pieces in your wardrobe together. Over time it learns what you love and how often you wear each piece, and its suggestions get more personal." },
      { q: "Does it work for womenswear and menswear?", a: "Yes. Zecosia works for every style and every wardrobe. You can also create multiple wardrobes for a shared closet." },
      { q: "Will it tell me to buy new clothes?", a: "No. Zecosia works with the pieces already in your closet. The goal isn't to buy more, it's to make better use of what you have." },
      { q: "Are my photos safe?", a: "Your photos are only used to build your wardrobe and are never shared with anyone. You can delete your pieces and your account at any time." },
      { q: "Which devices can I use it on?", a: "Zecosia is available on iOS and Android. Download it from the App Store or Google Play." },
    ],
  },
  footer: {
    eyebrow: "For tomorrow morning",
    titleLead: "Every morning,",
    titleEm: "again.",
    subtitle: "Your wardrobe is ready. You just pick the day.",
    columns: [
      {
        title: "Explore",
        links: [
          { label: "What is Zecosia?", href: "#about" },
          { label: "Features", href: "#features" },
          { label: "How it works", href: "#how" },
          { label: "FAQ", href: "#faq" },
        ],
      },
      {
        title: "Follow",
        links: [
          { label: "Instagram", href: "#" },
          { label: "TikTok", href: "#" },
          { label: "Pinterest", href: "#" },
        ],
      },
    ],
    contactTitle: "Say hello",
    contactBody: "An idea, a problem or just a hello? We're listening.",
    contactCta: "Get in touch",
    backToTop: "Back to top",
    links: ["Privacy", "Terms", "Contact"],
    rights: "All rights reserved.",
  },
  why: {
    srTitle: "Why Zecosia?",
    items: [
      {
        title: "Not a fashion app. Your wardrobe.",
        body: [
          "Zecosia works with the pieces already in your closet. It suggests outfits, not shopping lists.",
          "The more pieces you add, the better it knows you.",
        ],
      },
      {
        title: "No one-size-fits-all.",
        body: [
          "It learns your style, your color palette and how often you wear each piece.",
          "The outfit you get every morning is yours, not someone else's.",
        ],
      },
      {
        title: "Forgotten pieces come back.",
        body: [
          "Remember that jacket at the back of your closet? Zecosia does.",
          "It brings the pieces you rarely wear back to life in new outfits.",
        ],
      },
    ],
    sticker: "Explore",
    cta: "Ready for a wardrobe that knows you?",
    ctaLink: "Early access",
    footer: "Every morning, again.",
  },
};

const dictionaries: Record<Locale, Dictionary> = { tr, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
