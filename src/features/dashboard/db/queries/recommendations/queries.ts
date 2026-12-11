import { CANDIDATE_POOL } from '@/data/constantVariables'
import { prisma } from '@/prisma/db'

const tagCuisineSelect = {
    recipeTags: {
        select: {
            tagId: true,
            isPrimary: true,
            tag: { select: { label: true } },
        },
    },
    recipeCuisines: {
        select: {
            cuisineId: true,
            isPrimary: true,
            cuisine: { select: { label: true } },
        },
    },
} as const

export function getFavouritedRecipes(userId: string) {
    return prisma.recipe.findMany({
        where: { favouritesRecipes: { some: { userId } } },
        select: { id: true, ...tagCuisineSelect },
    })
}

export function getHighRatedRecipes(userId: string) {
    return prisma.recipe.findMany({
        where: { recipeRatings: { some: { userId, rating: { gte: 3 } } } },
        select: { id: true, ...tagCuisineSelect },
    })
}

export async function getRecentlyViewedSignals(userId: string) {
    const views = await prisma.recipeView.findMany({
        where: { userId },
        orderBy: { viewedAt: 'desc' },
        take: 8,
        select: { recipe: { select: { id: true, ...tagCuisineSelect } } },
    })
    return views.map((v) => v.recipe)
}

export async function getCandidateRecipes(
    seenIds: Set<string>,
    tagIds: string[],
    cuisineIds: string[]
) {
    return await prisma.recipe.findMany({
        where: {
            isPublished: true,
            id: { notIn: [...seenIds] },
            OR: [
                { recipeTags: { some: { tagId: { in: tagIds } } } },
                { recipeCuisines: { some: { cuisineId: { in: cuisineIds } } } },
            ],
        },
        orderBy: { hotScore: 'desc' },
        select: { id: true, hotScore: true, ...tagCuisineSelect },
        take: CANDIDATE_POOL,
    })
}
