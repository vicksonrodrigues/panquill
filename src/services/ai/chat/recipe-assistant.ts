import { convertToModelMessages, streamText, UIMessage } from 'ai'
import 'server-only'
import { model } from '../providers/gemini/gemini.provider'
import { systemPrompt } from '../prompts/assistant.system'

export async function recpieAssistant(messages: UIMessage[]) {
    const response = streamText({
        model: model,
        instructions: systemPrompt,
        prompt: await convertToModelMessages(messages),
    })
    if (!response) {
        throw new Error('Gemini returned an empty response')
    }

    return response
}
