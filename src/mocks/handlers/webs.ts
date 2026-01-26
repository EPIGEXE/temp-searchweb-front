import { HttpResponse, http } from 'msw'

import type { WebCategory, WebLink } from '@/types'

const categories: WebCategory[] = [
    { id: '1', name: '전체', slug: 'all' },
    { id: '2', name: 'IT', slug: 'it' },
    { id: '3', name: 'AI', slug: 'ai' },
    { id: '4', name: 'DESIGN', slug: 'design' },
    { id: '5', name: 'ICON', slug: 'icon' },
    { id: '6', name: 'PPT', slug: 'ppt' },
    { id: '7', name: 'FONT', slug: 'font' },
    { id: '8', name: 'UTIL', slug: 'util' },
]

const webLinks: WebLink[] = [
    { id: '1', name: 'GitHub', url: 'https://github.com', description: '코드 저장소', categoryId: '2' },
    { id: '2', name: 'ChatGPT', url: 'https://chat.openai.com', description: 'AI 챗봇', categoryId: '3' },
    { id: '3', name: 'Dribbble', url: 'https://dribbble.com', description: '디자인 영감', categoryId: '4' },
    { id: '4', name: 'Heroicons', url: 'https://heroicons.com', description: 'SVG 아이콘', categoryId: '5' },
    { id: '5', name: 'SlidesGo', url: 'https://slidesgo.com', description: 'PPT 템플릿', categoryId: '6' },
    { id: '6', name: 'Google Fonts', url: 'https://fonts.google.com', description: '무료 폰트', categoryId: '7' },
    { id: '7', name: 'TinyPNG', url: 'https://tinypng.com', description: '이미지 압축', categoryId: '8' },
]

export const websHandlers = [
    http.get('/api/webs/categories', () => {
        return HttpResponse.json({ categories })
    }),

    http.get('/api/webs/links', ({ request }) => {
        const url = new URL(request.url)
        const categoryId = url.searchParams.get('categoryId')

        if (categoryId && categoryId !== '1') {
            const filtered = webLinks.filter((l) => l.categoryId === categoryId)
            return HttpResponse.json({ links: filtered })
        }

        return HttpResponse.json({ links: webLinks })
    }),
]
