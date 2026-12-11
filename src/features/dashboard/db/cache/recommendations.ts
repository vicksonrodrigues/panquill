import { getIdTag } from '@/lib/dataCache'
import { revalidateTag } from 'next/cache'

export function getRecommendationsUserTag(userId: string) {
    return getIdTag('recommendations', userId)
}

export function revalidateUserRecommendations(userId: string) {
    revalidateTag(getRecommendationsUserTag(userId), 'max')
}
