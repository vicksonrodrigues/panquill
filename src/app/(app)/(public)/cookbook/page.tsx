import { Typography } from '@/components/shared/typography'
import { CookbookView } from '@/features/cookbook'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: 'Cookbook',
}

export default async function CookbookPage() {
    return (
        <section>
            <div className="@container">
                <div className="flex flex-col gap-10 px-4 py-15">
                    <div className="mb-5 flex w-full flex-col space-y-8">
                        <Typography variant={'h1'}>Cookbook</Typography>
                        <Typography variant={'lead'} className="text-lg">
                            Discover the 100+ recipes contributed by our amazing
                            community of writers. From quick weeknight dinners
                            to indulgent desserts, find recipes for every
                            occasion and skill level.
                        </Typography>
                    </div>

                    <CookbookView />
                </div>
            </div>
        </section>
    )
}
