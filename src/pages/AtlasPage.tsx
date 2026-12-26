import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ATLAS_SITES, type AtlasSite } from '../data/atlasScenes'
import { TunisiaFloatingAtlas } from '../components/atlas/TunisiaFloatingAtlas'
import { MonumentStage3D } from '../components/atlas/MonumentStage3D'

export const AtlasPage: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [isNight, setIsNight] = useState(false)

  const hashId = location.hash.replace('#', '').trim()
  const initialSite = ATLAS_SITES.find((s) => s.id === hashId) || null
  const [activeSite, setActiveSite] = useState<AtlasSite | null>(initialSite)

  useEffect(() => {
    const id = location.hash.replace('#', '').trim()
    const match = ATLAS_SITES.find((s) => s.id === id) || null
    setActiveSite(match)
  }, [location.hash])

  const handleSelectSite = (site: AtlasSite) => {
    setActiveSite(site)
    window.history.replaceState(null, '', `/atlas#${site.id}`)
  }

  const handleBackToMap = () => {
    setActiveSite(null)
    window.history.replaceState(null, '', '/atlas')
  }

  if (activeSite) {
    const idx = ATLAS_SITES.findIndex((s) => s.id === activeSite.id)
    const nextSite = ATLAS_SITES[(idx + 1) % ATLAS_SITES.length]
    return (
      <MonumentStage3D
        site={activeSite}
        nextSite={nextSite}
        onBackToMap={handleBackToMap}
        onSelectSite={handleSelectSite}
        isNight={isNight}
        onToggleNight={() => setIsNight((v) => !v)}
      />
    )
  }

  return (
    <TunisiaFloatingAtlas
      onSelectSite={handleSelectSite}
      isNight={isNight}
      onToggleNight={() => setIsNight((v) => !v)}
      onExitToClassicMap={() => navigate('/explore?view=2d')}
    />
  )
}
