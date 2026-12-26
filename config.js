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
    repoUrl: "https://github.com/MineTechPro/MineTechPro.github.io"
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
   * 6 official multilingual walkthrough videos (4 Persian, 1 English, 1 Arabic).
   * Embedded cleanly from 0:00 via youtube-nocookie.com with direct YouTube links.
   */
  videos: [
    {
      youtubeId: "E8VxPbrD6T4",
      audioLang: "fa",
      code: "3D ACOUSTIC · LAB",
      thumbnail: "assets/images/mining-diesel-turbo-3d.jpg",
      title: {
        fa: "تست واقعی و کور آزمایشگاه صوتی ۳بعدی (کوبش انژکتور CAT 3406E + کمپرس صوتی Cummins NTA855)",
        en: "Real Blind Tests — 3D Acoustic Lab (CAT 3406E Running Diesel + Cummins NTA855 Compression)",
        ar: "اختبارات ميدانية حقيقية لمختبر الصوتيات ثلاثي الأبعاد (CAT 3406E وCummins NTA855)"
      },
      summary: {
        fa: "دو تست واقعی بدون اطلاعات قبلی: تفکیک ۴ باند فرکانسی موتور روشن CAT 3406E، تشخیص کوبش انژکتور با دستورکار CAT ET، و کشف افت بحرانی کمپرس تا ۳۹٪ روی Cummins NTA855 با مدل سه‌بعدی بدون باز کردن یک پیچ.",
        en: "Two real blind workshop tests in Persian: 4-band spectral separation on a running CAT 3406E diesel with CAT ET action plan, plus 3D acoustic relative compression uncovering 39% compression loss on a Cummins NTA855 without removing a single bolt.",
        ar: "اختباران ميدانيان حقيقيان بالفارسية: فصل 4 نطاقات ترددية لمحرك CAT 3406E عامل مع خطة فحص CAT ET، وكشف هبوط انضغاط حرج بنسبة 39% على Cummins NTA855 بنموذج ثلاثي الأبعاد دون فك مسمار واحد."
      }
    },
    {
      youtubeId: "e2rTkYys1Uk",
      audioLang: "fa",
      code: "PLANT · PAI",
      thumbnail: "assets/images/yt-e2rTkYys1Uk.jpg",
      title: {
        fa: "معرفی عملی فضای کاری کارخانه فرآوری و دوقلوی دیجیتال خط سری (Plant PAI)",
        en: "Processing Plant Workspace & Series-Line Digital Twin (Plant PAI)",
        ar: "شرح عملي لبيئة مصنع المعالجة والتوأم الرقمي لخط الإنتاج (Plant PAI)"
      },
      summary: {
        fa: "نمایش واقعی نقشه زنده خط فرآوری (سنگ‌شکن HP400، نوار نقاله، آسیاب SAG، پمپ اسلاری، تیکنر، فن کوره)، همجوشی ۵ سیگنال سلامت و ترازوی اقتصادی شات‌داون.",
        en: "Live Persian walkthrough of the series-line process blueprint (HP400 crusher, conveyor, SAG mill, slurry pump, thickener, kiln fan), 5-signal fusion, and Shutdown ROI.",
        ar: "عرض عملي بالفارسية لمخطط خط المعالجة المتسلسل ودمج 5 إشارات صحة وحساب العائد الاقتصادي للتوقف المخطط."
      }
    },
    {
      youtubeId: "tizUQS6fhfU",
      audioLang: "fa",
      code: "MINING · FLEET",
      thumbnail: "assets/images/yt-tizUQS6fhfU.jpg",
      title: {
        fa: "معرفی عملی محیط نرم‌افزار ناوگان و استخراج (پارت‌بوک، تعمیرات، OTR و OA)",
        en: "Mining Fleet & Extraction Desktop Walkthrough (Parts, Work Orders, OTR & OA)",
        ar: "جولة عملية في بيئة عمل الأسطول والاستخراج (القطع، الصيانة، الإطارات والزيت)"
      },
      summary: {
        fa: "مرور عملی ماژول‌های کارگاهی بخش استخراج شامل تاریخچه تعمیرات و تحلیل خرابی، پارت‌بوک آفلاین، سرویس دوره‌ای PM، کدهای ECU، لاستیک معدنی، آنالیز روغن و KPI.",
        en: "Hands-on Persian tour across mining workshop modules: Work Orders & RCA, offline OEM Parts Book, PM scheduling, ECU codes, OTR tyres, oil tribology, fuel & KPIs.",
        ar: "جولة ميدانية بالفارسية عبر وحدات ورشة التعدين: سجل الإصلاحات، كتالوجات القطع، الصيانة الدورية، ECU، إطارات OTR وتحليل الزيوت."
      }
    },
    {
      youtubeId: "hm7_m9Mzbfc",
      audioLang: "fa",
      code: "OVERVIEW · FA",
      thumbnail: "assets/images/mining-pai-loader-critical.jpg",
      title: {
        fa: "انقلاب در مدیریت ماشین‌آلات سنگین؛ از توقف‌های پرهزینه تا بهره‌وری هوشمند",
        en: "Transforming Heavy Machinery Management — From Costly Downtime to Predictive Control",
        ar: "تحوّل في إدارة الآليات الثقيلة؛ من التوقفات المكلفة إلى الكفاءة الذكية"
      },
      summary: {
        fa: "معرفی جامع قابلیت‌های MineTech Pro در حذف توقف‌های ناگهانی ناوگان معدنی، کنترل هزینه‌های تعمیرات و یکپارچه‌سازی پایش وضعیت ماشین‌آلات سنگین.",
        en: "Comprehensive Persian overview of how MineTech Pro eliminates unplanned fleet downtime, lowers maintenance TCO, and unifies heavy machinery diagnostics.",
        ar: "عرض شامل بالفارسية لكيفية القضاء على التوقفات المفاجئة للأسطول وخفض تكاليف الصيانة وتوحيد تشخيص المعدات الثقيلة."
      }
    },
    {
      youtubeId: "7C4_gtpk1sE",
      audioLang: "en",
      code: "OVERVIEW · EN",
      thumbnail: "assets/images/mining-boardroom-hq.jpg",
      title: {
        fa: "معرفی بین‌المللی MineTech Pro به زبان انگلیسی (کنترل ناوگان و کاهش توقفات)",
        en: "MineTech Pro: Master Your Fleet to End Downtime, Cut Costs & Boost Productivity",
        ar: "العرض الدولي لمنظومة MineTech Pro بالإنجليزية (إنهاء التوقفات وخفض التكاليف)"
      },
      summary: {
        fa: "ارائه کامل نرم‌افزار به زبان انگلیسی ویژه مدیران و پروژه‌های بین‌المللی؛ شامل عیب‌یابی ECU، مدیریت تایر OTR، تریبولوژی روغن، سوخت و گزارش‌های اجرایی.",
        en: "Official English presentation covering full heavy-fleet mastery: ECU troubleshooting trees, OTR tyre management, oil analysis, fuel telemetry, and executive KPIs.",
        ar: "العرض الرسمي باللغة الإنجليزية لإدارة الأسطول الثقيل: شجرة أعطال ECU، مراقبة الإطارات، تحليل الزيوت والوقود ومؤشرات الإدارة."
      }
    },
    {
      youtubeId: "JH6mN_nhX2g",
      audioLang: "ar",
      code: "OVERVIEW · AR",
      thumbnail: "assets/images/yt-JH6mN_nhX2g.jpg",
      title: {
        fa: "معرفی MineTech Pro به زبان عربی (پایان توقف ماشین‌آلات و کنترل هوشمند)",
        en: "End Equipment Downtime: Smart Heavy Machinery Control with MineTech Pro",
        ar: "نهاية توقف المعدات! تحكم ذكي بالآليات الثقيلة مع MineTech Pro"
      },
      summary: {
        fa: "ارائه رسمی رابط کاربری عربی MineTech Pro شامل مدیریت لاستیک معدنی (OTR)، بهای ساعتی (CPH)، آنالیز روغن، مدیریت سوخت و داشبوردهای مدیریتی.",
        en: "Official Arabic showcase highlighting the native Arabic interface across OTR tyre economics (CPH), oil analysis, ECU diagnostics, fuel tracking, and fleet KPIs.",
        ar: "العرض الرسمي للواجهة العربية الكاملة لمنظومة MineTech Pro شاملاً إدارة إطارات التعدين (OTR)، التكلفة الساعية، تحليل الزيوت، الوقود ومؤشرات الأداء."
      }
    }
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
      id: "mining-diesel-turbo-3d",
      category: "mining",
      code: "DIESEL-3D",
      image: "assets/images/mining-diesel-turbo-3d.jpg",
      title: {
        fa: "آزمایشگاه صوتی ۳بعدی موتور دیزل روشن و توربوشارژر (CAT 3406E)",
        en: "3D Running Heavy Diesel & Turbocharger Acoustic Lab (CAT 3406E)",
        ar: "مختبر الصوتيات ثلاثي الأبعاد لمحرك الديزل العامل والتوربو (CAT 3406E)"
      },
      caption: {
        fa: "مدل برش‌خورده سه‌بعدی همگام با سیگنال صوتی و طیف ۴ بانده فرکانسی؛ تفکیک کوبش احتراق و نیلینگ انژکتور (۸۳.۲٪)، فیلر سوپاپ، یاتاقان شاتون و سوت توربو با حذف نویز A/B و هسته فیزیکی کاملاً آفلاین.",
        en: "Interactive 3D inline-6 & turbo cutaway synchronized with live waveform and 4-band spectrum—isolating injector combustion knock (83.2%), valve tappet, rod bearings, and turbo whine offline with A/B noise cancellation.",
        ar: "نموذج مقطعي ثلاثي الأبعاد متزامن مع الموجة الصوتية والطيف رباعي النطاق؛ يفصل طرق الحاقن (83.2%) وخلوص الصمامات ومحامل الذراع وصفير التوربو محلياً بالكامل مع إلغاء ضوضاء A/B."
      }
    },
    {
      id: "mining-hyd-pump-3d",
      category: "mining",
      code: "HYD-PUMP-3D",
      image: "assets/images/mining-hyd-pump-3d.jpg",
      title: {
        fa: "آزمایشگاه صوتی ۳بعدی پمپ هیدرولیک پیستون محوری (K3V / K5V)",
        en: "3D Axial-Piston Hydraulic Main Pump Acoustic Lab (K3V / K5V)",
        ar: "مختبر الصوتيات ثلاثي الأبعاد لمضخة الهيدروليك المحورية (K3V / K5V)"
      },
      caption: {
        fa: "مدل برش‌خورده سه‌بعدی پمپ ۹ پیستونه همراه با ماژول حذف هوشمند نویز موتور دیزل و گاردان (A/B)؛ تفکیک هوادار شدن مکش، کاویتاسیون بخار، ضربه سواش‌پلیت، شیر فشارشکن و خرابی بلبرینگ شفت ورودی (۹۰٪).",
        en: "3D cutaway 9-piston main pump lab with smart A/B diesel & driveshaft noise subtraction—separating suction aeration, vapor cavitation, swashplate impact, relief squeal, and input shaft bearing faults (90%).",
        ar: "نموذج مقطعي ثلاثي الأبعاد لمضخة محورية ذات 9 مكابس مع إزالة ذكية لضوضاء محرك الديزل (A/B)؛ يفصل دخول الهواء والتكهف وصدمة اللوح المائل وصمام التنفيس وعطل محمل عمود الإدخال (90%)."
      }
    },
    {
      id: "mining-comp-3d",
      category: "mining",
      code: "COMP-3D",
      image: "assets/images/mining-comp-3d.jpg",
      title: {
        fa: "کمپرس صوتی ۳بعدی حین استارت (مدل برش‌خورده بلوک سیلندر)",
        en: "3D Acoustic Relative Compression Cutaway (Cranking Engine Lab)",
        ar: "مختبر الانضغاط الصوتي ثلاثي الأبعاد أثناء التدوير (نموذج مقطعي للأسطوانات)"
      },
      caption: {
        fa: "تحلیل هارمونیک ۷۲۰ درجه میل‌لنگ در دور استارت (115.5 RPM) با قفل خودکار سیکل‌ها (4/5)، سنجش افت دور باتری (-0.1%) و نقشه رنگی افت کمپرس نسبی تک‌تک سیلندرها روی بلوک سه‌بعدی بدون باز کردن یک پیچ.",
        en: "720-degree crankshaft harmonic analysis during cranking (115.5 RPM) with automated cycle lock (4/5), battery droop check (-0.1%), and color-coded cylinder compression gauges on a live 3D engine block without pulling an injector.",
        ar: "تحليل توافقي لـ 720 درجة للعمود المرفقي أثناء التدوير (115.5 RPM) مع قفل آلي للدورات (4/5)، فحص هبوط البطارية (-0.1%) وخريطة ملونة لانضغاط كل أسطوانة على كتلة محرك ثلاثية الأبعاد دون فك أي حاقن."
      }
    },
    {
      id: "mining-ai-diag",
      category: "mining",
      code: "AI-DIAG",
      image: "assets/images/mining-ai-diagnostics.jpg",
      title: {
        fa: "عیب‌یابی تخصصی هیدرولیک و مکانیک (تحلیل مدار LS/PC بیل ۴۵ تنی)",
        en: "Senior Hydraulic & Mechanical AI Diagnostics (45T Excavator LS/PC Circuit)",
        ar: "التشخيص الهندسي الذكي للهيدروليك والميكانيك (تحليل دائرة LS/PC لحفارة 45 طن)"
      },
      caption: {
        fa: "نقشه‌برداری مهندسی از افت سرعت در دمای ۸۰ درجه روغن: تفکیک افت فشار پایلوت، نشت شاتل‌والو LS، اسپول رگولاتور PC/LS و فرسودگی روتیتینگ گروپ پیش از باز کردن پمپ.",
        en: "Root-cause system mapping for hot-oil speed drop at 75–80°C: isolating Pilot Circuit decay, LS shuttle leakage, PC/LS regulator spool destroke & rotating group slippage before pulling the pump.",
        ar: "تشخيص هندسي لهبوط السرعة عند 75-80°م: فصل هبوط ضغط البايلوت، تسرب صمامات LS، انحراف منظمات PC/LS وتآكل مجموعة الضخ قبل فك المضخة."
      }
    },
    {
      id: "mining-oa-reader",
      category: "mining",
      code: "OA-VISION",
      image: "assets/images/mining-oa-report-reader.jpg",
      title: {
        fa: "خوانش تصویری برگه آزمایشگاه روغن و استخراج هشدارهای کلیدی (OA)",
        en: "Vision AI Oil Lab Sheet Extraction & Automated Wear-Metal Alerts",
        ar: "القراءة الذكية لتقارير مختبر الزيت واستخراج تنبيهات المعادن المتآكلة"
      },
      caption: {
        fa: "تحلیل مستقیم عکس برگه روغن TOTAL RUBIA TIR 7400 در ۴۱ ساعت کارکرد: تشخیص فوری هشدار مس (28.23 ppm)، سرب (9.94 ppm) و سدیم (80.77 ppm) همراه با PQ و ویسکوزیته.",
        en: "Direct photo parsing of a TOTAL RUBIA TIR 7400 oil report after 41h: instantly flagging Copper (28.23 ppm), Lead (9.94 ppm), Sodium (80.77 ppm), PQ index & 100°C viscosity.",
        ar: "تحليل مباشر لصورة تقرير زيت TOTAL RUBIA TIR 7400 بعد 41 ساعة: رصد فوري لارتفاع النحاس (28.23 ppm) والرصاص (9.94 ppm) والصوديوم (80.77 ppm)."
      }
    },
    {
      id: "mining-oa-plan",
      category: "mining",
      code: "OA-RCA",
      image: "assets/images/mining-oa-diagnosis-plan.jpg",
      title: {
        fa: "ریشه‌یابی تریبولوژیک نشت خنک‌کننده، خوردگی یاتاقان و برنامه راستی‌آزمایی",
        en: "Tribological Root-Cause Diagnosis & Physical Verification Action Plan",
        ar: "التشخيص التريبولوجي لتسرب سائل التبريد وتآكل المحامل وخطة التحقق الميداني"
      },
      caption: {
        fa: "اثبات احتمال نشت آب رادیاتور علی‌رغم منفی‌بودن تست Crackle، تحلیل خوردگی شیمیایی یاتاقان‌های Cu/Pb در برابر کولر روغن و دستور تست فشار استاتیک، گلیکول و برش فیلتر (ASTM D6595).",
        en: "Isolating coolant ingress despite negative Crackle test, distinguishing Cu/Pb bearing chemical corrosion from oil cooler leaching, and prescribing static pressure, glycol & ASTM D6595 filter cut-open checks.",
        ar: "كشف تسرب سائل التبريد رغم سلبية اختبار الماء، وفصل التآكل الكيميائي لمحامل النحاس والرصاص عن مبرد الزيت مع خطة فحص الضغط وفحص الفلتر المجهري."
      }
    },
    {
      id: "mining-ecu-decode",
      category: "mining",
      code: "ECU-DTC",
      image: "assets/images/mining-ecu-diagnosis.jpg",
      title: {
        fa: "سیستم دیاگ و ریشه‌یابی کدهای خطای ECU/DTC (کد CA2249 کوماتسو WA470-6)",
        en: "ECU / DTC Fault Decoder & Root-Cause Ranking (Komatsu WA470-6 CA2249)",
        ar: "نظام تشخيص وفك رموز أعطال ECU/DTC (الرمز CA2249 لجرافة كوماتسو WA470-6)"
      },
      caption: {
        fa: "رمزگشایی دقیق کد CA2249 (معادل J1939 SPN 157 FMI 1/18) روی موتور SAA6D125E-5 با دسته‌بندی شرایط فیزیکی ریل مشترک HPCR و رتبه‌بندی ۶ سناریوی محتمل.",
        en: "Full decoding of CA2249 (J1939 SPN 157 FMI 1/18) on Komatsu SAA6D125E-5 HPCR common-rail fuel system with physical vs. sensor separation and 6 probability-ranked failure scenarios.",
        ar: "تحليل دقيق للرمز CA2249 (معيار J1939 SPN 157) لمحرك SAA6D125E-5 مع تصنيف الأعطال الفيزيائية للوقود وترتيب 6 سيناريوهات محتملة."
      }
    },
    {
      id: "mining-ecu-tree",
      category: "mining",
      code: "ECU-TREE",
      image: "assets/images/mining-ecu-fault-tree.jpg",
      title: {
        fa: "درخت عیب‌یابی نقطه‌ای ECU (تست خلأ، لیمیتر ریل، ولتاژ ۵ ولت و برگشت انژکتور)",
        en: "Point-by-Point ECU Workshop Fault Tree (Vacuum, Rail Limiter, 5V Ref & Spill Test)",
        ar: "شجرة تشخيص الأعطال الميدانية خطوة بخطوة (فحص التفريغ، صمام الضغط، مرجع 5 فولت والراجع)"
      },
      caption: {
        fa: "راهنمای عملی گام‌به‌گام با مقادیر دقیق شاپ‌منوال: خلأ زیر ۲۵ کیلوپاسکال، نشتی صفر میلی‌لیتر شیر لیمیتر، ولتاژ ۴.۷۵ تا ۵.۲۵ ولت سنسور و تست برگشت انژکتورها با Blanking Plugs.",
        en: "Workshop step-by-step tree with exact shop-manual tolerances: suction vacuum <20–25 kPa, 0 mL/min rail limiter check, 4.75–5.25V sensor reference & injector return spill test.",
        ar: "دليل ورشة خطوة بخطوة بقيم المصنع الدقيقة: تفريغ السحب دون 25 كيلوباسكال، فحص تسرب صمام الضغط، جهد 5 فولت وفحص راجع الحاقنات."
      }
    },
    {
      id: "mining-pm-service",
      category: "mining",
      code: "PM-WO",
      image: "assets/images/mining-pm-service.jpg",
      title: {
        fa: "مدیریت سرویس‌های دوره‌ای (PM)، آلارم موعد، دستور کار و فهرست لوازم",
        en: "Periodic Maintenance (PM) Tracking, Alarms, Work Orders & Service Kit BOM",
        ar: "إدارة الصيانة الدورية (PM)، تنبيهات الموعد، أوامر العمل وقائمة القطع المطلوبة"
      },
      caption: {
        fa: "پایش دقیق ساعت‌کار واقعی هر دستگاه (مثلاً بیل E01 / PC800)، هشدار هوشمند موعد سرویس، صدور دستور کار سرویس دوره‌ای و لیست دقیق فیلترها و روانکارهای مورد نیاز.",
        en: "Exact SMU hour-meter tracking per machine (e.g. Excavator E01 / PC800), proactive PM alarms, automated service work orders, and exact filter/lubricant kit lists.",
        ar: "تتبع دقيق لساعات التشغيل الفعلية لكل معدة، تنبيهات استباقية لموعد الصيانة، إصدار أوامر العمل وقائمة الفلاتر والزيوت المطلوبة."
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
      id: "mobile-plant",
      category: "mobile",
      code: "MOB-PLANT",
      image: "assets/images/mobile-plant.jpg",
      title: {
        fa: "اپلیکیشن کارخانه فرآوری (MineTech Plant) — اسکن QR، پایش CBM و صدای WAV",
        en: "Processing Plant Field App (MineTech Plant) — QR Scan, CBM, Liners & WAV",
        ar: "تطبيق مصنع المعالجة (MineTech Plant) — مسح QR، مراقبة CBM، البطانات وWAV"
      },
      caption: {
        fa: "ابزار اختصاصی بازرسی خطوط خردایش و فرآوری با ۶ گزارش استاندارد (CBM + صدای WAV، ضخامت لاینر، گریس‌کاری SKF، خرابی/VFD، تحویل شیفت و روغن) و همگام‌سازی آنلاین و آفلاین ZIP.",
        en: "Dedicated plant inspection app covering 6 international field workflows (CBM + WAV audio, liner thickness, SKF greasing, VFD/faults, shift handover & oil) with offline QR scan and ZIP sync.",
        ar: "تطبيق فحص مخصص لخطوط التكسير والمعالجة بستة تقارير دولية ومسح QR محلي ومزامنة ثنائية عبر الشبكة أو حزم ZIP."
      }
    },
    {
      id: "mobile-warehouse",
      category: "mobile",
      code: "MOB-WH",
      image: "assets/images/mobile-warehouse.jpg",
      title: {
        fa: "اپلیکیشن انبار قطعات (MineTech Warehouse) — اصالت ۵ گیتی و قطعات گردشی",
        en: "Isolated Spare Parts Warehouse App — 5-Gate Authenticity QC & Rotables",
        ar: "تطبيق مستودع القطع المعزول — فحص الأصالة بـ 5 بوابات والقطع الدوارة"
      },
      caption: {
        fa: "اپلیکیشن ایزوله انبار برای کنترل اصالت ۵ گیتی (اسکنر بارکد/QR/OCR آفلاین، وزن مرجع و AI)، شناسنامه قطعات گردشی (CPH)، جستجوی قفسه، حواله خروج و داغی و انبارگردانی سریع.",
        en: "Isolated spare-parts mobile suite featuring 5-gate counterfeit screening (offline Barcode/QR/OCR, reference weight & AI), rotable CPH passports, bin lookup, core-return issuing, and cycle counting.",
        ar: "تطبيق مستودع معزول لفحص الأصالة بـ 5 بوابات، جواز سفر القطع الدوارة (CPH)، البحث بالرفوف، الصرف والرجيع والجرد السريع."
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
