import { getRelativeTime } from '@/lib/calRelativeTime'
import { prisma } from '@/prisma/db'
import { cacheLife, cacheTag } from 'next/cache'
import { getTrendingGlobalTag } from '../cache/trending'
import { getEditorsChoiceGlobalTag } from '../cache/editorsChoice'
import { getRecommendationScores } from './recommendations'

const recipeCardInclude = {
    course: true,
    author: { select: { firstName: true, lastName: true } },
    recipeCuisines: { include: { cuisine: true } },
    recipeTags: { include: { tag: true } },
    _count: { select: { favouritesRecipes: true } },
} as const

export async function getLastViewedRecipes(userId: string) {
    const views = await prisma.recipeView.findMany({
        where: { userId },
        orderBy: { viewedAt: 'desc' },
        take: 8,
        include: {
            recipe: { select: { id: true, title: true, imageUrl: true } },
        },
    })
    return views.map((v) => ({
        id: v.recipe.id,
        url: `/recipes/${v.recipe.id}`,
        image: v.recipe.imageUrl ?? '/placeholder-recipe.jpg',
        title: v.recipe.title,
        viewedAtLabel: getRelativeTime(v.viewedAt),
    }))
}

export async function getTrendingRecipes(limit = 12) {
    'use cache'

    cacheLife('hours')
    cacheTag(getTrendingGlobalTag())
    const recipeList = await prisma.recipe.findMany({
        where: { isPublished: true },
        orderBy: { hotScore: 'desc' },
        take: limit,
        include: recipeCardInclude,
    })

    return recipeList
}

export async function getEditorsChoice() {
    'use cache'

    cacheLife('weeks')
    cacheTag(getEditorsChoiceGlobalTag())
    const picks = await prisma.editorsChoice.findMany({
        where: { recipe: { isPublished: true } },
        orderBy: { order: 'asc' },
        include: {
            recipe: {
                include: recipeCardInclude,
            },
        },
    })
    return picks.map((p) => p.recipe)
}

export async function getRecipeCardsByIds(ids: string[]) {
    const recipes = await prisma.recipe.findMany({
        where: { id: { in: ids }, isPublished: true },
        include: recipeCardInclude,
    })
    return new Map(recipes.map((r) => [r.id, r]))
}

export async function getRecommendationRecipes(userId: string, limit = 12) {
    const scored = await getRecommendationScores(userId, limit)

    if (scored.length === 0) {
        const trending = await getTrendingRecipes(limit)
        return trending.map((r) => ({ ...r, reason: 'Popular right now' }))
    }

    const byId = await getRecipeCardsByIds(scored.map((s) => s.id))

    return scored.flatMap((s) => {
        const recipe = byId.get(s.id)
        return recipe ? [{ ...recipe, reason: s.reason }] : []
    })
}
