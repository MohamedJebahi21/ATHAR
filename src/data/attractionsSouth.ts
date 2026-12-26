import type { Attraction } from '../types/heritage'

type RawAttraction = Omit<Attraction, 'image' | 'gallery' | 'wikiUrl'>

export const ATTRACTIONS_SOUTH: RawAttraction[] = [
  {
    id: 'matmata',
    name: 'Matmata Troglodyte Houses',
    nameAr: 'بيوت مطماطة الحفرية',
    nameFr: 'Maisons troglodytes de Matmata',
    governorate: 'Gabès',
    governorateIso: 'TN-81',
    region: 'southeast',
    coordinates: [33.5444, 9.9717],
    category: 'cultural',
    civilizations: ['berber-numidian', 'modern'],
    period: 'Centuries-old vernacular architecture',
    featured: true,
    shortIntro:
      'Set in a lunar ochre landscape south of Gabès, Matmata’s traditional Amazigh communities carved entire subterranean courtyard dwellings directly into the soft sandstone earth.',
    historicalBackground:
      'Facing scorching Saharan summers and chilly desert nights, Amazigh inhabitants dug wide vertical craters into compacted clay-sandstone, then tunneled vaulted living chambers, kitchens, and granaries horizontally around the sunken patio. This bioclimatic architecture naturally stabilizes indoor temperatures year-round.',
    culturalSignificance:
      'Achieved global fame when Hotel Sidi Driss served as the iconic Lars Homestead in the original Star Wars film—while remaining an enduring symbol of indigenous Amazigh ingenuity.',
    architecturalHighlights: [
      'Circular sunken open-air courtyards reaching up to 7–10 meters deep',
      'Hand-excavated vaulted rooms decorated with traditional limewash and Amazigh symbols',
      'Sloping entrance tunnels shielding interiors from desert wind and sand',
    ],
    interestingFacts: [
      'Underground rooms naturally stay cool in 45°C summers and comfortably mild in winter.',
    ],
    threeD: {
      sourceType: 'educational-study',
      educationalScene: 'troglodyte',
      note: 'Educational 3D spatial study demonstrating how a sunken Matmata courtyard connects subterranean rooms around a central pit. Pair with the verified photograph.',
    },
    visitorInfo: {
      openingHours: 'Daytime visits (respect privacy of inhabited homes)',
      estimatedDuration: '1.5 – 2 hours',
      bestSeason: 'October to April',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'douz-sahara',
    name: 'Douz & the Sahara Desert',
    nameAr: 'دوز وبوابة الصحراء',
    nameFr: 'Douz & le Grand Erg Oriental',
    governorate: 'Kébili',
    governorateIso: 'TN-73',
    region: 'southwest',
    coordinates: [33.4667, 9.0203],
    category: 'desert',
    civilizations: ['berber-numidian', 'arab-islamic', 'modern'],
    period: 'Gateway to the Grand Erg Oriental',
    featured: true,
    shortIntro:
      'Known across North Africa as the "Gateway to the Sahara," Douz transitions abruptly from towering Deglet Nour date palm groves into the rolling golden dunes of the Grand Erg Oriental.',
    historicalBackground:
      'Historically a vital caravan crossroads linking trans-Saharan trade routes across North Africa, Douz remains home to the proud Marazig nomadic heritage. Each winter, the city hosts the celebrated International Festival of the Sahara.',
    culturalSignificance:
      'A premier destination for desert treks, traditional camel caravans, Saharan poetry, and the Sahara Museum introducing nomadic life and crafts.',
    architecturalHighlights: [
      'Sweeping ivory-gold dunes of the Grand Erg Oriental immediately south of town',
      'Historic Thursday market square and traditional palm-shaded oases',
      'Douz Museum of the Sahara documenting nomadic tents, jewelry, and weaving',
    ],
    interestingFacts: [
      'The Douz oasis surrounds the town with hundreds of thousands of prized Deglet Nour date palms.',
    ],
    threeD: {
      sourceType: 'educational-study',
      educationalScene: 'desert-oasis',
      note: 'Educational 3D spatial study depicting the dramatic edge between a Tunisian palm oasis and rolling Saharan dunes.',
    },
    visitorInfo: {
      openingHours: 'Open town & desert excursions (guided tours recommended for deep dunes)',
      estimatedDuration: 'Half day to overnight desert camp',
      bestSeason: 'October to April (International Sahara Festival usually in December)',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'chott-el-jerid',
    name: 'Chott el Jerid',
    nameAr: 'شط الجريد',
    nameFr: 'Chott el-Jérid',
    governorate: 'Tozeur',
    governorateIso: 'TN-72',
    region: 'southwest',
    coordinates: [33.7, 8.4333],
    category: 'natural',
    civilizations: ['modern'],
    period: 'Vast endorheic salt flat',
    featured: true,
    shortIntro:
      'Tunisia’s largest salt lake stretches over 5,000 square kilometers—an otherworldly horizon of crystalline salt crusts, rose-tinted brines, and shimmering desert mirages.',
    historicalBackground:
      'Lying mostly below sea level between Tozeur and Kébili, Chott el Jerid collects rare seasonal rains before intense Saharan evaporation leaves geometric salt polygons behind. Historically treacherous to cross, a raised causeway road now links the Jerid oases to Douz.',
    culturalSignificance:
      'Famous for natural crystalline mineral formations called "desert roses" (sand roses) and dramatic sunrise/sunset light reflections.',
    architecturalHighlights: [
      'Endless mirror-like salt plains shimmering pink, violet, and chalk white',
      'Elevated P16 causeway crossing straight across the salt flat',
      'Local craft stalls displaying natural gypsum desert roses',
    ],
    interestingFacts: [
      'Summer surface temperatures on the salt crust frequently exceed 50°C.',
    ],
    threeD: {
      sourceType: 'educational-study',
      educationalScene: 'canyon-saltflat',
      note: 'Educational 3D terrain study evoking the crystalline salt horizons and flanking mountain ridges of southern Tunisia.',
    },
    visitorInfo: {
      openingHours: 'Open scenic crossing 24/7 (best light at sunrise or late afternoon)',
      estimatedDuration: '45 – 90 minutes along scenic pullouts',
      bestSeason: 'October to April',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'tozeur-medina',
    name: 'Tozeur Medina (Ouled El Hadef)',
    nameAr: 'مدينة توزر العتيقة',
    nameFr: 'Médina de Tozeur',
    governorate: 'Tozeur',
    governorateIso: 'TN-72',
    region: 'southwest',
    coordinates: [33.9197, 8.1336],
    category: 'medina',
    civilizations: ['arab-islamic', 'hafsid', 'ottoman', 'modern'],
    period: '14th century CE historic quarter',
    shortIntro:
      'Famous for its unmistakable geometric brick facades patterned like woven Amazigh textiles, Tozeur’s Ouled El Hadef quarter rises beside one of the world’s largest palm oases.',
    historicalBackground:
      'Once known as Roman Thusuros, Tozeur thrived for centuries as a wealthy caravan hub trading dates and textiles across the Sahara. Local master builders invented a signature architectural language using small sun-baked yellow clay bricks arranged in raised diagonal, diamond, and chevron reliefs that cast shifting cooling shadows.',
    culturalSignificance:
      'Preserves one of North Africa’s most distinctive vernacular masonry styles alongside an ingenious oasis irrigation grid designed by mathematician Ibn Chabbat.',
    architecturalHighlights: [
      'Geometric sand-brick facades creating delicate sun-and-shadow relief patterns',
      'Vaulted covered alleys (sabats) cooling midday pedestrian walks',
      'Lush 1,000-hectare palm oasis irrigated via over 200 natural springs',
    ],
    interestingFacts: [
      'Tozeur’s distinctive protruding brickwork reduces heat gain by casting micro-shadows over the wall surface.',
    ],
    threeD: {
      sourceType: 'educational-study',
      educationalScene: 'medina-courtyard',
      note: 'Educational 3D spatial study illustrating a warm ochre courtyard layout characteristic of southern Tunisian medinas.',
    },
    visitorInfo: {
      openingHours: 'Open historic streets daily',
      estimatedDuration: 'Half day (pair with oasis calèche/walk)',
      bestSeason: 'October to April',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'chebika-oasis',
    name: 'Chebika Mountain Oasis',
    nameAr: 'واحة الشبيكة',
    nameFr: 'Oasis de Chebika',
    governorate: 'Tozeur',
    governorateIso: 'TN-72',
    region: 'southwest',
    coordinates: [34.3192, 7.935],
    category: 'desert',
    civilizations: ['roman', 'berber-numidian', 'modern'],
    period: 'Ancient Roman outpost Ad Speculum',
    featured: true,
    shortIntro:
      'Known in antiquity as the "Castle of the Sun," Chebika hides emerald pools, a sparkling mountain waterfall, and towering date palms inside a stark sun-baked canyon gorge.',
    historicalBackground:
      'Once a Roman frontier watchpost (Ad Speculum) using mirrors to signal across the desert plains, Chebika’s ruined mudbrick old village sits overlooking a dramatic fissure where crystalline mountain springs burst straight out of the golden rock.',
    culturalSignificance:
      'One of Tunisia’s most photogenic natural wonders, showcasing the astonishing contrast between arid Atlas-edge rock and thriving palm microclimates.',
    architecturalHighlights: [
      'Emerald spring-fed oasis basin and cascading rock waterfall',
      'Weathered stone and mudbrick ruins of the abandoned 1969 village',
      'Looping canyon trail climbing to a sweeping panorama toward Chott el Gharsa',
    ],
    interestingFacts: [
      'Chebika’s historic old village was abandoned after catastrophic flash floods in 1969, replaced by a modern settlement nearby.',
    ],
    visitorInfo: {
      openingHours: 'Daylight hours',
      estimatedDuration: '1 – 1.5 hours',
      bestSeason: 'October to April (wear grippy shoes for canyon steps)',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'tamerza-oasis',
    name: 'Tamerza Oasis',
    nameAr: 'واحة تمغزة',
    nameFr: 'Oasis de Tamerza',
    governorate: 'Tozeur',
    governorateIso: 'TN-72',
    region: 'southwest',
    coordinates: [34.3753, 7.9436],
    category: 'desert',
    civilizations: ['roman', 'byzantine', 'modern'],
    period: 'Tunisia’s largest mountain oasis',
    shortIntro:
      'Perched dramatically above a sweeping canyon riverbed, Tamerza charms visitors with its terraced palm gardens, cascading waterfalls, and hauntingly silent ghost village.',
    historicalBackground:
      'Ancient Roman Ad Turres guarded the mountain approaches into Tunisia’s Jerid region. Like neighboring Chebika, Tamerza’s historic hilltop village was evacuated following heavy floods in 1969, leaving atmospheric ochre walls framing the emerald canyon below.',
    culturalSignificance:
      'A cornerstone of the classic mountain-oasis circuit connecting Tozeur with Chebika and Midès.',
    architecturalHighlights: [
      'Grand Cascade waterfall flowing over ochre limestone ledges',
      'Evocative ruined stone houses and white-domed marabout shrine overlooking the gorge',
    ],
    interestingFacts: [
      'Tamerza is the largest mountain oasis in Tunisia.',
    ],
    visitorInfo: {
      openingHours: 'Daylight hours',
      estimatedDuration: '1 – 1.5 hours',
      bestSeason: 'October to April',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'mides-canyon',
    name: 'Midès Canyon',
    nameAr: 'وادي ميداس',
    nameFr: 'Canyon de Midès',
    governorate: 'Tozeur',
    governorateIso: 'TN-72',
    region: 'southwest',
    coordinates: [34.4106, 7.9219],
    category: 'natural',
    civilizations: ['modern'],
    period: 'Dramatic desert gorge',
    shortIntro:
      'Just kilometers from the Algerian border, Midès opens into a dizzying multi-layered canyon where sheer stratified cliffs drop straight down into ribbons of bright green palms.',
    historicalBackground:
      'Carved by millennia of rare torrential flash floods slicing through sedimentary rock, the gorge forms a natural fortress that protected generations of oasis dwellers—and later lent its unforgettable topography to international cinema.',
    culturalSignificance:
      'Widely celebrated by photographers as the most dramatic geological canyon in Tunisia.',
    architecturalHighlights: [
      'Vertiginous sandstone cliff overlooks revealing stratified desert rock',
      'Ruined defensive old village balanced directly on the canyon rim',
    ],
    interestingFacts: [
      'Local fossilized ammonites and ancient marine shells can still be spotted in rock strata across the region.',
    ],
    visitorInfo: {
      openingHours: 'Daylight hours',
      estimatedDuration: '45 – 60 minutes',
      bestSeason: 'October to April',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'ksar-ouled-soltane',
    name: 'Ksar Ouled Soltane',
    nameAr: 'قصر أولاد سلطان',
    nameFr: 'Ksar Ouled Soltane',
    governorate: 'Tataouine',
    governorateIso: 'TN-83',
    region: 'southeast',
    coordinates: [32.7886, 10.5144],
    category: 'cultural',
    civilizations: ['berber-numidian', 'ottoman', 'modern'],
    period: '15th – 19th century CE',
    featured: true,
    shortIntro:
      'One of southern Tunisia’s most breathtaking Amazigh architectural marvels: a fortified courtyard packed with honey-toned vaulted granaries (ghorfas) stacked up to four stories high.',
    historicalBackground:
      'Built by local Amazigh tribes as a communal fortified storehouse protecting grain, olive oil, and dates during uncertain times, Ksar Ouled Soltane expanded across two linked courtyards between the 15th and 19th centuries. Narrow cantilevered stone staircases climb dizzyingly up its curved clay walls.',
    culturalSignificance:
      'Widely considered the best-preserved and highest surviving ksar in Tunisia—and a world-famous monument of North African desert vernacular architecture.',
    architecturalHighlights: [
      'Roughly 400 vaulted storage cells (ghorfas) rising up to four stories',
      'Sculptural exterior stone stairways projecting organically from golden plaster walls',
      'Twin fortified courtyards entered through narrow single portals',
    ],
    interestingFacts: [
      'Each thick-walled vaulted ghorfa naturally kept stored grain cool and dry for years.',
    ],
    threeD: {
      sourceType: 'educational-study',
      educationalScene: 'ksar-granary',
      note: 'Educational 3D spatial study illustrating the stacked vaulted ghorfas and courtyard layout of a southern Tunisian ksar.',
    },
    visitorInfo: {
      openingHours: 'Daylight hours (free or small local donation)',
      estimatedDuration: '1 – 1.5 hours',
      bestSeason: 'October to April (late afternoon golden light)',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'ksar-hadada',
    name: 'Ksar Hadada',
    nameAr: 'قصر حدادة',
    nameFr: 'Ksar Hadada',
    governorate: 'Tataouine',
    governorateIso: 'TN-83',
    region: 'southeast',
    coordinates: [33.1003, 10.3125],
    category: 'cultural',
    civilizations: ['berber-numidian', 'ottoman', 'modern'],
    period: '19th century CE ksar',
    shortIntro:
      'Nestled among rocky hills near Ghomrassen, Ksar Hadada’s maze of tightly clustered barrel-vaulted ghorfas preserves one of the Tataouine region’s most atmospheric fortified granaries.',
    historicalBackground:
      'Constructed to safeguard the harvest of semi-nomadic Amazigh clans, Ksar Hadada was later partially adapted as a rustic guesthouse—retaining its iconic ochre arches and narrow shaded passageways.',
    culturalSignificance:
      'Recognizable worldwide from its appearance in film, while embodying centuries of communal Saharan resilience and cooperation.',
    architecturalHighlights: [
      'Tightly interlocked honey-clay vaulted ghorfas arranged around narrow courtyards',
      'Low arched doorways engineered to regulate temperature and security',
    ],
    interestingFacts: [
      'The word "ksar" (plural: ksour) refers to these fortified communal granaries across southern Tunisia and the Maghreb.',
    ],
    visitorInfo: {
      openingHours: 'Daylight hours',
      estimatedDuration: '45 – 60 minutes',
      bestSeason: 'October to April',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'chenini',
    name: 'Chenini Berber Village',
    nameAr: 'شنني',
    nameFr: 'Chenini',
    governorate: 'Tataouine',
    governorateIso: 'TN-83',
    region: 'southeast',
    coordinates: [32.9114, 10.2617],
    category: 'cultural',
    civilizations: ['berber-numidian', 'arab-islamic', 'modern'],
    period: 'c. 12th century CE hilltop village',
    featured: true,
    shortIntro:
      'So seamlessly blended into a knife-edge mountain ridge that it nearly vanishes from afar, Chenini is one of southern Tunisia’s oldest living Amazigh hilltop villages.',
    historicalBackground:
      'Perched atop a rocky crest roughly 500 meters high to defend against raids, Chenini’s traditional dwellings pair stone-built front facades with vaulted caves carved horizontally into the cliffside. Its gleaming white Mosque of the Seven Sleepers anchors a timeless valley silhouette.',
    culturalSignificance:
      'One of the last communities in mainland southern Tunisia where the indigenous Amazigh (Chelha) language continues to be spoken alongside Tunisian Arabic.',
    architecturalHighlights: [
      'Dramatic whitewashed Mosque of the Seven Sleepers nestled on the saddle pass',
      'Multi-tiered cave dwellings camouflaged directly into ochre cliff bands',
      'Ancient hillside olive presses and terraced stone footpaths',
    ],
    interestingFacts: [
      'Local legend honors the Seven Sleepers of Ephesus inside Chenini’s peaceful white-domed mosque.',
    ],
    visitorInfo: {
      openingHours: 'Daylight hours (local guides available at village base)',
      estimatedDuration: '1.5 – 2 hours',
      bestSeason: 'October to April',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'douiret',
    name: 'Douiret',
    nameAr: 'الدويرات',
    nameFr: 'Douiret',
    governorate: 'Tataouine',
    governorateIso: 'TN-83',
    region: 'southeast',
    coordinates: [32.8717, 10.2903],
    category: 'cultural',
    civilizations: ['berber-numidian', 'modern'],
    period: 'Historic hilltop Amazigh village',
    shortIntro:
      'Quietly stretching along a dramatic mountain ridge near Chenini, Douiret’s serene abandoned stone quarters, subterranean mosque, and sweeping desert panoramas feel untouched by time.',
    historicalBackground:
      'Historically a flourishing caravan stop and cultural rival to Chenini, Douiret housed thousands of residents in stacked cave homes carved along a winding cliffside lane. As modern housing moved into the valley below, the hilltop village remained preserved as an extraordinary open-air heritage landscape.',
    culturalSignificance:
      'Offers an unusually peaceful and contemplative glimpse into southern Tunisia’s Amazigh cliff architecture.',
    architecturalHighlights: [
      'Whitewashed hillside mosque contrasting dramatically against raw ochre cliffs',
      'Ruined defensive citadel (Kalaa) crowning the highest ridge peak',
      'Restored traditional troglodyte guesthouses offering authentic local cuisine',
    ],
    interestingFacts: [
      'Over 400 rock-cut dwellings follow the natural contours of Douiret’s rocky hillside.',
    ],
    visitorInfo: {
      openingHours: 'Daylight hours',
      estimatedDuration: '1 – 1.5 hours',
      bestSeason: 'October to April',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'tataouine',
    name: 'Tataouine & Southern Ksour Gateway',
    nameAr: 'تطاوين',
    nameFr: 'Tataouine',
    governorate: 'Tataouine',
    governorateIso: 'TN-83',
    region: 'southeast',
    coordinates: [32.9297, 10.4518],
    category: 'cultural',
    civilizations: ['berber-numidian', 'modern'],
    period: 'Crossroads of the ksour',
    shortIntro:
      'Gateway to southern Tunisia’s dramatic world of Amazigh mountain villages, fortified ksour, and golden sesame-honey pastries known as gazelle horns.',
    historicalBackground:
      'Named from Amazigh roots meaning "eyes" or "springs," Tataouine anchors Tunisia’s largest governorate by land area. Its lively twice-weekly souk brings together hill villagers, artisans, and desert travelers from across the Dahar plateau.',
    culturalSignificance:
      'Its name famously inspired George Lucas’s desert planet Tatooine—yet the real region’s deepest fascination lies in its living Amazigh heritage and geological dinosaur fossil sites.',
    architecturalHighlights: [
      'Bustling market squares surrounded by red-ochre Dahar ridges',
      'Museum of the Memory of the Earth displaying regional dinosaur fossils',
    ],
    interestingFacts: [
      'Tataouine’s traditional pastry, Cornes de Gazelle (filled with honey, almonds, and sesame), is prized nationwide.',
    ],
    visitorInfo: {
      openingHours: 'Open city (Monday & Thursday lively market days)',
      estimatedDuration: 'Base for 1–2 days exploring surrounding ksour',
      bestSeason: 'October to April',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'djerba-island',
    name: 'Djerba Island',
    nameAr: 'جزيرة جربة',
    nameFr: 'Île de Djerba',
    governorate: 'Médenine',
    governorateIso: 'TN-82',
    region: 'southeast',
    coordinates: [33.8076, 10.8451],
    category: 'cultural',
    civilizations: ['phoenician', 'carthaginian', 'roman', 'arab-islamic', 'ottoman', 'modern'],
    period: 'UNESCO Cultural Landscape (2023)',
    isUnesco: true,
    unescoYear: 2023,
    unescoTitle: 'Djerba: Testimony to a Settlement Pattern in an Island Territory',
    featured: true,
    shortIntro:
      'Inscribed on the UNESCO World Heritage List in 2023, Djerba is a sun-drenched Mediterranean island shaped by millennia of peaceful coexistence, whitewashed fortress-mosques, and palm-dotted menzels.',
    historicalBackground:
      'Immortalized in antiquity as Homer’s "Island of the Lotus-Eaters," Djerba developed a unique non-urban settlement pattern: dispersed family compounds (menzels) paired with underground rainwater cisterns, olive groves, and coastal defensive mosques serving Muslim, Jewish, and Amazigh communities together.',
    culturalSignificance:
      'UNESCO honored Djerba in 2023 specifically for its ingenious territorial organization and remarkable heritage of interfaith harmony.',
    architecturalHighlights: [
      'Whitewashed Ibadite mosques with low rounded domes and buttressed walls (e.g., Fadhloun)',
      'Traditional menzel homesteads integrating living spaces, weaving workshops, and cisterns',
      'Open-air street murals of Djerbahood inside historic Erriadh village',
    ],
    interestingFacts: [
      'Djerba is connected to mainland Tunisia by a 7-kilometer Roman-origin causeway (El Kantara) and regular ferries.',
    ],
    visitorInfo: {
      openingHours: 'Accessible year-round by bridge, ferry, or Djerba-Zarzis Airport',
      estimatedDuration: '2 – 3 days recommended',
      bestSeason: 'March to June & September to November',
      isEstimated: true,
    },
    sources: ['UNESCO World Heritage Centre (Site #1640)', 'Wikipedia'],
  },
  {
    id: 'el-ghriba-synagogue',
    name: 'El Ghriba Synagogue',
    nameAr: 'كنيس الغريبة',
    nameFr: 'Synagogue de la Ghriba',
    governorate: 'Médenine',
    governorateIso: 'TN-82',
    region: 'southeast',
    coordinates: [33.8139, 10.8594],
    category: 'religious',
    civilizations: ['phoenician', 'roman', 'fatimid', 'ottoman', 'modern'],
    period: 'Traditional ancient origins · Current hall 19th–20th c.',
    isUnesco: true,
    unescoYear: 2023,
    shortIntro:
      'Located inside the peaceful village of Erriadh on Djerba, El Ghriba is the oldest continuously active synagogue in Africa and a powerful symbol of Tunisia’s multicultural heritage.',
    historicalBackground:
      'Local tradition traces Djerba’s Jewish community back to 586 BCE following the destruction of Solomon’s Temple in Jerusalem. While the current whitewashed sanctuary with dazzling blue interior tiles dates largely to the late 19th and early 20th centuries, it anchors a pilgrimage tradition drawing visitors from around the globe during Lag BaOmer.',
    culturalSignificance:
      'Part of Djerba’s 2023 UNESCO inscription recognizing centuries of shared island coexistence between Muslim and Jewish neighbors.',
    architecturalHighlights: [
      'Luminous blue-painted wooden columns and hand-painted ceramic tile walls',
      'Ornate arcaded sanctuary housing antique Torah scrolls',
      'Whitewashed courtyard echoing southern Tunisian vernacular minimalism',
    ],
    interestingFacts: [
      'The word "Ghriba" means "marvelous" or "stranger" in Arabic, referencing an ancient founding legend.',
    ],
    visitorInfo: {
      openingHours: 'Daytime hours (closed Saturdays/Jewish holidays; carry ID for standard security check)',
      estimatedDuration: '45 minutes',
      bestSeason: 'Year-round (modest dress requested)',
      isEstimated: true,
    },
    sources: ['UNESCO World Heritage Centre', 'Wikipedia'],
  },
  {
    id: 'houmt-souk',
    name: 'Houmt Souk',
    nameAr: 'حومة السوق',
    nameFr: 'Houmt Souk',
    governorate: 'Médenine',
    governorateIso: 'TN-82',
    region: 'southeast',
    coordinates: [33.8758, 10.8575],
    category: 'medina',
    civilizations: ['aghlabid', 'hafsid', 'ottoman', 'modern'],
    period: 'Historic island capital',
    shortIntro:
      'Djerba’s vibrant harbor capital weaves whitewashed fondouks (caravanserais), silver jewelry markets, sponge-fishing docks, and the sea-facing Borj El Kebir fortress together.',
    historicalBackground:
      'Literally meaning "Market Quarter," Houmt Souk grew into Djerba’s commercial heart linking Saharan caravans with Mediterranean shipping. Its 15th-century Borj El Kebir citadel stands right beside the bustling harbor.',
    culturalSignificance:
      'Famous for finely crafted traditional Djerbian silver filigree jewelry, vibrant fish auctions, and restored historic inns.',
    architecturalHighlights: [
      'Borj El Kebir (Borj Ghazi Mustapha): sturdy stone fortress overlooking the harbor',
      'Vaulted whitewashed fondouks converted into cafés and boutique courtyards',
      'Covered alleyways lined with weavers, potters, and spice stalls',
    ],
    interestingFacts: [
      'Try catching the morning fish market where catch is famously sold by theatrical live auction.',
    ],
    visitorInfo: {
      openingHours: 'Open daily (Monday & Thursday lively market days)',
      estimatedDuration: '2 – 3 hours',
      bestSeason: 'Year-round',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'guellala-museum',
    name: 'Guellala Heritage Museum',
    nameAr: 'متحف قلالة للتراث',
    nameFr: 'Musée de Guellala',
    governorate: 'Médenine',
    governorateIso: 'TN-82',
    region: 'southeast',
    coordinates: [33.7267, 10.8614],
    category: 'museum',
    civilizations: ['berber-numidian', 'roman', 'arab-islamic', 'modern'],
    period: 'Opened 2001 · Potters’ hill',
    shortIntro:
      'Crowning the highest hill of Djerba inside a sprawling whitewashed traditional complex, Guellala’s museum brings island folklore, weddings, pottery, and olive-oil traditions vividly to life.',
    historicalBackground:
      'Guellala has been celebrated for millennia as Djerba’s pottery village, where clay excavated from subterranean shafts is thrown on foot-powered wheels and fired in domed brick kilns. The hilltop museum preserves authentic scenes of Djerbian daily heritage.',
    culturalSignificance:
      'Offers international visitors an accessible, richly staged introduction to Tunisia’s island customs, music, dress, and artisanal mastery.',
    architecturalHighlights: [
      'Multi-courtyard whitewashed complex echoing a traditional menzel estate',
      'Sweeping terrace panorama across the southern Gulf of Bou Ghrara',
      'Working village pottery workshops lining the roads below the museum',
    ],
    interestingFacts: [
      'Guellala clay amphorae have been traded across the Mediterranean since Punic and Roman times.',
    ],
    visitorInfo: {
      openingHours: '09:30 – 18:00 (verify seasonal hours)',
      estimatedDuration: '1.5 hours',
      bestSeason: 'Year-round',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'zarzis',
    name: 'Zarzis',
    nameAr: 'جرجيس',
    nameFr: 'Zarzis',
    governorate: 'Médenine',
    governorateIso: 'TN-82',
    region: 'southeast',
    coordinates: [33.5042, 11.1122],
    category: 'natural',
    civilizations: ['phoenician', 'roman', 'modern'],
    period: 'Ancient Gergis · Coastal oasis town',
    shortIntro:
      'Facing Djerba across southern Tunisia’s sunlit Gulf of Bou Ghrara, Zarzis blends silver olive groves stretching to the shore with long golden beaches and ancient coastal ruins.',
    historicalBackground:
      'Anchored near the ancient Punic-Roman settlement of Gergis, Zarzis flourished on maritime fishing, sponge harvesting, and centuries-old dryland olive cultivation nourished by coastal humidity.',
    culturalSignificance:
      'An unhurried gateway connecting southern Tunisia’s beach coast directly to the fortified ksour of Tataouine and ancient Gightis.',
    architecturalHighlights: [
      'Small Zarzis Museum housed in a former colonial-era church',
      'Traditional coastal fishing harbor and sunlit palm-lined promenade',
    ],
    interestingFacts: [
      'The Zarzis peninsula holds millions of olive trees thriving remarkably close to the Sahara.',
    ],
    visitorInfo: {
      openingHours: 'Open coastal town',
      estimatedDuration: 'Half day to multi-day coastal stay',
      bestSeason: 'April to November',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'gightis',
    name: 'Gightis Archaeological Site (Gigthis)',
    nameAr: 'جكتيس الأثرية',
    nameFr: 'Site archéologique de Gigthis',
    governorate: 'Médenine',
    governorateIso: 'TN-82',
    region: 'southeast',
    coordinates: [33.5289, 10.6744],
    category: 'archaeological',
    civilizations: ['carthaginian', 'roman'],
    period: '5th century BCE – 4th century CE',
    shortIntro:
      'Overlooking the mirror-calm turquoise waters of the Gulf of Bou Ghrara opposite Djerba, peaceful Gigthis reveals a coastal Roman forum, marble columns, and seaside temples.',
    historicalBackground:
      'Originally a Punic trading port tied to Carthage and Djerba, Gigthis prospered under Emperor Antoninus Pius as a free Roman city exporting purple dye, olive oil, and caravan goods arriving from the Sahara.',
    culturalSignificance:
      'One of southern Tunisia’s most evocative seaside archaeological parks—virtually untouched by crowds.',
    architecturalHighlights: [
      'Coastal Forum flanked by white marble columns framing the sea horizon',
      'Temple of Serapis and elevated Capitolium sanctuary',
      'Excavated Roman baths and merchant warehouses facing the lagoon',
    ],
    interestingFacts: [
      'Gightis sits directly across the calm gulf from Guellala on southern Djerba.',
    ],
    visitorInfo: {
      openingHours: '08:30 – 17:30',
      estimatedDuration: '1 – 1.5 hours',
      bestSeason: 'October to May',
      isEstimated: true,
    },
    sources: ['Wikipedia', 'INP Tunisia'],
  },
  {
    id: 'chott-el-fejaj',
    name: 'Chott el Fejaj',
    nameAr: 'شط الفجاج',
    nameFr: 'Chott el-Fejadj',
    governorate: 'Kébili',
    governorateIso: 'TN-73',
    region: 'southwest',
    coordinates: [33.9167, 9.25],
    category: 'natural',
    civilizations: ['modern'],
    period: 'Eastern salt-flat corridor',
    shortIntro:
      'Extending eastward from Chott el Jerid toward Gabès, this narrow windswept salt depression forms an eerie ribbon of bright mineral flats sandwiched between rugged southern ridges.',
    historicalBackground:
      'Geologically part of the same ancient basin as Chott el Jerid, Chott el Fejaj stretches roughly 100 kilometers east toward the Mediterranean gulf, flanked by small oasis hamlets and hot mineral springs.',
    culturalSignificance:
      'An evocative geological corridor demonstrating how close the Saharan salt depressions come to the Mediterranean coast.',
    architecturalHighlights: [
      'Glaring chalk-white mineral horizons mirroring the shifting sky',
      'Dramatic framing by the Jebel Tebaga desert escarpment',
    ],
    interestingFacts: [
      'Together with Chott el Jerid and Chott el Gharsa, it forms North Africa’s grandest chain of inland salt flats.',
    ],
    visitorInfo: {
      openingHours: 'Open scenic landscape along regional roads',
      estimatedDuration: '30 – 45 minutes',
      bestSeason: 'October to April',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'gafsa-roman-pools',
    name: 'Gafsa Roman Pools (Capsa)',
    nameAr: 'أحواض قفصة الرومانية',
    nameFr: 'Piscines romaines de Gafsa',
    governorate: 'Gafsa',
    governorateIso: 'TN-71',
    region: 'southwest',
    coordinates: [34.4167, 8.7867],
    category: 'archaeological',
    civilizations: ['berber-numidian', 'roman', 'arab-islamic'],
    period: '2nd century CE · Ancient Capsa',
    shortIntro:
      'In the historic oasis city of Gafsa, monumental square stone basins built by the Romans still fill with warm natural spring water right inside the bustling old town.',
    historicalBackground:
      'Ancient Capsa gave its name to the prehistoric Capsian culture—one of North Africa’s most significant Stone Age traditions. Rebuilt in cut limestone by the Romans to capture the oasis’s warm thermal springs, the twin deep pools served generations of citizens, soldiers, and travelers.',
    culturalSignificance:
      'A living monument where antiquity meets daily neighborhood life beneath palm trees and historic stone walls.',
    architecturalHighlights: [
      'Two deep rectangular ashlar-stone thermal pools plunging nearly 5 meters',
      'Subterranean Roman spring arches feeding the basin continuously',
      'Nearby historic Kasbah fortress and palm-filled oasis gardens',
    ],
    interestingFacts: [
      'The prehistoric "Capsian" culture (c. 8000–2700 BCE) across the Maghreb was named directly after Gafsa.',
    ],
    visitorInfo: {
      openingHours: 'Open public square view daily',
      estimatedDuration: '45 minutes',
      bestSeason: 'October to April',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'gabes-oasis',
    name: 'Gabès Maritime Oasis (Chenini Gabès)',
    nameAr: 'واحة قابس البحرية',
    nameFr: 'Oasis maritime de Gabès',
    governorate: 'Gabès',
    governorateIso: 'TN-81',
    region: 'southeast',
    coordinates: [33.8815, 10.0982],
    category: 'desert',
    civilizations: ['phoenician', 'roman', 'arab-islamic', 'modern'],
    period: 'Rare coastal three-tier oasis',
    shortIntro:
      'One of the world’s rare coastal oases where 300,000 date palms, fruit orchards, and henna fields grow literally yards from the Mediterranean shoreline.',
    historicalBackground:
      'Known in antiquity as Tacape, Gabès amazed Pliny the Elder with its exuberant three-story agriculture: towering date palms shading pomegranate, fig, and olive trees, which in turn shelter vegetables, spices, and lush henna crops below.',
    culturalSignificance:
      'Celebrated nationwide for fragrant souk spices (Souk Jara), traditional henna, and handwoven palm-leaf basketry.',
    architecturalHighlights: [
      'Lush shaded dirt lanes winding between dense palm and pomegranate gardens',
      'Bustling Souk Jara spice and traditional basketry market',
    ],
    interestingFacts: [
      'Pliny the Elder marveled that crops in Gabès flourished beneath "the shade of the palm, olive, fig, pomegranate, and vine."',
    ],
    visitorInfo: {
      openingHours: 'Open oasis lanes & Souk Jara daily',
      estimatedDuration: '2 – 3 hours',
      bestSeason: 'October to April',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'ksar-ghilane',
    name: 'Ksar Ghilane',
    nameAr: 'قصر غيلان',
    nameFr: 'Ksar Ghilane',
    governorate: 'Kébili',
    governorateIso: 'TN-73',
    region: 'southwest',
    coordinates: [32.9875, 9.6353],
    category: 'desert',
    civilizations: ['roman', 'modern'],
    period: 'Roman Limes Tripolitanus · Desert oasis',
    shortIntro:
      'A surreal emerald oasis crowned by a warm natural thermal spring right in the sweeping red-gold dunes of the Sahara—guarded by the ruins of an ancient Roman desert fort.',
    historicalBackground:
      'Standing at the farthest edge of the Roman frontier system (the Limes Tripolitanus), the fort of Tisavar—just east of the palm oasis—helped garrison troops control caravan paths across the Grand Erg Oriental nearly 1,900 years ago.',
    culturalSignificance:
      'A quintessential Tunisian Saharan adventure combining warm open-air mineral bathing, sweeping desert dunes, and authentic Roman frontier history.',
    architecturalHighlights: [
      'Natural warm artesian spring pool fringed by rustling date palms',
      'Ruined Roman desert fort of Tisavar rising dramatically from the sand',
    ],
    interestingFacts: [
      'Natural geothermal water keeps the oasis spring comfortably warm even on crisp desert winter mornings.',
    ],
    visitorInfo: {
      openingHours: 'Open oasis & camp desert access',
      estimatedDuration: 'Half day to overnight camp',
      bestSeason: 'October to April',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
  {
    id: 'nefta-corbeille',
    name: 'Nefta & La Corbeille Oasis',
    nameAr: 'نفطة (سلة النخيل)',
    nameFr: 'Nefta & La Corbeille',
    governorate: 'Tozeur',
    governorateIso: 'TN-72',
    region: 'southwest',
    coordinates: [33.8731, 7.8778],
    category: 'desert',
    civilizations: ['arab-islamic', 'hafsid', 'modern'],
    period: 'Historic Sufi oasis town',
    shortIntro:
      'Overlooking a dramatic bowl-shaped basin brimming with date palms—La Corbeille—Nefta is celebrated for its whitewashed Sufi domes, brick alleys, and serene spiritual atmosphere.',
    historicalBackground:
      'Known historically as a center of Sufi mysticism and Islamic scholarship in southwestern Tunisia, Nefta clings to the edge of the vast Chott el Jerid salt flat, fed by natural springs that shaped its famous amphitheatre-like palm hollow.',
    culturalSignificance:
      'A quieter, deeply poetic neighbor to Tozeur boasting over two dozen historic domed zaouias and panoramic desert sunsets.',
    architecturalHighlights: [
      'La Corbeille: dramatic sunken crescent bowl overflowing with dense date palms',
      'Warm sand-brick historic alleys reminiscent of Tozeur',
      'Dozens of serene whitewashed Sufi domes crowning the cliff rim',
    ],
    interestingFacts: [
      'Nefta has historically been referred to by local scholars as "the Kufa of the Maghreb" for its spiritual heritage.',
    ],
    visitorInfo: {
      openingHours: 'Open scenic viewpoint & town daily',
      estimatedDuration: '2 hours',
      bestSeason: 'October to April',
      isEstimated: true,
    },
    sources: ['Wikipedia'],
  },
]
