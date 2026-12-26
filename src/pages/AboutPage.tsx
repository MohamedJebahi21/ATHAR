import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Award, Compass, Landmark, Utensils } from 'lucide-react'
import { getAttractionById, getGovernorateLabel, getUnescoAttractions } from '../data/attractions'
import { CIVILIZATIONS } from '../data/civilizations'
import { VERIFIED_MEDIA } from '../data/verifiedMedia'
import { useLanguage } from '../i18n/LanguageContext'
import { cn } from '../lib/utils'

const ARCHITECTURE_PILLARS = [
  {
    title: 'Carthaginian & Roman Stonework',
    titleAr: 'الحجارة القرطاجية والهندسة الرومانية',
    desc: 'From the circular Cothon harbor and Kerkouane’s opus signinum floors to El Jem’s freestanding sandstone arcades, Bulla Regia’s cooled subterranean villas, and the 132 km Zaghouan Aqueduct.',
    descAr: 'من الميناء البوني الدائري وأرضيات كركوان الحمر لقصر الجم الضخم، الفيلات تحت الأرضية في بلّا ريجيا، وحنايا زغوان الممتدة لـ132 كم نحو قرطاج.',
  },
  {
    title: 'Aghlabid, Fatimid & Hafsid Islam',
    titleAr: 'العمارة الإسلامية الأغلبية والفاطمية والحفصية',
    desc: 'Fortress-ribats along the Sahel coast, Kairouan’s three-tiered square minaret, Mahdia’s projecting Fatimid portal (Skifa El Kahla), and the luminous marble courtyard souks of the Medina of Tunis.',
    descAr: 'رباطات الساحل المحصّنة، صومعة جامع القيروان المربّعة بعلو 31.5 م، السقيفة الكحلاء في المهدية، وأسواق وجوامع مدينة تونس العتيقة.',
  },
  {
    title: 'Andalusian & Ottoman Elegance',
    titleAr: 'الأناقة الأندلسية والحسينية',
    desc: 'Testour’s pitched terracotta roofs and counter-clockwise minaret clock, the studded azure doors and carved mashrabiyas of Sidi Bou Saïd, and the ornate stuccoed salons of the Bardo Palace.',
    descAr: 'سقوف القرميد الأحمر وساعة تستور العكسية، البيبان المرصّعة بالأزرق والقنارية في سيدي بوسعيد، والجبس والجليز التونسي في قصور باردو.',
  },
  {
    title: 'Amazigh & Saharan Vernacular',
    titleAr: 'العمارة الأمازيغية والصحراوية المتكيّفة مع المناخ',
    desc: 'Ingenious passive climate design: Tozeur’s shadow-casting geometric brickwork, Matmata’s excavated courtyard dwellings, Chenini’s camouflaged cliff caves, and Tataouine’s towering ksar granaries.',
    descAr: 'تبريد طبيعي عبقري بالآجر الهندسي في توزر، الوسطيات الحفرية تحت الأرض في مطماطة، القرى المعلّقة بشنني، وقصور الغرف الأربع طوابق بتطاوين.',
  },
]

const GASTRONOMY_HIGHLIGHTS = [
  {
    name: 'Couscous',
    nameAr: 'الكسكسي التونسي',
    note: 'Tunisia’s beloved national dish—hand-rolled semolina steamed in fragrant saffron-and-harissa broth with seasonal vegetables, lamb, or fresh Mediterranean fish.',
    noteAr: 'الأكلة التونسية الأولى بالسميد المفتول باليد على البخار، يتسقى بمرقة الفاح والتوابل والخضرة والعلوش وإلاّ الحوت الطازج حسب الجهة.',
  },
  {
    name: 'Brik à l’œuf',
    nameAr: 'البريك بالعظمة والتن',
    note: 'Crisp golden malsouka pastry folded around tuna, capers, parsley, and a softly poached egg—essential during Ramadan evenings and coastal meals.',
    noteAr: 'ورقة ملسوقة مقرمشة بالذهب محشوّة بالتن والكبّار والمعدنوس والعظمة السايحة، زينة مائدة رمضان وسهرات الساحل.',
  },
  {
    name: 'Lablabi',
    nameAr: 'اللبلابي التونسي',
    note: 'Warming chickpea soup poured over torn crusty bread, crowned with cumin, olive oil, lemon, harissa, capers, and tuna.',
    noteAr: 'حمص سخون فوق الخبز المفتّت مع الكمّون، زيت الزيتون التونسي، الهريسة، القارص، التن والعظمة — دفء الشتاء التونسي.',
  },
  {
    name: 'Ojja & Harissa',
    nameAr: 'العجّة والهريسة العربي',
    note: 'Vibrant pepper-and-tomato skillet infused with garlic, caraway, and Tunisia’s famed harissa chili paste (inscribed by UNESCO as Intangible Cultural Heritage in 2022).',
    noteAr: 'فلفل وطماطم وثوم وتابل وكروية مع الهريسة التونسية الدياري اللي سجلّتها اليونسكو كتراث عالمي لا مادي عام 2022.',
  },
  {
    name: 'Makroudh & Bambalouni',
    nameAr: 'مقروض القيروان والبمبلوني',
    note: 'Kairouan’s honey-soaked date-filled semolina pastries and Sidi Bou Saïd’s airy seaside sugar doughnuts.',
    noteAr: 'مقروض القيروان المعسّل بالتمر والجلجلان، مع كعبة البمبلوني السخونة فوق درج سيدي بوسعيد.',
  },
  {
    name: 'Deglet Nour Dates & Mint Tea',
    nameAr: 'دقلة النور وتاي بالبندق',
    note: 'Translucent "Fingers of Light" dates from the Jerid oases served alongside green tea topped with toasted pine nuts.',
    noteAr: 'تمور دقلة النور الصافية من واحات الجريد وتوزر، ومعاهم كاس تاي أخضر منعنع بالبندق واللوز.',
  },
]

export const AboutPage: React.FC = () => {
  const { t, language } = useLanguage()
  const isAr = language === 'ar'
  const unescoSites = getUnescoAttractions()
  const [activeCivId, setActiveCivId] = useState(CIVILIZATIONS[3].id)
  const activeCiv = CIVILIZATIONS.find((c) => c.id === activeCivId) || CIVILIZATIONS[0]

  return (
    <div className="pt-24 pb-20 min-h-screen bg-ivory-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Hero Overview */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-terracotta">
              {t.about.eyebrow}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-navy-900 leading-tight">
              {t.about.title}
            </h1>
            <p className="text-base text-navy-700 leading-relaxed">{t.about.desc}</p>
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="rounded-2xl bg-white border border-navy-900/10 p-4">
                <div className="font-display text-2xl font-semibold text-med-deep">
                  {isAr ? '1,148 كم' : '1,148 km'}
                </div>
                <div className="text-[11px] text-navy-600 mt-0.5">{t.about.coastLabel}</div>
              </div>
              <div className="rounded-2xl bg-white border border-navy-900/10 p-4">
                <div className="font-display text-2xl font-semibold text-terracotta">10</div>
                <div className="text-[11px] text-navy-600 mt-0.5">{t.about.unescoCountLabel}</div>
              </div>
              <div className="rounded-2xl bg-white border border-navy-900/10 p-4">
                <div className="font-display text-2xl font-semibold text-sand-deep">24</div>
                <div className="text-[11px] text-navy-600 mt-0.5">{t.about.govCountLabel}</div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-elevated bg-limestone">
              <img
                src={VERIFIED_MEDIA['sidi-bou-said']?.image || ''}
                alt={isAr ? 'سيدي بوسعيد المطلة على خليج تونس' : 'Sidi Bou Saïd overlooking the Gulf of Tunis'}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* INTERACTIVE CIVILIZATIONS TIMELINE */}
        <section id="timeline" className="scroll-mt-24 space-y-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-med">
              {t.home.civsEyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900 mt-2">
              {t.about.timelineTitle}
            </h2>
            <p className="text-navy-700/85 mt-2 leading-relaxed">{t.about.timelineDesc}</p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-3">
            {CIVILIZATIONS.map((civ) => {
              const active = civ.id === activeCivId
              return (
                <button
                  key={civ.id}
                  id={`civ-${civ.id}`}
                  type="button"
                  onClick={() => setActiveCivId(civ.id)}
                  className={cn(
                    'shrink-0 px-4 py-2.5 rounded-2xl border text-start transition-all',
                    active
                      ? 'bg-navy-900 text-ivory-50 border-navy-900 shadow-soft'
                      : 'bg-white text-navy-800 border-navy-900/12 hover:bg-ivory-100'
                  )}
                >
                  <div className="text-[10px] font-mono opacity-80">
                    {isAr && civ.spanAr ? civ.spanAr : civ.span}
                  </div>
                  <div className="text-xs font-bold whitespace-nowrap mt-0.5">
                    {isAr ? civ.nameAr : civ.name}
                  </div>
                </button>
              )
            })}
          </div>

          <div className="rounded-3xl bg-white border border-navy-900/12 p-6 sm:p-8 shadow-elevated grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: activeCiv.color }} />
                <span className="text-xs font-mono font-semibold text-navy-600">
                  {isAr && activeCiv.spanAr ? activeCiv.spanAr : activeCiv.span}
                </span>
              </div>
              <h3 className="font-display text-3xl font-semibold text-navy-900">
                {isAr ? activeCiv.nameAr : activeCiv.name}
              </h3>
              <p className="text-sm text-navy-700 leading-relaxed">
                {isAr && activeCiv.summaryAr ? activeCiv.summaryAr : activeCiv.summary}
              </p>
              <div className="rounded-2xl bg-limestone/50 border border-navy-900/8 p-4 text-sm text-navy-800">
                <span className="text-[11px] font-bold uppercase tracking-wider text-terracotta block mb-1">
                  {t.about.signatureContribution}
                </span>
                {isAr && activeCiv.signatureContributionAr
                  ? activeCiv.signatureContributionAr
                  : activeCiv.signatureContribution}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-navy-600">
                {t.about.keySitesLabel}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeCiv.keySiteIds
                  .map((id) => getAttractionById(id))
                  .filter(Boolean)
                  .map((site) => (
                    <Link
                      key={site!.id}
                      to={`/sites/${site!.id}`}
                      className="group flex items-center gap-3 p-2.5 rounded-xl bg-ivory-50 border border-navy-900/10 hover:border-med hover:bg-med-tint/40 transition-all"
                    >
                      <img
                        src={site!.image}
                        alt={isAr ? site!.nameAr : site!.name}
                        className="w-12 h-12 rounded-lg object-cover shrink-0 bg-limestone"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-navy-900 truncate group-hover:text-med-deep">
                          {isAr ? site!.nameAr : site!.name}
                        </div>
                        <div className="text-[11px] text-navy-600 truncate">
                          {getGovernorateLabel(site!.governorate, language)}
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </section>

        {/* 10 OFFICIAL UNESCO WORLD HERITAGE SITES */}
        <section className="space-y-8 pt-8 border-t border-navy-900/10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sand-deep">
              <Award className="w-4 h-4" />
              {t.about.unescoEyebrow}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy-900 mt-2">
              {t.about.unescoTitle}
            </h2>
            <p className="text-navy-700/85 mt-2 leading-relaxed">{t.about.unescoDesc}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {unescoSites.map((site) => (
              <Link
                key={site.id}
                to={`/sites/${site.id}`}
                className="group rounded-2xl overflow-hidden bg-white border border-navy-900/10 shadow-card hover:shadow-elevated transition-all"
              >
                <div className="relative h-32 bg-limestone overflow-hidden">
                  <img
                    src={site.image}
                    alt={isAr ? site.nameAr : site.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2 end-2 px-2 py-0.5 rounded-full bg-sand text-navy-950 text-[10px] font-bold">
                    {site.unescoYear}
                  </span>
                </div>
                <div className="p-3">
                  <h3 className="font-display text-sm font-semibold text-navy-900 leading-snug group-hover:text-med-deep">
                    {isAr ? site.nameAr : site.name}
                  </h3>
                  <p className="text-[11px] text-navy-600 mt-0.5">
                    {getGovernorateLabel(site.governorate, language)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ARCHITECTURE & GASTRONOMY */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 pt-8 border-t border-navy-900/10">
          <div className="space-y-5">
            <h2 className="font-display text-3xl font-semibold text-navy-900 flex items-center gap-2.5">
              <Landmark className="w-6 h-6 text-terracotta" />
              {t.about.architectureTitle}
            </h2>
            <div className="space-y-3">
              {ARCHITECTURE_PILLARS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white border border-navy-900/10 p-5 shadow-card"
                >
                  <h3 className="font-display text-lg font-semibold text-navy-900">
                    {isAr ? item.titleAr : item.title}
                  </h3>
                  <p className="text-sm text-navy-700 leading-relaxed mt-1.5">
                    {isAr ? item.descAr : item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <h2 className="font-display text-3xl font-semibold text-navy-900 flex items-center gap-2.5">
              <Utensils className="w-6 h-6 text-med" />
              {t.about.gastronomyTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {GASTRONOMY_HIGHLIGHTS.map((dish) => (
                <div
                  key={dish.name}
                  className="rounded-2xl bg-limestone/45 border border-navy-900/10 p-4"
                >
                  <h3 className="font-display text-base font-semibold text-navy-900">
                    {isAr ? dish.nameAr : dish.name}
                  </h3>
                  <p className="text-xs text-navy-700 leading-relaxed mt-1.5">
                    {isAr ? dish.noteAr : dish.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-3xl bg-navy-900 text-ivory-50 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">
              {t.home.ctaTitle}
            </h2>
            <p className="text-sm text-ivory-200/80">{t.home.ctaDesc}</p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sand-light text-navy-950 text-sm font-bold hover:bg-ivory-50 transition-colors shrink-0"
          >
            <Compass className="w-4 h-4" />
            {t.home.ctaButton}
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </section>
      </div>
    </div>
  )
}
