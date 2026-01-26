import { HttpResponse, http } from 'msw'

import type { Link } from '@/types'

let links: Link[] = [
    {
        id: '1',
        name: 'CANVA',
        url: 'https://canva.com',
        description: '피피티 탬플릿',
        keywords: ['디자인', 'PPT'],
        folderId: '1',
        createdAt: '2026-01-25',
    },
    {
        id: '2',
        name: 'Figma',
        url: 'https://figma.com',
        description: '레퍼런스 사이트',
        keywords: ['디자인', 'UI'],
        folderId: '1',
        createdAt: '2026-01-24',
    },
    {
        id: '3',
        name: 'GitHub',
        url: 'https://github.com',
        description: '코드 저장소',
        keywords: ['개발', 'Git'],
        folderId: '2',
        createdAt: '2026-01-23',
    },
]

export const linkHandlers = [
    http.get('/api/links', ({ request }) => {
        const url = new URL(request.url)
        const folderId = url.searchParams.get('folderId')

        if (folderId) {
            const filtered = links.filter((l) => l.folderId === folderId)
            return HttpResponse.json({ links: filtered })
        }

        return HttpResponse.json({ links })
    }),

    http.post('/api/links', async ({ request }) => {
        const body = (await request.json()) as Omit<Link, 'id' | 'createdAt'>
        const newLink: Link = {
            ...body,
            id: String(Date.now()),
            createdAt: new Date().toISOString().split('T')[0],
        }
        links.push(newLink)
        return HttpResponse.json({ link: newLink }, { status: 201 })
    }),

    http.put('/api/links/:id', async ({ params, request }) => {
        const body = (await request.json()) as Partial<Link>
        const index = links.findIndex((l) => l.id === params.id)
        if (index === -1) {
            return HttpResponse.json({ message: '링크를 찾을 수 없습니다.' }, { status: 404 })
        }
        links[index] = { ...links[index], ...body }
        return HttpResponse.json({ link: links[index] })
    }),

    http.delete('/api/links/:id', ({ params }) => {
        const index = links.findIndex((l) => l.id === params.id)
        if (index === -1) {
            return HttpResponse.json({ message: '링크를 찾을 수 없습니다.' }, { status: 404 })
        }
        links = links.filter((l) => l.id !== params.id)
        return HttpResponse.json({ success: true })
    }),
]
