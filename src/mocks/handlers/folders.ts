import { HttpResponse, http } from 'msw'

import type { Folder } from '@/types'

let folders: Folder[] = [
    {
        id: '1',
        name: 'Folder 1',
        description: '첫 번째 폴더입니다',
        isPublic: true,
        userId: '1',
        createdAt: '2026-01-20',
    },
    {
        id: '2',
        name: 'Folder 2',
        description: '두 번째 폴더입니다',
        isPublic: false,
        userId: '1',
        createdAt: '2026-01-21',
    },
    {
        id: '3',
        name: 'Folder 3',
        description: '세 번째 폴더입니다',
        isPublic: true,
        userId: '1',
        createdAt: '2026-01-22',
    },
    { id: '4', name: 'Folder 4', description: '', isPublic: false, userId: '1', createdAt: '2026-01-23' },
    { id: '5', name: 'Folder 5', description: '', isPublic: true, userId: '1', createdAt: '2026-01-24' },
    { id: '6', name: 'Folder 6', description: '', isPublic: false, userId: '1', createdAt: '2026-01-25' },
]

export const folderHandlers = [
    http.get('/api/folders', () => {
        return HttpResponse.json({ folders })
    }),

    http.get('/api/folders/:id', ({ params }) => {
        const folder = folders.find((f) => f.id === params.id)
        if (!folder) {
            return HttpResponse.json({ message: '폴더를 찾을 수 없습니다.' }, { status: 404 })
        }
        return HttpResponse.json({ folder })
    }),

    http.post('/api/folders', async ({ request }) => {
        const body = (await request.json()) as Omit<Folder, 'id' | 'userId' | 'createdAt'>
        const newFolder: Folder = {
            ...body,
            id: String(Date.now()),
            userId: '1',
            createdAt: new Date().toISOString().split('T')[0],
        }
        folders.push(newFolder)
        return HttpResponse.json({ folder: newFolder }, { status: 201 })
    }),

    http.put('/api/folders/:id', async ({ params, request }) => {
        const body = (await request.json()) as Partial<Folder>
        const index = folders.findIndex((f) => f.id === params.id)
        if (index === -1) {
            return HttpResponse.json({ message: '폴더를 찾을 수 없습니다.' }, { status: 404 })
        }
        folders[index] = { ...folders[index], ...body }
        return HttpResponse.json({ folder: folders[index] })
    }),

    http.delete('/api/folders/:id', ({ params }) => {
        const index = folders.findIndex((f) => f.id === params.id)
        if (index === -1) {
            return HttpResponse.json({ message: '폴더를 찾을 수 없습니다.' }, { status: 404 })
        }
        folders = folders.filter((f) => f.id !== params.id)
        return HttpResponse.json({ success: true })
    }),
]
