import { Message, MessageContent } from '@/components/ui/message'
import React from 'react'

type AIMessageProps = {
    text: string
}

export default function AiMessage({ text }: AIMessageProps) {
    return (
        <Message>
            <MessageContent className="gap-2">
                <span>{text}</span>
            </MessageContent>
        </Message>
    )
}
