import { RecWeightEntry, ScoredRec } from '@/features/dashboard/types'
import {
    getCandidateRecipes,
    getFavouritedRecipes,
    getHighRatedRecipes,
    getRecentlyViewedSignals,
} from './queries'
import { RECOMMENDATION_WEIGHTS } from '@/data/constantVariables'
import { addWeights, formatReason, getTopMatch } from './helperFunction'
import { cacheLife, cacheTag } from 'next/cache'
import { getRecommendationsUserTag } from '../../cache/recommendations'

type UserSignals = Awaited<ReturnType<typeof getUserSignals>>

async function getUserSignals(userId: string) {
    const [favourited, ratedHigh, recentlyViewed] = await Promise.all([
        getFavouritedRecipes(userId),
        getHighRatedRecipes(userId),
        getRecentlyViewedSignals(userId),
    ])
    const seenIds = new Set(
        [...favourited, ...ratedHigh, ...recentlyViewed].map((r) => r.id)
    )
    return { favourited, ratedHigh, recentlyViewed, seenIds }
}

async function scoreRecommendations(
    signals: UserSignals,
    limit: number
): Promise<ScoredRec[]> {
    const tagWeights = new Map<string, RecWeightEntry>()
    const cuisineWeights = new Map<string, RecWeightEntry>()

    const sources = [
        {
            recipes: signals.favourited,
            weight: RECOMMENDATION_WEIGHTS.favorite,
            source: 'favourite',
        },
        {
            recipes: signals.ratedHigh,
            weight: RECOMMENDATION_WEIGHTS.rating,
            source: 'rating',
        },
        {
            recipes: signals.recentlyViewed,
            weight: RECOMMENDATION_WEIGHTS.view,
            source: 'view',
        },
    ] as const

    for (const { recipes, weight, source } of sources) {
        for (const r of recipes) {
            addWeights(
                tagWeights,
                cuisineWeights,
                r.recipeTags,
                r.recipeCuisines,
                weight,
                source
            )
        }
    }

    const candidates = await getCandidateRecipes(
        signals.seenIds,
        [...tagWeights.keys()],
        [...cuisineWeights.keys()]
    )

    return candidates
        .map((c) => {
            const tagScore = c.recipeTags.reduce(
                (s, t) => s + (tagWeights.get(t.tagId)?.weight ?? 0),
                0
            )
            const cuisineScore = c.recipeCuisines.reduce(
                (s, cu) => s + (cuisineWeights.get(cu.cuisineId)?.weight ?? 0),
                0
            )
            const score =
                tagScore +
                cuisineScore +
                c.hotScore * RECOMMENDATION_WEIGHTS.hotScoreTiebreak

            const reason = formatReason(
                getTopMatch(
                    c.recipeTags,
                    c.recipeCuisines,
                    tagWeights,
                    cuisineWeights
                )
            )
            return { id: c.id, score, reason }
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map(({ id, reason }) => ({ id, reason }))
}

export async function getRecommendationScores(
    userId: string,
    limit: number
): Promise<ScoredRec[]> {
    'use cache'

    cacheLife({ stale: 60, revalidate: 600, expire: 3600 })
    cacheTag(getRecommendationsUserTag(userId))

    const signals = await getUserSignals(userId)
    if (signals.seenIds.size === 0) return []

    return scoreRecommendations(signals, limit)
}
