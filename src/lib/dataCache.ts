type CacheTag =
    'trending' | 'users' | 'editors-choice' | 'recommendations' | 'recipe'

export function getGlobalTag(tag: CacheTag) {
    return `global:${tag}` as const
}

export function getIdTag(tag: CacheTag, id: string) {
    return `id:${id}-${tag}` as const
}
