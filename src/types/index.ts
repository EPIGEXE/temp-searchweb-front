export interface User {
    id: string
    email: string
    nickname: string
    description: string
    tags: string[]
    profileImage?: string
}

export interface Link {
    id: string
    name: string
    url: string
    description: string
    keywords: string[]
    folderId: string
    createdAt: string
}

export interface Folder {
    id: string
    name: string
    description: string
    isPublic: boolean
    userId: string
    createdAt: string
}

export interface WebCategory {
    id: string
    name: string
    slug: string
}

export interface WebLink {
    id: string
    name: string
    url: string
    description: string
    categoryId: string
}
