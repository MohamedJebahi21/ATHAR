export interface BlenderModelMeta {
  url: string
  label: string
  labelAr: string
  description: string
  descriptionAr: string
  cameraPos: [number, number, number]
  target: [number, number, number]
  isPrimaryDefault?: boolean
}

export const BLENDER_MODELS: Record<string, BlenderModelMeta> = {
  'zaghouan-water-temple': {
    url: '/models/zaghouan-water-temple.glb',
    label: 'Zaghouan Water Temple (Blender 3D)',
    labelAr: 'معبد المياه بزغوان (نموذج Blender 3D)',
    description:
      'Custom architectural 3D diorama modeled in Blender 5.3: semicircular portico, 11 arched statue niches, central sanctuary cella, spring basin, outflow channel, and hollow Roman aqueduct arches against Jebel Zaghouan.',
    descriptionAr:
      'نموذج ثلاثي الأبعاد مفصّل لمعبد المياه الروماني في سفح جبل زغوان: الرواق النصف دائري، الحنايا المقوّسة، قدس الأقداس، حوض العين المدرّج، وبداية الحنايا الرومانية نحو قرطاج.',
    cameraPos: [12.2, 8.8, 14.2],
    target: [0.4, 2.0, 0.2],
    isPrimaryDefault: true,
  },
  'el-jem-amphitheatre': {
    url: '/models/el-jem-amphitheatre.glb',
    label: 'El Jem Amphitheatre (Blender 3D)',
    labelAr: 'مدرّج قصر الجم الروماني (نموذج Blender 3D)',
    description:
      'Three-tier freestanding elliptical sandstone arena modeled in Blender 5.3 with hollow Roman arch bays, stepped cavea seating bowl, sunken hypogeum trenches, and the authentic partial ruin break.',
    descriptionAr:
      'المدرّج البيضاوي الكبير في الجم بثلاثة طوابق من العقود الحجرية المفرّغة، مدارج المتفرّجين، الأنفاق السفلية، والثغرة التاريخية الأصيلة في الجدار.',
    cameraPos: [14.0, 9.2, 13.8],
    target: [0, 1.8, 0],
  },
  dougga: {
    url: '/models/dougga-capitol.glb',
    label: 'Dougga Capitol Temple (Blender 3D)',
    labelAr: 'معبد الكابيتول بدقّة (نموذج Blender 3D)',
    description:
      'Custom Blender 5.3 architectural study of Thugga’s Capitolium: raised podium, frontal staircase, four Corinthian columns with return piers, entablature, pediment, forum plaza, and olive tree.',
    descriptionAr:
      'دراسة معمارية ثلاثية الأبعاد لمعبد الكابيتول في دقّة: المنصّة العالية، الدرج الأمامي، الأعمدة الكورنثية، الجبهة المثلّثة، ساحة الفوروم، والمسرح والضريح البوني.',
    cameraPos: [11.6, 7.6, 13.0],
    target: [0, 2.6, 0.2],
  },
  'great-mosque-kairouan': {
    url: '/models/kairouan-mosque.glb',
    label: 'Great Mosque of Kairouan (Blender 3D)',
    labelAr: 'الجامع الكبير بالقيروان (نموذج Blender 3D)',
    description:
      'Measured Blender 5.3 architectural model faithfully following the 9,000 m² plan: 31.5 m three-tiered minaret, marble courtyard & sundial, colonnaded porticos, Lalla Rihana Gate, Bahu & Mihrab domes, 17-bay prayer hall, and buttressed walls.',
    descriptionAr:
      'نموذج ثلاثي الأبعاد محدّث مطابق للمخطّط المعماري الحقيقي (9000 م²): الصومعة الثلاثية بعلو 31.5 م، الصحن المرمري والمزولة، الأروقة المقوّسة، باب للّا ريحانة، قبّتا البهو والمحراب، وبيت الصلاة والأسوار المدعّمة.',
    cameraPos: [-12.8, 6.8, -17.5],
    target: [0, 1.8, 0.8],
    isPrimaryDefault: true,
  },
  'ksar-ouled-soltane': {
    url: '/models/ksar-ouled-soltane.glb',
    label: 'Ksar Ouled Soltane (Blender 3D)',
    labelAr: 'قصر أولاد سلطان بتطاوين (نموذج Blender 3D)',
    description:
      'Custom Blender 5.3 diorama depicting four-story stacked barrel-vaulted Amazigh ghorfas, dark arched granary doorways, cantilevered zig-zag staircases, and courtyard palm.',
    descriptionAr:
      'تصميم ثلاثي الأبعاد لقصر أولاد سلطان بأربعة طوابق من الغرف المقبّبة، الأدراج الحجرية المعلّقة، والصحن الداخلي ونخيله.',
    cameraPos: [11.2, 7.6, 13.2],
    target: [0, 2.2, -1.2],
    isPrimaryDefault: true,
  },
  'ksar-hadada': {
    url: '/models/ksar-ouled-soltane.glb',
    label: 'Traditional Ksar Ghorfas Study (Blender 3D)',
    labelAr: 'دراسة الغرف الصحراوية بتطاوين (Blender 3D)',
    description:
      'Blender 5.3 architectural study illustrating multi-story southern Tunisian ghorfa granary construction.',
    descriptionAr: 'دراسة معمارية ثلاثية الأبعاد لبناء الغرف المتراكبة في قصور الجنوب التونسي.',
    cameraPos: [11.2, 7.6, 13.2],
    target: [0, 2.2, -1.2],
  },
  'monastir-ribat': {
    url: '/models/ribat-monastir.glb',
    label: 'Ribat of Monastir (Blender 3D)',
    labelAr: 'رباط المنستير الساحلي (نموذج Blender 3D)',
    description:
      'Custom Blender 5.3 coastal fortress model with Mediterranean rock peninsula, crenellated walls, rounded corner bastions, inner prayer dome, monumental gate, and towering Nador watchtower.',
    descriptionAr:
      'نموذج رباط المنستير على اللسان البحري المتوسطي: الأسوار المشرفّة، الأبراج الدائرية، الفناء والقبّة، وبرج الناظور العالي.',
    cameraPos: [13.5, 9.2, 14.2],
    target: [0.3, 2.6, 0.4],
  },
  'ribat-of-sousse': {
    url: '/models/ribat-sousse.glb',
    label: 'Ribat of Sousse (Blender 3D)',
    labelAr: 'رباط سوسة والمدينة العتيقة (Blender 3D)',
    description:
      'Open-landscape Blender 5.3 scene featuring Sousse’s crenellated sandstone fortress, corner bastions, cylindrical watchtower, and surrounding whitewashed medina.',
    descriptionAr:
      'مشهد مفتوح لرباط سوسة بحجارته الرملية وأبراجه وبرج المنار الأسطواني وسط ديار المدينة العتيقة البيضاء.',
    cameraPos: [15.0, 10.8, 17.5],
    target: [0, 2.0, 0],
    isPrimaryDefault: true,
  },
  'medina-of-tunis': {
    url: '/models/medina-tunis.glb',
    label: 'Medina of Tunis (Blender 3D)',
    labelAr: 'مدينة تونس العتيقة وجامع الزيتونة (Blender 3D)',
    description:
      'Open-landscape Blender 5.3 scene featuring Zitouna Mosque, its emerald-tiled minaret, Bab El Bhar gate, and surrounding whitewashed medina rooftops.',
    descriptionAr:
      'منظر ثلاثي الأبعاد لمدينة تونس العتيقة يجمع جامع الزيتونة المعمور بصومعته الخضراء وباب البحر وسط سطوح المدينة.',
    cameraPos: [0, 14.5, 22.0],
    target: [0, 1.4, -0.5],
    isPrimaryDefault: true,
  },
  'bulla-regia': {
    url: '/models/bulla-regia.glb',
    label: 'Bulla Regia Subterranean Villa (Blender 3D)',
    labelAr: 'بلّا ريجيا والمنازل تحت الأرض (نموذج Blender 3D)',
    description:
      'Open-landscape Blender 5.3 excavation cutaway showing an underground peristyle courtyard carved into the earth with the towering Memmian Baths behind it.',
    descriptionAr:
      'مقطع أثري مفتوح يبيّن الفناء الروماني والأعمدة المحفورة تحت الأرض وحمامات ميميا الشاهقة في الخلفية.',
    cameraPos: [10.0, 10.5, 16.5],
    target: [1.0, 1.8, -1.5],
  },
  'kerkouane': {
    url: '/models/kerkouane.glb',
    label: 'Kerkouane Punic Town (Blender 3D)',
    labelAr: 'كركوان البونية الساحلية (نموذج Blender 3D)',
    description:
      'Open-landscape Blender 5.3 coastal reconstruction showing double curved Punic ramparts and excavated houses with red opus signinum floors beside turquoise waves.',
    descriptionAr:
      'إعادة بناء بصرية لكركوان فوق شاطئ الوطن القبلي الأزرق بسوريها المزدوجين والديار ذات الأرضيات البونية الحمر.',
    cameraPos: [-12.0, 13.5, 19.0],
    target: [1.0, 0.4, 0],
    isPrimaryDefault: true,
  },
  'kelibia-fort': {
    url: '/models/ribat-monastir.glb',
    label: 'Coastal Citadel Study (Blender 3D)',
    labelAr: 'دراسة حصن بحري تونسي (Blender 3D)',
    description:
      'Blender 5.3 spatial study of a fortified Tunisian Mediterranean stone citadel.',
    descriptionAr: 'دراسة معمارية لحصن ساحلي تونسي حجري يطلّ على البحر الأبيض المتوسط.',
    cameraPos: [13.5, 9.2, 14.2],
    target: [0.3, 2.6, 0.4],
  },
  matmata: {
    url: '/models/matmata-troglodyte.glb',
    label: 'Matmata Troglodyte Courtyard (Blender 3D)',
    labelAr: 'بيوت مطماطة الحفرية (نموذج Blender 3D)',
    description:
      'Custom Blender 5.3 cutaway diorama showing a sunken circular pit carved through ochre desert earth, whitewashed rim, six radiating arched cave doorways, central hearth, and palm.',
    descriptionAr:
      'مجسّم مفتوح لدار حفرية في مطماطة يظهر الحفرة الدائرية، الحافة البيضاء، البيبان الستة المنحوتة في الصخر، والكانون الوسطاني.',
    cameraPos: [9.8, 12.2, 11.2],
    target: [0, 1.0, 0],
    isPrimaryDefault: true,
  },
  sbeitla: {
    url: '/models/sbeitla-capitols.glb',
    label: 'Sbeitla Tripartite Capitolium (Blender 3D)',
    labelAr: 'معابد سبيطلة الثلاثة (نموذج Blender 3D)',
    description:
      'Custom Blender 5.3 model of Sufetula’s rare triple-temple Capitol: three separate Roman temples standing side-by-side with Jupiter elevated at center.',
    descriptionAr:
      'ثلاثي معابد سفيطلة الشهير في سبيطلة: ثلاث معابد منفصلة ومربوطة ببعضها قدام ساحة الفوروم وقوس أنطونينوس.',
    cameraPos: [11.8, 7.8, 15.6],
    target: [0, 2.4, -1.0],
    isPrimaryDefault: true,
  },
  carthage: {
    url: '/models/artifact-lady-carthage.glb',
    label: 'The Lady of Carthage Mosaic (Blender 3D)',
    labelAr: 'فسيفساء سيدة قرطاج (نموذج Blender 3D)',
    description:
      'Realistic Blender 5.3 relief model mapped directly from the 6th-century CE Byzantine mosaic housed at Carthage National Museum.',
    descriptionAr:
      'مجسّم بارز دقيق ثلاثي الأبعاد لفسيفساء سيدة قرطاج (القرن السادس م) مأخوذ من اللوحة الأصلية في المتحف الوطني بقرطاج.',
    cameraPos: [0.5, 2.8, 6.0],
    target: [0, 2.3, 0],
  },
  'bardo-museum': {
    url: '/models/artifact-virgil-mosaic.glb',
    label: 'The Virgil Mosaic — Bardo Museum (Blender 3D)',
    labelAr: 'فسيفساء فرجيل — المتحف الوطني بباردو (3D)',
    description:
      'Realistic Blender 5.3 stone-tessera relief model mapped directly from the 3rd-century CE Virgil Mosaic at the Bardo National Museum.',
    descriptionAr:
      'مجسّم حجري بارز ملموس بالفسيفساء ثلاثي الأبعاد للوحة الشاعر فرجيل الأصلية في المتحف الوطني بباردو.',
    cameraPos: [0.4, 2.8, 6.8],
    target: [0, 2.3, 0],
    isPrimaryDefault: true,
  },
  'mahdia-medina': {
    url: '/models/artifact-cuirass-ksour-essef.glb',
    label: 'Cuirass of Ksour Essef — Bardo Museum (Blender 3D)',
    labelAr: 'درع قصور الساف البرونزي — المهدية (3D)',
    description:
      'Realistic Blender 5.3 sculpted gilded-bronze Punic breastplate excavated near Mahdia (Ksour Essef, 4th–3rd century BCE).',
    descriptionAr:
      'تمثيل 3D منحوت بالبرونز المذهّب لدرع قصور الساف الحقيقي المكتشف بجهة المهدية والراجع للحقبة القرطاجية.',
    cameraPos: [0.5, 2.9, 5.8],
    target: [0, 2.35, 0],
  },
  'kairouan-medina': {
    url: '/models/artifact-blue-quran.glb',
    label: 'The Blue Quran Folio — Kairouan / Raqqada (Blender 3D)',
    labelAr: 'المصحف الأزرق القيرواني — رقّادة (3D)',
    description:
      'Realistic Blender 5.3 undulating sheepskin parchment model with metallic gold Kufic calligraphy mapped from the real 9th–10th c. CE folio.',
    descriptionAr:
      'نموذج ثلاثي الأبعاد من رقّ الغزال الأزرق المموّج وخطّ كوفي مذهّب لمصحف القيروان الأزرق الأصلي.',
    cameraPos: [0.4, 3.8, 6.2],
    target: [0, 1.55, 0],
    isPrimaryDefault: true,
  },
  'byrsa-hill': {
    url: '/models/punic-artifacts.glb',
    label: 'Tunisian Museum Treasury (Blender 3D)',
    labelAr: 'قاعة كنوز المتاحف التونسية (Blender 3D)',
    description:
      'Four-pedestal Blender 5.3 gallery showcasing the Tophet Punic Stela, Virgil Mosaic, Ksour Essef Cuirass, and Blue Quran Folio.',
    descriptionAr:
      'قاعة متحفية افتراضية تعرض أربع تحف حقيقية من المتاحف التونسية: نصب توفيت، فسيفساء فرجيل، درع قصور الساف، والمصحف الأزرق.',
    cameraPos: [0.2, 3.8, 12.6],
    target: [0, 1.9, 0],
  },
  'nabeul-museum': {
    url: '/models/punic-artifacts.glb',
    label: 'Museum Heritage Artifacts (Blender 3D)',
    labelAr: 'كنوز المتاحف والأثر التونسية (Blender 3D)',
    description:
      'Blender 5.3 museum gallery displaying real photo-textured Tunisian archaeological treasures.',
    descriptionAr:
      'عرض متحفي ثلاثي الأبعاد لتحف أثرية تونسية موثّقة من فترات بونية ورومانية وإسلامية.',
    cameraPos: [0.2, 3.8, 12.6],
    target: [0, 1.9, 0],
  },
}

/** Exact projection shared with Blender's tunisia-3d-map.glb export */
const LON0 = 9.55
const LAT0 = 33.90
const SCALE = 1.65
const COS_LAT = Math.cos((LAT0 * Math.PI) / 180)

export function projectToTunisia3D([lat, lng]: [number, number]): [number, number] {
  const x = (lng - LON0) * SCALE * COS_LAT
  const z = -(lat - LAT0) * SCALE
  return [x, z]
}

export const REGION_HEIGHT_3D: Record<string, number> = {
  north: 0.42,
  northeast: 0.40,
  northwest: 0.72,
  central: 0.42,
  'central-east': 0.32,
  'central-west': 0.62,
  southwest: 0.28,
  southeast: 0.40,
}
