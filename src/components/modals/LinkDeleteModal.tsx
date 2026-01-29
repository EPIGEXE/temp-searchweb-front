'use client'

import { Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'

interface LinkDeleteModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    link: { id: string; title: string } | null
    onConfirm: (id: string) => void
}

export function LinkDeleteModal({ open, onOpenChange, link, onConfirm }: LinkDeleteModalProps) {
    const handleConfirm = () => {
        if (link) {
            onConfirm(link.id)
            onOpenChange(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[400px]">
                <DialogHeader>
                    <div className="flex items-center gap-3">
                        <div className="bg-destructive/10 flex h-10 w-10 items-center justify-center rounded-lg">
                            <Trash2 className="text-destructive h-5 w-5" />
                        </div>
                        <div>
                            <DialogTitle>링크 삭제</DialogTitle>
                            <DialogDescription>이 작업은 되돌릴 수 없습니다</DialogDescription>
                        </div>
                    </div>
                </DialogHeader>
                <div className="py-4">
                    <p className="text-muted-foreground text-sm">
                        <span className="text-foreground font-medium">{link?.title}</span> 링크를 삭제하시겠습니까?
                    </p>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                        취소
                    </Button>
                    <Button variant="destructive" onClick={handleConfirm}>
                        삭제
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
