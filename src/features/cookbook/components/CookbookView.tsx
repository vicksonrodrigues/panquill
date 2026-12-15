import { auth } from '@clerk/nextjs/server'
import { getCookbookFilterOptions, searchCookbookRecipes } from '../db/queries'
import CookbookViewClient from './CookbookViewClient'
import { DEFAULT_FILTERS } from '../constants'
import { Suspense } from 'react'

export async function CookbookView() {
    const { userId } = await auth()

    const [initial, filterOptions] = await Promise.all([
        searchCookbookRecipes(DEFAULT_FILTERS, 1, userId ?? undefined),
        getCookbookFilterOptions(),
    ])

    console.log('Data', initial, filterOptions)
    return (
        <Suspense fallback={'Loading...'}>
            <CookbookViewClient
                initialRecipes={initial.recipes}
                initialTotalCount={initial.totalCount}
                courses={filterOptions.courses}
                cuisines={filterOptions.cuisines}
                tags={filterOptions.tags}
            />
        </Suspense>
    )
}
