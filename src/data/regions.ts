import type { RegionInfo } from '../types/heritage'

export const REGIONS: RegionInfo[] = [
  {
    id: 'north',
    name: 'Northern Tunisia',
    nameAr: 'شمال تونس',
    tagline: 'Capes, Carthaginian harbors & the capital’s UNESCO medina',
    taglineAr: 'رؤوس البحر، موانئ قرطاج، والمدينة العتيقة بالعاصمة',
    description:
      'Stretching from Bizerte and Ichkeul Lake to the Gulf of Tunis, the north brings together ancient Carthage, the world-class Bardo National Museum, the Medina of Tunis, and the blue-and-white sanctuary village of Sidi Bou Saïd.',
    descriptionAr:
      'من بنزرت وبحيرة إشكل لين خليج تونس: الشمال يجمع بين قرطاج التاريخية، المتحف الوطني بباردو، مدينة تونس العتيقة وجامع الزيتونة، وسيدي بوسعيد بأزرقها وأبيضها.',
    governorates: ['Tunis', 'Ariana', 'Ben Arous', 'Manouba', 'Bizerte'],
    governoratesAr: ['تونس', 'أريانة', 'بن عروس', 'منوبة', 'بنزرت'],
    center: [36.92, 10.08],
    zoom: 9,
    color: '#1663A8',
    accentImageSlug: 'sidi-bou-said',
  },
  {
    id: 'northeast',
    name: 'Northeastern Tunisia (Cap Bon)',
    nameAr: 'الشمال الشرقي (الوطن القبلي وزغوان)',
    tagline: 'Citrus peninsula, Punic Kerkouane & Roman aqueduct springs',
    taglineAr: 'شبه جزيرة القوارص، كركوان البونية ومعبد المياه بزغوان',
    description:
      'Cap Bon and the Zaghouan mountains offer the only purely Punic city surviving anywhere (Kerkouane), the coastal fortress of Kelibia, Nabeul’s ceramic heritage, Hammamet’s sea walls, and the Roman Water Temple that fed Carthage.',
    descriptionAr:
      'الوطن القبلي وجبال زغوان يجمعو كركوان البونية الصافية، برج قليبية العالي، تراث الفخار بنابل، مدينة الحمامات، ومعبد المياه بزغوان اللي كان يوصل الماء لقرطاج.',
    governorates: ['Nabeul', 'Zaghouan'],
    governoratesAr: ['نابل', 'زغوان'],
    center: [36.62, 10.55],
    zoom: 9,
    color: '#2D82C9',
    accentImageSlug: 'kerkouane',
  },
  {
    id: 'northwest',
    name: 'Northwestern Tunisia',
    nameAr: 'الشمال الغربي',
    tagline: 'Cork-oak mountains, golden wheat hills & Roman hill towns',
    taglineAr: 'جبال الخمير، سهول القمح، والمدن الرومانية والنوميدية الشاهقة',
    description:
      'The greenest corner of Tunisia conceals extraordinary archaeological treasures: UNESCO-listed Dougga, subterranean Roman houses at Bulla Regia, Numidian marble quarries at Chemtou, and the fortress town of El Kef.',
    descriptionAr:
      'الجهة الخضراء في تونس تخبّي كنوز أثرية نادرة: موقع دقّة العالمي، الفيلات التحت أرضية في بلّا ريجيا، رخام شمتو الأصفر، قصبة الكاف، وطبرقة وعين دراهم.',
    governorates: ['Béja', 'Jendouba', 'El Kef', 'Siliana'],
    governoratesAr: ['باجة', 'جندوبة', 'الكاف', 'سليانة'],
    center: [36.45, 9.05],
    zoom: 8,
    color: '#4C6444',
    accentImageSlug: 'dougga',
  },
  {
    id: 'central',
    name: 'Central Tunisia',
    nameAr: 'الوسط التونسي (القيروان)',
    tagline: 'Kairouan — spiritual beacon of early Islamic North Africa',
    taglineAr: 'القيروان — رابعة الثلاث ومنارة العلم والعمارة الإسلامية',
    description:
      'Rising from the interior plains, Kairouan houses the Great Mosque founded in 670 CE, the monumental Aghlabid hydraulic basins, and labyrinthine artisan souks renowned for handwoven carpets and copperware.',
    descriptionAr:
      'في قلب السهول التونسية، تحتضن القيروان جامع عقبة بن نافع المؤسّس عام 670 م، فسقية الأغالبة المائية، والأسواق الشهيرة بالزربية القيروانية والمقروض.',
    governorates: ['Kairouan'],
    governoratesAr: ['القيروان'],
    center: [35.67, 9.95],
    zoom: 9,
    color: '#C99E52',
    accentImageSlug: 'great-mosque-kairouan',
  },
  {
    id: 'central-east',
    name: 'Eastern Central (Sahel)',
    nameAr: 'الوسط الشرقي (الساحل التونسي)',
    tagline: 'Olive groves, colossal El Jem & coastal Aghlabid ribats',
    taglineAr: 'غابات الزيتون، قصر الجم الضخم، ورباطات الساحل وصفاقس',
    description:
      'Tunisia’s historic Sahel coast links the awe-inspiring Roman amphitheatre of El Jem with medieval Sousse, Monastir’s fortified Ribat, Fatimid Mahdia, and the bustling maritime medina of Sfax.',
    descriptionAr:
      'شريط الساحل التاريخي يربط بين مدرّج قصر الجم الروماني، رباطات سوسة والمنستير الأغلبية، المهدية الفاطمية وسقيفاتها، ومدينة صفاقس العتيقة وجزر قرقنة.',
    governorates: ['Sousse', 'Monastir', 'Mahdia', 'Sfax'],
    governoratesAr: ['سوسة', 'المنستير', 'المهدية', 'صفاقس'],
    center: [35.42, 10.78],
    zoom: 8,
    color: '#B85432',
    accentImageSlug: 'el-jem-amphitheatre',
  },
  {
    id: 'central-west',
    name: 'Western Central (High Tell)',
    nameAr: 'الوسط الغربي (التل الأعلى)',
    tagline: 'Byzantine citadels, triumphal arches & highland plateaus',
    taglineAr: 'القلاع البيزنطية، معابد سبيطلة، وسهول السباسب العليا',
    description:
      'Bordering the Dorsale mountains, Kasserine and Sidi Bouzid safeguard remarkably intact Roman forums and Byzantine forts—led by Sbeitla’s rare triple-temple Capitol and the frontier garrison city of Haïdra.',
    descriptionAr:
      'على طول سلسلة جبال الظهرية، القصرين وسيدي بوزيد يحافظو على ساحات رومانية وحصون بيزنطية فريدة على راسها معابد سبيطلة التلاتة وقلعة حيدرة.',
    governorates: ['Kasserine', 'Sidi Bouzid'],
    governoratesAr: ['القصرين', 'سيدي بوزيد'],
    center: [35.32, 9.05],
    zoom: 8,
    color: '#8F3C20',
    accentImageSlug: 'sbeitla',
  },
  {
    id: 'southwest',
    name: 'Southwestern Tunisia (Jerid)',
    nameAr: 'الجنوب الغربي (بلاد الجريد)',
    tagline: 'Mirage salt flats, mountain oases & palm-brick medinas',
    taglineAr: 'شط الجريد، واحات الجبال بتوزر، وبوابة الصحراء بدوز',
    description:
      'Gateway to the Sahara, the Jerid region unfolds across the shimmering white expanse of Chott el Jerid, Tozeur’s geometric brick architecture, the dramatic mountain oases of Chebika, Tamerza, and Midès, and the dunes around Douz.',
    descriptionAr:
      'بوابة الصحراء الكبرى: شط الجريد الملحى بالسراب، عمارة الآجر التوزري، واحات الشبيكة وتمغزة ووادي ميداس، وكثبان دوز وقصر غيلان.',
    governorates: ['Gafsa', 'Tozeur', 'Kébili'],
    governoratesAr: ['قفصة', 'توزر', 'قبلي'],
    center: [33.92, 8.45],
    zoom: 8,
    color: '#9F7835',
    accentImageSlug: 'chebika-oasis',
  },
  {
    id: 'southeast',
    name: 'Southeastern Tunisia',
    nameAr: 'الجنوب الشرقي',
    tagline: 'Djerba Island, troglodyte homes & sky-high Berber ksour',
    taglineAr: 'جزيرة جربة، ديار مطماطة الحفرية، وقصور جبال تطاوين',
    description:
      'From the UNESCO-listed island settlement of Djerba and El Ghriba Synagogue to Matmata’s subterranean courtyard houses and the fortified mountain granaries of Ksar Ouled Soltane and Chenini, the southeast is unmistakably iconic.',
    descriptionAr:
      'من جزيرة جربة المسجّلة في اليونسكو وكنيس الغريبة لين بيوت مطماطة الحفرية وقصور أولاد سلطان وشنني والدويرات في تطاوين وواحة قابس البحرية.',
    governorates: ['Gabès', 'Médenine', 'Tataouine'],
    governoratesAr: ['قابس', 'مدنين', 'تطاوين'],
    center: [33.32, 10.45],
    zoom: 8,
    color: '#D06E4B',
    accentImageSlug: 'ksar-ouled-soltane',
  },
]
