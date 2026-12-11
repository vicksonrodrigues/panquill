import { computeHotScores } from '@/features/recipes/db/mutations'
import { inngest } from '../client'
import { rotateEditorsChoice } from '@/features/dashboard/db/mutations'
import { env } from '@/data/env/server'

export const computeHotScoresCron = inngest.createFunction(
    {
        id: 'compute-hot-scores-cron',
        triggers: { cron: '11 */6 * * *' }, // every 6 hrs at 11th minutes
    },
    async ({ step }) => {
        const count = await step.run('compute-hot-scores', async () => {
            return computeHotScores()
        })
        if (count > 0) {
            await step.run('invalidate-trending-cache', async () => {
                const url = new URL(
                    '/api/internal/revalidate-trending',
                    env.APP_URL
                )

                const response = await fetch(url, {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${env.INNGEST_REVALIDATE_SECRET}`,
                    },
                    cache: 'no-store',
                })

                if (!response.ok) {
                    throw new Error(
                        `Trending cache invalidation failed: ${response.status}`
                    )
                }

                return response.json()
            })
        }

        console.log(
            `[compute-hot-scores] updated ${count} recipes at ${new Date().toISOString()}`
        )
        return { updatedHotScores: count }
    }
)

export const rotateEditorsChoiceCron = inngest.createFunction(
    {
        id: 'rotate-editors-choice-cron',
        triggers: {
            cron: '0 0 * * 1',
        },
    },
    // every Monday at midnight UTC
    async ({ step }) => {
        const { deletedCount, createdCount } = await step.run(
            'rotate-editors-choice',
            () => rotateEditorsChoice()
        )
        if (createdCount > 0) {
            await step.run('invalidate-editors-choice', async () => {
                const url = new URL(
                    '/api/internal/revalidate-editorsChoice',
                    env.APP_URL
                )

                const response = await fetch(url, {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${env.INNGEST_REVALIDATE_SECRET}`,
                    },
                    cache: 'no-store',
                })

                if (!response.ok) {
                    throw new Error(
                        `Trending cache invalidation failed: ${response.status}`
                    )
                }
                return response.json()
            })
        }
        console.log(
            `[rotateEditorchoice] deleted ${deletedCount} recipes at ${new Date().toISOString()}`,
            `[rotateEditorchoice] updated ${createdCount} recipes at ${new Date().toISOString()}`
        )
    }
)
