'use client'

import { useEffect, useState } from 'react'

import { AnimatePresence, motion } from 'framer-motion'

import { Button } from '@/components/ui/Button'
import { useFoldersStore } from '@/stores/folders'
import type { Folder, Link } from '@/types'

import { AddLinkModal } from './AddLinkModal'
import { EditLinkModal } from './EditLinkModal'

interface FolderPanelProps {
    folder: Folder
    onClose: () => void
}

export function FolderPanel({ folder, onClose }: FolderPanelProps) {
    const { links, updateFolder, deleteLink } = useFoldersStore()
    const [isEditing, setIsEditing] = useState(false)
    const [editName, setEditName] = useState(folder.name)
    const [editDescription, setEditDescription] = useState(folder.description)
    const [isAddLinkOpen, setIsAddLinkOpen] = useState(false)
    const [editingLink, setEditingLink] = useState<Link | null>(null)

    useEffect(() => {
        setEditName(folder.name)
        setEditDescription(folder.description)
    }, [folder])

    const handleSave = async () => {
        await updateFolder(folder.id, { name: editName, description: editDescription })
        setIsEditing(false)
    }

    const handleTogglePublic = async () => {
        await updateFolder(folder.id, { isPublic: !folder.isPublic })
    }

    const handleCopyShareLink = () => {
        if (folder.isPublic) {
            navigator.clipboard.writeText(`${window.location.origin}/shared/${folder.id}`)
            alert('링크가 복사되었습니다')
        } else {
            alert('비공개 폴더는 공유할 수 없습니다')
        }
    }

    const handleDeleteLink = async (linkId: string, linkName: string) => {
        if (confirm(`"${linkName}" 링크를 삭제하시겠습니까?`)) {
            await deleteLink(linkId)
        }
    }

    return (
        <AnimatePresence mode="wait">
            {/* Scrim */}
            <motion.div
                key={`scrim-${folder.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed inset-0 z-40 bg-black"
            />

            {/* Panel */}
            <motion.div
                key={`panel-${folder.id}`}
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.3 }}
                className="fixed right-0 top-0 z-50 flex h-full w-[500px] flex-col bg-white shadow-xl"
            >
                {/* Header */}
                <div className="border-b border-neutral-200 p-6">
                    <div className="mb-2 flex items-center justify-between">
                        {isEditing ? (
                            <input
                                type="text"
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                className="flex-1 border-b border-neutral-300 text-xl font-bold focus:border-neutral-900 focus:outline-none"
                            />
                        ) : (
                            <h2 className="text-xl font-bold">{folder.name}</h2>
                        )}

                        <div className="flex items-center gap-2">
                            {isEditing ? (
                                <>
                                    <button
                                        onClick={() => setIsEditing(false)}
                                        className="rounded px-3 py-1 text-sm text-neutral-500 hover:bg-neutral-100"
                                    >
                                        취소
                                    </button>
                                    <button onClick={handleSave} className="rounded bg-neutral-900 px-3 py-1 text-sm text-white">
                                        저장
                                    </button>
                                </>
                            ) : (
                                <button onClick={() => setIsEditing(true)} className="p-1 text-neutral-500 hover:text-neutral-900">
                                    ✎
                                </button>
                            )}
                            <button onClick={onClose} className="p-1 text-neutral-500 hover:text-neutral-900">
                                ✕
                            </button>
                        </div>
                    </div>

                    {/* Description */}
                    {isEditing ? (
                        <textarea
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                            placeholder="폴더 설명을 입력하세요"
                            className="w-full resize-none rounded border border-neutral-300 p-2 text-sm focus:border-neutral-900 focus:outline-none"
                            rows={2}
                        />
                    ) : (
                        folder.description && <p className="text-sm text-neutral-600">{folder.description}</p>
                    )}
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {/* Links Table */}
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-neutral-200">
                                <th className="pb-2 text-left font-medium">이름</th>
                                <th className="pb-2 text-left font-medium">설명</th>
                                <th className="pb-2 text-left font-medium">추가일</th>
                                <th className="pb-2 w-20"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {links.map((link, index) => (
                                <tr key={link.id || `link-${index}`} className="group border-b border-neutral-100">
                                    <td className="py-3">
                                        <a
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-600 hover:underline"
                                        >
                                            {link.name}
                                        </a>
                                    </td>
                                    <td className="py-3 text-neutral-600">{link.description}</td>
                                    <td className="py-3 text-neutral-500">{link.createdAt}</td>
                                    <td className="py-3">
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100">
                                            <button
                                                onClick={() => setEditingLink(link)}
                                                className="text-neutral-400 hover:text-neutral-600"
                                            >
                                                ✎
                                            </button>
                                            <button
                                                onClick={() => handleDeleteLink(link.id, link.name)}
                                                className="text-red-400 hover:text-red-600"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {links.length === 0 && (
                        <div className="py-12 text-center">
                            <p className="mb-4 text-neutral-500">링크가 없습니다</p>
                            <Button variant="outline" onClick={() => setIsAddLinkOpen(true)}>
                                + 링크 추가
                            </Button>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-neutral-200 p-4">
                    <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2 text-sm">
                            <span>공개</span>
                            <button
                                onClick={handleTogglePublic}
                                className={`h-6 w-11 rounded-full transition-colors ${folder.isPublic ? 'bg-green-500' : 'bg-neutral-300'}`}
                            >
                                <span
                                    className={`block h-5 w-5 rounded-full bg-white shadow transition-transform ${folder.isPublic ? 'translate-x-5' : 'translate-x-0.5'}`}
                                />
                            </button>
                        </label>

                        <button
                            onClick={handleCopyShareLink}
                            className={`text-lg ${folder.isPublic ? 'text-neutral-600 hover:text-neutral-900' : 'cursor-not-allowed text-neutral-300'}`}
                            title={folder.isPublic ? '공유 링크 복사' : '비공개 폴더'}
                        >
                            🔗
                        </button>
                    </div>

                    {links.length > 0 && (
                        <Button size="sm" onClick={() => setIsAddLinkOpen(true)}>
                            + 링크 추가
                        </Button>
                    )}
                </div>

                {/* Modals */}
                <AddLinkModal isOpen={isAddLinkOpen} onClose={() => setIsAddLinkOpen(false)} defaultFolderId={folder.id} />
                <EditLinkModal isOpen={!!editingLink} onClose={() => setEditingLink(null)} link={editingLink} />
            </motion.div>
        </AnimatePresence>
    )
}
