import { getGlobalTag } from '@/lib/dataCache'
import { revalidateTag } from 'next/cache'

export function getTrendingGlobalTag() {
    return getGlobalTag('trending')
}

export function revalidateTrendingCache() {
    revalidateTag(getTrendingGlobalTag(), 'max')
}
