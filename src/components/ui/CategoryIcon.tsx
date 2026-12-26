import React from 'react'
import {
  Building2,
  Compass,
  Landmark,
  Moon,
  Shield,
  Sparkles,
  Sun,
  Trees,
} from 'lucide-react'
import type { AttractionCategory } from '../../types/heritage'

interface Props {
  category: AttractionCategory
  className?: string
  strokeWidth?: number
}

export const CategoryIcon: React.FC<Props> = ({ category, className = 'w-4 h-4', strokeWidth = 2 }) => {
  switch (category) {
    case 'archaeological':
      return <Landmark className={className} strokeWidth={strokeWidth} />
    case 'museum':
      return <Building2 className={className} strokeWidth={strokeWidth} />
    case 'religious':
      return <Moon className={className} strokeWidth={strokeWidth} />
    case 'medina':
      return <Compass className={className} strokeWidth={strokeWidth} />
    case 'fortress':
      return <Shield className={className} strokeWidth={strokeWidth} />
    case 'natural':
      return <Trees className={className} strokeWidth={strokeWidth} />
    case 'desert':
      return <Sun className={className} strokeWidth={strokeWidth} />
    case 'cultural':
    default:
      return <Sparkles className={className} strokeWidth={strokeWidth} />
  }
}
