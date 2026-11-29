import { Bubble, BubbleContent } from '@/components/ui/bubble'
import { Message, MessageContent } from '@/components/ui/message'
import React from 'react'

type UserMessageProps = {
    text: string
}

export default function UserMessage({ text }: UserMessageProps) {
    return (
        <Message align="end">
            <MessageContent>
                <Bubble align="end">
                    <BubbleContent>{text}</BubbleContent>
                </Bubble>
            </MessageContent>
        </Message>
    )
}
