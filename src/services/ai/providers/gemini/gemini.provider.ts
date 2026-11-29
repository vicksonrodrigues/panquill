import 'server-only'
import { env } from '@/data/env/server'
import { createGoogle } from '@ai-sdk/google'

const googleProvider = createGoogle({
    apiKey: env.GEMINI_API_KEY,
})

const MODEL = 'gemini-3.5-flash-lite'

export const model = googleProvider(MODEL)
