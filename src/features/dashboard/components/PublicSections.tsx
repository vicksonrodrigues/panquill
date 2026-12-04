import React, { Suspense } from 'react'
import SectionHeader from './shared/SectionHeader'
import { TrendingCarousel } from './carousels/TrendingCarousel'
import RecipeCarouselSkeleton from './skeletons/RecipeCarouselSkeleton'
import { EditorChoiceCarousel } from './carousels/EditorChoiceCarousel'
import LastViewedCarouselSkeleton from './skeletons/LastViewedCarouselSkeleton'

export function PublicSections() {
    return (
        <>
            <SectionHeader
                title="Trending - Hot Pick"
                description="Looking for inspiration? Explore the recipes everyone is
                    cooking, saving, and sharing right now."
            >
                <Suspense fallback={<RecipeCarouselSkeleton />}>
                    <TrendingCarousel />
                </Suspense>
            </SectionHeader>
            <SectionHeader
                title="Editor's Choice"
                description="Curated by the Panquill team — recipes worth adding to your
                    rotation."
            >
                <Suspense fallback={<RecipeCarouselSkeleton />}>
                    <EditorChoiceCarousel />
                </Suspense>
            </SectionHeader>
        </>
    )
}
