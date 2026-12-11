import { createEnv } from '@t3-oss/env-nextjs'
import { z } from 'zod'

export const env = createEnv({
    server: {
        CLERK_SECRET_KEY: z.string().min(1),
        CLERK_WEBHOOK_SIGNING_SECRET: z.string().min(1),
        GEMINI_API_KEY: z.string().min(1),

        APP_URL: z.url(),
        INNGEST_REVALIDATE_SECRET: z.string().min(32),
    },

    experimental__runtimeEnv: process.env,
})
