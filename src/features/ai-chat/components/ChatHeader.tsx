import { Button } from '@/components/ui/button'
import {
    DrawerClose,
    DrawerDescription,
    DrawerHeader,
    DrawerTitle,
} from '@/components/ui/drawer'
import { PanelRightClose } from 'lucide-react'
import React from 'react'
import Quillo from '@/assets/icons/quillo.svg'

export default function ChatHeader() {
    return (
        <DrawerHeader className="flex flex-row justify-between pb-3">
            <div className="flex gap-3">
                <div className="bg-primary/20 rounded-lg p-1.5">
                    <Quillo className="text-foreground size-6" />
                </div>
                <div className="flex flex-col text-start">
                    <DrawerTitle>Quillo</DrawerTitle>

                    <DrawerDescription>
                        Your Personal cooking assistant
                    </DrawerDescription>
                </div>
            </div>
            <DrawerClose
                render={
                    <Button
                        size="icon-lg"
                        variant={'ghost'}
                        aria-label="Close Quillo"
                    >
                        <PanelRightClose />
                    </Button>
                }
                className={'flex'}
            />
        </DrawerHeader>
    )
}
