/* =====================================================================
   مريم أبوطالب — بيانات الموقع
   Maryam Abotaleb — site data
   ---------------------------------------------------------------------
   هذا هو الملف الوحيد الذي تُعدّل فيه المحتوى.
   This is the only file you edit to change content.
   إضافة لوحة = نسخ عنصر داخل paintings وتغيير قيمه.
   Adding a painting = copy one object inside `paintings` and edit it.
   ===================================================================== */

window.SITE = {

  /* ---------- إعدادات عامة / global settings ------------------------- */
  config: {
    langReady: true, // النسخة الإنجليزية مفعّلة (زياد وافق على نص "عن مريم" الإنجليزي). اجعلها false لإخفاء المبدّل.
    // اللغات المفعّلة. أضف "en" عند جهوز الترجمة، ويظهر مبدّل اللغة تلقائيًا.
    // Enabled languages. Add "en" when the English copy is ready; the switcher appears on its own.
    langs: ["ar", "en"],
    defaultLang: "ar",

    // نسخة تجريبية: تُظهر ملاحظة صغيرة في التذييل بأن المحتوى مؤقت. اجعلها false قبل النشر.
    // Demo build: shows a small note in the footer that content is provisional. Set false before publishing.
    demoMode: true,

    siteName: { ar: "مريم أبوطالب", en: "Maryam Abotaleb" },
    nameBar: "Maryam Abotaleb",

    // الشعار: نسخة الرأس (الزهرة) ونسخة التذييل (اللوجو الكامل)
    logo: {
      header: "assets/img/logo-mark.png",
      full: "assets/img/logo.png",
      alt: { ar: "شعار مريم أبوطالب", en: "Maryam Abotaleb logo" }
    },
    favicon: "assets/img/favicon.png",

    // صورة الغلاف: نقطة التركيز تحفظ مريم والحامل ظاهرين على الديسكتوب والموبايل.
    // object-position — desktop: أفقية ثم رأسية، mobile: نفس الترتيب.
    cover: {
      image: "assets/img/cover.jpg",
      alt: { ar: "مريم أبوطالب بجوار حامل اللوحة في الجنينة", en: "Maryam Abotaleb beside her easel in the garden" },
      position: { desktop: "50% 72%", mobile: "45% 50%" }
    },

    // مؤقتًا: صورة الهيرو لحد ما توصل صورة شخصية لمريم.
    portrait: {
      image: "assets/img/portrait.jpg",
      alt: { ar: "صورة مريم أبوطالب", en: "Portrait of Maryam Abotaleb" }
    },

    currency: { ar: "ج.م", en: "EGP" },

    // رابط الموقع المنشور (يُستخدم في وسوم المشاركة)
    baseUrl: "https://maryamabotaleb.github.io/"
  },

  /* ---------- ترتيب الأقسام (نفس ترتيب قائمة المنيو) -----------------
     Order of sections — also the order inside the ☰ menu. */
  sections: [
    { id: "cover",      nav: { ar: "الرئيسية",           en: "Home" } },
    { id: "categories", nav: { ar: "الفئات",            en: "Categories" } },
    { id: "gallery",    nav: { ar: "لوحات وأغانيها",     en: "Paintings & songs" } },
    { id: "prices",     nav: { ar: "اللوحات والأسعار",   en: "Paintings & prices" } },
    { id: "courses",    nav: { ar: "الكورسات",          en: "Courses" } },
    { id: "articles",   nav: { ar: "المقالات",          en: "Articles" } },
    { id: "contact",    nav: { ar: "التواصل",           en: "Contact" } },
    { id: "about",      nav: { ar: "عن مريم",           en: "About" } }
  ],

  /* ---------- الفئات / categories ----------------------------------- */
  // name بالحروف اللاتينية كما في المواصفات (تبقى كما هي في النسختين).
  categories: [
    { id: "acrylic",     name: "Acrylic on canvas", image: "assets/img/categories/acrylic.jpg" },
    { id: "digital",     name: "Digital Art", image: "assets/img/categories/digital.jpg" },
    { id: "illustrator", name: "Illustrator",                  image: "assets/img/categories/illustrator.jpg" },
    { id: "ai",          name: "AI Experiments",               image: "assets/img/categories/ai.jpg" }
  ],

  /* ---------- اللوحات / paintings -----------------------------------
     الحقول:
       id            معرّف فريد بلا مسافات (يُستخدم في رابط صفحة اللوحة)
       title         اسم اللوحة
       category      id من قائمة categories فوق
       image         مسار الصورة (ضع الملف في assets/img/paintings/)
       size          المقاس
       price         السعر (نص، بدون عملة)
       song          { title, url } — لينك الأغنية، يفتح في تاب جديد
       description   وصف قصير
       year          السنة (اختياري، اتركه "" لإخفائه)
       featured      اختياري: true لإبراز اللوحة في الشبكة
  */
  paintings: [
    {
      id: "p01",
      title: { ar: "كيفي كدة", en: "Just Like That" },
      category: "acrylic",
      image: "assets/img/paintings/p01.jpg",
      w: 1594, h: 1600,
      size: { ar: "100×100 سم", en: "100×100 cm" },
      price: "5000",
      song: { title: { ar: "ويجز — كيفي كده", en: "Wegz — Just Like That" }, url: "https://www.youtube.com/watch?v=s_C0CDkP3Cc" },
      description: { ar: "لوحة تجريدية صاخبة بالألوان، تتصارع فيها درجات الأزرق والأحمر والأخضر والأصفر والوردي في دوامات حرة لا تخضع لقاعدة ولا تعتذر عن جرأتها. ضربات الفرشاة واسعة وواثقة، كأن كل لون يفرض حضوره دون أن يلغي الآخر، فتولد من الفوضى طاقة نابضة بالحياة. وتتقاطع اللوحة مع أغنية «كيفي كده» لويجز في روح الحرية وعدم الاكتراث بأحكام الآخرين؛ فكما يقول إنه يعيش على مزاجه، ترسم اللوحة عالمها الخاص بألوانها الخاصة. إنها احتفال بالاختلاف، ورسالة بأن الجمال الحقيقي يولد حين نكون أنفسنا دون تردد.", en: "A loud abstract painting, with blues, reds, greens, yellows and pinks wrestling in free swirls that obey no rule and make no apology for their boldness. The brushstrokes are wide and confident, as if each colour insists on its presence without cancelling the others, and out of the chaos comes a pulsing, alive energy. The painting meets Wegz's song Just Like That in its spirit of freedom and its indifference to other people's judgements: just as he says he lives on his own terms, the painting draws its own world in its own colours. It is a celebration of being different, and a reminder that real beauty appears when we are ourselves without hesitation." },
      year: ""
    },
    {
      id: "p02",
      title: { ar: "نقطة بيضا 2", en: "A Drop of White 2" },
      category: "acrylic",
      image: "assets/img/paintings/p02.jpg",
      w: 1058, h: 1600,
      size: { ar: "70×100 سم", en: "70×100 cm" },
      price: "3000",
      song: { title: { ar: "كايروكي — نقطة بيضا ٢", en: "Cairokee — A Drop of White 2" }, url: "https://youtu.be/H4FJJcNrMv0" },
      description: { ar: "ترتبط اللوحة بأغنية «نقطة بيضا 2» لكايروكي من خلال فكرة الصراع بين حقيقتنا الداخلية والعالم الذي يحاول تغييرنا. الفراشة الخضراء ترمز للروح النقية والصوت الداخلي الذي لا يزال متمسكًا ببراءته، بينما الأزهار الوردية تعبر عن الرقة والحب والجمال الذي نحاول الحفاظ عليه. أما الخلفية المتشابكة وضربات الفرشاة العشوائية فتعكس صخب الحياة وتناقضاتها. وكأن اللوحة تجسد رحلة الإنسان في البحث عن نفسه وسط كل هذا التشوش، وتؤكد أن النقاء لا يختفي بالضرورة، بل قد يحتاج فقط إلى فرصة ليظهر من جديد.", en: "The painting connects to Cairokee's song A Drop of White 2 through the struggle between who we are inside and a world that keeps trying to change us. The green butterfly stands for the pure spirit and the inner voice that still holds on to its innocence, while the pink flowers speak of tenderness, love and the beauty we try to keep. The tangled background and the loose brushstrokes mirror the noise and contradictions of life. The painting reads like the human search for the self in the middle of all that noise, and it insists that purity does not have to disappear; sometimes it only needs a chance to come out again." },
      year: ""
    },
    {
      id: "p03",
      title: { ar: "مربوط باستيك", en: "Tied With a Rubber Band" },
      category: "acrylic",
      image: "assets/img/paintings/p03.jpg",
      w: 1183, h: 1600,
      size: { ar: "50×70 سم", en: "50×70 cm" },
      price: "6000",
      song: { title: { ar: "كايروكي — مربوط بأستك", en: "Cairokee — Tied With a Rubber Band" }, url: "https://www.youtube.com/watch?v=hOUUlF0w7Og" },
      description: { ar: "لوحة تجريدية متفجرة بالألوان، تتقاطع فيها كتل هندسية حمراء وزرقاء وصفراء وسط رشقات بيضاء متناثرة كشظايا ضوء، على خلفية زرقاء عميقة توحي بالفضاء أو البحر. التكوين يبدو مقيدًا داخل أشكال حادة، لكن الألوان تنفجر خارج حدودها في كل اتجاه، وكأنها ترفض البقاء محبوسة. وتتقاطع اللوحة مع أغنية «مربوط بأستيك» لكايروكي، التي تعبر عن الإحساس بالقيد والرغبة في التحرر والانطلاق؛ فالرشقات اللونية هنا هي لحظة الانفلات، حين يتمدد الأستيك حتى ينقطع. إنها لوحة عن التمرد على القيود، وعن الطاقة التي تولد حين نقرر أخيرًا أن نتحرر.", en: "An explosive abstract painting where red, blue and yellow geometric blocks cross paths among scattered white splashes like fragments of light, over a deep blue ground that suggests space or sea. The composition looks locked inside hard-edged shapes, yet the colour bursts past their borders in every direction, as if refusing to stay boxed in. The painting meets Cairokee's song Tied With a Rubber Band, which is about feeling held back and wanting to break free: the splashes are the moment the band stretches until it snaps. It is a painting about rebelling against limits, and about the energy that appears when we finally decide to let go." },
      year: ""
    },
    {
      id: "p04",
      title: { ar: "هاتلنا بالباقي لبان", en: "Bring Sweets With the Change" },
      category: "acrylic",
      image: "assets/img/paintings/p04.jpg",
      w: 1132, h: 1600,
      size: { ar: "100×70 سم", en: "100×70 cm" },
      price: "4500",
      song: { title: { ar: "كايروكي — هاتلنا بالباقي لبان", en: "Cairokee — Bring Sweets With the Change" }, url: "https://www.youtube.com/watch?v=50ttf6SfkTE" },
      description: { ar: "لوحة تجريدية مبهجة تدور فيها الألوان كحلوى ملونة، يتوسطها دوّامة صفراء وبرتقالية تشبه شمسًا صغيرة، تحيط بها درجات الأحمر والوردي والأزرق والأخضر في حركة دائرية مرحة لا تهدأ. الألوان هنا لا تتصارع، بل تلعب معًا بخفة وبراءة، كأن اللوحة ضحكة مرسومة. وتتقاطع مع أغنية «هاتلنا بالباقي لبان» لكايروكي في روحها الخفيفة والحنين إلى بساطة الطفولة، حين كانت الفرحة تُشترى بباقي المصروف. إنها لوحة عن السعادة الصغيرة التي لا تحتاج سببًا كبيرًا، وعن القلب الذي ما زال يعرف كيف يفرح بأبسط الأشياء وألوانها.", en: "A joyful abstract painting where colours turn like coloured sweets, with a yellow and orange swirl at the centre like a small sun, ringed by reds, pinks, blues and greens in a playful circular motion that never settles. The colours here do not fight; they play together lightly and innocently, as if the painting were a drawn laugh. It meets Cairokee's song Bring Sweets With the Change in its lightness and its longing for the simplicity of childhood, when happiness could be bought with the change from your pocket money. It is a painting about small happiness that needs no big reason, and about a heart that still knows how to be glad of the simplest things and their colours." },
      year: ""
    },
    {
      id: "p05",
      title: { ar: "بسرح و اتوه", en: "Wandering and Lost" },
      category: "acrylic",
      image: "assets/img/paintings/p05.jpg",
      w: 1250, h: 1600,
      size: { ar: "70×50 سم", en: "70×50 cm" },
      price: "3000",
      song: { title: { ar: "كايروكي — بسرح وأتوه", en: "Cairokee — Wandering and Lost" }, url: "https://www.youtube.com/watch?v=1xsDmAYVlrs" },
      description: { ar: "لوحة تجريدية تنساب فيها الألوان كدوامات حرة، يتصدرها الوردي والأحمر بدرجات دافئة، تتخللها لمسات زرقاء وبنفسجية وصفراء تمنحها عمقًا وحركة. لا شكل ثابت هنا، بل إحساس يتشكل ويذوب في كل نظرة، كأن المشاعر نفسها مرسومة بضربات فرشاة واسعة وجريئة. وتتقاطع اللوحة مع أغنية «بسرح وأتوه» لكايروكي، فكما تتيه الكلمات بين الذكريات والأسئلة، تتيه العين بين الدوامات اللونية دون أن ترغب في الخروج منها. إنها لوحة عن الشرود الجميل، وعن أن التيه أحيانًا ليس ضياعًا، بل طريقًا آخر لاكتشاف النفس من جديد.", en: "An abstract painting where the colours drift in free swirls, led by pinks and reds in warm tones, crossed by touches of blue, violet and yellow that give it depth and movement. There is no fixed form here, only a feeling that forms and melts with every look, as if feeling itself were painted in wide, bold strokes. The painting meets Cairokee's song Wandering and Lost: the way the words wander between memories and questions, the eye wanders between the colour swirls and does not want to leave. It is a painting about drifting in a good way, and about how wandering is sometimes not losing your way but another road to finding yourself again." },
      year: ""
    },
    {
      id: "p06",
      title: { ar: "دورك جاي", en: "Your Turn Is Coming" },
      category: "acrylic",
      image: "assets/img/paintings/p06.jpg",
      w: 1600, h: 1588,
      size: { ar: "50×70 سم", en: "50×70 cm" },
      price: "2500",
      song: { title: { ar: "ويجز — دورك جاي", en: "Wegz — Your Turn Is Coming" }, url: "https://www.youtube.com/watch?v=SEhSs5Uemsk" },
      description: { ar: "لوحة تجريدية دافئة تسيطر عليها درجات البرتقالي والأحمر والوردي، تتخللها موجات زرقاء داكنة تنساب كطريق أو نهر يشق طريقه وسط النار والضوء. الحركة المتموجة تمنح العمل إحساسًا بالاستمرارية، كأن كل موجة تدفع الأخرى نحو الأمام دون توقف. وتتقاطع اللوحة مع أغنية «دورك جاي» لويجز في فكرة الصبر وانتظار اللحظة المناسبة؛ فكما تعد الأغنية بأن الفرصة قادمة مهما طال الطريق، ترسم الموجات الزرقاء مسارًا واضحًا وسط الزحام اللوني. إنها لوحة عن الأمل والمثابرة، وعن أن لكل مجتهد موجة ستحمله يومًا إلى شاطئه المنتظر.", en: "A warm abstract painting ruled by orange, red and pink, crossed by deep blue waves that run like a road or a river cutting through fire and light. The rippling movement gives the work a sense of going on, each wave pushing the next forward without stopping. The painting meets Wegz's song Your Turn Is Coming in its idea of patience and waiting for the right moment: just as the song promises the chance is coming however long the road, the blue waves draw a clear path through the crowded colour. It is a painting about hope and persistence, and about how everyone who keeps going gets a wave that will one day carry them to the shore they are waiting for." },
      year: ""
    },
    {
      id: "p07",
      title: { ar: "القلب اشتكى", en: "The Heart Complained" },
      category: "acrylic",
      image: "assets/img/paintings/p07.jpg",
      w: 1124, h: 1600,
      size: { ar: "30×40 سم", en: "30×40 cm" },
      price: "1000",
      song: { title: { ar: "أمير عيد — القلب يا ناس اشتكى", en: "Amir Eid — The Heart Complained" }, url: "https://youtu.be/Ri7VfMlV1Zk" },
      description: { ar: "ترتبط اللوحة بأغنية «القلب يا ناس اشتكى» لأمير عيد من خلال التعبير عن القلب المُثقل بالمشاعر والباحث عن الراحة والبهجة. الزهور الحمراء ترمز للحب والشغف والمشاعر المتدفقة، بينما الخلفية الزرقاء تعكس الهدوء الذي نحتاجه وسط ضجيج الحياة. وتوحي الزهور المتفتحة بالرغبة في استعادة الحيوية والفرح رغم التعب. وكأن اللوحة تجسد رسالة الأغنية: ألا نُرهق قلوبنا بكثرة التفكير والعتاب، وأن نمنح أنفسنا فرصة للاستمتاع بالحياة وتفاصيلها الصغيرة، لأن القلب أحيانًا لا يحتاج إلى إجابات بقدر احتياجه إلى لحظة سلام وسعادة.", en: "The painting connects to Amir Eid's song The Heart Complained through a heart weighed down by feeling and looking for rest and joy. The red flowers stand for love, passion and feeling that overflows, while the blue background reflects the calm we need in the middle of life's noise. The open blooms suggest a wish to recover energy and happiness despite the tiredness. The painting carries the song's message: that we should not exhaust our hearts with overthinking and blame, and that we should give ourselves a chance to enjoy life and its small details, because sometimes the heart does not need answers as much as it needs a moment of peace and happiness." },
      year: ""
    },
    {
      id: "p08",
      title: { ar: "21 ويجز", en: "21" },
      category: "acrylic",
      image: "assets/img/paintings/p08.jpg",
      w: 1038, h: 1600,
      size: { ar: "70×50 سم", en: "70×50 cm" },
      price: "3000",
      song: { title: { ar: "ويجز — 21", en: "Wegz — 21" }, url: "https://www.youtube.com/watch?v=WwB5w-Rt88k" },
      description: { ar: "لوحة بسيطة ومبهجة لزهرة توليب حمراء متفتحة، بساق خضراء منحنية وورقة طويلة، على خلفية وردية هادئة تمنح الزهرة حضورًا قويًا ولافتًا. الأحمر هنا ليس مجرد لون، بل طاقة وحماس وثقة، بينما يرمز الأخضر للنمو والربيع والبداية. وتتقاطع اللوحة مع أغنية «21» لويجز في روح الشباب والطموح وتغيير الواقع؛ فكما يقول «العيشة ربيع» و«حالة حالًا بغير العالم»، تبدو الزهرة وكأنها تعلن ميلاد مرحلة جديدة مليئة بالحياة. إنها لوحة عن التفتح في الوقت المناسب، وعن أن الحلم حين يصدقه صاحبه يتحول إلى لون وحضور لا يمكن تجاهله أبدًا.", en: "A simple, cheerful painting of a red tulip in bloom, with a curved green stem and one long leaf, on a quiet pink background that gives the flower a strong, striking presence. The red here is not only a colour but energy, enthusiasm and confidence, while the green stands for growth, spring and beginnings. The painting meets Wegz's song 21 in its spirit of youth, ambition and changing your reality: as the song says life is spring and things can change all at once, the flower seems to announce the start of a new season full of life. It is a painting about opening at the right time, and about how a dream, once its owner believes it, turns into colour and a presence no one can ignore." },
      year: ""
    },
    {
      id: "p09",
      title: { ar: "انا نجم", en: "I'm a Star" },
      category: "acrylic",
      image: "assets/img/paintings/p09.jpg",
      w: 1600, h: 1590,
      size: { ar: "25×25 سم", en: "25×25 cm" },
      price: "1000",
      song: { title: { ar: "كايروكي — أنا نجم", en: "Cairokee — I'm a Star" }, url: "https://www.youtube.com/watch?v=sP7us95DFxE" },
      description: { ar: "لوحة صغيرة بخلفية نحاسية وردية دافئة، مرسوم عليها بخطوط سوداء رفيعة نباتات وزهور برية تنمو بحرية، تعلوها فراشة أو نحلة صغيرة وقلب بسيط في الركن. بساطة الخطوط تمنح العمل إحساسًا بالعفوية والبراءة، وكأن الطبيعة تُرسم كما تُحلم لا كما تُرى. وتتقاطع اللوحة مع أغنية «أنا نجم» لكايروكي، خاصة «عندي جناحات بس مفيش هوا»؛ فالكائن الصغير أعلى الزهور يملك جناحيه رغم ضيق المساحة، والنباتات تصعد رغم بساطتها. إنها رسالة هادئة عن الطموح الذي لا يحتاج حجمًا كبيرًا ليظهر، وعن الحلم الذي ينمو بخطوط بسيطة حتى يجد سماءه الخاصة.", en: "A small painting on a warm pinkish copper ground, drawn in thin black lines: wild plants and flowers growing freely, with a small butterfly or bee above them and a simple heart in the corner. The plainness of the lines gives the work an easy, innocent feel, as if nature were drawn the way it is dreamed rather than the way it is seen. The painting meets Cairokee's song I'm a Star, especially the line about having wings but no air: the little creature above the flowers has its wings even in a small space, and the plants climb despite their plainness. It is a quiet message about ambition that does not need size to show, and about a dream that grows in simple lines until it finds its own sky." },
      year: ""
    },
    {
      id: "p10",
      title: { ar: "و انا مع نفسي قاعد", en: "Sitting Alone With Myself" },
      category: "acrylic",
      image: "assets/img/paintings/p10.jpg",
      w: 476, h: 1600,
      size: { ar: "100×70 سم", en: "100×70 cm" },
      price: "4500",
      song: { title: { ar: "كايروكي — وأنا مع نفسي قاعد", en: "Cairokee — Sitting Alone With Myself" }, url: "https://www.youtube.com/watch?v=p0drwEMVCLc" },
      description: { ar: "لوحة تجريدية على خلفية فاتحة هادئة، تتناثر عليها خطوط منحنية حمراء وزرقاء وصفراء ودوائر سوداء صغيرة، كأنها أفكار متداخلة لا تكتمل ولا تنتهي. الألوان صريحة لكن المساحات البيضاء حولها تمنحها صمتًا وتأملًا، فتبدو اللوحة كحوار داخلي مرسوم. وتتقاطع مع أغنية «وأنا مع نفسي قاعد» لكايروكي، التي تدور حول الوحدة ومراجعة النفس والأسئلة التي لا يسمعها أحد غيرنا. الخطوط المنحنية هنا تشبه الأفكار حين تدور في الرأس ليلًا، تتشابك وتفترق دون إجابة نهائية. إنها لوحة عن العزلة المثمرة، وعن أن الجلوس مع النفس قد يكون بداية فهمها.", en: "An abstract painting on a quiet light ground, scattered with curved red, blue and yellow lines and small black circles, like overlapping thoughts that never finish or complete themselves. The colours are direct, but the white space around them gives them silence and reflection, so the painting reads like a drawn conversation with yourself. It meets Cairokee's song Sitting Alone With Myself, which is about loneliness, looking inward and the questions nobody else hears. The curved lines are like thoughts going round your head at night, tangling and parting with no final answer. It is a painting about fruitful solitude, and about how sitting with yourself can be the beginning of understanding yourself." },
      year: ""
    },
    {
      id: "ai01",
      title: { ar: "نبض وردي", en: "Pink Pulse" },
      category: "ai",
      image: "assets/img/paintings/ai01.jpg",
      w: 853, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "دوامة وردية تنمو من قلب واحد وتتفرّع فروعًا وأوراقًا، كأن اللوحة نبض لا يتوقف.", en: "A pink swirl growing out of a single heart and branching into stems and leaves, as if the painting were a pulse that never stops." },
      year: ""
    },
    {
      id: "ai02",
      title: { ar: "هندسة الحلم", en: "Geometry of a Dream" },
      category: "ai",
      image: "assets/img/paintings/ai02.jpg",
      w: 720, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "وجه مغمض العينين من كتل زرقاء وبنفسجية، تحيط به كرات صغيرة تشبه الكواكب.", en: "A closed-eyed face built from blue and violet blocks, ringed by small spheres that look like planets." },
      year: ""
    },
    {
      id: "ai03",
      title: { ar: "أنا ومدينتي", en: "Me and My City" },
      category: "ai",
      image: "assets/img/paintings/ai03.jpg",
      w: 853, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "بنت مبتسمة وسط وجوه وسلالم وأقواس، كأنها واقفة في مدينة اتبنت من حكاياتها.", en: "A smiling girl among faces, stairs and arches, as if she were standing in a city built out of her own stories." },
      year: ""
    },
    {
      id: "ai04",
      title: { ar: "أمواج", en: "Waves" },
      category: "ai",
      image: "assets/img/paintings/ai04.jpg",
      w: 916, h: 665,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "أزرق وأحمر وأبيض يتلاطموا كأمواج على سطح ماء، بضربات فرشاة واسعة ورشّات خفيفة.", en: "Blue, red and white colliding like waves on water, in wide brushstrokes and light splashes." },
      year: ""
    },
    {
      id: "ai05",
      title: { ar: "ملكة صغيرة", en: "Little Queen" },
      category: "ai",
      image: "assets/img/paintings/ai05.jpg",
      w: 522, h: 783,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "بنت بشعر أحمر مجعّد وتاج صغير، حوالينها قمر وسلّم ووردة وعين بتراقب.", en: "A girl with curly red hair and a small crown, surrounded by a moon, a staircase, a rose and a watching eye." },
      year: ""
    },
    {
      id: "ai06",
      title: { ar: "يد ووردة", en: "A Hand and a Rose" },
      category: "ai",
      image: "assets/img/paintings/ai06.jpg",
      w: 784, h: 1038,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "يد ممدودة بتمسك وردة على خلفية وردية فاتحة، وفي الركن عين نصف مغمضة بتراقب.", en: "An outstretched hand holding a rose on a pale pink ground, with a half-closed eye watching from the corner." },
      year: ""
    },
    {
      id: "ai07",
      title: { ar: "حكاية ملوّنة", en: "A Colourful Tale" },
      category: "ai",
      image: "assets/img/paintings/ai07.jpg",
      w: 568, h: 769,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "تكوين تجريدي متلاطم بالأحمر والأزرق والأصفر، تتقاطع فيه خطوط بيضاء حرّة كأنها كلمات.", en: "A churning abstract of red, blue and yellow crossed by loose white lines that read like words." },
      year: ""
    },
    {
      id: "ai08",
      title: { ar: "توليب أزرق", en: "Blue Tulips" },
      category: "ai",
      image: "assets/img/paintings/ai08.jpg",
      w: 550, h: 884,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "زهور توليب حمراء وصفراء على خلفية زرقاء عميقة، بسوق خضراء وخطوط سوداء تحدد كل زهرة.", en: "Red and yellow tulips on a deep blue ground, with long green stems and black lines drawing each flower." },
      year: ""
    },
    {
      id: "ai09",
      title: { ar: "رقم ٣", en: "Number 3" },
      category: "ai",
      image: "assets/img/paintings/ai09.jpg",
      w: 938, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "رقم «٣» كبير محفور في خلفية زرقاء داكنة، حواليه عصفور أبيض وقمر ونجوم خفيفة.", en: "A large number 3 carved into a dark blue ground, with a white bird, a moon and faint stars around it." },
      year: ""
    },
    {
      id: "ai10",
      title: { ar: "حديقة وردية", en: "Pink Garden" },
      category: "ai",
      image: "assets/img/paintings/ai10.jpg",
      w: 946, h: 1244,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "زهور وردية وأخضر على خلفية بيضا فاضية، بخطوط نظيفة ومساحات لون مسطحة.", en: "Pink and green flowers on an empty white ground, drawn in clean lines and flat areas of colour." },
      year: ""
    },
    {
      id: "ai11",
      title: { ar: "بنفسجي", en: "Violet" },
      category: "ai",
      image: "assets/img/paintings/ai11.jpg",
      w: 962, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "وجه في البروفايل بيتحوّل لشرايط بنفسجية بتلتف حول نفسها، بأشكال ناعمة زي الحرير.", en: "A face in profile turning into violet ribbons that coil around themselves, as soft as silk." },
      year: ""
    },
    {
      id: "ai12",
      title: { ar: "قلوب على السلم", en: "Hearts on the Stairs" },
      category: "ai",
      image: "assets/img/paintings/ai12.jpg",
      w: 760, h: 1081,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "قلوب وردية وحمراء بتصعد سلم حلزوني على خلفية سماوية، وحوالينها كلمات «You Loved» مكرّرة.", en: "Pink and red hearts climbing a spiral staircase against a sky, with the words You Loved repeated around them." },
      year: ""
    },
    {
      id: "ai13",
      title: { ar: "توليب أحمر", en: "Red Tulip" },
      category: "ai",
      image: "assets/img/paintings/ai13.jpg",
      w: 277, h: 374,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "توليب أحمر متفتح على ساق خضراء، وخلفيته موجات برتقالي وأزرق متداخلة.", en: "A red tulip in bloom on a green stem, against interlocking orange and blue waves." },
      year: ""
    },
    {
      id: "ai14",
      title: { ar: "حديقة الأحلام", en: "Dreamy Garden" },
      category: "ai",
      image: "assets/img/paintings/ai14.jpg",
      w: 456, h: 661,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "زهور حمراء وصفراء على خلفية زرقاء مليانة دوائر ورشّات. أكريليك على كانفاس، 30 × 40 سم، 2024.", en: "Red and yellow flowers on a blue ground full of circles and splashes. Acrylic on canvas, 30 x 40 cm, 2024." },
      year: ""
    },
    {
      id: "ai15",
      title: { ar: "أحمر", en: "Red" },
      category: "ai",
      image: "assets/img/paintings/ai15.jpg",
      w: 381, h: 584,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "مساحة حمراء كثيفة تتقاطع فيها خطوط بيضاء حرّة ونقاط سوداء.", en: "A dense red field crossed by loose white lines and black dots." },
      year: ""
    },
    {
      id: "ai16",
      title: { ar: "طبقات", en: "Layers" },
      category: "ai",
      image: "assets/img/paintings/ai16.jpg",
      w: 522, h: 742,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "أزرق وأحمر وأخضر وأبيض متطبّقين فوق بعض بضربات عريضة، بإحساس طبقات زجاج أو ماء.", en: "Blue, red, green and white layered in broad strokes, with the feel of layers of glass or water." },
      year: ""
    },
    {
      id: "ai17",
      title: { ar: "سلم رمادي", en: "Grey Stairs" },
      category: "ai",
      image: "assets/img/paintings/ai17.jpg",
      w: 853, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "تكوين رمادي بالكامل: سلالم ووجوه وأقواس مبنية من الظل والنور بس.", en: "An entirely grey composition of stairs, faces and arches built from nothing but shadow and light." },
      year: ""
    },
    {
      id: "ai18",
      title: { ar: "مدينة معلقة", en: "Floating City" },
      category: "ai",
      image: "assets/img/paintings/ai18.jpg",
      w: 960, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "مكعبات وأشكال هندسية طايرة فوق ميه وأشجار، بخلفية سماوية وأصفر دافئ.", en: "Cubes and geometric shapes floating above water and trees, against a sky and a warm yellow." },
      year: ""
    },
    {
      id: "ai19",
      title: { ar: "سلم للسما", en: "Stairs to the Sky" },
      category: "ai",
      image: "assets/img/paintings/ai19.jpg",
      w: 1025, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "سلالم بنفسجية بتلتف وتطلع ناحية شمس برتقالية، وفي النص بنت صغيرة واقفة على درجة.", en: "Violet stairs curving upward towards an orange sun, with a small girl standing on one step." },
      year: ""
    },
    {
      id: "ai20",
      title: { ar: "رقم ٣ أزرق", en: "Number 3 in Blue" },
      category: "ai",
      image: "assets/img/paintings/ai20.jpg",
      w: 938, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "رقم «٣» أزرق كبير على خلفية سماوية، حواليه طير وأشكال بتدور زي دولاب.", en: "A large blue number 3 on a sky ground, with a bird and shapes circling like a wheel." },
      year: ""
    },
    {
      id: "ai21",
      title: { ar: "رشّات", en: "Splashes" },
      category: "ai",
      image: "assets/img/paintings/ai21.jpg",
      w: 583, h: 857,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "خلفية كريمية عليها رشّات سوداء وزرقاء طويلة، كأن حد رمى الحبر وسابه يجري.", en: "A cream ground with long black and blue splashes, as if ink were thrown and left to run." },
      year: ""
    },
    {
      id: "ai22",
      title: { ar: "كن شجاعًا", en: "Be Brave" },
      category: "ai",
      image: "assets/img/paintings/ai22.jpg",
      w: 722, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "بنت في فستان أبيض قاعدة وسط زهور وفراشات، وحواليها لوحات خشب مكتوب عليها «Be Brave» و«Be Kind» و«Be You».", en: "A girl in a white dress sitting among flowers and butterflies, with wooden signs reading Be Brave, Be Kind and Be You around her." },
      year: ""
    },
    {
      id: "ai23",
      title: { ar: "شموع", en: "Candles" },
      category: "ai",
      image: "assets/img/paintings/ai23.jpg",
      w: 722, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "وجوه زرقاء وبنفسجية بتطلع من الضلمة، وفي النص شمعة واقفة لوحدها وحوالينها نجوم خفيفة.", en: "Blue and violet faces emerging from the dark, with a single candle standing in the middle and faint stars around." },
      year: ""
    },
    {
      id: "ai24",
      title: { ar: "وجهين", en: "Two Faces" },
      category: "ai",
      image: "assets/img/paintings/ai24.jpg",
      w: 762, h: 926,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "وجهين بين الأحمر والأزرق على نفس اللوحة، ملامحهم هادية والألوان حواليها صاخبة.", en: "Two faces in red and blue on the same canvas, calm in feature while the colours around them are loud." },
      year: ""
    },
    {
      id: "ai25",
      title: { ar: "حكاية مرسومة", en: "A Painted Story" },
      category: "ai",
      image: "assets/img/paintings/ai25.jpg",
      w: 514, h: 770,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "بورتريه بتكوين متراكم: بنت في المقدمة، ووجه تاني فوقها، وقمر وسلّم ووردة في الخلفية.", en: "A portrait in layers: a girl in front, another face above her, and a moon, a staircase and a rose behind." },
      year: ""
    },
    {
      id: "ai26",
      title: { ar: "زهور بالخط الأسود", en: "Flowers in Black Line" },
      category: "ai",
      image: "assets/img/paintings/ai26.jpg",
      w: 416, h: 414,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "زهور وردية مرسومة بخط أسود رفيع على خلفية وردية فاتحة.", en: "Pink flowers drawn in a thin black line on a pale pink ground." },
      year: ""
    },
    {
      id: "ai27",
      title: { ar: "بنفسجي ووردي", en: "Violet and Pink" },
      category: "ai",
      image: "assets/img/paintings/ai27.jpg",
      w: 558, h: 939,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "أشكال بنفسجية ووردية بتلتف حوالين نفسها زي أمواج، بكور وردية طايرة بينهم.", en: "Violet and pink forms curling around themselves like waves, with pink spheres floating between them." },
      year: ""
    },
    {
      id: "ai28",
      title: { ar: "شرايط بنفسجي", en: "Violet Ribbons" },
      category: "ai",
      image: "assets/img/paintings/ai28.jpg",
      w: 962, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "شرايط بنفسجية عريضة بتلف وتتقاطع في مساحة واحدة، بتكوين قريب من النحت.", en: "Wide violet ribbons twisting and crossing inside a single field, in a composition close to sculpture." },
      year: ""
    },
    {
      id: "ai29",
      title: { ar: "أحمر من زاوية تانية", en: "Red, Another Angle" },
      category: "ai",
      image: "assets/img/paintings/ai29.jpg",
      w: 365, h: 500,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "نفس اللوحة الحمراء بلقطة تانية، بأشكال صفراء وزرقاء على أرضية حمراء.", en: "The same red painting from a second angle, with yellow and blue shapes on a red field." },
      year: ""
    },
    {
      id: "ai30",
      title: { ar: "ريبون", en: "Ribbon" },
      category: "ai",
      image: "assets/img/paintings/ai30.jpg",
      w: 790, h: 1200,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "كلمة «Ribbon» بخط حر كبير، حوالينها رشّات تركواز ووردي وأسود زي فرشاة جافة.", en: "The word Ribbon in large free lettering, ringed by turquoise, pink and black strokes like a dry brush." },
      year: ""
    },
    {
      id: "ai31",
      title: { ar: "بنت السحاب", en: "Girl of the Clouds" },
      category: "ai",
      image: "assets/img/paintings/ai31.jpg",
      w: 486, h: 966,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "بنت بشعر غامق واقفة وسط سحاب وأقواس، فوقها قمر كبير.", en: "A dark-haired girl standing among clouds and arches, with a large moon above her." },
      year: ""
    },
    {
      id: "ai32",
      title: { ar: "وردي صاخب", en: "Loud Pink" },
      category: "ai",
      image: "assets/img/paintings/ai32.jpg",
      w: 548, h: 874,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "وردي قوي بيغطي اللوحة، وفوقه خطوط زرقاء وخضراء سريعة ورشّات كثيرة.", en: "A strong pink covering the canvas, with fast blue and green lines and plenty of splashes on top." },
      year: ""
    },
    {
      id: "ai33",
      title: { ar: "شفايف", en: "Lips" },
      category: "ai",
      image: "assets/img/paintings/ai33.jpg",
      w: 906, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "شفايف حمرا كبيرة في وسط سحاب وزخارف، وفوقهم قمر صغير.", en: "Large red lips in the middle of clouds and ornament, with a small moon above." },
      year: ""
    },
    {
      id: "ai34",
      title: { ar: "كن شجاعًا وطيبًا", en: "Be Brave, Be Kind" },
      category: "ai",
      image: "assets/img/paintings/ai34.jpg",
      w: 962, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "نفس اللوحة بدرجات ألوان أفتح: بنت في فستان أبيض وسط زهور وفراشات ولوحات خشب.", en: "The same painting in a lighter colour grade: a girl in a white dress among flowers, butterflies and wooden signs." },
      year: ""
    },
    {
      id: "ai35",
      title: { ar: "كلمات على اللون", en: "Words on Colour" },
      category: "ai",
      image: "assets/img/paintings/ai35.jpg",
      w: 415, h: 599,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "خلفية مليانة ألوان كثيفة، وفوقها كلمات عربية بيضا مكتوبة بالفرشاة.", en: "A ground packed with dense colour, with white Arabic words brushed over it." },
      year: ""
    },
    {
      id: "ai36",
      title: { ar: "همسة بنفسجية", en: "A Violet Whisper" },
      category: "ai",
      image: "assets/img/paintings/ai36.jpg",
      w: 962, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "وجه في البروفايل مغمض العينين، محاط بشرايط بنفسجية ناعمة زي الدخان.", en: "A face in profile with closed eyes, wrapped in soft violet ribbons like smoke." },
      year: ""
    },
    {
      id: "ai37",
      title: { ar: "طيّات", en: "Folds" },
      category: "ai",
      image: "assets/img/paintings/ai37.jpg",
      w: 962, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "أشكال بنفسجية مطوية فوق بعض زي قماش متراكب، بكور صغيرة مدسوسة بينهم.", en: "Violet forms folded over one another like layered cloth, with small spheres tucked between them." },
      year: ""
    },
    {
      id: "ai38",
      title: { ar: "زهور على رقعة شطرنج", en: "Flowers on a Chessboard" },
      category: "ai",
      image: "assets/img/paintings/ai38.jpg",
      w: 853, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "زهور وردية كبيرة على سيقان منحنية، والأرض رقعة شطرنج تمتد ناحية أفق بعيد.", en: "Large pink flowers on curving stems over a chessboard floor that runs towards a distant horizon." },
      year: ""
    },
    {
      id: "ai39",
      title: { ar: "التاج", en: "The Crown" },
      category: "ai",
      image: "assets/img/paintings/ai39.jpg",
      w: 470, h: 940,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "بنت بشعر أحمر مجعّد وتاج صغير، على خلفية بحر وقمر وأشكال بيضا خفيفة.", en: "A girl with curly red hair and a small crown, against a sea, a moon and faint white shapes." },
      year: ""
    },
    {
      id: "ai40",
      title: { ar: "القناع", en: "The Mask" },
      category: "ai",
      image: "assets/img/paintings/ai40.jpg",
      w: 962, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "وجه شاحب نصه مختفي ورا شكل زي القناع، وفي الركن التاني قناع تاني بيبتسم.", en: "A pale face half hidden behind a mask-like shape, with another smiling mask in the opposite corner." },
      year: ""
    },
    {
      id: "ai41",
      title: { ar: "مكعب في السما", en: "A Cube in the Sky" },
      category: "ai",
      image: "assets/img/paintings/ai41.jpg",
      w: 722, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "مكعب صغير طاير في وسط سما بحري وأصفر، حواليه نجوم وأشكال هندسية خفيفة.", en: "A small cube floating in a sea-blue and yellow sky, with stars and light geometric shapes around it." },
      year: ""
    },
    {
      id: "ai42",
      title: { ar: "زهور وردية", en: "Pink Flowers" },
      category: "ai",
      image: "assets/img/paintings/ai42.jpg",
      w: 853, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "زهور وردية كبيرة على سيقان رفيعة، بخلفية فيها أزرق وتركواز وأصفر.", en: "Large pink flowers on thin stems, against a ground of blue, turquoise and yellow." },
      year: ""
    },
    {
      id: "ai43",
      title: { ar: "الغسالة", en: "The Washing Machine" },
      category: "ai",
      image: "assets/img/paintings/ai43.jpg",
      w: 722, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "غسالة أتوماتيك مرسومة وسط مشهد بحري حالم، بكور ونباتات وأشكال هندسية حواليها.", en: "A washing machine drawn into a dreamy seaside scene, with spheres, plants and geometric shapes around it." },
      year: ""
    },
    {
      id: "ai44",
      title: { ar: "الملكة", en: "The Queen" },
      category: "ai",
      image: "assets/img/paintings/ai44.jpg",
      w: 640, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "بورتريه لبنت بشعر أحمر مجعّد وتاج، على خلفية سماوية فاتحة.", en: "A portrait of a girl with curly red hair and a crown, against a pale sky." },
      year: ""
    },
    {
      id: "ai45",
      title: { ar: "زهور على الحامل", en: "Flowers on the Easel" },
      category: "ai",
      image: "assets/img/paintings/ai45.jpg",
      w: 620, h: 629,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "زهور وردية بخط أسود رفيع، مصوّرة على الحامل في ضوء النهار.", en: "Pink flowers in a thin black line, photographed on the easel in daylight." },
      year: ""
    },
    {
      id: "ai46",
      title: { ar: "سيدة بالورد", en: "Lady with Roses" },
      category: "ai",
      image: "assets/img/paintings/ai46.jpg",
      w: 486, h: 735,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "بورتريه لسيدة بشعر داكن وإكليل، على خلفية وردية غنية بالزخارف.", en: "A portrait of a dark-haired woman with a wreath, against a pink ground rich in ornament." },
      year: ""
    },
    {
      id: "ai47",
      title: { ar: "مرايا", en: "Mirrors" },
      category: "ai",
      image: "assets/img/paintings/ai47.jpg",
      w: 722, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "أشكال بنفسجية وصفراء متقابلة كأنها وجه في مراية، بخطوط ناعمة وخلفية فاتحة.", en: "Violet and yellow shapes facing each other like a face in a mirror, in soft lines on a pale ground." },
      year: ""
    },
    {
      id: "ai48",
      title: { ar: "حديقة مرحة", en: "A Playful Garden" },
      category: "ai",
      image: "assets/img/paintings/ai48.jpg",
      w: 934, h: 1228,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "زهور حمراء وصفراء بأعين صغيرة مرسومة على البتلات، على خلفية من دوائر ملوّنة.", en: "Red and yellow flowers with little eyes drawn on the petals, on a ground of coloured circles." },
      year: ""
    },
    {
      id: "ai49",
      title: { ar: "عين وأشكال", en: "Eye and Shapes" },
      category: "ai",
      image: "assets/img/paintings/ai49.jpg",
      w: 720, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "عين زرقاء كبيرة في وسط تكوين تجريدي من خطوط وأشكال متشابكة.", en: "A large blue eye at the centre of an abstract composition of tangled lines and shapes." },
      year: ""
    },
    {
      id: "ai50",
      title: { ar: "بيوت وردية", en: "Pink Houses" },
      category: "ai",
      image: "assets/img/paintings/ai50.jpg",
      w: 1024, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "بيوت بأسقف مدببة على أرض وردية، تحت سما وردية مليانة سحاب.", en: "Pointed-roof houses on pink ground, under a pink sky full of clouds." },
      year: ""
    },
    {
      id: "ai51",
      title: { ar: "سحاب وعين", en: "Clouds and an Eye" },
      category: "ai",
      image: "assets/img/paintings/ai51.jpg",
      w: 962, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "عين كبيرة وسط سحاب وأقواس، حوالينها زخارف نباتية وأشكال ملوّنة.", en: "A large eye among clouds and arches, ringed by plant ornament and colourful shapes." },
      year: ""
    },
    {
      id: "ai52",
      title: { ar: "قلوب", en: "Hearts" },
      category: "ai",
      image: "assets/img/paintings/ai52.jpg",
      w: 579, h: 768,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "قلوب حمراء على خلفية زرقاء وخضراء، وفي الركن مساحة صفراء فيها أشكال صغيرة.", en: "Red hearts on a blue and green ground, with a yellow corner holding small shapes." },
      year: ""
    },
    {
      id: "ai53",
      title: { ar: "بروفايل", en: "Profile" },
      category: "ai",
      image: "assets/img/paintings/ai53.jpg",
      w: 615, h: 867,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "وجه في البروفايل بدرجات الأزرق والبنفسجي، بخلفية فيها قمر ودوائر.", en: "A face in profile in blues and violets, against a ground with a moon and circles." },
      year: ""
    },
    {
      id: "ai54",
      title: { ar: "عين بنفسجية", en: "Violet Eye" },
      category: "ai",
      image: "assets/img/paintings/ai54.jpg",
      w: 553, h: 982,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "عين كبيرة في وسط شرايط بنفسجية وزرقاء متشابكة.", en: "A large eye at the centre of tangled violet and blue ribbons." },
      year: ""
    },
    {
      id: "ai55",
      title: { ar: "بورتريه وردي", en: "Pink Portrait" },
      category: "ai",
      image: "assets/img/paintings/ai55.jpg",
      w: 455, h: 910,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "بورتريه لسيدة بشعر داكن على خلفية وردية ناعمة فيها زخارف خفيفة.", en: "A portrait of a dark-haired woman on a soft pink ground with light ornament." },
      year: ""
    },
    {
      id: "ai56",
      title: { ar: "بوابات", en: "Gates" },
      category: "ai",
      image: "assets/img/paintings/ai56.jpg",
      w: 393, h: 661,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "أشكال وردية زي بوابات أو أقواس على خلفية سماوية، مع نجمة صفراء.", en: "Pink shapes like gates or arches against a sky, with a yellow star." },
      year: ""
    },
    {
      id: "ai57",
      title: { ar: "صاروخ", en: "Rocket" },
      category: "ai",
      image: "assets/img/paintings/ai57.jpg",
      w: 962, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "صاروخ ملون طاير في سما زرقاء، فوق سحاب برتقالي وشمس صفراء.", en: "A colourful rocket flying through a blue sky, above orange clouds and a yellow sun." },
      year: ""
    },
    {
      id: "ai58",
      title: { ar: "مدينة زرقاء", en: "Blue City" },
      category: "ai",
      image: "assets/img/paintings/ai58.jpg",
      w: 907, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "تكوين أزرق فيه مباني وأقواس وأشكال هندسية، وخطوط ناعمة بتوصل بينهم.", en: "A blue composition of buildings, arches and geometric shapes, joined by soft lines." },
      year: ""
    },
    {
      id: "ai59",
      title: { ar: "توليب وردي", en: "Pink Tulip" },
      category: "ai",
      image: "assets/img/paintings/ai59.jpg",
      w: 1186, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "توليب وردي كبير على ساق خضراء، بخلفية من خطوط وردية وخضراء منسابة.", en: "A large pink tulip on a green stem, against flowing pink and green lines." },
      year: ""
    },
    {
      id: "ai60",
      title: { ar: "الوحش", en: "The Beast" },
      category: "ai",
      image: "assets/img/paintings/ai60.jpg",
      w: 905, h: 1280,
      price: "",
      song: { title: { ar: "", en: "" }, url: "" },
      description: { ar: "رأس وحش بأسنان حادة وتاج صغير، وفوقه كرة نار برتقالية في مشهد داكن.", en: "A beast's head with sharp teeth and a small crown, above an orange fireball in a dark scene." },
      year: ""
    },
  ],


  /* ---------- المقالات / articles ----------------------------------- */
  articles: [
    { id: "eid-2026", kind: "article",
      title: { ar: "تتقدم المهندسة الفنية ومصممة الأزياء مريم عبدالله أبوطالب بخالص التهاني وأطيب الأمنيات بمناسبة عيد الأضحى المبارك" },
      outlet: { ar: "أخبار الجمهورية" },
      date: "2026-05-26",
      summary: { ar: "تهنئة بمناسبة عيد الأضحى المبارك، تُعرّف فيها باختصار: خريجة كلية الفنون الجميلة قسم الديكور، وتعمل مصممة أزياء." },
      image: "assets/img/articles/akhbar-eid.jpg",
      url: "https://akhbaralgomhuria.com/%D8%AA%D8%AA%D9%82%D8%AF%D9%85-%D8%A7%D9%84%D9%85%D9%87%D9%86%D8%AF%D8%B3%D8%A9-%D8%A7%D9%84%D9%81%D9%86%D9%8A%D8%A9-%D9%88%D9%85%D8%B5%D9%85%D9%85%D8%A9-%D8%A7%D9%84%D8%A3%D8%B2%D9%8A%D8%A7%D8%A1/" },

    { id: "magazine-profile", kind: "article",
      title: { ar: "في رحاب الفن والإبداع: أنامل تعبر وألوان تحكي" },
      outlet: { ar: "مجلة الحرف والكلمة (فيسبوك)" },
      date: "2025-09-22",
      summary: { ar: "من الإسكندرية إلى كلية الفنون الجميلة، ثم مشروع «أناقة» الذي حوّل لوحاتها إلى طبعات على الملابس، وثلاثة معارض تشكيلية." },
      image: "assets/img/articles/magazine-profile.jpg",
      url: "https://www.facebook.com/story.php?story_fbid=1361805905947250&id=100063535602250" },

    { id: "akhbar-profile", kind: "article",
      title: { ar: "«مريم أبوطالب» فنانة تشكيلية تُحوِّل الإبداع إلى أسلوب حياة وتمنح الفن طابعًا وظيفيًا مع براند «أناقة»" },
      outlet: { ar: "أخبار الجمهورية" },
      date: "2025-05-31",
      summary: { ar: "بكالوريوس الفنون الجميلة قسم الديكور من جامعة الإسكندرية، ومصممة منسوجات تُحوّل لوحاتها التجريدية إلى منتجات مع براند «أناقة»." },
      image: "assets/img/articles/akhbar-profile.jpg",
      url: "https://akhbaralgomhuria.com/%D9%85%D8%B1%D9%8A%D9%85-%D8%A3%D8%A8%D9%88%D8%B7%D8%A7%D9%84%D8%A8-%D9%81%D9%86%D8%A7%D9%86%D8%A9-%D8%AA%D8%B4%D9%83%D9%8A%D9%84%D9%8A%D8%A9-%D8%AA%D9%8F%D8%AD%D9%88%D9%90%D9%91%D9%84-%D8%A7/" },

    { id: "video-deda", kind: "video",
      title: { ar: "زهرة التحرير تحاور الفنانين والفنانات بمعرض بيت الفنون بأكاديمية DEDA ART ACADEMY بالإسكندرية" },
      outlet: { ar: "جريدة زهرة التحرير (فيسبوك)" },
      date: "2022-12-17",
      summary: { ar: "فيديو من المعرض: حوار مع الفنانين والفنانات المشاركين، مدته 5:13." },
      image: "assets/img/articles/video-deda.jpg",
      url: "https://www.facebook.com/zahrateltahrir/videos/560514915448122/" }
  ],

  /* ---------- الكورسات / courses ------------------------------------
     materials = الخامات، modes = طرق الحضور، meta = سطور إضافية (مواعيد، سعر، مكان).
     أي قائمة فارغة تُخفى تلقائيًا. */
  courses: {
    // من مواصفات زياد (سكرين شوت «الكورسات»). كل رقم هنا مطابق للصورة.
    groups: [
      {
        id: "kids",
        title: { ar: "كورسات الأطفال", en: "Kids courses" },
        meta:  { ar: "من ٨ لـ ١٣ سنة، مجموعات من ٤ لـ ٦ أشخاص", en: "Ages 8–13 · groups of 4–6" },
        rows: [
          { material: { ar: "رصاص",          en: "Pencil" },         price: 1000, sessions: 4 },
          { material: { ar: "ألوان خشب",     en: "Colour pencils" }, price: 1000, sessions: 4 },
          { material: { ar: "جواش",          en: "Gouache" },        price: 1500, sessions: 4 },
          { material: { ar: "Oil pastels",   en: "Oil pastels" },    price: 1000, sessions: 4 },
          { material: { ar: "Soft pastels",  en: "Soft pastels" },   price: 1000, sessions: 4 },
          { material: { ar: "أكريليك",       en: "Acrylic" },        price: 3000, sessions: 8 }
        ]
      },
      {
        id: "adults",
        title: { ar: "كورسات الكبار", en: "Adults courses" },
        meta:  { ar: "من ١٣ لـ ٨٠ سنة، مجموعات من ٣ لـ ٦ أشخاص", en: "Ages 13–80 · groups of 3–6" },
        rows: [
          { material: { ar: "رصاص",          en: "Pencil" },         price: 1300, sessions: 4 },
          { material: { ar: "ألوان خشب",     en: "Colour pencils" }, price: 1300, sessions: 4 },
          { material: { ar: "جواش",          en: "Gouache" },        price: 1800, sessions: 4 },
          { material: { ar: "Oil pastels",   en: "Oil pastels" },    price: 1300, sessions: 4 },
          { material: { ar: "Soft pastels",  en: "Soft pastels" },   price: 1300, sessions: 4 },
          { material: { ar: "أكريليك",       en: "Acrylic" },        price: 3300, sessions: 8 },
          { material: { ar: "Mixed media",   en: "Mixed media" },    price: 4000, sessions: 8 }
        ]
      }
    ]
  },

  /* ---------- التواصل / contact -------------------------------------
     القنوات الثلاث فقط. استبدل الروابط بروابط مريم الحقيقية. */
  contact: [
    { id: "whatsapp",  icon: "whatsapp",  label: { ar: "واتساب",  en: "WhatsApp" },
      url: "https://wa.me/201141100365", handle: "+20 114 110 0365" },
    { id: "instagram", icon: "instagram", label: { ar: "إنستجرام", en: "Instagram" },
      url: "https://www.instagram.com/m.abotaleb_art", handle: "@m.abotaleb_art" },
    { id: "facebook",  icon: "facebook",  label: { ar: "فيسبوك",  en: "Facebook" },
      url: "https://www.facebook.com/share/155wDrUJxcf/", handle: "Maryam Abotaleb" }
  ],

  /* ---------- عن مريم / about ---------------------------------------
     النص ترسله مريم بنفسها. الفقرات أدناه أماكن محجوزة وليست سيرة مكتوبة. */
  about: {
    // النص وصل من مريم عبر زياد — منقول حرفيًا كما هو، بدون تعديل أو ترجمة.
    paragraphs: [
      { ar: "مريم أبوطالب فنانة تشكيلية من مواليد عام 1997، تعيش وتعمل في الإسكندرية. تخرجت في كلية الفنون الجميلة، قسم الديكور، شعبة الفنون التعبيرية (سينما وتليفزيون ومسرح)، ثم اتجهت إلى العمل في مجال تصميم الأزياء وطباعة الأقمشة والمنسوجات.",
        en: "Maryam Abotaleb is a visual artist born in 1997, living and working in Alexandria. She graduated from the Faculty of Fine Arts, Décor Department, Expressive Arts division (cinema, television and theatre), then went on to work in fashion design, textile printing and fabrics." },
      { ar: "بدأت علاقتها بالرسم منذ طفولتها، منذ اللحظة الأولى التي أمسكت فيها بالقلم. تعمل باستخدام الألوان الأكريليك والفن الرقمي، وتتمحور تجربتها الفنية حول تحويل الموسيقى إلى أشكال وألوان؛ إذ ترتبط كل لوحة بأغنية، وتحمل كل سلسلة فنية اسم الموسيقى التي كانت تستمع إليها أثناء رسمها.",
        en: "Her relationship with drawing began in childhood, from the first moment she held a pencil. She works in acrylics and digital art, and her practice centres on turning music into shapes and colours: every painting is tied to a song, and each series carries the name of the music she was listening to while painting it." },
      { ar: "ترى مريم أن الفن صديق وفيّ وملاذ تلجأ إليه في مختلف لحظات حياتها، سواء في أوقات الفرح أو الحزن. ومن هذا المنطلق، لا تعكس أعمالها موضوعات خارجية بقدر ما تجسّد حالات شعورية وتجارب داخلية تعيشها وتترجمها بصريًا من خلال اللون والشكل.",
        en: "Maryam sees art as a loyal friend and a refuge she turns to in every moment of her life, in joy and in sadness. Her work does not reflect outside subjects so much as embody states of feeling and inner experience, translated visually through colour and form." }
    ]
  },

  /* ---------- نصوص الواجهة / interface strings ---------------------- */
  i18n: {
    ar: {
      "featured.commission": "اطلب لوحة على مقاسك ←",
      "about.q": "مين هي مريم ابوطالب؟",
      "commission.eyebrow": "اطلب لوحة",
      "commission.title": "لوحة على مقاسك",
      "commission.lead": "لو حبيت لوحة معمولة لك أو لحد بتحبه، بنمشي الخطوات دي:",
      "commission.step1": "تبعتلي الفكرة أو الصورة المرجعية اللي في بالك، والمقاس اللي يناسب مكانك.",
      "commission.step2": "نتفق على الخامة والمقاس والمدة.",
      "commission.step3": "السعر بيتحدد حسب الطلب وحسب اللوحة، مش رقم ثابت.",
      "commission.step4": "أبدأ الشغل، وأبعتهولك لما يخلص.",
      "commission.price": "السعر حسب الطلب وحسب اللوحة.",
      "commission.cta": "اتواصل واتساب",
      "commission.back": "→ الرئيسية",
      "meta.home": "مريم أبوطالب — فنانة تشكيلية",
      "meta.painting": "لوحة — مريم أبوطالب",
      "meta.commission": "اطلب لوحة — مريم أبوطالب",
      "cover.hint": "",
      "featured.eyebrow": "لوحة الأسبوع",
      "featured.cta": "شاهد اللوحة",
      "ig.title": "تابعها على إنستجرام",
      "theme.toggle": "دارك مود",
      "nav.menu": "القائمة",
      "nav.close": "إغلاق",
      "nav.skip": "تخطَّ إلى المحتوى",
      "nav.home": "الرئيسية",
      "cat.eyebrow": "الفئات",
      "cat.hint": "اضغط على الفئة لعرض لوحاتها، واضغط مرة أخرى لعرض الكل.",
      "gallery.title": "لوحات وأغانيها",
      "gallery.sub": "كل لوحة مع الأغنية التي عملت عليها.",
      "prices.title": "اللوحات والأسعار",
      "prices.sub": "اضغط على أي لوحة لتفتحها وتشوف الصورة والتفاصيل.",
      "articles.title": "مقالات",
      "articles.sub": "مقالات نُشرت في جريدة إلكترونية.",
      "courses.title": "الكورسات",
      "courses.sub": "كل حاجة كورس لوحدها، أونلاين أو حضوري، برايفت أو جروب. الحضوري في ورق سبيس في جليم. والعنوان والمواعيد على الخاص.",
      "courses.col.material": "الخامة",
      "courses.col.price": "السعر (جنيه)",
      "courses.col.sessions": "عدد الحصص",
      "courses.materials": "الخامات",
      "courses.modes": "طرق الحضور",
      "courses.book": "للحجز والتفاصيل — اتواصل واتساب",
      "wa.fab": "تواصل واتساب",
      "contact.title": "التواصل",
      "contact.sub": "للطلب أو الاستفسار، تواصل مباشرة.",
      "about.title": "عن مريم أبوطالب",
      "cta.song": "الأغنية",
      "cta.view": "اللوحة",
      "cta.preview": "شوف اللوحة",
      "cta.article": "اقرأ المقال",
      "painting.back": "رجوع إلى الرئيسية",
      "painting.category": "الفئة",
      "painting.size": "المقاس",
      "painting.price": "السعر",
      "price.onRequest": "السعر عند الطلب",
      "price.original": "أصل",
      "painting.order": "استفسر عن اللوحة",
      "song.tbd": "يُضاف قريبًا",
      "painting.song": "الأغنية",
      "painting.order": "استفسر عن اللوحة",
      "painting.notFound": "اللوحة غير موجودة.",
      "painting.more": "لوحات أخرى",
      "footer.demo": "نسخة تجريبية: الصور والأسعار والمحتوى مؤقتة.",
      "footer.rights": "جميع الحقوق محفوظة",
      "empty.filter": "لا توجد لوحات في هذه الفئة.",
      "cat.soon": "اللوحات الأولى في الفئة دي هتتضاف هنا قريبًا."
    },
    en: {
      "featured.commission": "Commission a painting →",
      "about.q": "Who is Maryam Abotaleb?",
      "commission.eyebrow": "Commission",
      "commission.title": "A painting made for you",
      "commission.lead": "If you would like a painting made for you, or for someone you love, here is how it works:",
      "commission.step1": "Send me the idea or the reference image you have in mind, and the size that suits your space.",
      "commission.step2": "We agree on the material, the size and the timeline.",
      "commission.step3": "The price depends on the request and the painting; it is not a fixed number.",
      "commission.step4": "I start the work and send it to you when it is done.",
      "commission.price": "The price depends on the request and the painting.",
      "commission.cta": "Message on WhatsApp",
      "commission.back": "← Home",
      "meta.home": "Maryam Abotaleb — Visual Artist",
      "meta.painting": "Painting — Maryam Abotaleb",
      "meta.commission": "Commission a painting — Maryam Abotaleb",
      "cover.hint": "",
      "featured.eyebrow": "Painting of the week",
      "featured.cta": "View the painting",
      "ig.title": "Follow her on Instagram",
      "theme.toggle": "Dark Mode",
      "nav.menu": "Menu",
      "nav.close": "Close",
      "nav.skip": "Skip to content",
      "nav.home": "Home",
      "cat.eyebrow": "Categories",
      "cat.hint": "Tap a category to show its paintings; tap again to show all.",
      "gallery.title": "Paintings & their songs",
      "gallery.sub": "Each painting with the song it was made on.",
      "prices.title": "Paintings & prices",
      "prices.sub": "Tap any painting to open it and see the image and details.",
      "articles.title": "Articles",
      "articles.sub": "Articles published in an online newspaper.",
      "courses.title": "Courses",
      "courses.sub": "Every course stands on its own — online or in person, private or group. In-person classes are at Waraq Space in Gleem. Address and times on request.",
      "courses.col.material": "Material",
      "courses.col.price": "Price (EGP)",
      "courses.col.sessions": "Sessions",
      "courses.materials": "Materials",
      "courses.modes": "Attendance",
      "courses.book": "Book or ask — message on WhatsApp",
      "wa.fab": "Message on WhatsApp",
      "contact.title": "Contact",
      "contact.sub": "For orders or questions, get in touch directly.",
      "about.title": "About Maryam Abotaleb",
      "cta.song": "Song",
      "cta.view": "Painting",
      "cta.preview": "View artwork",
      "cta.article": "Read article",
      "painting.back": "Back to home",
      "painting.category": "Category",
      "painting.size": "Size",
      "painting.price": "Price",
      "price.onRequest": "Price on request",
      "price.original": "Original",
      "painting.order": "Ask about this painting",
      "song.tbd": "To be added",
      "painting.song": "Song",
      "painting.order": "Ask about this painting",
      "painting.notFound": "Painting not found.",
      "painting.more": "More paintings",
      "footer.demo": "Demo build: images, prices and copy are provisional.",
      "footer.rights": "All rights reserved",
      "empty.filter": "No paintings in this category.",
      "cat.soon": "The first works in this category will be added here soon."
    }
  }
};
