import z from 'zod'

export const promptRequest = z.object({
    prompt: z.string().min(1),
})
