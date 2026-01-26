'use client'

import { useEffect, useState } from 'react'

import * as Dialog from '@radix-ui/react-dialog'

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useFoldersStore } from '@/stores/folders'
import type { Folder } from '@/types'

interface AddFolderModalProps {
    isOpen: boolean
    onClose: () => void
    editFolder?: Folder | null
}

export function AddFolderModal({ isOpen, onClose, editFolder }: AddFolderModalProps) {
    const { addFolder, updateFolder } = useFoldersStore()

    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [isPublic, setIsPublic] = useState(false)

    const isEditMode = !!editFolder

    useEffect(() => {
        if (editFolder) {
            setName(editFolder.name)
            setDescription(editFolder.description)
            setIsPublic(editFolder.isPublic)
        } else {
            setName('')
            setDescription('')
            setIsPublic(false)
        }
    }, [editFolder, isOpen])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!name) return

        if (isEditMode && editFolder) {
            await updateFolder(editFolder.id, { name, description, isPublic })
        } else {
            await addFolder({ name, description, isPublic })
        }

        setName('')
        setDescription('')
        setIsPublic(false)
        onClose()
    }

    return (
        <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
                <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-xl">
                    <Dialog.Title className="mb-4 text-lg font-bold">{isEditMode ? '폴더 수정' : '폴더 추가'}</Dialog.Title>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <Input
                            label="폴더 이름*"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="폴더 이름을 입력하세요"
                        />

                        <Input
                            label="폴더 설명"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="폴더 설명을 입력하세요"
                        />

                        <div className="flex items-center gap-3">
                            <label className="text-sm font-medium text-neutral-700">공개 여부</label>
                            <button
                                type="button"
                                onClick={() => setIsPublic(!isPublic)}
                                className={`h-6 w-11 rounded-full transition-colors ${isPublic ? 'bg-green-500' : 'bg-neutral-300'}`}
                            >
                                <span
                                    className={`block h-5 w-5 rounded-full bg-white shadow transition-transform ${isPublic ? 'translate-x-5' : 'translate-x-0.5'}`}
                                />
                            </button>
                            <span className="text-sm text-neutral-600">{isPublic ? 'ON' : 'OFF'}</span>
                        </div>

                        <div className="mt-2 flex justify-end gap-2">
                            <Button type="button" variant="outline" onClick={onClose}>
                                취소
                            </Button>
                            <Button type="submit">{isEditMode ? '수정' : '저장'}</Button>
                        </div>
                    </form>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
