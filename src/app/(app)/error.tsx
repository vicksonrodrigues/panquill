'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { AlertTriangle, House, RefreshCw } from 'lucide-react'

import { Typography } from '@/components/shared/typography'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { errorIllustrationImage } from '@/data/siteDetails'

type ErrorProps = {
    error: Error & { digest?: string }
    reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
    useEffect(() => {
        console.error('Application error:', error)
    }, [error])

    return (
        <main className="flex min-h-[calc(100svh-var(--header-height))] flex-1 items-center justify-center px-6 py-12">
            <div className="flex w-full max-w-2xl flex-col items-center text-center">
                {/* Illustration */}
                <div className="relative w-full">
                    <Image
                        src={errorIllustrationImage}
                        alt={'illustration'}
                        priority
                        className="h-64 w-full object-contain"
                    />
                </div>

                <div className="bg-accent text-accent-foreground mb-5 flex items-center gap-2 rounded-full px-4 py-2">
                    <AlertTriangle className="size-4" />
                    <Typography variant="small">
                        Something went wrong
                    </Typography>
                </div>

                <Typography
                    variant="h1"
                    className="font-serif text-3xl sm:text-4xl"
                >
                    Oops! We hit a snag.
                </Typography>

                <Typography
                    variant="lead"
                    className="mt-5 max-w-lg text-base sm:text-lg"
                >
                    Looks like something went wrong in our kitchen. Don&apos;t
                    worry, your recipes aren&apos;t going anywhere.
                </Typography>

                <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
                    <Button
                        size="lg"
                        onClick={reset}
                        className="h-11 gap-2 rounded-xl px-7 text-sm"
                    >
                        <RefreshCw className="size-4" />
                        Try again
                    </Button>

                    <Button
                        size="lg"
                        variant="outline"
                        render={<Link href="/" />}
                        className="h-11 gap-2 rounded-xl px-7 text-sm"
                    >
                        <House className="size-4" />
                        Go to home
                    </Button>
                </div>
            </div>
        </main>
    )
}
