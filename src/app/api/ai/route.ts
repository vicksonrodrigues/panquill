import { recpieAssistant } from '@/services/ai/chat/recipe-assistant'
import { createUIMessageStreamResponse, toUIMessageStream, UIMessage } from 'ai'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
    //await auth.protect()
    try {
        const { messages }: { messages: UIMessage[] } = await req.json()

        const answer = await recpieAssistant(messages)

        return createUIMessageStreamResponse({
            stream: toUIMessageStream({ stream: answer.stream }),
        })
    } catch (error) {
        console.error(error)

        return NextResponse.json(
            { error: 'AI request failed' },
            { status: 500 }
        )
    }
}
