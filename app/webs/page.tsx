'use client'

import { useState } from 'react'

import { Code, Cpu, ExternalLink, Globe, Image, Palette, Presentation, Search, Type, Wrench } from 'lucide-react'

import { Header } from '@/components/layout/Header'
import { Sidebar } from '@/components/layout/Sidebar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

type Category = 'all' | 'it' | 'ai' | 'design' | 'icon' | 'ppt' | 'font' | 'util'

interface WebSite {
    id: string
    name: string
    url: string
    description: string
    category: Category
}

const categories: { id: Category; name: string; icon: React.ElementType }[] = [
    { id: 'all', name: '전체', icon: Globe },
    { id: 'it', name: 'IT', icon: Code },
    { id: 'ai', name: 'AI', icon: Cpu },
    { id: 'design', name: 'Design', icon: Palette },
    { id: 'icon', name: 'Icon', icon: Image },
    { id: 'ppt', name: 'PPT', icon: Presentation },
    { id: 'font', name: 'Font', icon: Type },
    { id: 'util', name: 'Util', icon: Wrench },
]

const websites: WebSite[] = [
    // IT
    { id: '1', name: 'GitHub', url: 'https://github.com', description: '세계 최대 코드 호스팅 플랫폼', category: 'it' },
    {
        id: '2',
        name: 'Stack Overflow',
        url: 'https://stackoverflow.com',
        description: '개발자 Q&A 커뮤니티',
        category: 'it',
    },
    { id: '3', name: 'Dev.to', url: 'https://dev.to', description: '개발자 블로그 플랫폼', category: 'it' },
    {
        id: '4',
        name: 'Hacker News',
        url: 'https://news.ycombinator.com',
        description: '테크 뉴스 커뮤니티',
        category: 'it',
    },
    // AI
    { id: '5', name: 'ChatGPT', url: 'https://chat.openai.com', description: 'OpenAI의 대화형 AI', category: 'ai' },
    { id: '6', name: 'Claude', url: 'https://claude.ai', description: 'Anthropic의 AI 어시스턴트', category: 'ai' },
    { id: '7', name: 'Midjourney', url: 'https://midjourney.com', description: 'AI 이미지 생성 도구', category: 'ai' },
    { id: '8', name: 'Hugging Face', url: 'https://huggingface.co', description: 'AI 모델 허브', category: 'ai' },
    // Design
    { id: '9', name: 'Figma', url: 'https://figma.com', description: '협업 디자인 도구', category: 'design' },
    {
        id: '10',
        name: 'Dribbble',
        url: 'https://dribbble.com',
        description: '디자이너 포트폴리오 플랫폼',
        category: 'design',
    },
    {
        id: '11',
        name: 'Behance',
        url: 'https://behance.net',
        description: '크리에이티브 작품 쇼케이스',
        category: 'design',
    },
    { id: '12', name: 'Awwwards', url: 'https://awwwards.com', description: '웹 디자인 어워드', category: 'design' },
    // Icon
    { id: '13', name: 'Lucide', url: 'https://lucide.dev', description: '아름다운 오픈소스 아이콘', category: 'icon' },
    {
        id: '14',
        name: 'Heroicons',
        url: 'https://heroicons.com',
        description: 'Tailwind CSS 팀의 아이콘',
        category: 'icon',
    },
    {
        id: '15',
        name: 'Font Awesome',
        url: 'https://fontawesome.com',
        description: '가장 인기있는 아이콘 라이브러리',
        category: 'icon',
    },
    {
        id: '16',
        name: 'Flaticon',
        url: 'https://flaticon.com',
        description: '무료 아이콘 데이터베이스',
        category: 'icon',
    },
    // PPT
    { id: '17', name: 'Canva', url: 'https://canva.com', description: '쉬운 디자인 도구', category: 'ppt' },
    { id: '18', name: 'Slidesgo', url: 'https://slidesgo.com', description: '무료 PPT 템플릿', category: 'ppt' },
    { id: '19', name: 'Pitch', url: 'https://pitch.com', description: '협업 프레젠테이션 도구', category: 'ppt' },
    {
        id: '20',
        name: 'Beautiful.ai',
        url: 'https://beautiful.ai',
        description: 'AI 프레젠테이션 도구',
        category: 'ppt',
    },
    // Font
    { id: '21', name: 'Google Fonts', url: 'https://fonts.google.com', description: '무료 웹 폰트', category: 'font' },
    { id: '22', name: '눈누', url: 'https://noonnu.cc', description: '한글 무료 폰트', category: 'font' },
    {
        id: '23',
        name: 'Font Squirrel',
        url: 'https://fontsquirrel.com',
        description: '무료 상업용 폰트',
        category: 'font',
    },
    {
        id: '24',
        name: 'Adobe Fonts',
        url: 'https://fonts.adobe.com',
        description: 'Adobe 폰트 라이브러리',
        category: 'font',
    },
    // Util
    { id: '25', name: 'Notion', url: 'https://notion.so', description: '올인원 워크스페이스', category: 'util' },
    {
        id: '26',
        name: 'Excalidraw',
        url: 'https://excalidraw.com',
        description: '손그림 스타일 다이어그램',
        category: 'util',
    },
    { id: '27', name: 'Remove.bg', url: 'https://remove.bg', description: '배경 제거 도구', category: 'util' },
    { id: '28', name: 'TinyPNG', url: 'https://tinypng.com', description: '이미지 압축 도구', category: 'util' },
]

export default function WebsPage() {
    const [selectedCategory, setSelectedCategory] = useState<Category>('all')
    const [searchQuery, setSearchQuery] = useState('')

    const filteredWebsites = websites.filter((site) => {
        const matchesCategory = selectedCategory === 'all' || site.category === selectedCategory
        const matchesSearch =
            site.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            site.description.toLowerCase().includes(searchQuery.toLowerCase())
        return matchesCategory && matchesSearch
    })

    const getHostname = (url: string) => {
        try {
            return new URL(url).hostname
        } catch {
            return url
        }
    }

    return (
        <div className="bg-background min-h-screen">
            <Header />

            <div className="flex pt-14">
                <Sidebar />

                <main className="ml-[220px] flex-1 p-6">
                    {/* 헤더 */}
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold tracking-tight">Webs</h1>
                        <p className="text-muted-foreground mt-1 text-sm">분야별로 엄선한 유용한 사이트 모음</p>
                    </div>

                    {/* 검색 */}
                    <div className="mb-6">
                        <div className="relative">
                            <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                            <Input
                                type="search"
                                placeholder="사이트 검색..."
                                className="bg-muted/50 w-full max-w-md pl-9"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* 카테고리 탭 */}
                    <div className="mb-6 flex flex-wrap gap-2">
                        {categories.map((cat) => {
                            const Icon = cat.icon
                            return (
                                <Button
                                    key={cat.id}
                                    variant={selectedCategory === cat.id ? 'default' : 'outline'}
                                    size="sm"
                                    className="gap-2"
                                    onClick={() => setSelectedCategory(cat.id)}
                                >
                                    <Icon className="h-4 w-4" />
                                    {cat.name}
                                </Button>
                            )
                        })}
                    </div>

                    {/* 사이트 그리드 */}
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {filteredWebsites.map((site) => (
                            <a
                                key={site.id}
                                href={site.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group bg-card hover:border-foreground/20 rounded-lg border p-4 transition-all hover:shadow-md"
                            >
                                <div className="flex items-start gap-3">
                                    <div className="bg-muted flex h-10 w-10 shrink-0 items-center justify-center rounded-lg">
                                        <Globe className="text-muted-foreground h-5 w-5" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="group-hover:text-primary font-medium">{site.name}</h3>
                                        <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">
                                            {site.description}
                                        </p>
                                        <div className="text-muted-foreground mt-2 flex items-center gap-1 text-xs">
                                            <ExternalLink className="h-3 w-3" />
                                            <span>{getHostname(site.url)}</span>
                                        </div>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>

                    {filteredWebsites.length === 0 && (
                        <div className="py-12 text-center">
                            <p className="text-muted-foreground">검색 결과가 없습니다</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    )
}
