import type { AttractionCategory } from '../types/heritage'

export interface CategoryMeta {
  id: AttractionCategory
  color: string
  bgTint: string
  ringColor: string
  iconName: string
}

export const CATEGORY_META: Record<AttractionCategory, CategoryMeta> = {
  archaeological: {
    id: 'archaeological',
    color: '#B85432',
    bgTint: '#F8ECE7',
    ringColor: 'rgba(184, 84, 50, 0.25)',
    iconName: 'Landmark',
  },
  museum: {
    id: 'museum',
    color: '#122C47',
    bgTint: '#E9EEF3',
    ringColor: 'rgba(18, 44, 71, 0.25)',
    iconName: 'Building2',
  },
  religious: {
    id: 'religious',
    color: '#0E4478',
    bgTint: '#E6F1FA',
    ringColor: 'rgba(14, 68, 120, 0.25)',
    iconName: 'Moon',
  },
  medina: {
    id: 'medina',
    color: '#9F7835',
    bgTint: '#FBF5E8',
    ringColor: 'rgba(159, 120, 53, 0.25)',
    iconName: 'Compass',
  },
  fortress: {
    id: 'fortress',
    color: '#7A3E2B',
    bgTint: '#F4EAE5',
    ringColor: 'rgba(122, 62, 43, 0.25)',
    iconName: 'Shield',
  },
  natural: {
    id: 'natural',
    color: '#3F6240',
    bgTint: '#EAF2EA',
    ringColor: 'rgba(63, 98, 64, 0.25)',
    iconName: 'Trees',
  },
  desert: {
    id: 'desert',
    color: '#C98A32',
    bgTint: '#FCF4E6',
    ringColor: 'rgba(201, 138, 50, 0.25)',
    iconName: 'Sun',
  },
  cultural: {
    id: 'cultural',
    color: '#1663A8',
    bgTint: '#E6F1FA',
    ringColor: 'rgba(22, 99, 168, 0.25)',
    iconName: 'Sparkles',
  },
}

export const ALL_CATEGORIES: AttractionCategory[] = [
  'archaeological',
  'museum',
  'religious',
  'medina',
  'fortress',
  'natural',
  'desert',
  'cultural',
]
