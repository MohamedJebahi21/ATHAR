export interface RealArtifact {
  id: string
  name: string
  nameAr: string
  period: string
  periodAr: string
  civilization: string
  civilizationAr: string
  material: string
  materialAr: string
  dimensions: string
  dimensionsAr: string
  foundAt: string
  foundAtAr: string
  foundAtId: string
  museum: string
  museumAr: string
  museumSiteId?: string
  photo: string
  summary: string
  summaryAr: string
  historicalDetails: string
  historicalDetailsAr: string
  blenderGlb?: string
  blenderCameraPos?: [number, number, number]
  blenderTarget?: [number, number, number]
  sketchfabUid?: string
  sketchfabAuthor?: string
  sketchfabLicense?: string
  sourceCredit: string
  sourceCreditAr: string
}

export const REAL_ARTIFACTS: RealArtifact[] = [
  {
    id: 'kairouan-3d-plan',
    name: 'Measured 3D Architectural Plan of the Great Mosque of Kairouan',
    nameAr: 'المخطّط المعماري الثلاثي الأبعاد لجامع عقبة بن نافع',
    period: '670 CE · 9th c. CE (measured isometric survey)',
    periodAr: 'سنة 670 م · القرن 9 م (مخطّط معماري موثّق)',
    civilization: 'Aghlabid & Early Islamic Ifriqiya',
    civilizationAr: 'العهد الأغلبي وبدايات الإسلام في إفريقية',
    material: 'Ochre sandstone, lime mortar, marble columns & ribbed masonry cupolas',
    materialAr: 'حجر رملي ذهبي، جير، أعمدة رخامية وقباب مضلّعة',
    dimensions: '125.20 × 72.70 m (N–W) · 127.60 × 78.00 m (S–E) · 9,000 m² · Minaret 31.50 m',
    dimensionsAr: 'الطول 125.20 – 127.60 م · العرض 72.70 – 78.00 م · المساحة 9000 م² · علو الصومعة 31.50 م',
    foundAt: 'Great Mosque of Kairouan (Medina of Kairouan)',
    foundAtAr: 'الجامع الكبير بالقيروان (مدينة القيروان العتيقة)',
    foundAtId: 'great-mosque-kairouan',
    museum: 'UNESCO Monument in situ · Kairouan Architectural Archive',
    museumAr: 'معلم يونسكو في مكانه · الأرشيف المعماري بالقيروان',
    museumSiteId: 'great-mosque-kairouan',
    photo: '/artifacts/kairouan-3d-plan.png',
    summary:
      'Detailed 3D axonometric survey mapping the trapezoid enclosure of the Great Mosque of Kairouan (9,000 m²), including the 31.50 m minaret, marble courtyard, Southern Portico dome, central nave, Mihrab cupola, Lalla Rihana Gate, and Maqsura entrance.',
    summaryAr:
      'مخطّط معماري ثلاثي الأبعاد يوضّح المساحة الجملية للجامع الكبير بالقيروان (9000 م²) بالقياسات الدقيقة: الصومعة بعلو 31.50 م، الصحن المرمري، الرواق القبلي، البلاط المركزي، قبّة المحراب، باب للّا ريحانة وباب المقصورة.',
    historicalDetails:
      'The Great Mosque’s fortified perimeter expands gently southward from 72.70 m to 78.00 m across 125.20–127.60 m long buttressed walls. The raised axial central nave cuts perpendicularly into the transverse qibla bay, uniting early Umayyad/Aghlabid hypostyle layout with iconic stone fortification.',
    historicalDetailsAr:
      'يبرز الرسم المعماري التصميم المخصّص للجامع: سور خارجي مدعّم بأكتاف حجرية ضخمة، يتوسّط شمالو الصومعة المربّعة ذات الطوابق الثلاثة، ويقابلها جنوباً صحن كبير ومصلّى تعلوه قبّتا البهو والمحراب مترابطتين بالبلاط المركزي وبلاطة القبلة.',
    blenderGlb: '/models/kairouan-mosque.glb',
    blenderCameraPos: [-12.8, 6.8, -17.5],
    blenderTarget: [0, 1.8, 0.8],
    sourceCredit: 'Architectural 3D Survey · Kairouan Heritage Archive',
    sourceCreditAr: 'مسح معماري ثلاثي الأبعاد · أرشيف التراث بالقيروان',
  },
  {
    id: 'kairouan-golden-vista',
    name: 'Panoramic Architectural Vista of the Great Mosque of Kairouan',
    nameAr: 'المنظور التاريخي لجامع القيروان الكبير (الأسوار والقباب)',
    period: '9th century Aghlabid monumental elevation',
    periodAr: 'القرن 9 م · الواجهة الأغلبية التاريخية',
    civilization: 'Aghlabid Dynasty (Kairouan)',
    civilizationAr: 'الدولة الأغلبية بالقيروان',
    material: 'Golden-ochre limestone ashlar & kiln-fired brick vaults',
    materialAr: 'حجر رملي قيرواني، آجر تقليدي وقباب مضلّعة',
    dimensions: 'Monumental complex rising 31.50 m at its three-tiered minaret',
    dimensionsAr: 'صرح متكامل يعلوه منار بـ31.50 م وسط مدينة القيروان العتيقة',
    foundAt: 'Great Mosque of Kairouan, Kairouan Governorate',
    foundAtAr: 'الجامع الكبير بولاية القيروان',
    foundAtId: 'great-mosque-kairouan',
    museum: 'Great Mosque of Kairouan (UNESCO Heritage Landmark)',
    museumAr: 'جامع عقبة بن نافع (تراث عالمي لليونسكو)',
    museumSiteId: 'great-mosque-kairouan',
    photo: '/artifacts/kairouan-golden-view.jpg',
    summary:
      'Golden-hour architectural reconstruction showing the imposing buttressed walls, three-tiered minaret, colonnaded courtyard galleries, monumental domed side gate pavilion, and flanking domes of Kairouan above surrounding medina rooftops.',
    summaryAr:
      'منظور تاريخي شامل يبيّن هيبة جامع القيروان بأسواره المدعّمة، صومعتو المربّعة ذات الثلاثة طوابق، أروقة الصحن المقوّسة، باب للّا ريحانة وقبّته المضلّعة، وقبّتي البهو والمحراب في انسجام مع سطوح المدينة العتيقة.',
    historicalDetails:
      'Rebuilt decisively by Aghlabid emir Ziyadat Allah I in 836 CE, the mosque served simultaneously as house of worship, center of Maliki scholarship, and civic anchor surrounded by low limewashed Kairouan neighborhoods.',
    historicalDetailsAr:
      'عاود الأمير الأغلبي زيادة الله الأول بناء الجامع سنة 836 م بالحجر الصلب ليبقى قلعة روحية وعلمية تطلّ على سطوح القيروان العتيقة منذ أكثر من ألف عام.',
    blenderGlb: '/models/kairouan-mosque.glb',
    blenderCameraPos: [-12.8, 6.8, -17.5],
    blenderTarget: [0, 1.8, 0.8],
    sourceCredit: 'Great Mosque of Kairouan Visual Heritage Study',
    sourceCreditAr: 'دراسة بصرية موثّقة · جامع القيروان الكبير',
  },
  {
    id: 'kairouan-mihrab-minbar',
    name: 'Carved Marble Mihrab & 9th-Century Teakwood Minbar',
    nameAr: 'محراب جامع القيروان ومنبر خشب الساج (القرن 9 م)',
    period: '862 – 863 CE (Aghlabid golden age)',
    periodAr: '862 – 863 م (العصر الذهبي الأغلبي)',
    civilization: 'Aghlabid Ifriqiya',
    civilizationAr: 'الحضارة الأغلبية بإفريقية',
    material: 'Openwork pierced marble panels, gilded dome conch & carved Baghdad teakwood',
    materialAr: 'ألواح رخام مخرّم ومنحوت ومنبر من خشب الساج المستورد',
    dimensions: 'Oldest surviving wooden minbar anywhere in the Islamic world (~300 carved panels)',
    dimensionsAr: 'أقدم منبر خشبي باقي في العالم الإسلامي (حوالي 300 لوحة منحوتة)',
    foundAt: 'Prayer Hall Qibla Wall, Great Mosque of Kairouan',
    foundAtAr: 'جدار القبلة داخل بيت الصلاة، جامع القيروان الكبير',
    foundAtId: 'great-mosque-kairouan',
    museum: 'Great Mosque of Kairouan (preserved in situ)',
    museumAr: 'جامع القيروان الكبير (محفوظ في بلاصتو الأصلية)',
    museumSiteId: 'great-mosque-kairouan',
    photo: '/artifacts/kairouan-mihrab.jpg',
    summary:
      'The marble-pierced Mihrab niche and sculptural teakwood Minbar stand side-by-side along Kairouan’s qibla wall, preserving intact 9th-century vegetal arabesques and geometric joinery.',
    summaryAr:
      'يجمع المحراب والمنبر في جامع عقبة بن نافع بين دقّة التخريم الرخامي في المحراب وبراعة النحت على خشب الساج في أقدم منبر خشبي حافظ عليه التاريخ الإسلامي.',
    historicalDetails:
      'Over 250 delicately carved teakwood panels fit together without metal nails inside the Minbar, shipped from Abbasid Mesopotamia under Emir Abu Ibrahim Ahmad in the 860s.',
    historicalDetailsAr:
      'يتكوّن المنبر من مئات القطع الخشبية الدقيقة من خشب الساج المتشابكة بالتعشيق دون مسامير حديدية، وهو تحفة أُنجزت بتوجيه الأمير الأغلبي أبو إبراهيم أحمد في القرن التاسع ميلادي.',
    sourceCredit: 'Great Mosque of Kairouan · Wikimedia Commons',
    sourceCreditAr: 'جامع القيروان الكبير · ويكيميديا كومنز',
  },
  {
    id: 'kairouan-sundial',
    name: 'Courtyard Marble Sundial of the Great Mosque',
    nameAr: 'المزولة الشمسية الرخامية بصحن جامع القيروان',
    period: 'Islamic astronomers · Courtyard timepiece',
    periodAr: 'ساعة شمسية تاريخية لتحديد أوقات الصلاة',
    civilization: 'Aghlabid & Historic Ifriqiya',
    civilizationAr: 'التراث العلمي والإسلامي بالقيروان',
    material: 'Carved white marble stele atop stepped limestone plinth',
    materialAr: 'لوح رخامي منقوش فوق قاعدة حجرية مدرّجة',
    dimensions: 'Standing monumental sundial at the center-south courtyard paving',
    dimensionsAr: 'قائمة رخامية وسط البلاط المرمري بصحن الجامع',
    foundAt: 'Central Marble Courtyard (Sahn), Great Mosque of Kairouan',
    foundAtAr: 'الصحن المرمري المركزي، جامع عقبة بن نافع بالقيروان',
    foundAtId: 'great-mosque-kairouan',
    museum: 'Great Mosque of Kairouan Courtyard (in situ)',
    museumAr: 'صحن الجامع الكبير بالقيروان (في مكانو)',
    museumSiteId: 'great-mosque-kairouan',
    photo: '/artifacts/kairouan-sundial.jpg',
    summary:
      'This gleaming marble sundial rising from the sloping courtyard flags casts calibrated solar shadows to determine daily Zuhr and Asr prayer hours without modern clocks.',
    summaryAr:
      'مزولة شمسية رخامية منصوبة في وسط صحن جامع القيروان، استعملها العلماء والمؤقتون لقياس ظلّ الشمس وتحديد أوقات الظهر والعصر بدقّة عبر القرون.',
    historicalDetails:
      'Standing beside the rainwater-channeling marble drains of the vast courtyard, the sundial reflects Kairouan’s proud tradition linking Islamic worship directly with astronomy and geometric precision.',
    historicalDetailsAr:
      'تقوم المزولة وسط الصحن المائل نحو الصهاريج لتجمع بين دقّة الحساب الفلكي وهندسة تصريف مياه المطر في عمارة القيروان.',
    blenderGlb: '/models/kairouan-mosque.glb',
    blenderCameraPos: [6.5, 6.2, -8.5],
    blenderTarget: [1.05, 0.5, -2.65],
    sourceCredit: 'Great Mosque of Kairouan · Wikimedia Commons',
    sourceCreditAr: 'جامع القيروان الكبير · ويكيميديا كومنز',
  },
  {
    id: 'kairouan-luster-tiles',
    name: 'Abbasid Polychrome Luster Tiles of the Mihrab',
    nameAr: 'بلاطات الخزف ذو البريق المعدني بالقيروان',
    period: '862 – 863 CE (9th century)',
    periodAr: '862 – 863 م (القرن التاسع ميلادي)',
    civilization: 'Aghlabid Ifriqiya (Baghdad-Kairouan exchange)',
    civilizationAr: 'العهد الأغلبي بإفريقية (التبادل الحضاري مع بغداد)',
    material: 'Tin-glazed earthenware painted in metallic luster pigments',
    materialAr: 'خزف مزجّج مطلي بألوان البريق المعدني الذهبي',
    dimensions: 'Square lozenge-set ceramic panels (~21 × 21 cm each)',
    dimensionsAr: 'بلاطات مربعة مركّبة معيّنياً (حوالي 21 × 21 صم)',
    foundAt: 'In situ framing the Mihrab of the Great Mosque of Kairouan',
    foundAtAr: 'تزيّن واجهة محراب جامع عقبة بن نافع بالقيروان',
    foundAtId: 'great-mosque-kairouan',
    museum: 'Great Mosque of Kairouan (in situ)',
    museumAr: 'جامع عقبة بن نافع بالقيروان (محفوظة في جدار المحراب)',
    museumSiteId: 'great-mosque-kairouan',
    photo: '/artifacts/kairouan-luster-tiles.jpg',
    summary:
      'The oldest surviving collection of metallic luster ceramic tiles anywhere in the Islamic world—installed around Kairouan’s mihrab arch in 862 CE.',
    summaryAr:
      'أقدم مجموعة باقية في العالم الإسلامي من بلاط الخزف ذو البريق المعدني، تركّبت داير مدار قوس محراب جامع القيروان سنة 862 م.',
    historicalDetails:
      'Combining polychrome amber, olive, and golden metallic sheens fired in Baghdad with local Ifriqiyan artisans, these 139 geometric tiles still catch the sunlight inside the Great Mosque prayer hall after more than 1,160 years.',
    historicalDetailsAr:
      'تلمع الـ139 بلاطة باللون الذهبي والعنبري والأخضر وتجمع بين مهارة الخزّافين العباسيين وروح الحرفيين القيروانيين منذ أكثر من 1160 سنة.',
    sourceCredit: 'Great Mosque of Kairouan · Wikimedia Commons',
    sourceCreditAr: 'جامع القيروان الكبير · ويكيميديا كومنز',
  },
  {
    id: 'blue-quran-kairouan',
    name: 'Folio from the Blue Quran',
    nameAr: 'المصحف الأزرق القيرواني',
    period: 'Late 9th – mid-10th century CE',
    periodAr: 'أواخر القرن 9 – منتصف القرن 10 م',
    civilization: 'Aghlabid / Early Fatimid Ifriqiya',
    civilizationAr: 'العهد الأغلبي والفاطمي المبكر بإفريقية',
    material: 'Gold leaf ink (chrysography) & silver on indigo-dyed sheepskin parchment',
    materialAr: 'خطّ كوفي بماء الذهب على رقّ غزال مصبوغ بالنيلة الزرقاء',
    dimensions: 'Approx. 30.4–31 cm × 40.2–41 cm (horizontal format, 15 lines/page)',
    dimensionsAr: '30.4–31 صم × 40.2–41 صم (رقّ أفقي، 15 سطر في الصفحة)',
    foundAt: 'Great Mosque of Kairouan library (Maqsura)',
    foundAtAr: 'مكتبة المقصورة بالجامع الكبير بالقيروان',
    foundAtId: 'great-mosque-kairouan',
    museum: 'National Museum of Islamic Art, Raqqada (Kairouan)',
    museumAr: 'المتحف الوطني للفنون الإسلامية برقّادة (القيروان)',
    museumSiteId: 'kairouan-medina',
    photo: '/artifacts/blue-quran-kairouan.jpg',
    summary:
      'One of the rarest luxury manuscripts in Islamic art history: luminous gold Kufic calligraphy written on deep indigo-dyed parchment mimicking imperial Byzantine purple manuscripts.',
    summaryAr:
      'أحد أندر المخطوطات الإسلامية في التاريخ: خطّ كوفي بديع مكتوب بماء الذهب فوق رقّ غامق مصبوغ باللون الأزرق النيلي ومزخرف بالفضة.',
    historicalDetails:
      'Originally preserved in the historic library of the Great Mosque of Kairouan, the majority of surviving folios (roughly 67 pages) remain at the Museum of Islamic Art in Raqqada just outside Kairouan.',
    historicalDetailsAr:
      'تحفظت أوراقو في بيت الكتب بجامع القيروان، وأغلب الأوراق الباقية اليوم (قرابة 67 صفحة) معروضة في متحف رقّادة بالقيروان والبقية في متاحف عالمية.',
    blenderGlb: '/models/artifact-blue-quran.glb',
    blenderCameraPos: [0.4, 3.8, 6.2],
    blenderTarget: [0, 1.55, 0],
    sourceCredit: 'Great Mosque of Kairouan / Raqqada · Wikimedia Commons (CC BY 2.5)',
    sourceCreditAr: 'جامع القيروان / رقّادة · ويكيميديا كومنز',
  },
  {
    id: 'virgil-mosaic',
    name: 'The Virgil Mosaic',
    nameAr: 'فسيفساء فرجيل',
    period: '3rd century CE (c. 200–250 CE)',
    periodAr: 'القرن التالت ميلادي (حوالي 200–250 م)',
    civilization: 'Roman Africa Proconsularis',
    civilizationAr: 'إفريقيا الرومانية (حضروموت / سوسة)',
    material: 'Polychrome stone and glass tesserae',
    materialAr: 'مكعّبات حجرية وزجاجية ملوّنة (فسيفساء دقيقة)',
    dimensions: '1.22 m × 1.22 m (square emblem panel)',
    dimensionsAr: '1.22 م × 1.22 م (لوحة مربّعة)',
    foundAt: 'Sousse (Ancient Hadrumetum), excavated 1896',
    foundAtAr: 'سوسة (حضروموت القديمة)، اكتشفت عام 1896',
    foundAtId: 'sousse-medina',
    museum: 'Bardo National Museum, Tunis',
    museumAr: 'المتحف الوطني بباردو، تونس',
    museumSiteId: 'bardo-museum',
    photo: '/artifacts/virgil-mosaic.jpg',
    summary:
      'The oldest surviving portrait of the Roman poet Virgil—shown seated holding an open scroll inscribed with the opening verse of the Aeneid, flanked by the Muses Clio and Melpomene.',
    summaryAr:
      'أقدم بورتريه معروف للشاعر الروماني فرجيل — يظهر قاعد وحاكم في يدو لفافة مفتوحة مكتوب فيها بيت من ملحمة الإنيادة وبجنبو ملهمتا التاريخ والمسرح.',
    historicalDetails:
      'Unearthed in 1896 inside a wealthy Roman villa in Sousse (ancient Hadrumetum), this square floor panel is celebrated worldwide for its psychological realism and literary prestige.',
    historicalDetailsAr:
      'تلقات اللوحة عام 1896 في فيلا رومانية في سوسة، وهي من أشهر لوحات الفسيفساء في العالم لدقتها وتفاصيلها الأدبية الراقية.',
    blenderGlb: '/models/artifact-virgil-mosaic.glb',
    blenderCameraPos: [0.4, 2.8, 6.8],
    blenderTarget: [0, 2.3, 0],
    sourceCredit: 'Bardo National Museum · Wikimedia Commons',
    sourceCreditAr: 'المتحف الوطني بباردو · ويكيميديا كومنز',
  },
  {
    id: 'ksour-essef-cuirass',
    name: 'Gilded Bronze Cuirass of Ksour Essef',
    nameAr: 'درع قصور الساف البرونزي المذهّب',
    period: '4th – 3rd century BCE',
    periodAr: 'القرن 4 – 3 قبل الميلاد',
    civilization: 'Carthaginian (Punic) / Italiote',
    civilizationAr: 'الحضارة البونية القرطاجية',
    material: 'Repoussé gilded bronze with hinged side plates',
    materialAr: 'برونز مذهّب منقوش بالطرق البارز مع ألواح جانبية',
    dimensions: 'Approx. 30 cm height × 28–30 cm width',
    dimensionsAr: 'حوالي 30 صم ارتفاع × 28–30 صم عرض',
    foundAt: 'Ksour Essef (Mahdia Governorate), excavated Feb 1909',
    foundAtAr: 'قصور الساف (ولاية المهدية)، اكتشف في فيفري 1909',
    foundAtId: 'mahdia-medina',
    museum: 'Bardo National Museum, Tunis',
    museumAr: 'المتحف الوطني بباردو، تونس',
    museumSiteId: 'bardo-museum',
    photo: '/artifacts/ksour-essef-cuirass.jpg',
    summary:
      'A masterwork of ancient gilded armor decorated with a triple-crested Minerva head in high relief beneath twin pectoral bosses, floral palmettes, and side suspension plates.',
    summaryAr:
      'قطعة فريدة من الدروع العسكرية المذهّبة من عصر الحروب البونية، مزينة بنحت بارز لوجه مينيرفا وزخارف نباتية دقيقة.',
    historicalDetails:
      'Discovered inside a deep shaft tomb alongside a 1.80 m painted wooden sarcophagus and Greek/Campanian pottery, likely belonging to an officer serving Carthage.',
    historicalDetailsAr:
      'تلقى في قبر عميق بجنب تابوت خشبي ملوّن وأواني إغريقية في قصور الساف، ويُرجّح أنو كان لقائد عسكري في الجيش القرطاجي.',
    blenderGlb: '/models/artifact-cuirass-ksour-essef.glb',
    blenderCameraPos: [0.5, 2.9, 5.8],
    blenderTarget: [0, 2.35, 0],
    sketchfabUid: '1cbdec2729b3418f851365281d670c08',
    sketchfabAuthor: 'Goldenmadina',
    sketchfabLicense: 'Standard Sketchfab',
    sourceCredit: 'Bardo National Museum · Wikimedia Commons & Goldenmadina (Sketchfab)',
    sourceCreditAr: 'المتحف الوطني بباردو · ويكيميديا و Goldenmadina',
  },
  {
    id: 'lady-of-carthage',
    name: 'The Lady of Carthage Mosaic',
    nameAr: 'فسيفساء سيدة قرطاج',
    period: '6th century CE (Byzantine era)',
    periodAr: 'القرن 6 ميلادي (العهد البيزنطي)',
    civilization: 'Byzantine Exarchate of Africa',
    civilizationAr: 'العهد البيزنطي بقرطاج',
    material: 'Polychrome stone and glass mosaic tesserae',
    materialAr: 'فسيفساء دقيقة من الحجر والزجاج الملوّن',
    dimensions: 'Approx. 1.4 m architectural wall panel',
    dimensionsAr: 'حوالي 1.4 م لوحة جدارية معمارية',
    foundAt: 'Carthage (Byrsa / Dermech hillside excavations)',
    foundAtAr: 'قرطاج (هضبة بيرصا / درمش)',
    foundAtId: 'carthage',
    museum: 'Carthage National Museum, Byrsa Hill',
    museumAr: 'المتحف الوطني بقرطاج، هضبة بيرصا',
    museumSiteId: 'byrsa-hill',
    photo: '/artifacts/lady-of-carthage.jpg',
    summary:
      'An expressive Byzantine-era mosaic portrait of a richly robed woman crowned with a jeweled headdress and azure halo, raising two fingers in a gesture of grace.',
    summaryAr:
      'لوحة فسيفسائية بيزنطية شهيرة تبرز امرأة قرطاجية بتاج مرصّع وهالة سماوية زرقاء وملامح فنية دقيقة برشا.',
    historicalDetails:
      'Scholars debate whether this luminous figure depicts a Byzantine empress, an aristocratic patroness of Carthage, or an allegorical personification of Carthage itself.',
    historicalDetailsAr:
      'يختلف المؤرخون هل تمثل اللوحة إمبراطورة بيزنطية، وإلاّ سيدة نبيلة، وإلاّ رمزاً لمدينة قرطاج نفسها في أوج بهائها.',
    blenderGlb: '/models/artifact-lady-carthage.glb',
    blenderCameraPos: [0.5, 2.8, 6.0],
    blenderTarget: [0, 2.3, 0],
    sourceCredit: 'Carthage National Museum · Wikimedia Commons',
    sourceCreditAr: 'المتحف الوطني بقرطاج · ويكيميديا كومنز',
  },
  {
    id: 'baal-hammon-thinissut',
    name: 'Terracotta Baal-Hammon of Thinissut',
    nameAr: 'تمثال بعل حمون من ثينيسوت',
    period: '1st century BCE – 1st century CE',
    periodAr: 'القرن 1 ق.م – القرن 1 م',
    civilization: 'Carthaginian (Neo-Punic)',
    civilizationAr: 'الحضارة البونية الجديدة (الوطن القبلي)',
    material: 'Molded baked terracotta clay with pigment traces',
    materialAr: 'طين مشوي (تيرّاكوتا) مع آثار أصباغ قديمة',
    dimensions: 'Medium votive cult statuette (approx. 50 cm seated)',
    dimensionsAr: 'تمثال نذري جالس على عرش (حوالي 50 صم)',
    foundAt: 'Sanctuary of Thinissut (Bir Bouregba, near Hammamet)',
    foundAtAr: 'معبد ثينيسوت (بئر بورقبة قرب الحمامات)',
    foundAtId: 'hammamet-medina',
    museum: 'Bardo National Museum, Tunis',
    museumAr: 'المتحف الوطني بباردو، تونس',
    museumSiteId: 'bardo-museum',
    photo: '/artifacts/baal-hammon-thinissut.jpg',
    summary:
      'The supreme Carthaginian deity Baal-Hammon portrayed seated on a sphinx-flanked throne wearing a pleated tunic and tall feathered tiara.',
    summaryAr:
      'تمثال إله قرطاج الكبير بعل حمون قاعد على عرش محاط بأبو الهول ولابس تاج الريش التقليدي البوني.',
    historicalDetails:
      'Recovered from the rural sanctuary of Thinissut alongside Neo-Punic inscriptions and lion-headed statues of Tanit.',
    historicalDetailsAr:
      'تلقى في معبد ثينيسوت مع كتابات بونية وتماثيل تانيت، وهو يبيّن استمرار المعتقدات القرطاجية في العصر الروماني.',
    sketchfabUid: '280beb39a3bd4a199b8ad3b551644698',
    sketchfabAuthor: 'Goldenmadina',
    sketchfabLicense: 'Standard Sketchfab',
    sourceCredit: 'Bardo National Museum · Wikimedia Commons & Goldenmadina (Sketchfab)',
    sourceCreditAr: 'المتحف الوطني بباردو · ويكيميديا و Goldenmadina',
  },
  {
    id: 'tanit-lion-goddess',
    name: 'Lion-Headed Goddess Tanit (Leontocephala)',
    nameAr: 'الإلهة تانيت برأس لبؤة',
    period: '1st century CE (Neo-Punic / Early Roman)',
    periodAr: 'القرن الأول ميلادي (بوني جديد)',
    civilization: 'Carthaginian (Neo-Punic)',
    civilizationAr: 'الحضارة البونية القرطاجية',
    material: 'Molded terracotta with incised feather/scale patterns',
    materialAr: 'فخّار وطين مشوي بزخارف محفورة',
    dimensions: 'Approx. 1.25 m tall terracotta cult figure',
    dimensionsAr: 'حوالي 1.25 م ارتفاع',
    foundAt: 'Sanctuary of Thinissut (Cap Bon, near Nabeul/Hammamet)',
    foundAtAr: 'معبد ثينيسوت (الوطن القبلي قرب نابل)',
    foundAtId: 'nabeul-museum',
    museum: 'Bardo National Museum, Tunis',
    museumAr: 'المتحف الوطني بباردو، تونس',
    museumSiteId: 'bardo-museum',
    photo: '/artifacts/tanit-lion-goddess.jpg',
    summary:
      'A commanding life-scaled terracotta statue uniting Carthage’s patron goddess Tanit with African lion symbolism.',
    summaryAr:
      'تمثال كبير من الطين المشوي يجمع بين الإلهة القرطاجية تانيت ورمز اللبؤة الحامية في تقاليد شمال إفريقيا.',
    historicalDetails:
      'Thinissut yielded several syncretic terracotta figures merging Phoenician-Punic devotion with North African protective motifs.',
    historicalDetailsAr:
      'أخرجت حفريات ثينيسوت مجموعة نادرة من التماثيل اللي تمزج بين الموروث البوني والفنون الإفريقية القديمة.',
    sourceCredit: 'Bardo National Museum · Wikimedia Commons (CC BY-SA 4.0)',
    sourceCreditAr: 'المتحف الوطني بباردو · ويكيميديا كومنز',
  },
  {
    id: 'mahdia-agon-eros',
    name: 'Winged Agon (Eros Enagonios) of Mahdia',
    nameAr: 'تمثال أغون المجنّح (سفينة المهدية)',
    period: 'c. 125 – 80 BCE (Hellenistic)',
    periodAr: 'حوالي 125 – 80 قبل الميلاد',
    civilization: 'Hellenistic Greek cargo excavated off Tunisia',
    civilizationAr: 'شحنة هلنستية انتشلت قبالة سواحل المهدية',
    material: 'Lost-wax cast bronze with inlaid eyes',
    materialAr: 'برونز مصبوب بالشمع المفقود مع عيون مطعّمة',
    dimensions: 'Approx. 1.40 m tall bronze statue (shipwreck length 40.6 m)',
    dimensionsAr: 'حوالي 1.40 م طول (سفينة بطول 40.6 م)',
    foundAt: 'Mahdia Shipwreck, 40 m underwater 5 km off Mahdia (1907)',
    foundAtAr: 'حطام سفينة المهدية على عمق 40 م قبالة المهدية (1907)',
    foundAtId: 'mahdia-medina',
    museum: 'Bardo National Museum, Tunis',
    museumAr: 'المتحف الوطني بباردو، تونس',
    museumSiteId: 'bardo-museum',
    photo: '/artifacts/mahdia-agon-eros.jpg',
    summary:
      'Recovered from an ancient Roman merchant ship wrecked off Tunisia’s Sahel coast in 1907, this bronze statue crowns himself with a wreath.',
    summaryAr:
      'قطعة برونزية رائعة خرجت من أقدم تنقيب أثري تحت الماء في التاريخ قبالة سواحل المهدية سنة 1907.',
    historicalDetails:
      'Discovered by sponge divers in 1907 at 40 meters depth, the Mahdia shipwreck yielded over 60 marble columns and priceless Greek bronzes.',
    historicalDetailsAr:
      'عثر غوّاصو الإسفنج عام 1907 على حطام السفينة الغارقة وطلّعوا منها أكثر من ستّين سارية رخامية وتماثيل برونزية نادرة.',
    sourceCredit: 'Bardo National Museum · Wikimedia Commons (Public Domain)',
    sourceCreditAr: 'المتحف الوطني بباردو · ويكيميديا كومنز',
  },
  {
    id: 'tophet-tanit-stele',
    name: 'Votive Stelae of the Tophet of Carthage',
    nameAr: 'أنصاب توفيت قرطاج (تانيت وبعل حمون)',
    period: '5th – 2nd century BCE',
    periodAr: 'القرن 5 – 2 قبل الميلاد',
    civilization: 'Carthaginian (Punic)',
    civilizationAr: 'الحضارة القرطاجية البونية',
    material: 'Carved El Haouaria sandstone & limestone',
    materialAr: 'حجر الهوارية الرملي والجيري المنقوش',
    dimensions: '30 cm – 1.50 m tall slabs (20–50 cm wide)',
    dimensionsAr: 'ألواح بين 30 صم و 1.50 م ارتفاع',
    foundAt: 'Tophet Sanctuary of Salammbô, Carthage',
    foundAtAr: 'معبد التوفيت بصلامبو، قرطاج',
    foundAtId: 'carthage',
    museum: 'Tophet Open-Air Sanctuary & Bardo/Carthage Museums',
    museumAr: 'التوفيت بقرطاج ومتحفي باردو وقرطاج',
    museumSiteId: 'carthage',
    photo: '/artifacts/tophet-tanit-bardo.jpg',
    summary:
      'Sandstone and limestone votive markers carved with the Sign of Tanit, crescent moon, sun disk, open hand, and Punic dedicatory prayers.',
    summaryAr:
      'أنصاب نذرية حجرية منقوشة بعلامة الإلهة تانيت، الهلال والشمس، والكفّ المفتوح مع نقائش بالخط الفينيقي البوني.',
    historicalDetails:
      'Hundreds of carved stelae stand inside Carthage’s Tophet sanctuary beside the Punic ports—providing direct written testimony of Carthaginian names and crafts.',
    historicalDetailsAr:
      'ما زالت المئات من الأنصاب واقفة في معبد التوفيت بحذاء الميناء البوني، وفيها أسماء عائلات قرطاجية وحرفهم القديمة.',
    blenderGlb: '/models/punic-artifacts.glb',
    blenderCameraPos: [0.2, 3.8, 12.6],
    blenderTarget: [0, 1.9, 0],
    sourceCredit: 'Tophet of Carthage / Bardo Museum · Wikimedia Commons',
    sourceCreditAr: 'توفيت قرطاج / متحف باردو · ويكيميديا كومنز',
  },
  {
    id: 'punic-terracotta-protome',
    name: 'Punic Terracotta Protome Mask',
    nameAr: 'قناع بوني من الطين المشوي (بيرصا)',
    period: 'Late 6th – 5th century BCE',
    periodAr: 'أواخر القرن 6 – القرن 5 ق.م',
    civilization: 'Carthaginian (Punic)',
    civilizationAr: 'الحضارة البونية القرطاجية',
    material: 'Molded terracotta with traces of mineral slip',
    materialAr: 'طين مشوي مقولب',
    dimensions: 'Approx. 20 – 35 cm height',
    dimensionsAr: 'حوالي 20 – 35 صم ارتفاع',
    foundAt: 'Carthaginian necropolises (Douimes / Dermech)',
    foundAtAr: 'المقابر البونية بقرطاج (دويمس / درمش)',
    foundAtId: 'byrsa-hill',
    museum: 'Bardo National Museum & Carthage Museum',
    museumAr: 'متحف باردو الوطني ومتحف قرطاج',
    museumSiteId: 'bardo-museum',
    photo: '/artifacts/punic-terracotta-protome.jpg',
    summary:
      'Serene sculpted terracotta funerary bust featuring braided Phoenician-Egyptian coiffure and circular earring discs, placed inside Carthaginian tombs.',
    summaryAr:
      'قناع وتمثال نصفي من الطين المشوي بملامح هادئة وأقراط دائرية، كان يتحطّ في القبور البونية بقرطاج للحماية.',
    historicalDetails:
      'Alongside fierce apotropaic grimacing masks, Carthaginian potters crafted serene female protomes uniting Levantine and Mediterranean sculptural traditions.',
    historicalDetailsAr:
      'إلى جانب الأقنعة المخيفة لطرد الأرواح، أبدع الحرفيون في قرطاج أقنعة نسائية هادئة تمزج بين التأثير المشرقي والمتوسطي.',
    sketchfabUid: 'c74f54d576e245049973e6f8be241106',
    sketchfabAuthor: 'Goldenmadina',
    sketchfabLicense: 'Standard Sketchfab',
    sourceCredit: 'Bardo National Museum · Wikimedia Commons & Sketchfab',
    sourceCreditAr: 'متحف باردو · ويكيميديا كومنز و Sketchfab',
  },
  {
    id: 'africa-el-jem-mosaic',
    name: 'Mosaic of Africa & the Seasons (Thysdrus)',
    nameAr: 'فسيفساء إفريقيا والفصول الأربعة بالجم',
    period: 'Late 2nd century CE',
    periodAr: 'أواخر القرن التاني ميلادي',
    civilization: 'Roman Africa Proconsularis',
    civilizationAr: 'إفريقيا الرومانية (تيجدر / الجم)',
    material: 'Polychrome limestone and marble tesserae',
    materialAr: 'فسيفساء حجرية ورخامية ملوّنة',
    dimensions: 'Large villa reception pavement',
    dimensionsAr: 'أرضية واسعة لقاعة استقبال فيلا رومانية',
    foundAt: 'House of Africa, El Jem (Ancient Thysdrus)',
    foundAtAr: 'دار إفريقيا بالجم (تيجدر القديمة)',
    foundAtId: 'thysdrus-museum',
    museum: 'El Jem Archaeological Museum',
    museumAr: 'المتحف الأثري بالجم',
    museumSiteId: 'thysdrus-museum',
    photo: '/artifacts/africa-el-jem-mosaic.jpg',
    summary:
      'A celebrated polygonal medallion floor personifying the Goddess Africa wearing an elephant-scalp headdress surrounded by the four Roman seasons.',
    summaryAr:
      'لوحة فسيفساء مشهورة تجسّد إفريقيا لابسة تاج رأس الفيل وتحيط بها رموز الفصول الأربعة في أبهى حلة.',
    historicalDetails:
      'Found in an aristocratic villa near the great amphitheatre, reflecting the agricultural and artistic pride of Roman El Jem.',
    historicalDetailsAr:
      'تلقات في قصر فخم قريب من مدرّج الجم، وتعكس ثروة زيت الزيتون والفلاحة اللي اشتهرت بيها الجهة في العصر الروماني.',
    sketchfabUid: '2011ddafe74b47e4bb3a4321da788839',
    sketchfabAuthor: 'Emily French',
    sketchfabLicense: 'CC Attribution',
    sourceCredit: 'El Jem Archaeological Museum · Wikimedia Commons & Emily French (Sketchfab)',
    sourceCreditAr: 'متحف الجم الأثري · ويكيميديا و Emily French',
  },
  {
    id: 'punic-gold-jewelry',
    name: 'Carthaginian Gold Medallions & Earrings',
    nameAr: 'حلي وميداليات ذهبية قرطاجية',
    period: '7th – 3rd century BCE',
    periodAr: 'القرن 7 – 3 قبل الميلاد',
    civilization: 'Carthaginian (Punic)',
    civilizationAr: 'الحضارة البونية القرطاجية',
    material: 'Granulated & filigree hammered gold',
    materialAr: 'ذهب مطروق ومحبحب بدقة متناهية',
    dimensions: 'Miniature personal medallions (1.5 – 4 cm)',
    dimensionsAr: 'ميداليات وحلي دقيقة (1.5 – 4 صم)',
    foundAt: 'Byrsa, Dermech & Douimes necropolises, Carthage',
    foundAtAr: 'مقابر بيرصا ودرمش ودويمس بقرطاج',
    foundAtId: 'byrsa-hill',
    museum: 'Carthage National Museum & Bardo National Museum',
    museumAr: 'متحف قرطاج الوطني ومتحف باردو',
    museumSiteId: 'byrsa-hill',
    photo: '/artifacts/punic-gold-jewelry.jpg',
    summary:
      'Delicate Punic gold necklaces, solar-crescent pendants, and granulated earrings bearing Egyptianizing lotus, falcon, and Tanit motifs.',
    summaryAr:
      'مصوغ قرطاجي من الذهب الخالص يضمّ عقود وأقراط وميداليات عليها رموز الشمس والهلال وزهرة اللوتس وتانيت.',
    historicalDetails:
      'Carthaginian goldsmiths mastered microscopic gold granulation—soldering hundreds of tiny gold spheres onto pendants smaller than a coin.',
    historicalDetailsAr:
      'أتقن الصياغ القرطاجيون تقنية التحبيب المجهري بالذهب ولحمو مئات الكريات الدقيقة على ميداليات أصغر من قطعة نقدية.',
    sketchfabUid: '0ed24c8609df4f4dbb1d1f4abb9f55d2',
    sketchfabAuthor: 'Goldenmadina',
    sketchfabLicense: 'Standard Sketchfab',
    sourceCredit: 'Carthage National Museum · Wikimedia Commons & Goldenmadina (Sketchfab)',
    sourceCreditAr: 'متحف قرطاج · ويكيميديا و Goldenmadina',
  },
]
