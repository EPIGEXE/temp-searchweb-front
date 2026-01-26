import { create } from 'zustand'

import type { WebCategory, WebLink } from '@/types'

interface WebsState {
    categories: WebCategory[]
    links: WebLink[]
    selectedCategoryId: string
    isLoading: boolean
    fetchCategories: () => Promise<void>
    fetchLinks: (categoryId?: string) => Promise<void>
    selectCategory: (categoryId: string) => void
}

export const useWebsStore = create<WebsState>((set, get) => ({
    categories: [],
    links: [],
    selectedCategoryId: '1',
    isLoading: false,

    fetchCategories: async () => {
        const res = await fetch('/api/webs/categories')
        const data = await res.json()
        set({ categories: data.categories })
    },

    fetchLinks: async (categoryId?: string) => {
        set({ isLoading: true })
        const id = categoryId || get().selectedCategoryId
        const res = await fetch(`/api/webs/links?categoryId=${id}`)
        const data = await res.json()
        set({ links: data.links, isLoading: false })
    },

    selectCategory: (categoryId) => {
        set({ selectedCategoryId: categoryId })
        get().fetchLinks(categoryId)
    },
}))
