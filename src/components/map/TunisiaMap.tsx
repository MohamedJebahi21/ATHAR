import React, { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import { Layers, LocateFixed, Map as MapIcon } from 'lucide-react'
import type { Attraction, TunisiaRegion } from '../../types/heritage'
import { getGovernorateLabel } from '../../data/attractions'
import { ALL_CATEGORIES, CATEGORY_META } from '../../data/categoryMeta'
import { useLanguage } from '../../i18n/LanguageContext'
import { cn } from '../../lib/utils'

interface TunisiaMapProps {
  attractions: Attraction[]
  selectedId?: string | null
  onSelect: (attraction: Attraction) => void
  onOpenDetails?: (attraction: Attraction) => void
  focusRegion?: TunisiaRegion | 'all'
  focusCenter?: [number, number] | null
  focusZoom?: number | null
  compact?: boolean
  className?: string
  showControls?: boolean
}

type BasemapKey = 'light' | 'terrain' | 'satellite'

const BASEMAPS: Record<BasemapKey, { url: string; attribution: string; maxZoom: number }> = {
  light: {
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap &copy; CARTO',
    maxZoom: 18,
  },
  terrain: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
    maxZoom: 18,
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
    maxZoom: 18,
  },
}

const TUNISIA_BOUNDS: L.LatLngBoundsExpression = [
  [30.1, 7.2],
  [37.55, 11.75],
]

const REGION_COLORS: Record<string, string> = {
  north: '#1663A8',
  northeast: '#2D82C9',
  northwest: '#4C6444',
  central: '#C99E52',
  'central-east': '#B85432',
  'central-west': '#8F3C20',
  southwest: '#9F7835',
  southeast: '#D06E4B',
}

function buildMarkerHtml(site: Attraction, isSelected: boolean): string {
  const meta = CATEGORY_META[site.category]
  const size = isSelected ? 34 : site.featured ? 28 : 23
  const ring = site.isUnesco
    ? 'border: 2.5px solid #DFBC7C; box-shadow: 0 0 0 2px rgba(201,158,82,0.45), 0 6px 16px rgba(11,31,51,0.38);'
    : 'border: 2px solid #FDFBF7; box-shadow: 0 5px 14px rgba(11,31,51,0.32);'

  const glyphSvg =
    site.category === 'archaeological'
      ? '<path d="M3 21h18M5 21V9l7-4 7 4v12M9 21v-6h6v6" stroke="white" stroke-width="1.9" fill="none" stroke-linecap="round"/>'
      : site.category === 'museum'
      ? '<path d="M4 21h16M6 17V9M10 17V9M14 17V9M18 17V9M3 9l9-5 9 5H3z" stroke="white" stroke-width="1.8" fill="none" stroke-linejoin="round"/>'
      : site.category === 'religious'
      ? '<path d="M12 3a7 7 0 1 0 7 7 5.5 5.5 0 0 1-7-7z" stroke="white" stroke-width="1.9" fill="none" stroke-linecap="round"/>'
      : site.category === 'fortress'
      ? '<path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z" stroke="white" stroke-width="1.9" fill="none" stroke-linejoin="round"/>'
      : site.category === 'natural'
      ? '<path d="M12 21v-6m0 0l-5-3 5-8 5 8-5 3z" stroke="white" stroke-width="1.8" fill="none" stroke-linejoin="round"/>'
      : site.category === 'desert'
      ? '<circle cx="12" cy="12" r="4" stroke="white" stroke-width="1.9" fill="none"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" stroke="white" stroke-width="1.7" stroke-linecap="round"/>'
      : site.category === 'medina'
      ? '<circle cx="12" cy="12" r="7" stroke="white" stroke-width="1.8" fill="none"/><path d="M10 14l1.5-4.5L16 8l-1.5 4.5L10 14z" fill="white"/>'
      : '<path d="M12 4l2.2 5.4L20 12l-5.8 2.6L12 20l-2.2-5.4L4 12l5.8-2.6L12 4z" stroke="white" stroke-width="1.7" fill="none" stroke-linejoin="round"/>'

  const threeDDot = site.threeD
    ? `<span style="position:absolute;top:-4px;right:-4px;width:11px;height:11px;border-radius:999px;background:#1663A8;border:2px solid #FDFBF7;box-shadow:0 2px 5px rgba(0,0,0,0.3);" title="3D Available"></span>`
    : ''

  return `
    <div class="tunisia-marker-pin ${isSelected ? 'is-selected' : ''}" style="position:relative;width:${size}px;height:${size}px;border-radius:999px;background:${meta.color};${ring}display:flex;align-items:center;justify-content:center;">
      <svg viewBox="0 0 24 24" width="${Math.round(size * 0.54)}" height="${Math.round(size * 0.54)}" aria-hidden="true">${glyphSvg}</svg>
      ${threeDDot}
    </div>
  `
}

export const TunisiaMap: React.FC<TunisiaMapProps> = ({
  attractions,
  selectedId,
  onSelect,
  focusRegion,
  focusCenter,
  focusZoom,
  compact = false,
  className,
  showControls = true,
}) => {
  const { language, t } = useLanguage()
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const tileLayerRef = useRef<L.TileLayer | null>(null)
  const govLayerRef = useRef<L.GeoJSON | null>(null)
  const markersLayerRef = useRef<L.LayerGroup | null>(null)
  const geoDataRef = useRef<GeoJSON.FeatureCollection | null>(null)

  const [basemap, setBasemap] = useState<BasemapKey>('light')
  const [showGovernorates, setShowGovernorates] = useState(true)
  const [legendOpen, setLegendOpen] = useState(!compact)

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current, {
      center: [34.15, 9.6],
      zoom: compact ? 6 : 6.4,
      minZoom: 5,
      maxZoom: 17,
      zoomControl: false,
      scrollWheelZoom: !compact,
      attributionControl: true,
    })

    if (!compact) {
      L.control.zoom({ position: 'bottomright' }).addTo(map)
    }

    const base = BASEMAPS[basemap]
    tileLayerRef.current = L.tileLayer(base.url, {
      attribution: base.attribution,
      maxZoom: base.maxZoom,
    }).addTo(map)

    markersLayerRef.current = L.layerGroup().addTo(map)
    map.fitBounds(TUNISIA_BOUNDS, { padding: compact ? [14, 14] : [26, 26] })

    mapRef.current = map

    // Fetch Tunisia 24 governorates GeoJSON bundled locally
    fetch('/data/tunisia-governorates.geojson')
      .then((res) => (res.ok ? res.json() : null))
      .then((geo: GeoJSON.FeatureCollection | null) => {
        if (!geo || !mapRef.current) return
        geoDataRef.current = geo
        renderGovernorates(geo)
      })
      .catch(() => {
        // Silent fallback if GeoJSON fails
      })

    return () => {
      map.remove()
      mapRef.current = null
      govLayerRef.current = null
      markersLayerRef.current = null
      tileLayerRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Render governorate polygons
  const renderGovernorates = (geo: GeoJSON.FeatureCollection) => {
    const map = mapRef.current
    if (!map) return
    if (govLayerRef.current) {
      map.removeLayer(govLayerRef.current)
      govLayerRef.current = null
    }
    if (!showGovernorates) return

    const layer = L.geoJSON(geo, {
      style: (feature) => {
        const props = feature?.properties as { region?: string } | undefined
        const reg = props?.region || 'north'
        const isHighlighted = focusRegion && focusRegion !== 'all' && focusRegion === reg
        return {
          color: basemap === 'satellite' ? 'rgba(253,251,247,0.65)' : 'rgba(11,31,51,0.36)',
          weight: isHighlighted ? 2.2 : 1.15,
          fillColor: REGION_COLORS[reg] || '#1663A8',
          fillOpacity: isHighlighted
            ? 0.24
            : basemap === 'satellite'
            ? 0.08
            : focusRegion && focusRegion !== 'all'
            ? 0.04
            : 0.11,
        }
      },
      onEachFeature: (feature, featureLayer) => {
        const props = feature.properties as {
          nameEn: string
          nameFr: string
          nameAr: string
          region: string
        }
        const label =
          language === 'ar' ? props.nameAr || props.nameEn : language === 'fr' ? props.nameFr || props.nameEn : props.nameEn
        featureLayer.bindTooltip(label, {
          sticky: true,
          direction: 'top',
          className: 'tunisia-gov-tooltip',
        })
        featureLayer.on('mouseover', () => {
          ;(featureLayer as L.Path).setStyle({
            weight: 2.2,
            fillOpacity: basemap === 'satellite' ? 0.22 : 0.28,
          })
        })
        featureLayer.on('mouseout', () => {
          layer.resetStyle(featureLayer)
        })
      },
    })
    layer.addTo(map)
    layer.bringToBack()
    govLayerRef.current = layer
  }

  // Re-style governorates when toggled, language, basemap, or region filter changes
  useEffect(() => {
    if (geoDataRef.current) {
      renderGovernorates(geoDataRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showGovernorates, basemap, language, focusRegion])

  // Update basemap tiles
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current)
    }
    const base = BASEMAPS[basemap]
    tileLayerRef.current = L.tileLayer(base.url, {
      attribution: base.attribution,
      maxZoom: base.maxZoom,
    }).addTo(map)
    tileLayerRef.current.bringToBack()
  }, [basemap])

  // Render attraction markers
  useEffect(() => {
    const layerGroup = markersLayerRef.current
    if (!layerGroup) return
    layerGroup.clearLayers()

    attractions.forEach((site) => {
      const isSelected = selectedId === site.id
      const size = isSelected ? 34 : site.featured ? 28 : 23
      const icon = L.divIcon({
        className: 'tunisia-div-icon',
        html: buildMarkerHtml(site, isSelected),
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      })

      const marker = L.marker(site.coordinates, {
        icon,
        zIndexOffset: isSelected ? 1000 : site.featured ? 400 : 100,
      })

      const displayName = language === 'ar' ? site.nameAr : site.name
      const displayGov = getGovernorateLabel(site.governorate, language)
      const unescoTag = language === 'ar' ? 'يونسكو' : 'UNESCO'
      marker.bindTooltip(
        `<div style="font-weight:700;line-height:1.2">${displayName}</div><div style="opacity:0.8;font-size:10px;margin-top:2px">${displayGov}${site.isUnesco ? ` · ${unescoTag}` : ''}${site.threeD ? ' · 3D' : ''}</div>`,
        {
          direction: 'top',
          offset: [0, -size / 2],
          className: 'tunisia-gov-tooltip',
        }
      )

      marker.on('click', () => {
        onSelect(site)
      })

      marker.addTo(layerGroup)
    })
  }, [attractions, selectedId, language, onSelect])

  // Fly to selected attraction when selectedId changes
  useEffect(() => {
    const map = mapRef.current
    if (!map || !selectedId || compact) return
    const target = attractions.find((a) => a.id === selectedId)
    if (target) {
      map.flyTo(target.coordinates, Math.max(map.getZoom(), 9), {
        duration: 0.9,
      })
    }
  }, [selectedId, attractions, compact])

  // Fly to explicit center/zoom when passed (e.g. region button)
  useEffect(() => {
    const map = mapRef.current
    if (!map || !focusCenter) return
    map.flyTo(focusCenter, focusZoom || 9, { duration: 1.0 })
  }, [focusCenter, focusZoom])

  const handleResetView = () => {
    if (!mapRef.current) return
    mapRef.current.fitBounds(TUNISIA_BOUNDS, { padding: [26, 26], animate: true })
  }

  return (
    <div className={cn('relative w-full h-full overflow-hidden bg-[#DCE8F2]', className)}>
      <div ref={containerRef} className="w-full h-full z-0" />

      {/* Top-right Map Controls */}
      {showControls && (
        <div className="absolute top-4 right-4 z-[500] flex flex-col items-end gap-2">
          {/* Basemap Switcher */}
          <div className="flex items-center bg-ivory-50/95 backdrop-blur-md border border-navy-900/10 rounded-xl p-1 shadow-soft">
            {(['light', 'terrain', 'satellite'] as BasemapKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setBasemap(key)}
                className={cn(
                  'px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors',
                  basemap === key
                    ? 'bg-navy-900 text-ivory-50'
                    : 'text-navy-700 hover:bg-ivory-200/70'
                )}
              >
                {key === 'light'
                  ? t.explore.basemapLight
                  : key === 'terrain'
                  ? t.explore.basemapTerrain
                  : t.explore.basemapSatellite}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowGovernorates((v) => !v)}
              className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border backdrop-blur-md shadow-soft transition-colors',
                showGovernorates
                  ? 'bg-med text-white border-med'
                  : 'bg-ivory-50/95 text-navy-800 border-navy-900/10 hover:bg-ivory-100'
              )}
            >
              <Layers className="w-3.5 h-3.5" />
              {t.explore.toggleGovernorates}
            </button>
            <button
              type="button"
              onClick={handleResetView}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-ivory-50/95 text-navy-800 border border-navy-900/10 backdrop-blur-md shadow-soft hover:bg-navy-900 hover:text-ivory-50 transition-colors"
            >
              <LocateFixed className="w-3.5 h-3.5" />
              {t.explore.resetView}
            </button>
          </div>
        </div>
      )}

      {/* Bottom-left Compact Legend */}
      {showControls && (
        <div className="absolute bottom-5 left-4 z-[500]">
          {legendOpen ? (
            <div className="bg-ivory-50/95 backdrop-blur-md border border-navy-900/10 rounded-2xl p-3.5 shadow-soft max-w-[230px]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-navy-700 flex items-center gap-1.5">
                  <MapIcon className="w-3.5 h-3.5" />
                  {t.explore.mapLegend}
                </span>
                <button
                  type="button"
                  onClick={() => setLegendOpen(false)}
                  className="text-[11px] font-semibold text-navy-600 hover:text-navy-900 px-1"
                  aria-label="Hide legend"
                >
                  ×
                </button>
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {ALL_CATEGORIES.map((cat) => (
                  <div key={cat} className="flex items-center gap-2 text-[11px] text-navy-800">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: CATEGORY_META[cat].color }}
                    />
                    <span className="truncate">{t.categories[cat]}</span>
                  </div>
                ))}
              </div>
              <div className="mt-2.5 pt-2 border-t border-navy-900/10 flex flex-col gap-1 text-[10px] text-navy-600">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full border-2 border-sand-light bg-terracotta shrink-0" />
                  <span>{t.explore.legendUnesco}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-med border border-white shrink-0" />
                  <span>{t.explore.legend3D}</span>
                </div>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setLegendOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-ivory-50/95 text-navy-800 border border-navy-900/10 backdrop-blur-md shadow-soft hover:bg-ivory-100"
            >
              <MapIcon className="w-3.5 h-3.5" />
              {t.explore.mapLegend}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
