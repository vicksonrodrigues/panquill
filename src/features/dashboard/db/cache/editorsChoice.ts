import { getGlobalTag } from '@/lib/dataCache'
import { revalidateTag } from 'next/cache'

export function getEditorsChoiceGlobalTag() {
    return getGlobalTag('editors-choice')
}

export function revalidateEditorsChoiceCache() {
    revalidateTag(getEditorsChoiceGlobalTag(), 'max')
}
