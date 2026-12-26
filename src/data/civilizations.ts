import type { CivilizationInfo } from '../types/heritage'

export const CIVILIZATIONS: CivilizationInfo[] = [
  {
    id: 'berber-numidian',
    name: 'Berber & Numidian Kingdoms',
    nameAr: 'الحضارة الأمازيغية والنوميدية',
    span: 'c. 3000 – 146 BCE',
    spanAr: 'حوالي 3000 – 146 ق.م',
    sortYear: -3000,
    summary:
      'Indigenous Amazigh communities built hill settlements, megalithic dolmens, and the refined Numidian royal architecture epitomized by the Libyco-Punic mausoleum of Ateban at Dougga.',
    summaryAr:
      'سكان تونس الأوائل من الأمازيغ والنوميديين بنو القرى الجبلية والأضرحة الحجرية والعمارة الملكية النوميدية اللي يتجسّد أروع مثال ليها في ضريح أتيبان بدقّة.',
    signatureContribution: 'Fortified hilltop settlements, funerary towers, desert ksour traditions, and hydraulic knowledge.',
    signatureContributionAr: 'القرى المحصّنة فوق الهضاب، الأضرحة الملكية، عمارة القصور الصحراوية وهندسة تجميع المياه.',
    color: '#9F7835',
    keySiteIds: ['dougga', 'chemtou', 'althiburos', 'chenini', 'matmata'],
  },
  {
    id: 'phoenician',
    name: 'Phoenician Maritime Expansion',
    nameAr: 'الحضارة الفينيقية البحرية',
    span: 'c. 1100 – 814 BCE',
    spanAr: 'حوالي 1100 – 814 ق.م',
    sortYear: -1100,
    summary:
      'Seafaring traders from Tyre founded coastal emporia along Tunisia’s shores—including Utica, one of the earliest Phoenician settlements in the western Mediterranean.',
    summaryAr:
      'بحّارة وتجار من مدينة صور أسّسو مراسي ومحطّات تجارية على سواحل تونس، ومن أشهرها وأقدمها أوتيك وبنزرت قبل قيام قرطاج.',
    signatureContribution: 'Maritime trade networks, purple dye craftsmanship, urban town planning, and the alphabet.',
    signatureContributionAr: 'شبكات التجارة البحرية، الصبغة الأرجوانية، تخطيط المدن الساحلية ونشر الأبجدية.',
    color: '#8F3C20',
    keySiteIds: ['utica', 'kerkouane', 'bizerte-old-port'],
  },
  {
    id: 'carthaginian',
    name: 'Carthaginian (Punic) Civilization',
    nameAr: 'الحضارة القرطاجية البونية',
    span: '814 – 146 BCE',
    spanAr: '814 – 146 ق.م',
    sortYear: -814,
    summary:
      'Founded according to classical tradition in 814 BCE by Queen Dido, Carthage grew into a Mediterranean superpower with dual circular naval harbors, vast agricultural estates, and global commerce.',
    summaryAr:
      'أسّستها عليسة (ديدون) عام 814 ق.م، وكبرت قرطاج باش تولّي إمبراطورية متوسطية كبرى بموانئها الحربية والتجارية (الكوثون)، أسطولها، وفلاحتها المتقدّمة.',
    signatureContribution: 'Cothon naval ports, Cap Bon urban planning (Kerkouane), Punic sanctuaries, and maritime engineering.',
    signatureContributionAr: 'الميناء الدائري العسكري (الكوثون)، التعمير البوني الصافي في كركوان، والمعابد والأختام القرطاجية.',
    color: '#B85432',
    keySiteIds: ['carthage', 'byrsa-hill', 'kerkouane', 'bardo-museum', 'gightis'],
  },
  {
    id: 'roman',
    name: 'Roman Africa Proconsularis',
    nameAr: 'إفريقيا الرومانية',
    span: '146 BCE – 439 CE',
    spanAr: '146 ق.م – 439 م',
    sortYear: -146,
    summary:
      'As the granary of Rome, Tunisia prospered with monumental cities, aqueducts stretching 132 km, soaring amphitheatres, underground villas, and the world’s richest surviving Roman mosaics.',
    summaryAr:
      'في العهد الروماني ولات تونس "مطمورة روما" وازدهرت بمدنها الكبرى، حنايا زغوان بـ132 كم، مدرّج الجم، الفيلات تحت الأرضية في بلّا ريجيا، وأجمل لوحات الفسيفساء في العالم.',
    signatureContribution: 'El Jem Amphitheatre, Zaghouan Aqueduct, Antonine Baths, Capitols, theatres, and polychrome mosaics.',
    signatureContributionAr: 'قصر الجم، حنايا زغوان، حمامات أنطونينوس، معابد الكابيتول، المسارح وأفخم فسيفساءات المتاحف.',
    color: '#C99E52',
    keySiteIds: ['el-jem-amphitheatre', 'dougga', 'bulla-regia', 'sbeitla', 'antonine-baths', 'thuburbo-majus', 'zaghouan-water-temple'],
  },
  {
    id: 'vandal',
    name: 'Vandal Kingdom',
    nameAr: 'المملكة الوندالية',
    span: '439 – 533 CE',
    spanAr: '439 – 533 م',
    sortYear: 439,
    summary:
      'Led by Genseric, the Vandals seized Carthage in 439 CE and ruled coastal Tunisia for nearly a century, inheriting Roman estates and maritime trade routes across the central Mediterranean.',
    summaryAr:
      'دخل الوندال لقرطاج سنة 439 م بقيادة جنسريق وحكمو سواحل تونس قرابة قرن، وحافظو على جانب من الحياة الفلاحية والتجارية المتوسّطية.',
    signatureContribution: 'Continuation of late antique agriculture and coastal trade centered on Carthage.',
    signatureContributionAr: 'تواصل الفلاحة والملاحة البحرية انطلاقاً من مرفأ قرطاج في نهاية العهد القديم.',
    color: '#6C7A89',
    keySiteIds: ['carthage', 'carthage-amphitheatre', 'utica'],
  },
  {
    id: 'byzantine',
    name: 'Byzantine Exarchate of Africa',
    nameAr: 'العهد البيزنطي',
    span: '533 – 698 CE',
    spanAr: '533 – 698 م',
    sortYear: 533,
    summary:
      'Reclaimed by Emperor Justinian’s general Belisarius, Byzantine Tunisia saw a massive wave of stone fortifications protecting inland cities like Haïdra, Sbeitla, Thuburbo Majus, and Kelibia.',
    summaryAr:
      'بعد دخول البيزنطيين سنة 533 م، شافو المدن التونسية موجة كبيرة متاع حصون وقلاع حجرية كيف قلاع حيدرة وسبيطلة وقليبية لحماية التخوم والسواحل.',
    signatureContribution: 'Monumental citadels, fortified churches, and coastal watchtowers (e.g., Ammaedara/Haïdra and Kelibia).',
    signatureContributionAr: 'القلاع والحصون البيزنطية الضخمة، الكنائس المحصّنة، وفسيفساء سيدة قرطاج.',
    color: '#46627F',
    keySiteIds: ['haidra', 'kelibia-fort', 'sbeitla', 'bulla-regia'],
  },
  {
    id: 'arab-islamic',
    name: 'Early Arab-Islamic Conquest',
    nameAr: 'الفتح العربي الإسلامي وبداية إفريقية',
    span: '647 – 800 CE',
    spanAr: '647 – 800 م',
    sortYear: 670,
    summary:
      'In 670 CE, Uqba ibn Nafi founded Kairouan—one of Islam’s earliest and most revered cities in North Africa—followed by the founding of Tunis and the revered Zitouna Mosque.',
    summaryAr:
      'عام 670 م أسّس عقبة بن نافع مدينة القيروان والجامع الكبير، وتأسّست بعدها مدينة تونس وجامع الزيتونة المعمور لتنطلق حضارة علمية وعمرانية جديدة.',
    signatureContribution: 'Foundation of Kairouan, urban medina layouts, early mosques, and Islamic scholarship.',
    signatureContributionAr: 'تأسيس القيروان والجامع الكبير، جامع الزيتونة، وبدايات العمران والعلم العربي في المغرب الكبير.',
    color: '#1663A8',
    keySiteIds: ['kairouan-medina', 'great-mosque-kairouan', 'zitouna-mosque', 'medina-of-tunis'],
  },
  {
    id: 'aghlabid',
    name: 'Aghlabid Dynasty',
    nameAr: 'الدولة الأغلبية',
    span: '800 – 909 CE',
    spanAr: '800 – 909 م',
    sortYear: 800,
    summary:
      'Ruling Ifriqiya with near-independence from Kairouan, the Aghlabids transformed Tunisia into an architectural powerhouse—rebuilding the Great Mosque of Kairouan and fortifying the coast with ribats.',
    summaryAr:
      'حكمت الدولة الأغلبية إفريقية من القيروان وصنعت نهضة معمارية عظيمة: عاودو بناء جامع عقبة بن نافع، حفروا فسقيات الأغالبة، وبنو رباطات سوسة والمنستير.',
    signatureContribution: 'Coastal ribats (Sousse & Monastir), the Aghlabid hydraulic basins, and the Great Mosque of Kairouan.',
    signatureContributionAr: 'رباطات الساحل (سوسة والمنستير)، فسقية الأغالبة المائية، وبلاط ومئذنة جامع القيروان.',
    color: '#0E4478',
    keySiteIds: ['great-mosque-kairouan', 'aghlabid-basins', 'ribat-of-sousse', 'monastir-ribat', 'sousse-medina'],
  },
  {
    id: 'fatimid',
    name: 'Fatimid & Zirid Period',
    nameAr: 'الدولة الفاطمية والزيرية',
    span: '909 – 1159 CE',
    spanAr: '909 – 1159 م',
    sortYear: 909,
    summary:
      'The Fatimids established their first maritime capital on the fortified peninsula of Mahdia (921 CE), building monumental sea gates (Skifa El Kahla) and a rock-cut harbor.',
    summaryAr:
      'اختار الفاطميون شبه جزيرة المهدية سنة 921 م عاصمة بحرية أولى، وبنو السقيفة الكحلاء والميناء الحجري المنحوت في الصخر (الكوثون).',
    signatureContribution: 'Fortified maritime capital of Mahdia, Skifa El Kahla gate, and ornate carved stone portals.',
    signatureContributionAr: 'العاصمة البحرية المحصّنة بالمهدية، السقيفة الكحلاء، والميناء العسكري الفاطمي.',
    color: '#2D82C9',
    keySiteIds: ['mahdia-medina', 'mahdia-fatimid-port', 'monastir-ribat', 'el-ghriba-synagogue'],
  },
  {
    id: 'hafsid',
    name: 'Hafsid Dynasty',
    nameAr: 'الدولة الحفصية',
    span: '1229 – 1574 CE',
    spanAr: '1229 – 1574 م',
    sortYear: 1229,
    summary:
      'With Tunis as its splendid capital, the Hafsid golden age gave rise to the iconic covered souks, madrasas, palatial courtyards, and Andalusian-influenced craftsmanship of the Medina of Tunis.',
    summaryAr:
      'اتخذ الحفصيون تونس عاصمة ليهم، وتطوّرت في عهدهم أسواق المدينة العتيقة، المدارس، الدور الفخمة، والقصبات والحرف التقليدية اللي مازالت حيّة لتوا.',
    signatureContribution: 'Medina of Tunis guilds and souks, madrasas, horseshoe arches, and hafsid kasbahs.',
    signatureContributionAr: 'أسواق الحرفيين بالمدينة العتيقة، المدارس الحفصية، القصبات، والمآذن المربّعة الأندلسية.',
    color: '#4C6444',
    keySiteIds: ['medina-of-tunis', 'zitouna-mosque', 'sfax-medina', 'hammamet-medina', 'sidi-bou-said'],
  },
  {
    id: 'ottoman',
    name: 'Ottoman & Husainid Era',
    nameAr: 'العهد العثماني والبايات الحسينيين',
    span: '1574 – 1881 CE',
    spanAr: '1574 – 1881 م',
    sortYear: 1574,
    summary:
      'Ottoman rule and the autonomous Husainid Beys enriched Tunisia with domed mosques, ornate aristocratic palaces (dars), Andalusian towns like Testour, and the Bardo Palace complex.',
    summaryAr:
      'تعمّرت تونس في العهد العثماني والحسيني بالقصور والدور المزينة بالجليز، القرى الأندلسية كيف تستور، قصور باردو، وزاد بهاء قرية سيدي بوسعيد.',
    signatureContribution: 'Palaces of the Bardo, Andalusian mosques (Testour), turquoise tilework, and Sidi Bou Saïd residences.',
    signatureContributionAr: 'قصور باردو، الجامع الكبير بتستور وساعتو العكسية، القلاع الساحلية، والقصور التونسية.',
    color: '#67825D',
    keySiteIds: ['bardo-museum', 'testour-mosque', 'le-kef-kasbah', 'sidi-bou-said', 'hammamet-medina'],
  },
  {
    id: 'french-protectorate',
    name: 'French Protectorate',
    nameAr: 'فترة الحماية الفرنسية',
    span: '1881 – 1956 CE',
    spanAr: '1881 – 1956 م',
    sortYear: 1881,
    summary:
      'A transformative era marked by modern road/rail infrastructure, European-style avenues alongside historic medinas, early archaeological excavations at Carthage and Dougga, and the rise of the independence movement.',
    summaryAr:
      'فترة شهدت تخطيط الأحياء العصرية بحذاء المدن العتيقة، وبداية الحفريات الأثرية المنظمة وفتح المتحف الوطني بباردو (1888) بالتوازي مع نشأة الحركة الوطنية.',
    signatureContribution: 'Early modern heritage preservation, Bardo Museum opening (1888), and neo-Moorish civic architecture.',
    signatureContributionAr: 'افتتاح متحف باردو عام 1888، توثيق المواقع الأثرية، والعمارة التونسية الحديثة.',
    color: '#7A6F63',
    keySiteIds: ['bardo-museum', 'bizerte-old-port', 'sfax-medina'],
  },
  {
    id: 'modern',
    name: 'Modern Independent Tunisia',
    nameAr: 'تونس المستقلّة والحديثة',
    span: '1956 – Present',
    spanAr: '1956 م – ليومنا هذا',
    sortYear: 1956,
    summary:
      'Independent since 1956, Tunisia blends contemporary Mediterranean life with deep stewardship of its pluralistic heritage—now recognized by 10 UNESCO World Heritage inscriptions.',
    summaryAr:
      'بعد الاستقلال عام 1956، جمعت تونس بين الحداثة والمحافظة على تراثها المتنوّع لين وصلت لعشرة معالم مسجّلة في قائمة التراث العالمي لليونسكو في كلّ الجهات.',
    signatureContribution: 'Heritage conservation, Bourguiba Mausoleum, Port El Kantaoui, and modern museums across all regions.',
    signatureContributionAr: 'صيانة التراث الوطني، روضة آل بورقيبة، المتاحف الجهوية، وتسجيل 10 مواقع بالتراث العالمي.',
    color: '#122C47',
    keySiteIds: ['bourguiba-mausoleum', 'port-el-kantaoui', 'djerba-island', 'sidi-bou-said', 'tozeur-medina'],
  },
]
