import { auth } from '@clerk/nextjs/server'
import React, { Suspense } from 'react'
import LastViewedCarouselSkeleton from './skeletons/LastViewedCarouselSkeleton'
import RecipeCarouselSkeleton from './skeletons/RecipeCarouselSkeleton'
import { LastViewedCarousel } from './carousels/LastViewedCarousel'
import SectionHeader from './shared/SectionHeader'
import { RecommendationCarousel } from './carousels/RecommendationCarousel'

export async function PersonalizedSections() {
    const { userId } = await auth()

    if (!userId) return null
    return (
        <>
            <SectionHeader
                title="Continue Exploring"
                description=" Jump back into recipes you've viewed or started — right
                    where you left off."
            >
                <Suspense fallback={<LastViewedCarouselSkeleton />}>
                    <LastViewedCarousel userId={userId} />
                </Suspense>
            </SectionHeader>

            <SectionHeader
                title="Recommended For You"
                description="Handpicked based on what you view and save — recipes we
                    think you'll love."
            >
                <Suspense fallback={<RecipeCarouselSkeleton />}>
                    <RecommendationCarousel userId={userId} />
                </Suspense>
            </SectionHeader>
        </>
    )
}
