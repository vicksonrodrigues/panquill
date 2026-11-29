import { Button } from '@/components/ui/button'

import React from 'react'
import Quillo from '@/assets/icons/quillo.svg'
import { Typography } from '@/components/shared/typography'

export function FloatingActionButton(
    props: React.ComponentProps<typeof Button>
) {
    return (
        <Button
            {...props}
            type="button"
            size={'icon'}
            className="group bg-primary/30 hover:bg-primary fixed right-10 bottom-6 z-50 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full text-white shadow-xl transition-all duration-300 ease-in-out hover:w-40"
        >
            <Quillo className="text-foreground size-7 shrink-0" />

            <span className="w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 ease-in-out group-hover:w-24 group-hover:opacity-100">
                <Typography variant={'labelLarge'} className="text-foreground">
                    Ask Quillo
                </Typography>
            </span>
        </Button>
    )
}
