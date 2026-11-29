import type { CookbookFilters } from './types'

export const DEFAULT_FILTERS: CookbookFilters = {
    searchField: 'all',
    query: '',
    courseId: null,
    cuisineIds: [],
    tagIds: [],
    maxTotalMins: null,
    minRating: null,
    sort: 'popular',
}
