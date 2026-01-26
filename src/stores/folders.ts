import { create } from 'zustand'

import type { Folder, Link } from '@/types'

interface FoldersState {
    folders: Folder[]
    links: Link[]
    selectedFolder: Folder | null
    isLoading: boolean
    fetchFolders: () => Promise<void>
    fetchLinks: (folderId: string) => Promise<void>
    selectFolder: (folder: Folder | null) => void
    addFolder: (folder: Omit<Folder, 'id' | 'userId' | 'createdAt'>) => Promise<void>
    updateFolder: (id: string, data: Partial<Folder>) => Promise<void>
    deleteFolder: (id: string) => Promise<void>
    addLink: (link: Omit<Link, 'id' | 'createdAt'>) => Promise<void>
    updateLink: (id: string, data: Partial<Link>) => Promise<void>
    deleteLink: (id: string) => Promise<void>
}

export const useFoldersStore = create<FoldersState>((set, get) => ({
    folders: [],
    links: [],
    selectedFolder: null,
    isLoading: false,

    fetchFolders: async () => {
        set({ isLoading: true })
        try {
            const res = await fetch('/api/folders')
            const data = await res.json()
            set({ folders: data.folders })
        } finally {
            set({ isLoading: false })
        }
    },

    fetchLinks: async (folderId: string) => {
        set({ isLoading: true })
        try {
            const res = await fetch(`/api/links?folderId=${folderId}`)
            const data = await res.json()
            set({ links: data.links || [] })
        } finally {
            set({ isLoading: false })
        }
    },

    selectFolder: (folder) => {
        set({ selectedFolder: folder, links: [] })
        if (folder) {
            get().fetchLinks(folder.id)
        }
    },

    addFolder: async (folderData) => {
        const res = await fetch('/api/folders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(folderData),
        })
        const data = await res.json()
        set((state) => ({ folders: [...state.folders, data.folder] }))
    },

    updateFolder: async (id, folderData) => {
        const res = await fetch(`/api/folders/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(folderData),
        })
        const data = await res.json()
        set((state) => ({
            folders: state.folders.map((f) => (f.id === id ? data.folder : f)),
            selectedFolder: state.selectedFolder?.id === id ? data.folder : state.selectedFolder,
        }))
    },

    deleteFolder: async (id) => {
        await fetch(`/api/folders/${id}`, { method: 'DELETE' })
        set((state) => ({
            folders: state.folders.filter((f) => f.id !== id),
            selectedFolder: state.selectedFolder?.id === id ? null : state.selectedFolder,
        }))
    },

    addLink: async (linkData) => {
        const res = await fetch('/api/links', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(linkData),
        })
        const data = await res.json()
        const { selectedFolder } = get()
        if (selectedFolder && data.link.folderId === selectedFolder.id) {
            set((state) => ({ links: [...state.links, data.link] }))
        }
    },

    updateLink: async (id, linkData) => {
        const res = await fetch(`/api/links/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(linkData),
        })
        const data = await res.json()
        set((state) => ({
            links: state.links.map((l) => (l.id === id ? data.link : l)),
        }))
    },

    deleteLink: async (id) => {
        await fetch(`/api/links/${id}`, { method: 'DELETE' })
        set((state) => ({
            links: state.links.filter((l) => l.id !== id),
        }))
    },
}))
