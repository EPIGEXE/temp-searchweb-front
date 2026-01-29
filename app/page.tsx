'use client'

import { useCallback, useState } from 'react'

import {
    ChevronRight,
    Edit3,
    ExternalLink,
    Folder,
    Globe,
    LayoutGrid,
    List,
    MoreHorizontal,
    Plus,
    Search,
    Share2,
    Trash2,
} from 'lucide-react'

import { Header } from '@/components/layout/Header'
import { Sidebar } from '@/components/layout/Sidebar'
import {
    FolderCreateModal,
    FolderDeleteModal,
    FolderEditModal,
    LinkCreateModal,
    LinkDeleteModal,
    LinkEditModal,
} from '@/components/modals'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'

interface FolderType {
    id: string
    name: string
    count: number
}

interface LinkType {
    id: string
    title: string
    url: string
    description: string
    date: string
}

interface RecentLinkType {
    id: string
    title: string
    url: string
    visitedAt: number
}

function getRelativeTime(timestamp: number): string {
    const now = Date.now()
    const diff = now - timestamp
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return '방금 전'
    if (minutes < 60) return `${minutes}분 전`
    if (hours < 24) return `${hours}시간 전`
    if (days === 1) return '어제'
    if (days < 7) return `${days}일 전`
    return `${Math.floor(days / 7)}주 전`
}

export default function MyLinksPage() {
    const [selectedFolder, setSelectedFolder] = useState<string | null>(null)
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

    // Folders state
    const [folders, setFolders] = useState<FolderType[]>([
        { id: '1', name: '디자인 영감', count: 5 },
        { id: '2', name: '개발 도구', count: 3 },
        { id: '3', name: '아티클', count: 2 },
        { id: '4', name: '레퍼런스', count: 1 },
    ])

    // Links state (per folder)
    const [linksByFolder, setLinksByFolder] = useState<Record<string, LinkType[]>>({
        '1': [
            {
                id: '1',
                title: 'Figma 디자인 시스템 가이드',
                url: 'https://www.figma.com',
                description: '효율적인 디자인 시스템 구축을 위한 완벽 가이드',
                date: '2일 전',
            },
            {
                id: '2',
                title: 'Apple Human Interface Guidelines',
                url: 'https://developer.apple.com/design/human-interface-guidelines',
                description: 'Apple 플랫폼을 위한 디자인 원칙과 가이드라인',
                date: '3일 전',
            },
            {
                id: '3',
                title: 'Material Design 3',
                url: 'https://m3.material.io',
                description: 'Google의 최신 디자인 시스템',
                date: '5일 전',
            },
            {
                id: '4',
                title: 'Tailwind CSS 컴포넌트',
                url: 'https://tailwindui.com',
                description: '아름다운 UI 컴포넌트 모음',
                date: '1주 전',
            },
            {
                id: '5',
                title: 'Dribbble 인기 디자인',
                url: 'https://dribbble.com',
                description: '세계 최고 디자이너들의 작업물',
                date: '1주 전',
            },
        ],
        '2': [
            { id: '6', title: 'GitHub', url: 'https://github.com', description: '코드 호스팅 플랫폼', date: '1일 전' },
            {
                id: '7',
                title: 'VS Code',
                url: 'https://code.visualstudio.com',
                description: '코드 에디터',
                date: '2일 전',
            },
            { id: '8', title: 'Vercel', url: 'https://vercel.com', description: '배포 플랫폼', date: '3일 전' },
        ],
        '3': [
            { id: '9', title: 'Medium', url: 'https://medium.com', description: '블로그 플랫폼', date: '1일 전' },
            { id: '10', title: 'Dev.to', url: 'https://dev.to', description: '개발자 커뮤니티', date: '2일 전' },
        ],
        '4': [
            {
                id: '11',
                title: 'MDN Web Docs',
                url: 'https://developer.mozilla.org',
                description: '웹 기술 문서',
                date: '1주 전',
            },
        ],
    })

    // 최근 방문 링크 상태
    const [recentLinks, setRecentLinks] = useState<RecentLinkType[]>([])

    // 링크 방문 처리
    const handleLinkVisit = useCallback((link: { title: string; url: string }) => {
        setRecentLinks((prev) => {
            // 이미 존재하면 제거 후 맨 앞에 추가
            const filtered = prev.filter((item) => item.url !== link.url)
            const newRecent: RecentLinkType = {
                id: Date.now().toString(),
                title: link.title,
                url: link.url,
                visitedAt: Date.now(),
            }
            // 최대 10개까지만 유지
            return [newRecent, ...filtered].slice(0, 10)
        })
    }, [])

    // Folder modals state
    const [folderCreateOpen, setFolderCreateOpen] = useState(false)
    const [folderEditOpen, setFolderEditOpen] = useState(false)
    const [folderDeleteOpen, setFolderDeleteOpen] = useState(false)
    const [editingFolder, setEditingFolder] = useState<FolderType | null>(null)
    const [deletingFolder, setDeletingFolder] = useState<FolderType | null>(null)

    // Link modals state
    const [linkCreateOpen, setLinkCreateOpen] = useState(false)
    const [linkEditOpen, setLinkEditOpen] = useState(false)
    const [linkDeleteOpen, setLinkDeleteOpen] = useState(false)
    const [editingLink, setEditingLink] = useState<LinkType | null>(null)
    const [deletingLink, setDeletingLink] = useState<LinkType | null>(null)

    const selectedFolderData = folders.find((f) => f.id === selectedFolder)
    const linksInFolder = selectedFolder ? linksByFolder[selectedFolder] || [] : []

    // Folder CRUD handlers
    const handleCreateFolder = (name: string) => {
        const newFolder: FolderType = {
            id: Date.now().toString(),
            name,
            count: 0,
        }
        setFolders([...folders, newFolder])
        setLinksByFolder({ ...linksByFolder, [newFolder.id]: [] })
    }

    const handleEditFolder = (id: string, name: string) => {
        setFolders(folders.map((f) => (f.id === id ? { ...f, name } : f)))
    }

    const handleDeleteFolder = (id: string) => {
        setFolders(folders.filter((f) => f.id !== id))
        const newLinksByFolder = { ...linksByFolder }
        delete newLinksByFolder[id]
        setLinksByFolder(newLinksByFolder)
        if (selectedFolder === id) {
            setSelectedFolder(null)
        }
    }

    // Link CRUD handlers
    const handleCreateLink = (folderId: string, data: { title: string; url: string; description: string }) => {
        const newLink: LinkType = {
            id: Date.now().toString(),
            ...data,
            date: '방금 전',
        }
        const folderLinks = linksByFolder[folderId] || []
        setLinksByFolder({ ...linksByFolder, [folderId]: [...folderLinks, newLink] })
        setFolders(folders.map((f) => (f.id === folderId ? { ...f, count: f.count + 1 } : f)))
    }

    const handleEditLink = (id: string, data: { title: string; url: string; description: string }) => {
        if (!selectedFolder) return
        const folderLinks = linksByFolder[selectedFolder] || []
        setLinksByFolder({
            ...linksByFolder,
            [selectedFolder]: folderLinks.map((l) => (l.id === id ? { ...l, ...data } : l)),
        })
    }

    const handleDeleteLink = (id: string) => {
        if (!selectedFolder) return
        const folderLinks = linksByFolder[selectedFolder] || []
        setLinksByFolder({
            ...linksByFolder,
            [selectedFolder]: folderLinks.filter((l) => l.id !== id),
        })
        setFolders(folders.map((f) => (f.id === selectedFolder ? { ...f, count: f.count - 1 } : f)))
    }

    const getHostname = (url: string) => {
        try {
            return new URL(url).hostname
        } catch {
            return url
        }
    }

    const openFolderEdit = (folder: FolderType, e: React.MouseEvent) => {
        e.stopPropagation()
        setEditingFolder(folder)
        setFolderEditOpen(true)
    }

    const openFolderDelete = (folder: FolderType, e: React.MouseEvent) => {
        e.stopPropagation()
        setDeletingFolder(folder)
        setFolderDeleteOpen(true)
    }

    return (
        <div className="bg-background min-h-screen">
            <Header />

            <div className="flex pt-14">
                <Sidebar />

                <main className="ml-[220px] flex-1 p-6">
                    {/* 최근 방문 */}
                    <div className="mb-10">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-semibold">최근 방문</h2>
                            {recentLinks.length > 5 && (
                                <Button variant="ghost" size="sm" className="text-muted-foreground text-xs">
                                    전체 보기
                                </Button>
                            )}
                        </div>
                        {recentLinks.length === 0 ? (
                            <div className="bg-muted/30 rounded-lg border border-dashed py-8 text-center">
                                <Globe className="text-muted-foreground mx-auto h-8 w-8" />
                                <p className="text-muted-foreground mt-2 text-sm">아직 방문한 링크가 없습니다</p>
                                <p className="text-muted-foreground mt-1 text-xs">
                                    폴더의 링크를 클릭하면 여기에 표시됩니다
                                </p>
                            </div>
                        ) : (
                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                                {recentLinks.slice(0, 5).map((link) => (
                                    <a
                                        key={link.id}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group bg-card hover:border-foreground/20 flex items-center gap-3 rounded-lg border p-3 transition-all hover:shadow-sm"
                                        onClick={() => handleLinkVisit({ title: link.title, url: link.url })}
                                    >
                                        <div className="bg-muted flex h-9 w-9 shrink-0 items-center justify-center rounded-md">
                                            <Globe className="text-muted-foreground h-4 w-4" />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="group-hover:text-primary truncate text-sm font-medium">
                                                {link.title}
                                            </p>
                                            <p className="text-muted-foreground text-xs">
                                                {getRelativeTime(link.visitedAt)}
                                            </p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* 내 폴더 헤더 */}
                    <div className="mb-6 flex items-end justify-between">
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">내 폴더</h1>
                            <p className="text-muted-foreground mt-1 text-sm">
                                {folders.length}개의 폴더 · {folders.reduce((acc, f) => acc + f.count, 0)}개의 링크
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                                <Input
                                    type="search"
                                    placeholder="폴더 검색..."
                                    className="bg-muted/50 w-[200px] pl-9"
                                />
                            </div>
                            <div className="bg-muted/50 flex items-center rounded-md border p-1">
                                <Button
                                    variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                                    size="sm"
                                    className="h-7 w-7 p-0"
                                    onClick={() => setViewMode('grid')}
                                >
                                    <LayoutGrid className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                                    size="sm"
                                    className="h-7 w-7 p-0"
                                    onClick={() => setViewMode('list')}
                                >
                                    <List className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* 폴더 그리드/리스트 */}
                    {viewMode === 'grid' ? (
                        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                            {folders.map((folder) => (
                                <Card
                                    key={folder.id}
                                    className={`group cursor-pointer transition-all hover:shadow-sm ${
                                        selectedFolder === folder.id
                                            ? 'ring-primary ring-2'
                                            : 'hover:border-foreground/20'
                                    }`}
                                    onClick={() => setSelectedFolder(folder.id)}
                                >
                                    <CardHeader className="p-4">
                                        <div className="mb-3 flex items-center justify-between">
                                            <div className="bg-primary/10 flex h-9 w-9 items-center justify-center rounded-md">
                                                <Folder className="text-primary h-4 w-4" />
                                            </div>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-7 w-7 p-0 opacity-0 transition-opacity group-hover:opacity-100"
                                                        onClick={(e) => e.stopPropagation()}
                                                    >
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem
                                                        onClick={(e) =>
                                                            openFolderEdit(folder, e as unknown as React.MouseEvent)
                                                        }
                                                    >
                                                        <Edit3 className="mr-2 h-4 w-4" />
                                                        편집
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem
                                                        className="text-destructive"
                                                        onClick={(e) =>
                                                            openFolderDelete(folder, e as unknown as React.MouseEvent)
                                                        }
                                                    >
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        삭제
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </div>
                                        <CardTitle className="text-sm leading-tight font-medium">
                                            {folder.name}
                                        </CardTitle>
                                        <p className="text-muted-foreground mt-1 text-xs">{folder.count}개의 링크</p>
                                    </CardHeader>
                                </Card>
                            ))}
                            <Card
                                className="hover:border-foreground/20 cursor-pointer border-dashed transition-all hover:shadow-sm"
                                onClick={() => setFolderCreateOpen(true)}
                            >
                                <CardHeader className="flex h-full items-center justify-center p-4">
                                    <div className="text-muted-foreground flex flex-col items-center gap-2">
                                        <Plus className="h-5 w-5" />
                                        <span className="text-xs font-medium">새 폴더</span>
                                    </div>
                                </CardHeader>
                            </Card>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {folders.map((folder) => (
                                <div
                                    key={folder.id}
                                    className={`group bg-card flex cursor-pointer items-center gap-4 rounded-lg border p-3 transition-all hover:shadow-sm ${
                                        selectedFolder === folder.id
                                            ? 'ring-primary ring-2'
                                            : 'hover:border-foreground/20'
                                    }`}
                                    onClick={() => setSelectedFolder(folder.id)}
                                >
                                    <div className="bg-primary/10 flex h-9 w-9 items-center justify-center rounded-md">
                                        <Folder className="text-primary h-4 w-4" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-sm font-medium">{folder.name}</h3>
                                        <p className="text-muted-foreground text-xs">{folder.count}개의 링크</p>
                                    </div>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="h-7 w-7 p-0 opacity-0 transition-opacity group-hover:opacity-100"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem
                                                onClick={(e) =>
                                                    openFolderEdit(folder, e as unknown as React.MouseEvent)
                                                }
                                            >
                                                <Edit3 className="mr-2 h-4 w-4" />
                                                편집
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                className="text-destructive"
                                                onClick={(e) =>
                                                    openFolderDelete(folder, e as unknown as React.MouseEvent)
                                                }
                                            >
                                                <Trash2 className="mr-2 h-4 w-4" />
                                                삭제
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                    <ChevronRight className="text-muted-foreground h-4 w-4" />
                                </div>
                            ))}
                            <div
                                className="bg-card text-muted-foreground hover:border-foreground/20 hover:text-foreground flex cursor-pointer items-center gap-4 rounded-lg border border-dashed p-3 transition-all"
                                onClick={() => setFolderCreateOpen(true)}
                            >
                                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-dashed">
                                    <Plus className="h-4 w-4" />
                                </div>
                                <span className="text-sm font-medium">새 폴더</span>
                            </div>
                        </div>
                    )}
                </main>
            </div>

            {/* Sheet */}
            <Sheet open={!!selectedFolder} onOpenChange={(open) => !open && setSelectedFolder(null)}>
                <SheetContent className="flex w-[400px] flex-col p-0 sm:max-w-[400px]">
                    {selectedFolderData && (
                        <>
                            <SheetHeader className="border-b p-5">
                                <div className="flex items-center gap-3">
                                    <div className="bg-primary/10 flex h-10 w-10 items-center justify-center rounded-lg">
                                        <Folder className="text-primary h-5 w-5" />
                                    </div>
                                    <div className="flex-1">
                                        <SheetTitle className="text-lg">{selectedFolderData.name}</SheetTitle>
                                        <SheetDescription>{selectedFolderData.count}개의 링크</SheetDescription>
                                    </div>
                                </div>
                                <div className="mt-3 flex gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="h-8 gap-1.5 text-xs"
                                        onClick={() => {
                                            setEditingFolder(selectedFolderData)
                                            setFolderEditOpen(true)
                                        }}
                                    >
                                        <Edit3 className="h-3 w-3" />
                                        편집
                                    </Button>
                                    <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs">
                                        <Share2 className="h-3 w-3" />
                                        공유
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="text-destructive hover:bg-destructive hover:text-destructive-foreground h-8 gap-1.5 text-xs"
                                        onClick={() => {
                                            setDeletingFolder(selectedFolderData)
                                            setFolderDeleteOpen(true)
                                        }}
                                    >
                                        <Trash2 className="h-3 w-3" />
                                        삭제
                                    </Button>
                                </div>
                            </SheetHeader>

                            <div className="flex-1 overflow-y-auto p-5">
                                <div className="mb-3 flex items-center justify-between">
                                    <span className="text-sm font-medium">링크 목록</span>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-7 gap-1 text-xs"
                                        onClick={() => setLinkCreateOpen(true)}
                                    >
                                        <Plus className="h-3 w-3" />
                                        추가
                                    </Button>
                                </div>
                                <div className="space-y-2">
                                    {linksInFolder.map((link) => (
                                        <div
                                            key={link.id}
                                            className="group bg-card hover:border-foreground/20 relative rounded-lg border p-3 transition-all hover:shadow-sm"
                                        >
                                            <a
                                                href={link.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="block"
                                                onClick={() => handleLinkVisit({ title: link.title, url: link.url })}
                                            >
                                                <div className="flex items-start gap-3">
                                                    <div className="bg-muted flex h-8 w-8 shrink-0 items-center justify-center rounded-md">
                                                        <Globe className="text-muted-foreground h-4 w-4" />
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <h4 className="group-hover:text-primary truncate text-sm font-medium">
                                                            {link.title}
                                                        </h4>
                                                        <p className="text-muted-foreground mt-0.5 line-clamp-1 text-xs">
                                                            {link.description}
                                                        </p>
                                                        <div className="text-muted-foreground mt-1.5 flex items-center gap-1.5 text-xs">
                                                            <ExternalLink className="h-3 w-3" />
                                                            <span className="truncate">{getHostname(link.url)}</span>
                                                            <span>·</span>
                                                            <span>{link.date}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </a>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="absolute top-2 right-2 h-7 w-7 p-0 opacity-0 transition-opacity group-hover:opacity-100"
                                                    >
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem
                                                        onClick={() => {
                                                            setEditingLink(link)
                                                            setLinkEditOpen(true)
                                                        }}
                                                    >
                                                        <Edit3 className="mr-2 h-4 w-4" />
                                                        편집
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem
                                                        className="text-destructive"
                                                        onClick={() => {
                                                            setDeletingLink(link)
                                                            setLinkDeleteOpen(true)
                                                        }}
                                                    >
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        삭제
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </div>
                                    ))}
                                    {linksInFolder.length === 0 && (
                                        <p className="text-muted-foreground py-8 text-center text-sm">
                                            링크가 없습니다
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="border-t p-5">
                                <Button className="w-full gap-2" onClick={() => setLinkCreateOpen(true)}>
                                    <Plus className="h-4 w-4" />
                                    링크 추가하기
                                </Button>
                            </div>
                        </>
                    )}
                </SheetContent>
            </Sheet>

            {/* Folder Modals */}
            <FolderCreateModal
                open={folderCreateOpen}
                onOpenChange={setFolderCreateOpen}
                onSubmit={handleCreateFolder}
            />
            <FolderEditModal
                open={folderEditOpen}
                onOpenChange={setFolderEditOpen}
                folder={editingFolder}
                onSubmit={handleEditFolder}
            />
            <FolderDeleteModal
                open={folderDeleteOpen}
                onOpenChange={setFolderDeleteOpen}
                folder={deletingFolder}
                onConfirm={handleDeleteFolder}
            />

            {/* Link Modals */}
            <LinkCreateModal
                open={linkCreateOpen}
                onOpenChange={setLinkCreateOpen}
                folderId={selectedFolder || ''}
                onSubmit={handleCreateLink}
            />
            <LinkEditModal
                open={linkEditOpen}
                onOpenChange={setLinkEditOpen}
                link={editingLink}
                onSubmit={handleEditLink}
            />
            <LinkDeleteModal
                open={linkDeleteOpen}
                onOpenChange={setLinkDeleteOpen}
                link={deletingLink}
                onConfirm={handleDeleteLink}
            />
        </div>
    )
}
