/**
 * ============================================================================
 * MINETECH PRO — CENTRAL SITE CONFIGURATION
 * Easily add YouTube video IDs or update contact details here at any time.
 * ============================================================================
 */
window.MINETECH_CONFIG = {
  brand: {
    name: "MineTech Pro",
    version: "v2.0 Enterprise",
    copyrightYear: "2026",
    repoUrl: "https://github.com/Rezahla/minetech-pro"
  },

  contact: {
    phoneDisplay: "0918 740 4405",
    phoneRaw: "+989187404405",
    whatsappUrl: "https://wa.me/989187404405",
    telegramUrl: "https://t.me/re3236",
    telegramHandle: "@re3236",
    email: "reza.3236@gmail.com",
    youtubeChannelUrl: "https://www.youtube.com/@MineTechPro-s6",
    youtubeHandle: "@MineTechPro-s6"
  },

  /**
   * YOUTUBE VIDEOS
   * Whenever you have YouTube video links, add an entry below with the
   * 11-character YouTube video ID inside `youtubeId`.
   * Example: https://www.youtube.com/watch?v=ABC123xyz90 -> youtubeId: "ABC123xyz90"
   */
  videos: [
    // Add live video objects here when ready:
    // {
    //   youtubeId: "",
    //   category: "mining", // "mining" | "plant" | "mobile"
    //   thumbnail: "assets/images/mining-pai-loader-critical.jpg",
    //   title: { fa: "...", en: "...", ar: "..." },
    //   summary: { fa: "...", en: "...", ar: "..." }
    // }
  ],

  /**
   * REAL SOFTWARE INTERFACE GALLERY
   * 100% authentic screenshots captured from MineTech Pro v2.0 Desktop & Mobile.
   */
  gallery: [
    {
      id: "plant-pai",
      category: "plant",
      code: "PLANT-PAI",
      image: "assets/images/plant-pai-digital-twin.jpg",
      title: {
        fa: "دوقلوی دیجیتال خط فرآوری و ترازوی اقتصادی شات‌داون",
        en: "Processing Line Digital Twin & Shutdown ROI Balance",
        ar: "التوأم الرقمي لخط المعالجة وميزان العائد الاقتصادي للتوقف"
      },
      caption: {
        fa: "همجوشی ۵ سیگنال سلامت روی زنجیره سری (سنگ‌شکن HP400، نوار نقاله، آسیاب SAG، پمپ اسلاری، تیکنر، فن کوره) با محاسبه RUL و نسبت اقتصادی 121.91x.",
        en: "5-signal health fusion across series-line bottlenecks (HP400 Cone Crusher, Feed Conveyor, SAG Mill 24x12, Slurry Pump, Thickener, Kiln Fan) with live RUL and 121.91x Shutdown ROI.",
        ar: "دمج 5 إشارات صحة عبر السلسلة الإنتاجية (الكسارة، السير الناقل، مطحنة SAG، مضخة الملاط، المكثف، مروحة الفرن) مع حساب العمر المتبقي وعائد التوقف."
      }
    },
    {
      id: "mining-pai-critical",
      category: "mining",
      code: "PAI-TWIN",
      image: "assets/images/mining-pai-loader-critical.jpg",
      title: {
        fa: "مرکز همجوشی داده و پیش‌بینی عمر ناوگان (هشدار بحرانی لودر WA600)",
        en: "Fleet Data Fusion & Digital Twin — Critical Wheel Loader Alert",
        ar: "مركز دمج البيانات والتوأم الرقمي للأسطول — تنبيه حرج للجرافة WA600"
      },
      caption: {
        fa: "نمای مهندسی زیرسیستم‌ها با تشخیص ریسک بحرانی ۸۲٪ موتور، عمر باقی‌مانده ۱۴۳ ساعت، همجوشی آنالیز روغن + OTR و صرفه‌جویی پیشگیرانه ۲۰.۸ برابری.",
        en: "Interactive machine schematic flagging 82% critical engine risk, 143h RUL, multi-module oil & OTR evidence fusion, and 20.8x cost-avoidance ROI.",
        ar: "مخطط هندسي تفاعلي يرصد خطورة محرك بنسبة 82% وعمر متبقٍ 143 ساعة مع دمج تحليل الزيت والإطارات وعائد وقاية 20.8 ضعف."
      }
    },
    {
      id: "mining-pai-excavator",
      category: "mining",
      code: "PAI-TWIN",
      image: "assets/images/mining-pai-excavator.jpg",
      title: {
        fa: "دوقلوی دیجیتال بیل مکانیکی معدنی (EX-101) و منحنی P-F",
        en: "Mining Excavator Digital Twin (EX-101) & P-F Degradation Curve",
        ar: "التوأم الرقمي للحفارة التعدينية (EX-101) ومنحنى التدهور P-F"
      },
      caption: {
        fa: "پایش هم‌زمان موتور دیزل، سیستم هیدرولیک، گیربکس گردان و حرکتی به همراه ماتریس سهم وزنی ۶ ماژول و خروجی رسمی PDF/A4.",
        en: "Simultaneous telemetry across diesel engine, hydraulics, swing and travel drives with 6-module risk contribution matrix and printable A4 engineering reports.",
        ar: "مراقبة متزامنة لمحرك الديزل والهيدروليك ومحركات الدوران والحركة مع مصفوفة أوزان 6 وحدات وتقارير A4 رسمية."
      }
    },
    {
      id: "mining-acoustic",
      category: "mining",
      code: "COMP-v7.1",
      image: "assets/images/mining-acoustic-dyno.jpg",
      title: {
        fa: "تست کمپرس صوتی و اسیلوسکوپ موتور بدون باز کردن سوزن‌ها",
        en: "Acoustic Dyno Lab v7.1 — Non-Invasive Cylinder Compression",
        ar: "مختبر الفحص الصوتي لضغط الأسطوانات بدون فك الحاقنات"
      },
      caption: {
        fa: "تحلیل هارمونیک ۷۲۰ درجه میل‌لنگ از روی فایل صوتی استارت خالص (WAV) برای موتورهای ۴ تا ۱۶ سیلندر معدنی با تفکیک دقیق سیلندر معیوب.",
        en: "720-degree crankshaft harmonic analysis directly from cranking WAV audio for 4-to-16-cylinder heavy diesels, isolating weak cylinders and starter droop.",
        ar: "تحليل توافقي لـ 720 درجة للعمود المرفقي من صوت التشغيل WAV لمحركات الديزل الثقيلة (4 إلى 16 أسطوانة) لتحديد الأسطوانة الضعيفة بدقة."
      }
    },
    {
      id: "mining-drilling",
      category: "mining",
      code: "DRILL-IADC",
      image: "assets/images/mining-drilling-iadc.jpg",
      title: {
        fa: "مهندسی حفاری، ممیزی سرمته (IADC) و بهای هر متر (CPM)",
        en: "Drilling Engineering, IADC Bit Grading & Cost-Per-Meter (CPM)",
        ar: "هندسة الحفر وتقييم رؤوس الحفر (IADC) وتكلفة المتر (CPM)"
      },
      caption: {
        fa: "کنترل سرعت باد چال (Bailing Velocity)، مقایسه واقعی برندهای سرمته (Sandvik / Epiroc)، ثبت تصاویر سایش و محاسبه نرخ نفوذ ROP.",
        en: "Bailing air velocity alarms, Sandvik vs. Epiroc bit performance matrix, physical bit inspection records, and ROP / Cost-Per-Meter economics.",
        ar: "تنبيهات سرعة هواء التنظيف، مصفوفة مقارنة العلامات التجارية (Sandvik / Epiroc)، توثيق تآكل الرؤوس وحساب معدل الاختراق وتكلفة المتر."
      }
    },
    {
      id: "mining-otr",
      category: "mining",
      code: "OTR-CAD",
      image: "assets/images/mining-otr-tyre.jpg",
      title: {
        fa: "مرکز مهندسی و پایش لاستیک معدنی (OTR Telemetry & CPH)",
        en: "OTR Mining Tyre Engineering, CAD Axle Map & Cost-Per-Hour",
        ar: "مركز هندسة ومراقبة إطارات التعدين (OTR) ومخطط المحاور"
      },
      caption: {
        fa: "نقشه زنده CAD موقعیت محورهای لودر و دامپتراک، پایش عمق آج (mm)، هشدار فشار باد سرد (Bar) و تحلیل بهای ساعتی تایر (CPH).",
        en: "Live CAD axle position selector, tread depth tracking (mm), cold inflation pressure alerts (Bar), and tyre Cost-Per-Hour (CPH) lifecycle control.",
        ar: "مخطط CAD حي لمواقع المحاور، تتبع عمق المداس (ملم)، تنبيهات ضغط الهواء البارد (بار) وتحليل التكلفة الساعية للإطار."
      }
    },
    {
      id: "mining-oil",
      category: "mining",
      code: "OA-LAB",
      image: "assets/images/mining-oil-tribology.jpg",
      title: {
        fa: "مرکز تریبولوژی، آنالیز روغن و خوانشگر هوشمند برگه آزمایش",
        en: "Tribology & Oil Analysis Lab with Vision AI Report Reader",
        ar: "مختبر التريبولوجيا وتحليل الزيوت مع القارئ الذكي لتقارير المختبر"
      },
      caption: {
        fa: "آستانه‌های مهندسی فلزات سایشی (Fe/Cu/Si)، ویسکوزیته، TBN، درصد آب، بررسی روند ۳ نمونه متوالی و تحلیل مستقیم تصویر برگه آزمایشگاه.",
        en: "Wear-metal thresholds (Fe/Cu/Si ppm), viscosity, TBN, water contamination, 3-sample trend engine, and direct Vision AI lab-sheet parsing.",
        ar: "حدود المعادن المتآكلة (Fe/Cu/Si)، اللزوجة، TBN، نسبة الماء، تتبع اتجاه 3 عينات متتالية وقراءة مباشرة لصور تقارير المختبر."
      }
    },
    {
      id: "mining-fuel",
      category: "mining",
      code: "FMS-ESG",
      image: "assets/images/mining-fuel-carbon.jpg",
      title: {
        fa: "مرکز فرماندهی انرژی، سوخت ناوگان و ردپای کربن (Scope 1)",
        en: "Fleet Fuel Command, Excess Variance & Scope 1 Carbon Cockpit",
        ar: "مركز قيادة الوقود والطاقة والبصمة الكربونية للأسطول (Scope 1)"
      },
      caption: {
        fa: "مقایسه مصرف واقعی با استاندارد (L/hr)، سهم پارتو زیان مالی سوخت، تفکیک شیفت و اپراتور، محاسبه انتشار CO2 و ریشه‌یابی فنی.",
        en: "Actual vs. standard burn rate (L/hr), financial excess Pareto, shift & operator variance breakdown, Scope 1 CO2 accounting, and technical RCA.",
        ar: "مقارنة الاستهلاك الفعلي بالمعياري (لتر/ساعة)، تحليل باريتو للفاقد المالي، تفصيل الورديات والمشغلين وحساب انبعاثات ثاني أكسيد الكربون."
      }
    },
    {
      id: "mining-kpi",
      category: "mining",
      code: "KPI-ISO14224",
      image: "assets/images/mining-executive-kpi.jpg",
      title: {
        fa: "تابلوی کنترل پروژه و قابلیت اطمینان ناوگان (IBCS · ISO 14224)",
        en: "Executive Fleet Reliability & Project Control (IBCS · ISO 14224)",
        ar: "لوحة تحكم موثوقية الأسطول ومؤشرات الأداء (IBCS · ISO 14224)"
      },
      caption: {
        fa: "بودجه زمان کل ناوگان، آماده‌به‌کاری (Availability)، MTBF، MTTR، نمودار راداری تعادل قابلیت اطمینان و خروجی چاپی اجرایی A4.",
        en: "Total fleet time waterfall, Availability, MTBF, MTTR, multi-axis Reliability Radar chart, and board-ready A4 executive reporting.",
        ar: "ميزانية وقت الأسطول الكلية، الجاهزية التشغيلية، MTBF، MTTR، مخطط رادار توازن الموثوقية وتقارير تنفيذية جاهزة للطباعة."
      }
    },
    {
      id: "mining-boardroom",
      category: "mining",
      code: "HQ-BOARD",
      image: "assets/images/mining-boardroom-hq.jpg",
      title: {
        fa: "داشبورد کلان هیئت‌مدیره و ماتریس ریسک دستگاه‌به‌دستگاه",
        en: "Unified HQ Boardroom Dashboard & Machine-by-Machine Risk Matrix",
        ar: "لوحة القيادة العليا لمجلس الإدارة ومصفوفة مخاطر المعدات"
      },
      caption: {
        fa: "تلفیق KPI + OA + OTR + PM در یک نمای مدیریتی، پارتو توقفات اضطراری در برابر PM، جمع‌بندی مستند و جدول اقدامات اولویت‌دار.",
        en: "Unified executive risk matrix combining KPI, Oil, OTR & PM, breakdown vs. PM Pareto, documented board findings, and prioritized action register.",
        ar: "مصفوفة مخاطر تنفيذية تدمج KPI والزيت والإطارات والصيانة الدورية مع تحليل باريتو للأعطال وخطة إجراءات ذات أولوية."
      }
    },
    {
      id: "mining-alerts",
      category: "mining",
      code: "FLEET-HUB",
      image: "assets/images/mining-fleet-alerts.jpg",
      title: {
        fa: "فضای کاری ناوگان و استخراج — ۱۹ ماژول یکپارچه و مرکز هشدارها",
        en: "Mining & Extraction Workspace — 19 Integrated Modules & Alert Hub",
        ar: "بيئة عمل الأسطول والاستخراج — 19 وحدة متكاملة ومركز التنبيهات"
      },
      caption: {
        fa: "دسترسی مستقیم به تمامی ۱۹ ماژول تخصصی استخراج از پارت‌بوک و دانشنامه قطعات تا PAI، COMP، DRILL و هشدارهای حیاتی ناوگان.",
        en: "Direct navigation across all 19 specialized mining modules—from Parts Book & Knowledge Base to PAI, Acoustic Dyno, Drilling & Live Fleet Alerts.",
        ar: "وصول مباشر لجميع وحدات الاستخراج الـ 19 من كتالوج القطع وموسوعة الصيانة حتى التوأم الرقمي والحفر والتنبيهات الحرجة."
      }
    },
    {
      id: "plant-ai",
      category: "plant",
      code: "PLANT-AI",
      image: "assets/images/plant-ai-assistant.jpg",
      title: {
        fa: "دستیار عیب‌یابی هوشمند کارخانه فرآوری (Plant AI — PATH A/B/C)",
        en: "Processing Plant Smart Diagnostic Assistant (Plant AI)",
        ar: "مساعد التشخيص الذكي لمصنع المعالجة (Plant AI)"
      },
      caption: {
        fa: "۷ کتابچه تخصصی تجهیزات کارخانه (سنگ‌شکن، آسیاب SAG/Ball، پمپ اسلاری، نوار نقاله، تیکنر، فن کوره) با تزریق خودکار سوابق CBM/OA و ممیزی دوگانه اعداد.",
        en: "7 industrial equipment playbooks (Crusher, SAG/Ball Mill, Slurry Pump, Conveyor, Thickener, Kiln Fan) with live CBM/OA history injection and dual numerical audit.",
        ar: "7 أدلة تشخيص تخصصية لمعدات المصنع مع حقن تلقائي لسجلات الاهتزاز والزيت وتدقيق رقمي مزدوج لمنع الأخطاء."
      }
    },
    {
      id: "mobile-ai",
      category: "mobile",
      code: "MOB-ENG",
      image: "assets/images/mobile-ai-pai.jpg",
      title: {
        fa: "اپلیکیشن موبایل مهندسی نت — پایش هوشمند، FFT و هیدرولیک ΔT",
        en: "Mobile Maintenance Suite — PAI, FFT Vibration & ΔT Hydraulics",
        ar: "تطبيق الصيانة الميداني — التوأم الرقمي، الاهتزاز FFT والهيدروليك ΔT"
      },
      caption: {
        fa: "ارتعاش‌سنج و آکوستیک FFT، سایش GET و زیربندی با کولیس تصویری و IMU/GPS، نشت هیدرولیک بدون فلومتر (ΔT) و کالبدشکافی فیلتر و مگنت.",
        en: "Pocket FFT vibration/cavitation analyzer, visual GET & undercarriage wear caliper, flowmeter-free ΔT hydraulic leak test, and filter/magnet debris inspection.",
        ar: "محلل اهتزاز وصوتيات FFT، قياس تآكل GET والهيكل السفلي، فحص كفاءة الهيدروليك بدون مقياس تدفق (ΔT) وفحص الفلاتر والمغناطيس."
      }
    },
    {
      id: "mobile-operator",
      category: "mobile",
      code: "MOB-OPS",
      image: "assets/images/mobile-operator.jpg",
      title: {
        fa: "اپلیکیشن اپراتور میدانی — شیفت، حفاری، سوخت، تایر و حادثه",
        en: "Field Operator App — Shift Pre-Start, Drilling, Fuel, OTR & Incidents",
        ar: "تطبيق مشغل المعدات الميداني — الوردية، الحفر، الوقود، الإطارات والحوادث"
      },
      caption: {
        fa: "رابط ساده و سریع برای اپراتور در دل معدن جهت ثبت ساعت‌کار، چک‌لیست ایمنی، متراژ چال و تعویض سرمته، سوخت‌گیری و گزارش خرابی با عکس.",
        en: "Fast field interface for mine operators to log shift hours, safety walkarounds, drilling meterage & bit changes, fuel fills, tyre checks, and photo incident reports.",
        ar: "واجهة ميدانية سريعة لمشغلي المعدات لتسجيل ساعات العمل، فحص السلامة، أمتار الحفر وتبديل الرؤوس، الوقود والإطارات والبلاغات المصورة."
      }
    },
    {
      id: "mobile-mod1",
      category: "mobile",
      code: "MOB-FLEET",
      image: "assets/images/mobile-modules-1.jpg",
      title: {
        fa: "ماژول‌های جامع ناوگان در موبایل (کارتابل، آنالیز روغن، KPI و TCO)",
        en: "Mobile Fleet Control — Inbox, Oil Lab, KPI, TCO, Fuel & OTR",
        ar: "وحدات إدارة الأسطول على الجوال — البريد، الزيت، KPI والتكلفة TCO"
      },
      caption: {
        fa: "تأیید آنلاین/آفلاین گزارش‌های اپراتورها، درختواره عیب‌یابی گام‌به‌گام، شاخص توقفات MTBF/MTTR و بهای تمام‌شده هر ساعت دستگاه.",
        en: "Operator submission approval, step-by-step troubleshooting trees, MTBF/MTTR reliability metrics, and hourly Total Cost of Ownership (TCO).",
        ar: "اعتماد تقارير المشغلين، شجرة تشخيص الأعطال خطوة بخطوة، مؤشرات الموثوقية MTBF/MTTR وحساب التكلفة الساعية الشاملة."
      }
    },
    {
      id: "mobile-mod2",
      category: "mobile",
      code: "MOB-OFFLINE",
      image: "assets/images/mobile-modules-2.jpg",
      title: {
        fa: "پارت‌بوک PDF آفلاین، بانک خطای ECU و چک‌لیست PM در موبایل",
        en: "Offline PDF Parts Books, ECU Fault Bank & PM Checklists",
        ar: "كتالوجات القطع PDF بدون إنترنت، بنك أعطال ECU وجداول الصيانة PM"
      },
      caption: {
        fa: "دسترسی کامل بدون اینترنت به شماره فنی قطعات، کدگشای خطاهای کامپیوتر دستگاه، برنامه‌ریزی سرویس دوره‌ای و استانداردهای انبارداری.",
        en: "Complete offline access to illustrated OEM part numbers, ECU fault code lookup, scheduled PM alerts, and warehouse maintenance standards.",
        ar: "وصول كامل بدون إنترنت لأرقام القطع المصورة، فك رموز أعطال كمبيوتر المعدة ECU، تنبيهات الصيانة الدورية ومعايير المستودع."
      }
    }
  ]
};
