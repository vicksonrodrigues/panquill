import Image from 'next/image'
import { LoaderCircle } from 'lucide-react'

import { Typography } from '@/components/shared/typography'
import { siteLogoUrl, siteName } from '@/data/siteDetails'

export function LoadingScreen() {
    return (
        <main className="flex min-h-[calc(100svh-var(--header-height))] flex-col items-center justify-center gap-6 px-6">
            <div className="flex items-center gap-3">
                <Image
                    src={siteLogoUrl}
                    alt={`${siteName} logo`}
                    width={44}
                    height={44}
                    priority
                    className="size-11 object-contain"
                />

                <Typography variant="h2" className="font-bold tracking-tight">
                    {siteName}
                </Typography>
            </div>

            <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-center gap-3"
            >
                <LoaderCircle
                    aria-hidden="true"
                    className="text-primary size-6 animate-spin"
                />

                <Typography
                    variant="bodySmall"
                    className="text-muted-foreground"
                >
                    Loading...
                </Typography>
            </div>
        </main>
    )
}
