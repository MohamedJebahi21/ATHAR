import type { AttractionCategory, Language, TunisiaRegion } from '../types/heritage'

export interface Translations {
  brand: string
  brandSubtitle: string
  nav: {
    atlas3d: string
    exploreMap: string
    historicalSites: string
    regions: string
    aboutTunisia: string
  }
  hero: {
    eyebrow: string
    title: string
    titleAccent: string
    subtitle: string
    primaryCta: string
    secondaryCta: string
    stats: {
      governorates: string
      sites: string
      unesco: string
      years: string
    }
  }
  home: {
    mapPreviewEyebrow: string
    mapPreviewTitle: string
    mapPreviewDesc: string
    openFullMap: string
    launchAtlas: string
    enterZaghouan: string
    govBadgeTitle: string
    govBadgeSub: string
    interactive3DTitle: string
    interactive3DSub: string
    zaghouanTour: string
    mode3D: string
    mode2D: string
    loadingRelief: string
    mapClickHint: string
    sitesCountBadge: string
    unescoBanner: string
    featuredEyebrow: string
    featuredTitle: string
    featuredDesc: string
    viewAllSites: string
    civsEyebrow: string
    civsTitle: string
    civsDesc: string
    exploreTimeline: string
    northToSouthEyebrow: string
    northToSouthTitle: string
    northToSouthDesc: string
    ctaTitle: string
    ctaDesc: string
    ctaButton: string
  }
  explore: {
    searchPlaceholder: string
    allCategories: string
    allRegions: string
    only3D: string
    onlyUnesco: string
    resultsCount: string
    noResults: string
    resetFilters: string
    open3D: string
    viewDetails: string
    selectPromptTitle: string
    selectPromptDesc: string
    toggleGovernorates: string
    resetView: string
    mapLegend: string
    basemapLight: string
    basemapTerrain: string
    basemapSatellite: string
    mode3DRelief: string
    mode2DSatellite: string
    loadingRelief: string
    reliefBadge: string
    reliefHint: string
    presetAll: string
    presetNorth: string
    presetCentral: string
    presetSouth: string
    legendUnesco: string
    legend3D: string
  }
  atlas: {
    backToMap: string
    map2dBtn: string
    artifactsBtn: string
    title: string
    subtitle: string
    daylight: string
    goldenHour: string
    aboutSite: string
    artifactsCount: string
    artifactsLabel: string
    startTour: string
    pauseTour: string
    histBg: string
    highlightsToInspect: string
    openFullDossier: string
    blenderGalleryTitle: string
    blenderGallerySub: string
    blenderTab: string
    scanTab: string
    photoTab: string
    resetView: string
    museumLabel: string
    foundAtLabel: string
    materialSizeLabel: string
    visitDiscoverySite: string
    badge3dRelief: string
    badge3dScan: string
  }
  viewer: {
    verifiedSite3D: string
    verifiedArtifact3D: string
    educationalStudy3D: string
    blenderModelBadge: string
    blenderModelPrefix: string
    photoGalleryMode: string
    panoramaMode: string
    tabBlender: string
    tabScan: string
    tab3D: string
    tabStudy: string
    tabGallery: string
    tabPanorama: string
    resetCamera: string
    fullscreen: string
    exitFullscreen: string
    loading3D: string
    loadingBlender: string
    webglFallback: string
    attributionLabel: string
    viewOnSketchfab: string
    controlsHint: string
    transparencyNote: string
    honest3DDisclaimer: string
    panoHint: string
    verifiedPhotoCredit: string
    sourceLink: string
    pauseRotate: string
    autoRotate: string
  }
  details: {
    backToMap: string
    backToSites: string
    governorate: string
    region: string
    period: string
    civilizations: string
    coordinates: string
    unescoSite: string
    overview: string
    history: string
    architecture: string
    culturalSignificance: string
    interestingFacts: string
    visitorInfo: string
    estimatedNote: string
    openingHours: string
    duration: string
    bestSeason: string
    tickets: string
    nearbyTitle: string
    sourcesTitle: string
    distanceAway: string
    readWikipedia: string
    realArtifactsTitle: string
    notFoundTitle: string
    notFoundDesc: string
    tunisiaSuffix: string
  }
  sites: {
    eyebrow: string
    title: string
    desc: string
    sortBy: string
    sortFeatured: string
    sortName: string
    sortRegion: string
    sortUnesco: string
  }
  regionsPage: {
    eyebrow: string
    title: string
    desc: string
    governoratesLabel: string
    exploreOnMap: string
    attractionsInRegion: string
  }
  about: {
    eyebrow: string
    title: string
    desc: string
    coastLabel: string
    unescoCountLabel: string
    govCountLabel: string
    geographyTitle: string
    timelineTitle: string
    timelineDesc: string
    signatureContribution: string
    unescoEyebrow: string
    unescoTitle: string
    unescoDesc: string
    architectureTitle: string
    gastronomyTitle: string
    cultureTitle: string
    keySitesLabel: string
  }
  categories: Record<AttractionCategory, string>
  regions: Record<TunisiaRegion, string>
  footer: {
    tagline: string
    explore: string
    heritage: string
    languages: string
    accuracyNote: string
    rights: string
    summaryLine: string
  }
}

export const LANGUAGE_META: Record<Language, { label: string; native: string; dir: 'ltr' | 'rtl' }> = {
  ar: { label: 'تونسي', native: 'العربية التونسية', dir: 'rtl' },
  fr: { label: 'FR', native: 'Français', dir: 'ltr' },
  en: { label: 'EN', native: 'English', dir: 'ltr' },
  de: { label: 'DE', native: 'Deutsch', dir: 'ltr' },
  it: { label: 'IT', native: 'Italiano', dir: 'ltr' },
}

export const TRANSLATIONS: Record<Language, Translations> = {
  ar: {
    brand: 'كنوز تونس',
    brandSubtitle: 'أثر · أطلس التراث التونسي',
    nav: {
      atlas3d: 'أطلس 3D',
      exploreMap: 'استكشف الخريطة',
      historicalSites: 'المعالم التاريخية',
      regions: 'الجهات',
      aboutTunisia: 'على تونس',
    },
    hero: {
      eyebrow: 'منصة رقمية للتراث والسياحة التونسية',
      title: 'تلاتة آلاف سنة تاريخ،',
      titleAccent: 'في خريطة حيّة وحده.',
      subtitle:
        'سافر من مرسى قرطاج والمدن الرومانية للمدن العتيقة والقصور الصحراوية في الـ24 ولاية الكل متاع تونس — بنماذج ثلاثية الأبعاد موثّقة ومحتوى تاريخي صحيح.',
      primaryCta: 'ابدأ الأطلس 3D',
      secondaryCta: 'ادخل لمعبد زغوان 3D',
      stats: {
        governorates: 'ولاية مغطّاة',
        sites: 'معلم وتراث مختار',
        unesco: 'معلم تراث عالمي',
        years: 'سنة من الحضارة',
      },
    },
    home: {
      mapPreviewEyebrow: 'قلب الخريطة التفاعلية',
      mapPreviewTitle: 'كلّ جهة في بلادنا، من طبرقة لتطاوين',
      mapPreviewDesc:
        'تفرّج في الحدود الجغرافية الحقيقية متاع 24 ولاية في تونس. صفّي المواقع حسب الآثار، المتاحف، الجوامع، الحصون، والواحات، وإلاّ انزل على أي نقطة باش تحلّها 3D.',
      openFullMap: 'حلّ الأطلس بشاشة كاملة',
      launchAtlas: 'حلّ الأطلس ثلاثي الأبعاد',
      enterZaghouan: 'ادخل لمعبد المياه بزغوان 3D',
      govBadgeTitle: '24 ولاية',
      govBadgeSub: 'خريطة حقيقية بحدود الولايات',
      interactive3DTitle: 'عرض ثلاثي الأبعاد',
      interactive3DSub: 'نماذج Blender و Sketchfab',
      zaghouanTour: 'جولة زغوان 3D',
      mode3D: 'تضاريس 3D',
      mode2D: 'خريطة 2D',
      loadingRelief: 'نحضّرو في خريطة تضاريس تونس 3D…',
      mapClickHint: 'انزل على أي معلم باش تحلّ المنظور ثلاثي الأبعاد متاعو',
      sitesCountBadge: '{count} معلم',
      unescoBanner: '10 مواقع تراث عالمي لليونسكو · ومنهم سيدي بوسعيد (2026)',
      featuredEyebrow: 'روائع التراث التونسي',
      featuredTitle: 'معالم المتوسط والصحراء التونسية',
      featuredDesc:
        'ابدأ بأشهر المعالم التونسية مع نماذج ثلاثية الأبعاد من Blender و Sketchfab وصور متحفية ووثائقية حقيقية.',
      viewAllSites: 'شوف المعالم الكل',
      civsEyebrow: 'طبقات التاريخ',
      civsTitle: 'تلاتاش حقبة محفورة في الحجر',
      civsDesc:
        'تونس ديما كانت في قلب المتوسط وشمال إفريقيا؛ كلّ حضارة خلات آثارها: مراسي، حنايا، جوامع، ومطامير وكنوز.',
      exploreTimeline: 'شوف الخط الزمني الكامل',
      northToSouthEyebrow: 'تنوّع الجهات',
      northToSouthTitle: 'تمانية جهات ومناظر ما تتشابهش',
      northToSouthDesc:
        'تونس موش كان العاصمة وقرطاج: غابات الشمال الغربي، هضاب دقة، رباطات الساحل، شطوط الجريد، وقصور الأمازيغ في الجنوب.',
      ctaTitle: 'ادخل لتونس وتجوّل فيها قبل ما تسافر',
      ctaDesc: 'حلّ الأطلس التفاعلي، قارن بين الحضارات، وتفرّج في العمارة التونسية الأصيلة بالأبعاد الثلاثية.',
      ctaButton: 'حلّ الخريطة التفاعلية توا',
    },
    explore: {
      searchPlaceholder: 'لوّج على معلم، مدينة، ولاية، وإلاّ حقبة…',
      allCategories: 'كلّ الأصناف',
      allRegions: 'كلّ الجهات',
      only3D: 'متوفّر 3D',
      onlyUnesco: 'مواقع اليونسكو',
      resultsCount: 'لقينا {count} معلم',
      noResults: 'ما فماش معالم تمشي مع الاختيارات متاعك توا.',
      resetFilters: 'رجّع الكل',
      open3D: 'حلّ المشهد 3D',
      viewDetails: 'الملف الكامل',
      selectPromptTitle: 'اختار معلم على الخريطة',
      selectPromptDesc: 'انزل على أي نقطة في 24 ولاية باش تشوف تاريخ المعلم، تصاورو الحقيقية، والعرض ثلاثي الأبعاد.',
      toggleGovernorates: '24 ولاية',
      resetView: 'رجّع الخريطة',
      mapLegend: 'مفتاح الخريطة',
      basemapLight: 'أطلس',
      basemapTerrain: 'تضاريس',
      basemapSatellite: 'قمر صناعي',
      mode3DRelief: 'خريطة 3D',
      mode2DSatellite: 'أطلس 2D',
      loadingRelief: 'جارٍ تحميل خريطة التضاريس التونسية 3D…',
      reliefBadge: 'خريطة تضاريس تونس 3D · 24 ولاية',
      reliefHint: 'اسحب باش تدور · مرّر باش تكرّب · انزل على أي نقطة باش تحلّ المعلم',
      presetAll: 'تونس الكل',
      presetNorth: 'الشمال وزغوان',
      presetCentral: 'الساحل والقيروان',
      presetSouth: 'الصحراء والقصور',
      legendUnesco: 'معلم تراث عالمي لليونسكو',
      legend3D: 'متوفّر بنموذج 3D',
    },
    atlas: {
      backToMap: 'الخريطة',
      map2dBtn: 'خريطة 74 معلم',
      artifactsBtn: 'الكنوز الأثرية (16)',
      title: 'كنوز تونس',
      subtitle: 'برشا تاريخ في بلاد صغيرة. اختار معلم وادخل ليه.',
      daylight: 'نهار',
      goldenHour: 'غروب ذهبي',
      aboutSite: 'على المعلم',
      artifactsCount: 'اللقى ({count})',
      artifactsLabel: 'الكنوز الأثرية',
      startTour: 'ابدأ الجولة',
      pauseTour: 'وقّف الجولة',
      histBg: 'نبذة تاريخية',
      highlightsToInspect: 'أهمّ المعالم والزوايا',
      openFullDossier: 'حلّ الملف الكامل والصور والـ 3D',
      blenderGalleryTitle: 'كنوز المتاحف التونسية الحقيقية',
      blenderGallerySub: 'تصاور متحفية حقيقية، قياسات موثّقة، نماذج 3D من Blender، ومسح ثلاثي الأبعاد من المتاحف',
      blenderTab: 'نموذج Blender 3D',
      scanTab: 'مسح 3D حقيقي',
      photoTab: 'صورة حقيقية',
      resetView: 'رجّع الكاميرا',
      museumLabel: 'المتحف: ',
      foundAtLabel: 'وين تلقات: ',
      materialSizeLabel: 'المادّة والقياس: ',
      visitDiscoverySite: 'زور موقع الاكتشاف',
      badge3dRelief: 'نموذج 3D',
      badge3dScan: 'مسح 3D',
    },
    viewer: {
      verifiedSite3D: 'نموذج 3D حقيقي للمعلم',
      verifiedArtifact3D: 'قطعة أثرية 3D موثّقة',
      educationalStudy3D: 'دراسة معمارية تعليمية 3D',
      blenderModelBadge: 'Blender 5.3 · نموذج معماري تفاعلي 3D',
      blenderModelPrefix: 'نموذج Blender 5.3:',
      photoGalleryMode: 'معرض التصاور الحقيقية',
      panoramaMode: 'بانوراما تفاعلية',
      tabBlender: 'Blender 3D',
      tabScan: 'مسح 3D',
      tab3D: 'نموذج 3D',
      tabStudy: 'دراسة 3D',
      tabGallery: 'التصاور',
      tabPanorama: 'بانوراما 360°',
      resetCamera: 'رجّع الكاميرا',
      fullscreen: 'شاشة كاملة',
      exitFullscreen: 'أخرج من الشاشة الكاملة',
      loading3D: 'نحمّلو في المشهد ثلاثي الأبعاد…',
      loadingBlender: 'نحمّلو في نموذج Blender 3D…',
      webglFallback: 'الـ WebGL موش متوفّر في الجهاز هذا. تفرّج في معرض التصاور الموثّق باش تواصل.',
      attributionLabel: 'المصدر والحقوق',
      viewOnSketchfab: 'شوف على Sketchfab',
      controlsHint: 'اسحب باش تدور · مرّر باش تكرّب · الزر اليمين باش تحرّك',
      transparencyNote: 'ملاحظة أمانة علمية',
      honest3DDisclaimer:
        'المشهد التفاعلي هذا دراسة معمارية تعليمية لتوضيح تخطيط المعلم وأبعاده، وموش مسح بالليزر للمبنى الأصلي.',
      panoHint: 'اسحب يمين ويسار باش تدور في الصورة · مرّر باش تكرّب',
      verifiedPhotoCredit: 'تصويرة حقيقية · ويكيميديا كومنز وأرشيف أثر',
      sourceLink: 'المصدر',
      pauseRotate: 'وقّف الدوران',
      autoRotate: 'دوران أوتوماتيكي',
    },
    details: {
      backToMap: 'رجوع للأطلس',
      backToSites: 'كلّ المعالم التاريخية',
      governorate: 'الولاية',
      region: 'الجهة',
      period: 'الحقبة التاريخية',
      civilizations: 'الحضارات',
      coordinates: 'الإحداثيات',
      unescoSite: 'تراث عالمي لليونسكو',
      overview: 'لمحة عامّة',
      history: 'التاريخ متاعو',
      architecture: 'العمارة والتفاصيل',
      culturalSignificance: 'القيمة الثقافية والتاريخية',
      interestingFacts: 'حاجات لازم تعرفها',
      visitorInfo: 'معلومات للزوار',
      estimatedNote: 'الأوقات وأسوام التذاكر تتبدّل حسب الموسم والأعياد؛ تثبّت مع المعهد الوطني للتراث أو وكالة إحياء التراث.',
      openingHours: 'أوقات الزيارة التقريبية',
      duration: 'الوقت المقترح للزيارة',
      bestSeason: 'أحسن وقت للزيارة',
      tickets: 'ملاحظات الدخول',
      nearbyTitle: 'معالم قريبة ليه',
      sourcesTitle: 'المصادر والمراجع',
      distanceAway: 'بعيد {km} كم',
      readWikipedia: 'اقرا المقال المرجعي',
      realArtifactsTitle: 'اللقى والصور والكنوز الحقيقية من المعلم هذا',
      notFoundTitle: 'ما لقيناش المعلم هذا',
      notFoundDesc: 'المعلم هذا موش موجود في الدليل توا.',
      tunisiaSuffix: '، تونس',
    },
    sites: {
      eyebrow: 'أرشيف التراث التونسي',
      title: 'المعالم التاريخية والعجائب الطبيعية',
      desc: 'دليل كامل يجمع الآثار، العمارة الإسلامية، المتاحف، الحصون الساحلية، الواحات، والقصور الصحراوية في 24 ولاية الكل.',
      sortBy: 'رتّب حسب',
      sortFeatured: 'المختارة',
      sortName: 'الأبجدية',
      sortRegion: 'الجهة (من الشمال للجنوب)',
      sortUnesco: 'اليونسكو الأول',
    },
    regionsPage: {
      eyebrow: 'الأطلس الجغرافي',
      title: 'الجهات التمانية متاع تونس',
      desc: 'شوف كيفاش التضاريس — من سواحل البحر الأبيض وجبال التل للساحل والشطوط والصحراء — صنعت آلاف السنين متاع عمران وحضارة.',
      governoratesLabel: 'الولايات',
      exploreOnMap: 'شوف على الخريطة',
      attractionsInRegion: '{count} معلم',
    },
    about: {
      eyebrow: 'نظرة ثقافية شاملة',
      title: 'على تونس',
      desc: 'في أقصى شمال إفريقيا، على بُعد 140 كم برك من صقلية، تونس تلمّ تلاتة آلاف سنة من التراث المتوسطي والأمازيغي والعربي الإسلامي والصحراوي.',
      coastLabel: 'شريط ساحلي متوسطي',
      unescoCountLabel: 'مواقع تراث عالمي',
      govCountLabel: 'ولاية مغطّاة',
      geographyTitle: 'الجغرافيا وتنوّع المناظر',
      timelineTitle: 'الخط الزمني للحضارات',
      timelineDesc: 'تبّع تلاتاش حقبة تاريخية وادخل طول للمعالم اللي تجسّد كلّ فترة.',
      signatureContribution: 'البصمة المميزة متاع الفترة',
      unescoEyebrow: 'التراث العالمي لليونسكو',
      unescoTitle: 'عشرة مواقع تراث عالمي لليونسكو في تونس',
      unescoDesc: 'من قرطاج ودقة والجم لين جربة (2023) وسيدي بوسعيد (2026)، تونس فيها واحدة من أغنى القوائم العالمية في إفريقيا.',
      architectureTitle: 'العمارة والتقاليد العمرانية',
      gastronomyTitle: 'الماكلة والمطبخ التونسي',
      cultureTitle: 'التقاليد الثقافية الحيّة',
      keySitesLabel: 'أهمّ المعالم',
    },
    categories: {
      archaeological: 'موقع أثري',
      museum: 'متحف',
      religious: 'معلم ديني',
      medina: 'مدينة عتيقة',
      fortress: 'حصن / رباط',
      natural: 'معلم طبيعي',
      desert: 'صحراء وواحة',
      cultural: 'معلم ثقافي',
    },
    regions: {
      north: 'شمال تونس',
      northeast: 'الشمال الشرقي (الوطن القبلي)',
      northwest: 'الشمال الغربي',
      central: 'الوسط التونسي',
      'central-east': 'الوسط الشرقي (الساحل)',
      'central-west': 'الوسط الغربي',
      southeast: 'الجنوب الشرقي',
      southwest: 'الجنوب الغربي (الجريد)',
    },
    footer: {
      tagline: 'متحف رقمي تفاعلي وأطلس سياحي يبرز تاريخ تونس الأصيل وجغرافيتها وعمارتها في الـ24 ولاية الكل.',
      explore: 'استكشف',
      heritage: 'أهمّ المعالم',
      languages: 'اللغات',
      accuracyNote: 'التصاور الموثّقة من ويكيميديا كومنز وأرشيف المعالم؛ نماذج 3D مدمجة من Blender و Sketchfab مع حفظ حقوق أصحابها.',
      rights: 'كنوز تونس — أثر · منصة تراثية وسياحية تفاعلية',
      summaryLine: '24 ولاية · 74 معلم تونسي · 10 مواقع يونسكو',
    },
  },
  en: {
    brand: 'Discover Tunisia',
    brandSubtitle: 'أثر · Heritage Atlas',
    nav: {
      atlas3d: '3D Atlas',
      exploreMap: 'Explore Map',
      historicalSites: 'Historical Sites',
      regions: 'Regions',
      aboutTunisia: 'About Tunisia',
    },
    hero: {
      eyebrow: 'Interactive Digital Heritage Platform',
      title: 'Three thousand years,',
      titleAccent: 'one living map.',
      subtitle:
        'Journey from Carthaginian harbors and Roman hill towns to sacred Islamic medinas and Saharan ksour across all 24 governorates of Tunisia—with verified 3D monuments and authentic historical context.',
      primaryCta: 'Launch 3D Atlas',
      secondaryCta: 'Enter Zaghouan 3D',
      stats: {
        governorates: 'Governorates Covered',
        sites: 'Curated Heritage Sites',
        unesco: 'UNESCO World Heritage',
        years: 'Years of Civilization',
      },
    },
    home: {
      mapPreviewEyebrow: 'Geographic Core',
      mapPreviewTitle: 'Every region, from Tabarka to Tataouine',
      mapPreviewDesc:
        'Explore the real boundaries of Tunisia’s 24 governorates. Filter by archaeological sites, museums, mosques, fortresses, and desert landscapes, or select any pin to launch its 3D view.',
      openFullMap: 'Open Fullscreen Atlas',
      launchAtlas: 'Launch 3D Atlas',
      enterZaghouan: 'Enter Zaghouan 3D',
      govBadgeTitle: '24 Governorates',
      govBadgeSub: 'Real GeoJSON boundaries',
      interactive3DTitle: 'Interactive 3D',
      interactive3DSub: 'Blender & Sketchfab models',
      zaghouanTour: 'Zaghouan 3D Tour',
      mode3D: '3D Relief',
      mode2D: '2D Map',
      loadingRelief: 'Loading Blender 3D Relief Map…',
      mapClickHint: 'Click any marker to open its 3D monument',
      sitesCountBadge: '{count} sites',
      unescoBanner: '10 UNESCO World Heritage Sites · Including Sidi Bou Saïd (2026)',
      featuredEyebrow: 'Signature Heritage',
      featuredTitle: 'Icons of the Mediterranean & Sahara',
      featuredDesc:
        'Begin with Tunisia’s most remarkable landmarks, paired with verified Sketchfab photogrammetry models, Blender 3D scenes, and curated photography.',
      viewAllSites: 'View All Sites',
      civsEyebrow: 'Historical Layers',
      civsTitle: 'Thirteen eras carved in stone',
      civsDesc:
        'Tunisia sits at the crossroads of North Africa and the Mediterranean. Each civilization left enduring cities, harbors, aqueducts, mosques, and desert granaries.',
      exploreTimeline: 'Explore Full Timeline',
      northToSouthEyebrow: 'Regional Diversity',
      northToSouthTitle: 'Eight distinct landscapes',
      northToSouthDesc:
        'Far beyond Tunis and Carthage: cork-oak forests in the northwest, golden wheat plains of Dougga, coastal ribats of the Sahel, salt flats of Jerid, and fortified Berber villages in the south.',
      ctaTitle: 'Step inside Tunisia before you travel',
      ctaDesc:
        'Open the interactive atlas, compare monuments across civilizations, and inspect historic architecture in 3D.',
      ctaButton: 'Launch Interactive Map',
    },
    explore: {
      searchPlaceholder: 'Search sites, cities, governorates, or eras…',
      allCategories: 'All Categories',
      allRegions: 'All Regions',
      only3D: '3D Available',
      onlyUnesco: 'UNESCO Sites',
      resultsCount: '{count} sites found',
      noResults: 'No attractions match your current filters.',
      resetFilters: 'Reset Filters',
      open3D: 'Open 3D Experience',
      viewDetails: 'Full Dossier',
      selectPromptTitle: 'Select a landmark on the map',
      selectPromptDesc: 'Click any marker across Tunisia’s 24 governorates to inspect its history, photography, and 3D viewer.',
      toggleGovernorates: '24 Governorates',
      resetView: 'Reset Map',
      mapLegend: 'Legend',
      basemapLight: 'Atlas',
      basemapTerrain: 'Terrain',
      basemapSatellite: 'Satellite',
      mode3DRelief: '3D Relief Map',
      mode2DSatellite: '2D Satellite Atlas',
      loadingRelief: 'Loading Blender 3D Relief Map of Tunisia…',
      reliefBadge: 'Blender 3D Relief Map · 24 Governorates',
      reliefHint: 'Drag to orbit · Scroll to zoom · Click any pin to open 3D monument',
      presetAll: 'All Tunisia',
      presetNorth: 'North & Zaghouan',
      presetCentral: 'Sahel & Kairouan',
      presetSouth: 'Sahara & Ksour',
      legendUnesco: 'UNESCO World Heritage',
      legend3D: '3D Model / Study Available',
    },
    atlas: {
      backToMap: 'Map',
      map2dBtn: '74-Site 2D Map',
      artifactsBtn: 'Real Artifacts (16)',
      title: 'Treasures of Tunisia',
      subtitle: 'Three millennia in one sunlit land. Choose any monument to step inside.',
      daylight: 'Daylight',
      goldenHour: 'Golden',
      aboutSite: 'About Site',
      artifactsCount: 'Artifacts ({count})',
      artifactsLabel: 'Artifacts',
      startTour: 'Start Tour',
      pauseTour: 'Pause Tour',
      histBg: 'Historical Background',
      highlightsToInspect: 'Highlights to Inspect',
      openFullDossier: 'Open Full Dossier & 3D Photo Scan',
      blenderGalleryTitle: 'Real Tunisian Museum Artifacts',
      blenderGallerySub: 'Authentic museum photographs, verified measurements, Blender 3D relief models & Sketchfab scans',
      blenderTab: 'Blender 3D',
      scanTab: 'Real 3D Scan',
      photoTab: 'Museum Photo',
      resetView: 'Reset View',
      museumLabel: 'Museum: ',
      foundAtLabel: 'Excavated at: ',
      materialSizeLabel: 'Material & Size: ',
      visitDiscoverySite: 'Visit Discovery Site',
      badge3dRelief: '3D Relief',
      badge3dScan: '3D Scan',
    },
    viewer: {
      verifiedSite3D: 'Verified 3D Site Model',
      verifiedArtifact3D: 'Verified 3D Heritage Artifact',
      educationalStudy3D: 'Educational 3D Spatial Study',
      blenderModelBadge: 'Blender 5.3 · Interactive 3D Model',
      blenderModelPrefix: 'Blender 5.3 Architectural Model:',
      photoGalleryMode: 'Photographic Gallery',
      panoramaMode: 'Interactive Panorama',
      tabBlender: 'Blender 3D',
      tabScan: '3D Scan',
      tab3D: '3D Model',
      tabStudy: '3D Study',
      tabGallery: 'Photos',
      tabPanorama: '360° Pan',
      resetCamera: 'Reset Camera',
      fullscreen: 'Fullscreen',
      exitFullscreen: 'Exit Fullscreen',
      loading3D: 'Loading interactive 3D scene…',
      loadingBlender: 'Loading Blender 3D model…',
      webglFallback: 'WebGL is unavailable on this device. Switch to the verified photographic gallery to continue exploring.',
      attributionLabel: 'Source & Attribution',
      viewOnSketchfab: 'View on Sketchfab',
      controlsHint: 'Drag to orbit · Scroll to zoom · Right-drag to pan',
      transparencyNote: 'Transparency Notice',
      honest3DDisclaimer:
        'This interactive Three.js scene is a clearly labeled educational architectural study illustrating the monument’s spatial layout and proportions—not a photogrammetric laser scan.',
      panoHint: 'Drag horizontally to look across the photograph · Scroll to zoom',
      verifiedPhotoCredit: 'Verified photograph · Wikimedia Commons & Archive',
      sourceLink: 'Source',
      pauseRotate: 'Pause rotation',
      autoRotate: 'Auto-rotate',
    },
    details: {
      backToMap: 'Back to Atlas',
      backToSites: 'All Historical Sites',
      governorate: 'Governorate',
      region: 'Region',
      period: 'Historical Period',
      civilizations: 'Civilization',
      coordinates: 'Coordinates',
      unescoSite: 'UNESCO World Heritage',
      overview: 'Overview',
      history: 'Historical Background',
      architecture: 'Architectural Characteristics',
      culturalSignificance: 'Cultural Significance',
      interestingFacts: 'Notable Facts',
      visitorInfo: 'Visitor Information',
      estimatedNote: 'Hours and fees can vary by season and public holiday; verify locally with Tunisia’s INP/AMVPPC.',
      openingHours: 'Typical Hours',
      duration: 'Recommended Visit',
      bestSeason: 'Best Season',
      tickets: 'Admission Notes',
      nearbyTitle: 'Nearby Heritage Sites',
      sourcesTitle: 'References & Credits',
      distanceAway: '{km} km away',
      readWikipedia: 'Read reference article',
      realArtifactsTitle: 'Real Museum Artifacts & Diagrams from This Site',
      notFoundTitle: 'Attraction not found',
      notFoundDesc: 'We could not locate this heritage entry.',
      tunisiaSuffix: ', Tunisia',
    },
    sites: {
      eyebrow: 'Heritage Archive',
      title: 'Historical Sites & Natural Wonders',
      desc: 'A curated directory spanning archaeology, Islamic architecture, museums, coastal forts, oases, and Saharan ksour across all 24 Tunisian governorates.',
      sortBy: 'Sort by',
      sortFeatured: 'Featured',
      sortName: 'Alphabetical',
      sortRegion: 'Region (North → South)',
      sortUnesco: 'UNESCO First',
    },
    regionsPage: {
      eyebrow: 'Geographic Atlas',
      title: 'The Eight Regions of Tunisia',
      desc: 'Discover how geography—Mediterranean capes, Tell mountains, the Sahel coast, central steppes, and the Grand Erg Oriental—shaped millennia of settlement.',
      governoratesLabel: 'Governorates',
      exploreOnMap: 'Explore on Map',
      attractionsInRegion: '{count} sites',
    },
    about: {
      eyebrow: 'Cultural Overview',
      title: 'About Tunisia',
      desc: 'At the northernmost tip of Africa, just 140 kilometers from Sicily, Tunisia compresses three millennia of Mediterranean, Amazigh, Arab-Islamic, and Saharan heritage into one remarkable country.',
      coastLabel: 'Mediterranean Coast',
      unescoCountLabel: 'UNESCO Sites',
      govCountLabel: 'Governorates',
      geographyTitle: 'Geography & Contrasts',
      timelineTitle: 'Civilizations Timeline',
      timelineDesc: 'Follow thirteen historical eras and jump straight to the monuments that embody each civilization.',
      signatureContribution: 'Signature Contribution',
      unescoEyebrow: 'UNESCO World Heritage',
      unescoTitle: 'Ten UNESCO World Heritage Sites',
      unescoDesc: 'From Carthage and Dougga (1979–1997) to Djerba (2023) and Sidi Bou Saïd (2026), Tunisia holds one of the richest concentrations of World Heritage sites in Africa.',
      architectureTitle: 'Architectural Traditions',
      gastronomyTitle: 'Food & Gastronomy',
      cultureTitle: 'Living Cultural Traditions',
      keySitesLabel: 'Key Sites',
    },
    categories: {
      archaeological: 'Archaeological Site',
      museum: 'Museum',
      religious: 'Religious Monument',
      medina: 'Historic Medina',
      fortress: 'Fortress / Ribat',
      natural: 'Natural Attraction',
      desert: 'Desert & Oasis',
      cultural: 'Cultural Landmark',
    },
    regions: {
      north: 'Northern Tunisia',
      northeast: 'Northeastern Tunisia (Cap Bon)',
      northwest: 'Northwestern Tunisia',
      central: 'Central Tunisia',
      'central-east': 'Eastern Central (Sahel)',
      'central-west': 'Western Central (High Tell)',
      southeast: 'Southeastern Tunisia',
      southwest: 'Southwestern Tunisia (Jerid)',
    },
    footer: {
      tagline: 'An interactive digital museum and tourism atlas celebrating Tunisia’s authentic history, geography, and architecture across all 24 governorates.',
      explore: 'Explore',
      heritage: 'Heritage',
      languages: 'Languages',
      accuracyNote: 'Photographs sourced from Wikimedia Commons; 3D models embedded from Blender and Sketchfab creators with attribution.',
      rights: 'Discover Tunisia — أثر · Educational & Tourism Platform',
      summaryLine: '24 Governorates · 74 Curated Sites · 10 UNESCO',
    },
  },
  fr: {
    brand: 'Discover Tunisia',
    brandSubtitle: 'أثر · Atlas du Patrimoine',
    nav: {
      atlas3d: 'Atlas 3D',
      exploreMap: 'Explorer la carte',
      historicalSites: 'Sites historiques',
      regions: 'Régions',
      aboutTunisia: 'À propos',
    },
    hero: {
      eyebrow: 'Plateforme Numérique du Patrimoine',
      title: 'Trois mille ans,',
      titleAccent: 'une carte vivante.',
      subtitle:
        'Voyagez des ports carthaginois et cités romaines aux médinas islamiques et ksour sahariens à travers les 24 gouvernorats de Tunisie — avec des modèles 3D vérifiés et un contexte historique authentique.',
      primaryCta: 'Lancer l’Atlas 3D',
      secondaryCta: 'Entrer à Zaghouan 3D',
      stats: {
        governorates: 'Gouvernorats couverts',
        sites: 'Sites patrimoniaux',
        unesco: 'Sites UNESCO',
        years: 'Ans de civilisation',
      },
    },
    home: {
      mapPreviewEyebrow: 'Cœur Géographique',
      mapPreviewTitle: 'Chaque région, de Tabarka à Tataouine',
      mapPreviewDesc:
        'Explorez les frontières réelles des 24 gouvernorats tunisiens. Filtrez par sites archéologiques, musées, mosquées, forteresses et paysages sahariens.',
      openFullMap: 'Ouvrir l’Atlas plein écran',
      launchAtlas: 'Ouvrir l’Atlas 3D',
      enterZaghouan: 'Temple de Zaghouan 3D',
      govBadgeTitle: '24 Gouvernorats',
      govBadgeSub: 'Limites GeoJSON réelles',
      interactive3DTitle: '3D Interactive',
      interactive3DSub: 'Modèles Blender & Sketchfab',
      zaghouanTour: 'Visite Zaghouan 3D',
      mode3D: 'Relief 3D',
      mode2D: 'Carte 2D',
      loadingRelief: 'Chargement du relief 3D…',
      mapClickHint: 'Cliquez sur un repère pour ouvrir son monument 3D',
      sitesCountBadge: '{count} sites',
      unescoBanner: '10 sites UNESCO · Dont Sidi Bou Saïd (2026)',
      featuredEyebrow: 'Patrimoine Emblématique',
      featuredTitle: 'Icônes de la Méditerranée & du Sahara',
      featuredDesc:
        'Commencez par les monuments majeurs de Tunisie, accompagnés de modèles 3D Sketchfab vérifiés et de photographies documentées.',
      viewAllSites: 'Voir tous les sites',
      civsEyebrow: 'Strates Historiques',
      civsTitle: 'Treize époques gravées dans la pierre',
      civsDesc:
        'Carrefour entre l’Afrique du Nord et la Méditerranée, chaque civilisation a façonné ports, aqueducs, mosquées et greniers du désert.',
      exploreTimeline: 'Voir la chronologie complète',
      northToSouthEyebrow: 'Diversité Régionale',
      northToSouthTitle: 'Huit paysages distincts',
      northToSouthDesc:
        'Bien au-delà de Tunis et Carthage : forêts de chênes-lièges du Nord-Ouest, collines de Dougga, ribats du Sahel, chotts du Jérid et villages berbères du Sud.',
      ctaTitle: 'Entrez en Tunisie avant votre voyage',
      ctaDesc: 'Ouvrez l’atlas interactif, comparez les civilisations et explorez l’architecture historique en 3D.',
      ctaButton: 'Lancer la carte interactive',
    },
    explore: {
      searchPlaceholder: 'Rechercher un site, une ville, un gouvernorat…',
      allCategories: 'Toutes catégories',
      allRegions: 'Toutes régions',
      only3D: '3D disponible',
      onlyUnesco: 'Sites UNESCO',
      resultsCount: '{count} sites trouvés',
      noResults: 'Aucun site ne correspond à vos filtres.',
      resetFilters: 'Réinitialiser',
      open3D: 'Ouvrir la vue 3D',
      viewDetails: 'Dossier complet',
      selectPromptTitle: 'Sélectionnez un monument sur la carte',
      selectPromptDesc: 'Cliquez sur un repère dans les 24 gouvernorats pour ouvrir son histoire, ses photos et sa vue 3D.',
      toggleGovernorates: '24 Gouvernorats',
      resetView: 'Recentrer',
      mapLegend: 'Légende',
      basemapLight: 'Atlas',
      basemapTerrain: 'Relief',
      basemapSatellite: 'Satellite',
      mode3DRelief: 'Carte Relief 3D',
      mode2DSatellite: 'Atlas Satellite 2D',
      loadingRelief: 'Chargement de la carte 3D…',
      reliefBadge: 'Carte Relief 3D · 24 Gouvernorats',
      reliefHint: 'Glisser pour pivoter · Molette pour zoomer · Cliquer sur un repère',
      presetAll: 'Toute la Tunisie',
      presetNorth: 'Nord & Zaghouan',
      presetCentral: 'Sahel & Kairouan',
      presetSouth: 'Sahara & Ksour',
      legendUnesco: 'Patrimoine mondial UNESCO',
      legend3D: 'Modèle / Étude 3D disponible',
    },
    atlas: {
      backToMap: 'Carte',
      map2dBtn: 'Carte 2D (74 sites)',
      artifactsBtn: 'Artefacts réels (16)',
      title: 'Trésors de Tunisie',
      subtitle: 'Trois millénaires sur une terre ensoleillée. Choisissez un monument.',
      daylight: 'Jour',
      goldenHour: 'Doré',
      aboutSite: 'À propos',
      artifactsCount: 'Artefacts ({count})',
      artifactsLabel: 'Artefacts',
      startTour: 'Démarrer',
      pauseTour: 'Pause',
      histBg: 'Contexte historique',
      highlightsToInspect: 'Points d’intérêt',
      openFullDossier: 'Ouvrir le dossier complet & scan 3D',
      blenderGalleryTitle: 'Artefacts Authentiques des Musées Tunisiens',
      blenderGallerySub: 'Photographies réelles, dimensions vérifiées, reliefs 3D Blender et scans Sketchfab',
      blenderTab: 'Blender 3D',
      scanTab: 'Scan 3D réel',
      photoTab: 'Photo du musée',
      resetView: 'Réinitialiser',
      museumLabel: 'Musée : ',
      foundAtLabel: 'Découvert à : ',
      materialSizeLabel: 'Matière & Dimensions : ',
      visitDiscoverySite: 'Visiter le site',
      badge3dRelief: 'Relief 3D',
      badge3dScan: 'Scan 3D',
    },
    viewer: {
      verifiedSite3D: 'Modèle 3D vérifié du site',
      verifiedArtifact3D: 'Artefact patrimonial 3D vérifié',
      educationalStudy3D: 'Étude spatiale 3D éducative',
      blenderModelBadge: 'Blender 5.3 · Modèle architectural 3D',
      blenderModelPrefix: 'Modèle architectural Blender 5.3 :',
      photoGalleryMode: 'Galerie photo',
      panoramaMode: 'Panorama interactif',
      tabBlender: 'Blender 3D',
      tabScan: 'Scan 3D',
      tab3D: 'Modèle 3D',
      tabStudy: 'Étude 3D',
      tabGallery: 'Photos',
      tabPanorama: 'Pan 360°',
      resetCamera: 'Réinitialiser',
      fullscreen: 'Plein écran',
      exitFullscreen: 'Quitter plein écran',
      loading3D: 'Chargement de la scène 3D…',
      loadingBlender: 'Chargement du modèle Blender 3D…',
      webglFallback: 'WebGL est indisponible sur cet appareil. Utilisez la galerie photographique vérifiée.',
      attributionLabel: 'Source & Crédit',
      viewOnSketchfab: 'Voir sur Sketchfab',
      controlsHint: 'Glisser pour pivoter · Molette pour zoomer · Clic droit pour déplacer',
      transparencyNote: 'Note de transparence',
      honest3DDisclaimer:
        'Cette scène Three.js est une étude architecturale éducative illustrant les proportions du monument — il ne s’agit pas d’un scan photogrammétrique.',
      panoHint: 'Glisser horizontalement pour explorer · Molette pour zoomer',
      verifiedPhotoCredit: 'Photographie vérifiée · Wikimedia Commons',
      sourceLink: 'Source',
      pauseRotate: 'Pause rotation',
      autoRotate: 'Rotation auto',
    },
    details: {
      backToMap: 'Retour à l’atlas',
      backToSites: 'Tous les sites',
      governorate: 'Gouvernorat',
      region: 'Région',
      period: 'Période historique',
      civilizations: 'Civilisation',
      coordinates: 'Coordonnées',
      unescoSite: 'Patrimoine mondial UNESCO',
      overview: 'Aperçu',
      history: 'Contexte historique',
      architecture: 'Caractéristiques architecturales',
      culturalSignificance: 'Importance culturelle',
      interestingFacts: 'Faits marquants',
      visitorInfo: 'Informations pratiques',
      estimatedNote: 'Les horaires et tarifs varient selon la saison ; vérifiez auprès de l’INP / AMVPPC.',
      openingHours: 'Horaires indicatifs',
      duration: 'Durée conseillée',
      bestSeason: 'Meilleure saison',
      tickets: 'Billetterie',
      nearbyTitle: 'Sites patrimoniaux à proximité',
      sourcesTitle: 'Références & Crédits',
      distanceAway: 'à {km} km',
      readWikipedia: 'Consulter l’article de référence',
      realArtifactsTitle: 'Artefacts réels et plans de ce site',
      notFoundTitle: 'Site introuvable',
      notFoundDesc: 'Nous n’avons pas trouvé ce site patrimonial.',
      tunisiaSuffix: ', Tunisie',
    },
    sites: {
      eyebrow: 'Archives du Patrimoine',
      title: 'Sites historiques & merveilles naturelles',
      desc: 'Un répertoire couvrant archéologie, architecture islamique, musées, forteresses, oasis et ksour dans les 24 gouvernorats.',
      sortBy: 'Trier par',
      sortFeatured: 'Sélection',
      sortName: 'Alphabétique',
      sortRegion: 'Région (Nord → Sud)',
      sortUnesco: 'UNESCO d’abord',
    },
    regionsPage: {
      eyebrow: 'Atlas Géographique',
      title: 'Les huit régions de Tunisie',
      desc: 'Découvrez comment le relief — caps méditerranéens, montagnes du Tell, Sahel, steppes et Grand Erg Oriental — a façonné des millénaires d’histoire.',
      governoratesLabel: 'Gouvernorats',
      exploreOnMap: 'Voir sur la carte',
      attractionsInRegion: '{count} sites',
    },
    about: {
      eyebrow: 'Aperçu Culturel',
      title: 'À propos de la Tunisie',
      desc: 'À la pointe nord de l’Afrique, la Tunisie concentre trois millénaires d’héritage méditerranéen, amazigh, arabo-islamique et saharien.',
      coastLabel: 'Côte méditerranéenne',
      unescoCountLabel: 'Sites UNESCO',
      govCountLabel: 'Gouvernorats',
      geographyTitle: 'Géographie & Contrastes',
      timelineTitle: 'Chronologie des civilisations',
      timelineDesc: 'Parcourez treize périodes historiques et accédez aux monuments emblématiques de chacune.',
      signatureContribution: 'Contribution majeure',
      unescoEyebrow: 'Patrimoine mondial UNESCO',
      unescoTitle: 'Dix sites du patrimoine mondial UNESCO',
      unescoDesc: 'De Carthage et Dougga à Djerba (2023) et Sidi Bou Saïd (2026), la Tunisie abrite un patrimoine exceptionnel.',
      architectureTitle: 'Traditions architecturales',
      gastronomyTitle: 'Gastronomie tunisienne',
      cultureTitle: 'Traditions vivantes',
      keySitesLabel: 'Sites clés',
    },
    categories: {
      archaeological: 'Site archéologique',
      museum: 'Musée',
      religious: 'Monument religieux',
      medina: 'Médina historique',
      fortress: 'Forteresse / Ribat',
      natural: 'Site naturel',
      desert: 'Désert & Oasis',
      cultural: 'Lieu culturel',
    },
    regions: {
      north: 'Nord de la Tunisie',
      northeast: 'Nord-Est (Cap Bon)',
      northwest: 'Nord-Ouest',
      central: 'Centre',
      'central-east': 'Centre-Est (Sahel)',
      'central-west': 'Centre-Ouest (Haut Tell)',
      southeast: 'Sud-Est',
      southwest: 'Sud-Ouest (Jérid)',
    },
    footer: {
      tagline: 'Un musée numérique interactif et atlas touristique célébrant l’histoire authentique de la Tunisie à travers ses 24 gouvernorats.',
      explore: 'Explorer',
      heritage: 'Patrimoine',
      languages: 'Langues',
      accuracyNote: 'Photos issues de Wikimedia Commons ; modèles 3D Sketchfab et Blender crédités.',
      rights: 'Discover Tunisia — أثر · Plateforme éducative & touristique',
      summaryLine: '24 Gouvernorats · 74 Sites · 10 UNESCO',
    },
  },
  de: {
    brand: 'Discover Tunisia',
    brandSubtitle: 'أثر · Kulturerbe-Atlas',
    nav: {
      atlas3d: '3D-Atlas',
      exploreMap: 'Karte entdecken',
      historicalSites: 'Historische Stätten',
      regions: 'Regionen',
      aboutTunisia: 'Über Tunesien',
    },
    hero: {
      eyebrow: 'Interaktive Kulturerbe-Plattform',
      title: 'Dreitausend Jahre,',
      titleAccent: 'eine lebendige Karte.',
      subtitle:
        'Reisen Sie von karthagischen Häfen und römischen Städten bis zu islamischen Medinas und Berber-Ksour durch alle 24 Gouvernorate Tunesiens — mit verifizierten 3D-Modellen.',
      primaryCta: '3D-Atlas starten',
      secondaryCta: 'Zaghouan 3D öffnen',
      stats: {
        governorates: 'Gouvernorate',
        sites: 'Kulturerbestätten',
        unesco: 'UNESCO-Welterbe',
        years: 'Jahre Zivilisation',
      },
    },
    home: {
      mapPreviewEyebrow: 'Geografischer Kern',
      mapPreviewTitle: 'Jede Region von Tabarka bis Tataouine',
      mapPreviewDesc: 'Entdecken Sie alle 24 Gouvernorate Tunesiens mit Filtern für Archäologie, Museen, Moscheen, Festungen und Wüstenlandschaften.',
      openFullMap: 'Vollbild-Atlas öffnen',
      launchAtlas: '3D-Atlas öffnen',
      enterZaghouan: 'Zaghouan 3D betreten',
      govBadgeTitle: '24 Gouvernorate',
      govBadgeSub: 'Echte GeoJSON-Grenzen',
      interactive3DTitle: 'Interaktives 3D',
      interactive3DSub: 'Blender & Sketchfab Modelle',
      zaghouanTour: 'Zaghouan 3D Tour',
      mode3D: '3D-Relief',
      mode2D: '2D-Karte',
      loadingRelief: '3D-Reliefkarte wird geladen…',
      mapClickHint: 'Auf einen Marker klicken, um das 3D-Denkmal zu öffnen',
      sitesCountBadge: '{count} Stätten',
      unescoBanner: '10 UNESCO-Welterbestätten · Inkl. Sidi Bou Saïd (2026)',
      featuredEyebrow: 'Herausragendes Erbe',
      featuredTitle: 'Ikonen des Mittelmeers & der Sahara',
      featuredDesc: 'Entdecken Sie Tunesiens bedeutendste Monumente mit Sketchfab-3D-Modellen und dokumentierter Fotografie.',
      viewAllSites: 'Alle Stätten ansehen',
      civsEyebrow: 'Historische Schichten',
      civsTitle: 'Dreizehn Epochen in Stein gemeißelt',
      civsDesc: 'Jede Zivilisation am Kreuzweg des Mittelmeers hinterließ Häfen, Aquädukte, Moscheen und Speicherburgen.',
      exploreTimeline: 'Vollständige Zeitleiste',
      northToSouthEyebrow: 'Regionale Vielfalt',
      northToSouthTitle: 'Acht charakteristische Landschaften',
      northToSouthDesc: 'Von den Korkeichenwäldern im Nordwesten über Dougga und die Sahel-Küste bis zu den Oasen und Ksour des Südens.',
      ctaTitle: 'Betreten Sie Tunesien vor Ihrer Reise',
      ctaDesc: 'Öffnen Sie den interaktiven Atlas und erkunden Sie historische Architektur in 3D.',
      ctaButton: 'Interaktive Karte starten',
    },
    explore: {
      searchPlaceholder: 'Stätte, Stadt, Gouvernorat oder Epoche suchen…',
      allCategories: 'Alle Kategorien',
      allRegions: 'Alle Regionen',
      only3D: '3D verfügbar',
      onlyUnesco: 'UNESCO-Stätten',
      resultsCount: '{count} Stätten gefunden',
      noResults: 'Keine Stätten entsprechen Ihren Filtern.',
      resetFilters: 'Filter zurücksetzen',
      open3D: '3D-Ansicht öffnen',
      viewDetails: 'Details',
      selectPromptTitle: 'Wählen Sie ein Monument auf der Karte',
      selectPromptDesc: 'Klicken Sie auf einen Marker in einem der 24 Gouvernorate für Geschichte, Fotos und 3D-Viewer.',
      toggleGovernorates: '24 Gouvernorate',
      resetView: 'Karte zentrieren',
      mapLegend: 'Legende',
      basemapLight: 'Atlas',
      basemapTerrain: 'Gelände',
      basemapSatellite: 'Satellit',
      mode3DRelief: '3D-Reliefkarte',
      mode2DSatellite: '2D-Satellitenatlas',
      loadingRelief: '3D-Reliefkarte von Tunesien wird geladen…',
      reliefBadge: 'Blender 3D-Reliefkarte · 24 Gouvernorate',
      reliefHint: 'Ziehen: Drehen · Scrollen: Zoom · Marker klicken',
      presetAll: 'Ganz Tunesien',
      presetNorth: 'Norden & Zaghouan',
      presetCentral: 'Sahel & Kairouan',
      presetSouth: 'Sahara & Ksour',
      legendUnesco: 'UNESCO-Welterbe',
      legend3D: '3D-Modell verfügbar',
    },
    atlas: {
      backToMap: 'Karte',
      map2dBtn: '74-Stätten 2D-Karte',
      artifactsBtn: 'Echte Artefakte (16)',
      title: 'Schätze Tunesiens',
      subtitle: 'Drei Jahrtausende Geschichte. Wählen Sie ein Monument.',
      daylight: 'Tageslicht',
      goldenHour: 'Goldene Stunde',
      aboutSite: 'Über die Stätte',
      artifactsCount: 'Artefakte ({count})',
      artifactsLabel: 'Artefakte',
      startTour: 'Tour starten',
      pauseTour: 'Tour pausieren',
      histBg: 'Historischer Hintergrund',
      highlightsToInspect: 'Sehenswürdigkeiten',
      openFullDossier: 'Vollständiges Dossier & Fotos öffnen',
      blenderGalleryTitle: 'Echte Tunesische Museumsartefakte',
      blenderGallerySub: 'Authentische Museumsfotos, Maße, Blender 3D-Modelle & Sketchfab-Scans',
      blenderTab: 'Blender 3D',
      scanTab: 'Echter 3D-Scan',
      photoTab: 'Museumsfoto',
      resetView: 'Ansicht zurücksetzen',
      museumLabel: 'Museum: ',
      foundAtLabel: 'Ausgegraben in: ',
      materialSizeLabel: 'Material & Größe: ',
      visitDiscoverySite: 'Fundort besuchen',
      badge3dRelief: '3D-Relief',
      badge3dScan: '3D-Scan',
    },
    viewer: {
      verifiedSite3D: 'Verifiziertes 3D-Geländemodell',
      verifiedArtifact3D: 'Verifiziertes 3D-Artefakt',
      educationalStudy3D: 'Pädagogische 3D-Raumstudie',
      blenderModelBadge: 'Blender 5.3 · Interaktives 3D-Modell',
      blenderModelPrefix: 'Blender 5.3 Architekturmodell:',
      photoGalleryMode: 'Fotogalerie',
      panoramaMode: 'Interaktives Panorama',
      tabBlender: 'Blender 3D',
      tabScan: '3D-Scan',
      tab3D: '3D-Modell',
      tabStudy: '3D-Studie',
      tabGallery: 'Fotos',
      tabPanorama: '360°-Pan',
      resetCamera: 'Kamera zurücksetzen',
      fullscreen: 'Vollbild',
      exitFullscreen: 'Vollbild beenden',
      loading3D: '3D-Szene wird geladen…',
      loadingBlender: 'Blender 3D-Modell wird geladen…',
      webglFallback: 'WebGL ist nicht verfügbar. Nutzen Sie die verifizierte Fotogalerie.',
      attributionLabel: 'Quelle & Lizenz',
      viewOnSketchfab: 'Auf Sketchfab ansehen',
      controlsHint: 'Ziehen: Drehen · Scrollen: Zoom · Rechtsklick: Verschieben',
      transparencyNote: 'Transparenzhinweis',
      honest3DDisclaimer:
        'Diese Three.js-Szene ist eine pädagogische Architekturstudie zur räumlichen Orientierung — kein photogrammetrischer Laserscan.',
      panoHint: 'Horizontal ziehen · Scrollen zum Zoomen',
      verifiedPhotoCredit: 'Verifiziertes Foto · Wikimedia Commons',
      sourceLink: 'Quelle',
      pauseRotate: 'Drehung pausieren',
      autoRotate: 'Auto-Drehung',
    },
    details: {
      backToMap: 'Zurück zur Karte',
      backToSites: 'Alle Stätten',
      governorate: 'Gouvernorat',
      region: 'Region',
      period: 'Epoche',
      civilizations: 'Zivilisation',
      coordinates: 'Koordinaten',
      unescoSite: 'UNESCO-Welterbe',
      overview: 'Überblick',
      history: 'Historischer Hintergrund',
      architecture: 'Architektur',
      culturalSignificance: 'Kulturelle Bedeutung',
      interestingFacts: 'Wissenswertes',
      visitorInfo: 'Besucherinformationen',
      estimatedNote: 'Zeiten und Preise können saisonal variieren; bitte lokal beim INP / AMVPPC prüfen.',
      openingHours: 'Übliche Öffnungszeiten',
      duration: 'Empfohlene Dauer',
      bestSeason: 'Beste Reisezeit',
      tickets: 'Eintrittshinweise',
      nearbyTitle: 'Nahegelegene Stätten',
      sourcesTitle: 'Quellen & Bildnachweise',
      distanceAway: '{km} km entfernt',
      readWikipedia: 'Referenzartikel lesen',
      realArtifactsTitle: 'Echte Museumsartefakte dieser Stätte',
      notFoundTitle: 'Stätte nicht gefunden',
      notFoundDesc: 'Dieser Eintrag wurde nicht gefunden.',
      tunisiaSuffix: ', Tunesien',
    },
    sites: {
      eyebrow: 'Kulturerbe-Archiv',
      title: 'Historische Stätten & Naturwunder',
      desc: 'Ein Verzeichnis von Archäologie, islamischer Baukunst, Museen, Festungen, Oasen und Ksour in allen 24 Gouvernoraten.',
      sortBy: 'Sortieren nach',
      sortFeatured: 'Empfohlen',
      sortName: 'Alphabetisch',
      sortRegion: 'Region (Nord → Süd)',
      sortUnesco: 'UNESCO zuerst',
    },
    regionsPage: {
      eyebrow: 'Geografischer Atlas',
      title: 'Die acht Regionen Tunesiens',
      desc: 'Wie Küsten, Tellgebirge, Sahel, Salzseen und Sahara Jahrtausende der Geschichte prägten.',
      governoratesLabel: 'Gouvernorate',
      exploreOnMap: 'Auf Karte zeigen',
      attractionsInRegion: '{count} Stätten',
    },
    about: {
      eyebrow: 'Kultureller Überblick',
      title: 'Über Tunesien',
      desc: 'An der Nordspitze Afrikas vereint Tunesien drei Jahrtausende mediterranes, amazighisches, arabisch-islamisches und saharisches Erbe.',
      coastLabel: 'Mittelmeerküste',
      unescoCountLabel: 'UNESCO-Stätten',
      govCountLabel: 'Gouvernorate',
      geographyTitle: 'Geografie & Kontraste',
      timelineTitle: 'Zeitleiste der Zivilisationen',
      timelineDesc: 'Folgen Sie dreizehn Epochen direkt zu den zugehörigen Monumenten.',
      signatureContribution: 'Wichtiger Beitrag',
      unescoEyebrow: 'UNESCO-Welterbe',
      unescoTitle: 'Zehn UNESCO-Welterbestätten',
      unescoDesc: 'Von Karthago und Dougga bis Djerba (2023) und Sidi Bou Saïd (2026).',
      architectureTitle: 'Architekturtraditionen',
      gastronomyTitle: 'Küche & Gastronomie',
      cultureTitle: 'Lebendige Kultur',
      keySitesLabel: 'Schlüsselstätten',
    },
    categories: {
      archaeological: 'Archäologische Stätte',
      museum: 'Museum',
      religious: 'Religiöses Denkmal',
      medina: 'Historische Medina',
      fortress: 'Festung / Ribat',
      natural: 'Naturattraktion',
      desert: 'Wüste & Oase',
      cultural: 'Kulturelles Wahrzeichen',
    },
    regions: {
      north: 'Nordtunesien',
      northeast: 'Nordosten (Cap Bon)',
      northwest: 'Nordwesten',
      central: 'Zentraltunesien',
      'central-east': 'Zentralosten (Sahel)',
      'central-west': 'Zentralwesten',
      southeast: 'Südosten',
      southwest: 'Südwesten (Jerid)',
    },
    footer: {
      tagline: 'Ein interaktives digitales Museum und Tourismus-Atlas für Tunesiens Geschichte und Architektur.',
      explore: 'Entdecken',
      heritage: 'Erbe',
      languages: 'Sprachen',
      accuracyNote: 'Fotos von Wikimedia Commons; 3D-Modelle von Blender & Sketchfab mit Quellenangabe.',
      rights: 'Discover Tunisia — أثر · Bildungs- & Tourismusplattform',
      summaryLine: '24 Gouvernorate · 74 Stätten · 10 UNESCO',
    },
  },
  it: {
    brand: 'Discover Tunisia',
    brandSubtitle: 'أثر · Atlante del Patrimonio',
    nav: {
      atlas3d: 'Atlante 3D',
      exploreMap: 'Esplora la mappa',
      historicalSites: 'Siti storici',
      regions: 'Regioni',
      aboutTunisia: 'Scopri la Tunisia',
    },
    hero: {
      eyebrow: 'Piattaforma Digitale del Patrimonio',
      title: 'Tremila anni,',
      titleAccent: 'una mappa viva.',
      subtitle:
        'Viaggia dai porti cartaginesi e dalle città romane alle medine islamiche e agli ksour sahariani attraverso tutti i 24 governatorati della Tunisia, con modelli 3D verificati.',
      primaryCta: 'Avvia Atlante 3D',
      secondaryCta: 'Entra a Zaghouan 3D',
      stats: {
        governorates: 'Governatorati',
        sites: 'Siti selezionati',
        unesco: 'Siti UNESCO',
        years: 'Anni di civiltà',
      },
    },
    home: {
      mapPreviewEyebrow: 'Cuore Geografico',
      mapPreviewTitle: 'Ogni regione, da Tabarka a Tataouine',
      mapPreviewDesc: 'Esplora i confini reali dei 24 governatorati tunisini con filtri per siti archeologici, musei, moschee, fortezze e deserto.',
      openFullMap: 'Apri Atlante a schermo intero',
      launchAtlas: 'Avvia Atlante 3D',
      enterZaghouan: 'Entra a Zaghouan 3D',
      govBadgeTitle: '24 Governatorati',
      govBadgeSub: 'Confini GeoJSON reali',
      interactive3DTitle: '3D Interattivo',
      interactive3DSub: 'Modelli Blender e Sketchfab',
      zaghouanTour: 'Tour Zaghouan 3D',
      mode3D: 'Rilievo 3D',
      mode2D: 'Mappa 2D',
      loadingRelief: 'Caricamento mappa 3D…',
      mapClickHint: 'Clicca su un punto per aprire il monumento 3D',
      sitesCountBadge: '{count} siti',
      unescoBanner: '10 Siti Patrimonio UNESCO · Incluso Sidi Bou Saïd (2026)',
      featuredEyebrow: 'Patrimonio Iconico',
      featuredTitle: 'Meraviglie del Mediterraneo e del Sahara',
      featuredDesc: 'Scopri i monumenti principali con modelli 3D Sketchfab verificati e gallerie fotografiche autentiche.',
      viewAllSites: 'Tutti i siti',
      civsEyebrow: 'Strati Storici',
      civsTitle: 'Tredici epoche scolpite nella pietra',
      civsDesc: 'Al crocevia del Mediterraneo, ogni civiltà ha lasciato porti, acquedotti, moschee e granai fortificati.',
      exploreTimeline: 'Esplora la linea del tempo',
      northToSouthEyebrow: 'Diversità Regionale',
      northToSouthTitle: 'Otto paesaggi distinti',
      northToSouthDesc: 'Oltre Tunisi e Cartagine: foreste del nord-ovest, colline di Dougga, ribat del Sahel, laghi salati e villaggi berberi.',
      ctaTitle: 'Entra in Tunisia prima del viaggio',
      ctaDesc: 'Apri l’atlante interattivo e osserva l’architettura storica in 3D.',
      ctaButton: 'Avvia la mappa interattiva',
    },
    explore: {
      searchPlaceholder: 'Cerca siti, città, governatorati o epoche…',
      allCategories: 'Tutte le categorie',
      allRegions: 'Tutte le regioni',
      only3D: '3D disponibile',
      onlyUnesco: 'Siti UNESCO',
      resultsCount: '{count} siti trovati',
      noResults: 'Nessun sito corrisponde ai filtri selezionati.',
      resetFilters: 'Reimposta',
      open3D: 'Apri vista 3D',
      viewDetails: 'Scheda completa',
      selectPromptTitle: 'Seleziona un monumento sulla mappa',
      selectPromptDesc: 'Clicca su un punto nei 24 governatorati per storia, foto e visualizzatore 3D.',
      toggleGovernorates: '24 Governatorati',
      resetView: 'Centra mappa',
      mapLegend: 'Legenda',
      basemapLight: 'Atlante',
      basemapTerrain: 'Rilievo',
      basemapSatellite: 'Satellite',
      mode3DRelief: 'Mappa Rilievo 3D',
      mode2DSatellite: 'Atlante Satellite 2D',
      loadingRelief: 'Caricamento mappa rilievo 3D…',
      reliefBadge: 'Mappa Rilievo 3D · 24 Governatorati',
      reliefHint: 'Trascina per ruotare · Scorri per zoomare · Clicca su un punto',
      presetAll: 'Tutta la Tunisia',
      presetNorth: 'Nord & Zaghouan',
      presetCentral: 'Sahel & Kairouan',
      presetSouth: 'Sahara & Ksour',
      legendUnesco: 'Patrimonio UNESCO',
      legend3D: 'Modello 3D disponibile',
    },
    atlas: {
      backToMap: 'Mappa',
      map2dBtn: 'Mappa 2D (74 siti)',
      artifactsBtn: 'Reperti reali (16)',
      title: 'Tesori della Tunisia',
      subtitle: 'Tremila anni in una terra luminosa. Scegli un monumento.',
      daylight: 'Giorno',
      goldenHour: 'Tramonto',
      aboutSite: 'Sul sito',
      artifactsCount: 'Reperti ({count})',
      artifactsLabel: 'Reperti',
      startTour: 'Inizia Tour',
      pauseTour: 'Pausa',
      histBg: 'Contesto storico',
      highlightsToInspect: 'Punti salienti',
      openFullDossier: 'Apri scheda completa & foto 3D',
      blenderGalleryTitle: 'Reperti Autentici dei Musei Tunisini',
      blenderGallerySub: 'Fotografie reali, dimensioni verificate, modelli 3D Blender e scansioni Sketchfab',
      blenderTab: 'Blender 3D',
      scanTab: 'Scansione 3D',
      photoTab: 'Foto museo',
      resetView: 'Reimposta vista',
      museumLabel: 'Museo: ',
      foundAtLabel: 'Scavato a: ',
      materialSizeLabel: 'Materiale e dimensioni: ',
      visitDiscoverySite: 'Visita il sito',
      badge3dRelief: 'Rilievo 3D',
      badge3dScan: 'Scan 3D',
    },
    viewer: {
      verifiedSite3D: 'Modello 3D verificato del sito',
      verifiedArtifact3D: 'Reperto 3D verificato',
      educationalStudy3D: 'Studio spaziale 3D educativo',
      blenderModelBadge: 'Blender 5.3 · Modello architettonico 3D',
      blenderModelPrefix: 'Modello architettonico Blender 5.3:',
      photoGalleryMode: 'Galleria fotografica',
      panoramaMode: 'Panorama interattivo',
      tabBlender: 'Blender 3D',
      tabScan: 'Scan 3D',
      tab3D: 'Modello 3D',
      tabStudy: 'Studio 3D',
      tabGallery: 'Foto',
      tabPanorama: 'Pan 360°',
      resetCamera: 'Reimposta camera',
      fullscreen: 'Schermo intero',
      exitFullscreen: 'Esci',
      loading3D: 'Caricamento scena 3D…',
      loadingBlender: 'Caricamento modello Blender 3D…',
      webglFallback: 'WebGL non disponibile su questo dispositivo. Apri la galleria fotografica.',
      attributionLabel: 'Fonte e Licenza',
      viewOnSketchfab: 'Apri su Sketchfab',
      controlsHint: 'Trascina: ruota · Scorri: zoom · Tasto destro: sposta',
      transparencyNote: 'Nota di trasparenza',
      honest3DDisclaimer:
        'Questa scena Three.js è uno studio architettonico educativo che illustra le proporzioni del monumento, non una scansione fotogrammetrica.',
      panoHint: 'Trascina orizzontalmente · Scorri per zoomare',
      verifiedPhotoCredit: 'Foto verificata · Wikimedia Commons',
      sourceLink: 'Fonte',
      pauseRotate: 'Pausa rotazione',
      autoRotate: 'Rotazione auto',
    },
    details: {
      backToMap: 'Torna alla mappa',
      backToSites: 'Tutti i siti storici',
      governorate: 'Governatorato',
      region: 'Regione',
      period: 'Periodo storico',
      civilizations: 'Civiltà',
      coordinates: 'Coordinate',
      unescoSite: 'Patrimonio UNESCO',
      overview: 'Panoramica',
      history: 'Contesto storico',
      architecture: 'Caratteristiche architettoniche',
      culturalSignificance: 'Significato culturale',
      interestingFacts: 'Curiosità',
      visitorInfo: 'Informazioni visitatori',
      estimatedNote: 'Orari e biglietti variano stagionalmente; verificare localmente presso INP / AMVPPC.',
      openingHours: 'Orari tipici',
      duration: 'Durata consigliata',
      bestSeason: 'Stagione ideale',
      tickets: 'Biglietti',
      nearbyTitle: 'Siti vicini',
      sourcesTitle: 'Fonti e Crediti',
      distanceAway: 'a {km} km',
      readWikipedia: 'Leggi articolo di riferimento',
      realArtifactsTitle: 'Reperti reali da questo sito',
      notFoundTitle: 'Sito non trovato',
      notFoundDesc: 'Impossibile trovare questa voce.',
      tunisiaSuffix: ', Tunisia',
    },
    sites: {
      eyebrow: 'Archivio del Patrimonio',
      title: 'Siti storici e meraviglie naturali',
      desc: 'Una raccolta che abbraccia archeologia, architettura islamica, musei, fortezze, oasi e ksour in tutti i 24 governatorati.',
      sortBy: 'Ordina per',
      sortFeatured: 'In evidenza',
      sortName: 'Alfabetico',
      sortRegion: 'Regione (Nord → Sud)',
      sortUnesco: 'UNESCO prima',
    },
    regionsPage: {
      eyebrow: 'Atlante Geografico',
      title: 'Le otto regioni della Tunisia',
      desc: 'Scopri come la geografia mediterranea e sahariana ha plasmato millenni di storia.',
      governoratesLabel: 'Governatorati',
      exploreOnMap: 'Esplora sulla mappa',
      attractionsInRegion: '{count} siti',
    },
    about: {
      eyebrow: 'Panoramica Culturale',
      title: 'Scopri la Tunisia',
      desc: 'A soli 140 km dalla Sicilia, la Tunisia racchiude tremila anni di eredità mediterranea, amazigh, arabo-islamica e sahariana.',
      coastLabel: 'Costa mediterranea',
      unescoCountLabel: 'Siti UNESCO',
      govCountLabel: 'Governatorati',
      geographyTitle: 'Geografia e Contrasti',
      timelineTitle: 'Cronologia delle civiltà',
      timelineDesc: 'Esplora tredici epoche storiche collegate direttamente ai siti visitabili.',
      signatureContribution: 'Contributo principale',
      unescoEyebrow: 'Patrimonio UNESCO',
      unescoTitle: 'Dieci siti Patrimonio UNESCO',
      unescoDesc: 'Da Cartagine e Dougga fino a Djerba (2023) e Sidi Bou Saïd (2026).',
      architectureTitle: 'Tradizioni architettoniche',
      gastronomyTitle: 'Cucina e gastronomia',
      cultureTitle: 'Tradizioni culturali vive',
      keySitesLabel: 'Siti chiave',
    },
    categories: {
      archaeological: 'Sito archeologico',
      museum: 'Museo',
      religious: 'Monumento religioso',
      medina: 'Medina storica',
      fortress: 'Fortezza / Ribat',
      natural: 'Attrazione naturale',
      desert: 'Deserto e Oasi',
      cultural: 'Luogo culturale',
    },
    regions: {
      north: 'Tunisia del Nord',
      northeast: 'Nord-Est (Cap Bon)',
      northwest: 'Nord-Ovest',
      central: 'Tunisia Centrale',
      'central-east': 'Centro-Est (Sahel)',
      'central-west': 'Centro-Ovest',
      southeast: 'Sud-Est',
      southwest: 'Sud-Ovest (Jerid)',
    },
    footer: {
      tagline: 'Un museo digitale interattivo e atlante turistico dedicato alla storia autentica della Tunisia.',
      explore: 'Esplora',
      heritage: 'Patrimonio',
      languages: 'Lingue',
      accuracyNote: 'Fotografie da Wikimedia Commons; modelli 3D da Blender e Sketchfab con attribuzione.',
      rights: 'Discover Tunisia — أثر · Piattaforma educativa e turistica',
      summaryLine: '24 Governatorati · 74 Siti · 10 UNESCO',
    },
  },
}
