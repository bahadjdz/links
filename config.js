// ============================================================
//  ملف إعدادات موقع الروابط الشخصية
//  عدّل هنا فقط: اسمك، وصفك، روابطك
// ============================================================

window.SITE_CONFIG = {
  // --- بياناتك الشخصية ---
  profile: {
    name: "بهاء الدين",
    fullName: "بهاء الدين  — bahadjdz",
    title: "مهندس ومطوّر · صنّاع المحتوى",
    description:
      "أهلاً بك في صفحتي الشخصية. تابعني على منصاتي للتواصل الاجتماعي، أو تواصل معي مباشرة.",
    avatar: null, // ضع رابط صورة هنا إن أردت، واتركه null لعرض الحرف الأول
    location: "الجزائر 🇩🇿",
  },

  // --- روابطك الاجتماعية ---
  // type: facebook | instagram | tiktok | youtube | linkedin | whatsapp | phone | telegram | x | github | website | email
  // اضبط enabled: true لعرض الرابط
  links: [
    { type: "facebook", label: "فيسبوك", url: "https://facebook.com/", enabled: true },
    { type: "instagram", label: "انستغرام", url: "https://instagram.com/", enabled: true },
    { type: "tiktok", label: "تيك توك", url: "https://tiktok.com/", enabled: true },
    { type: "youtube", label: "يوتيوب", url: "https://youtube.com/", enabled: true },
    { type: "linkedin", label: "لينكد إن", url: "https://linkedin.com/", enabled: true },
    { type: "whatsapp", label: "واتساب", url: "https://wa.me/213000000000", enabled: true },
    { type: "phone", label: "اتصال مباشر", url: "tel:+213000000000", enabled: true },
    { type: "github", label: "جيت هب", url: "https://github.com/bahadjdz", enabled: true },
    { type: "telegram", label: "تيليغرام", url: "https://t.me/", enabled: false },
    { type: "x", label: "إكس (تويتر)", url: "https://x.com/", enabled: false },
    { type: "website", label: "موقعي الشخصي", url: "https://example.com/", enabled: false },
    { type: "email", label: "البريد الإلكتروني", url: "mailto:you@example.com", enabled: false },
  ],
};
