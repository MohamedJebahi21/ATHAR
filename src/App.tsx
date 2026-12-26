import React from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { LanguageProvider } from './i18n/LanguageContext'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { HomePage } from './pages/HomePage'
import { AtlasPage } from './pages/AtlasPage'
import { ExplorePage } from './pages/ExplorePage'
import { SitesPage } from './pages/SitesPage'
import { RegionsPage } from './pages/RegionsPage'
import { AboutPage } from './pages/AboutPage'
import { AttractionDetailPage } from './pages/AttractionDetailPage'

const AppShell: React.FC = () => {
  const location = useLocation()
  const isAtlas = location.pathname.startsWith('/atlas')
  const isExplore = location.pathname.startsWith('/explore')

  return (
    <div className="min-h-screen flex flex-col bg-ivory-50 text-navy-900">
      {!isAtlas && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/atlas" element={<AtlasPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/sites" element={<SitesPage />} />
          <Route path="/sites/:id" element={<AttractionDetailPage />} />
          <Route path="/regions" element={<RegionsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      {!isExplore && !isAtlas && <Footer />}
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </LanguageProvider>
  )
}
