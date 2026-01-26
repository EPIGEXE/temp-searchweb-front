'use client'

import { useEffect, useState } from 'react'

import { useRouter } from 'next/navigation'

import { AddFolderModal } from '@/components/my-links/AddFolderModal'
import { AddLinkModal } from '@/components/my-links/AddLinkModal'
import { FolderPanel } from '@/components/my-links/FolderPanel'
import { Button } from '@/components/ui/Button'
import { useAuthStore } from '@/stores/auth'
import { useFoldersStore } from '@/stores/folders'
import type { Folder } from '@/types'

export default function MyLinksPage() {
    const router = useRouter()
    const { isAuthenticated, user } = useAuthStore()
    const { folders, selectedFolder, fetchFolders, selectFolder, deleteFolder } = useFoldersStore()

    const [isAddLinkOpen, setIsAddLinkOpen] = useState(false)
    const [isAddFolderOpen, setIsAddFolderOpen] = useState(false)
    const [editingFolder, setEditingFolder] = useState<Folder | null>(null)

    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/login?redirect=/my-links')
            return
        }
        fetchFolders()
    }, [isAuthenticated, router, fetchFolders])

    if (!isAuthenticated) {
        return null
    }

    const handleFolderClick = (folder: Folder) => {
        selectFolder(folder)
    }

    const handleEditClick = (e: React.MouseEvent, folder: Folder) => {
        e.stopPropagation()
        setEditingFolder(folder)
        setIsAddFolderOpen(true)
    }

    const handleShareClick = (e: React.MouseEvent, folder: Folder) => {
        e.stopPropagation()
        if (folder.isPublic) {
            navigator.clipboard.writeText(`${window.location.origin}/shared/${folder.id}`)
            alert('링크가 복사되었습니다')
        } else {
            alert('비공개 폴더는 공유할 수 없습니다')
        }
    }

    const handleDeleteClick = async (e: React.MouseEvent, folder: Folder) => {
        e.stopPropagation()
        if (confirm(`"${folder.name}" 폴더를 삭제하시겠습니까?`)) {
            await deleteFolder(folder.id)
        }
    }

    const handleAddFolderClose = () => {
        setIsAddFolderOpen(false)
        setEditingFolder(null)
    }

    return (
        <div className="mx-auto max-w-6xl p-4">
            {/* User Info */}
            <div className="mb-6 flex items-center gap-4 rounded-lg border border-neutral-200 bg-white p-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100 text-xl font-medium">
                    {user?.nickname?.charAt(0) || '?'}
                </div>
                <div className="flex-1">
                    <p className="text-lg font-medium">{user?.nickname}</p>
                    {user?.description && <p className="text-sm text-neutral-600">{user.description}</p>}
                    {user?.tags && user.tags.length > 0 && (
                        <p className="mt-1 text-sm text-neutral-500">{user.tags.map((t) => `#${t}`).join(' ')}</p>
                    )}
                </div>
            </div>

            {/* Add Link Button */}
            <div className="mb-6">
                <Button onClick={() => setIsAddLinkOpen(true)}>+ Add Link</Button>
            </div>

            {/* Folders Grid */}
            <div className="grid grid-cols-4 gap-4">
                {folders.map((folder) => (
                    <div
                        key={folder.id}
                        onClick={() => handleFolderClick(folder)}
                        className="group cursor-pointer rounded-lg border border-neutral-200 bg-neutral-50 p-4 transition-colors hover:border-neutral-400 hover:bg-neutral-100"
                    >
                        <div className="mb-8 flex items-start justify-between">
                            <span className="font-medium">{folder.name}</span>
                            <button
                                onClick={(e) => handleEditClick(e, folder)}
                                className="opacity-0 transition-opacity group-hover:opacity-100"
                                title="편집"
                            >
                                ✎
                            </button>
                        </div>
                        <div className="flex items-center justify-between">
                            <button
                                onClick={(e) => handleDeleteClick(e, folder)}
                                className="text-sm text-red-400 opacity-0 transition-opacity hover:text-red-600 group-hover:opacity-100"
                                title="삭제"
                            >
                                삭제
                            </button>
                            <button
                                onClick={(e) => handleShareClick(e, folder)}
                                className={`text-lg ${folder.isPublic ? 'text-neutral-600 hover:text-neutral-900' : 'text-neutral-300'}`}
                                title={folder.isPublic ? '공유 링크 복사' : '비공개 폴더'}
                            >
                                ↗
                            </button>
                        </div>
                    </div>
                ))}

                {/* Add Folder */}
                <div
                    onClick={() => setIsAddFolderOpen(true)}
                    className="flex min-h-[120px] cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-neutral-300 p-4 transition-colors hover:border-neutral-400 hover:bg-neutral-50"
                >
                    <span className="text-neutral-500">+ Add Folder</span>
                </div>
            </div>

            {/* Slide-in Panel */}
            {selectedFolder && <FolderPanel folder={selectedFolder} onClose={() => selectFolder(null)} />}

            {/* Modals */}
            <AddLinkModal isOpen={isAddLinkOpen} onClose={() => setIsAddLinkOpen(false)} />
            <AddFolderModal isOpen={isAddFolderOpen} onClose={handleAddFolderClose} editFolder={editingFolder} />
        </div>
    )
}
