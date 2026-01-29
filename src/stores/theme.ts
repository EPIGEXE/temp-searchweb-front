import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ThemePalette = 'indigo' | 'rose' | 'emerald' | 'amber' | 'violet' | 'slate'

export interface PaletteInfo {
    name: string
    label: string
    color: string
    concept: string
}

export const PALETTES: Record<ThemePalette, PaletteInfo> = {
    indigo: {
        name: 'indigo',
        label: 'Indigo',
        color: '#6366F1',
        concept: 'AI/Tech, 신뢰',
    },
    rose: {
        name: 'rose',
        label: 'Rose',
        color: '#F43F5E',
        concept: '감성, 크리에이티브',
    },
    emerald: {
        name: 'emerald',
        label: 'Emerald',
        color: '#10B981',
        concept: '성장, 자연',
    },
    amber: {
        name: 'amber',
        label: 'Amber',
        color: '#F59E0B',
        concept: '에너지, 활력',
    },
    violet: {
        name: 'violet',
        label: 'Violet',
        color: '#8B5CF6',
        concept: '창의, 프리미엄',
    },
    slate: {
        name: 'slate',
        label: 'Slate',
        color: '#475569',
        concept: '미니멀, 프로페셔널',
    },
}

interface ThemeStore {
    palette: ThemePalette
    setPalette: (palette: ThemePalette) => void
}

export const useThemeStore = create<ThemeStore>()(
    persist(
        (set) => ({
            palette: 'indigo',
            setPalette: (palette) => set({ palette }),
        }),
        {
            name: 'searchweb-theme',
        },
    ),
)
