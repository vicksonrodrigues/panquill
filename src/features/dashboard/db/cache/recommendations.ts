import { getIdTag } from '@/lib/dataCache'
import { updateTag } from 'next/cache'

export function getRecommendationsUserTag(userId: string) {
    return getIdTag('recommendations', userId)
}

export function revalidateUserRecommendations(userId: string) {
    updateTag(getRecommendationsUserTag(userId))
}
