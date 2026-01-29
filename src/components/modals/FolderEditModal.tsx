'use client'

import { useEffect, useState } from 'react'

import { Folder } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

interface FolderEditModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    folder: { id: string; name: string } | null
    onSubmit: (id: string, name: string) => void
}

export function FolderEditModal({ open, onOpenChange, folder, onSubmit }: FolderEditModalProps) {
    const [name, setName] = useState('')

    useEffect(() => {
        if (folder) {
            setName(folder.name)
        }
    }, [folder])

    const handleSubmit = () => {
        if (folder && name.trim()) {
            onSubmit(folder.id, name.trim())
            onOpenChange(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[400px]">
                <DialogHeader>
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 flex h-10 w-10 items-center justify-center rounded-lg">
                            <Folder className="text-primary h-5 w-5" />
                        </div>
                        <div>
                            <DialogTitle>폴더 편집</DialogTitle>
                            <DialogDescription>폴더 이름을 수정합니다</DialogDescription>
                        </div>
                    </div>
                </DialogHeader>
                <div className="py-4">
                    <label className="text-sm font-medium">폴더 이름</label>
                    <Input
                        className="mt-2"
                        placeholder="폴더 이름을 입력하세요"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                        autoFocus
                    />
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                        취소
                    </Button>
                    <Button onClick={handleSubmit} disabled={!name.trim()}>
                        저장
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
