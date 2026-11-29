import { Bubble, BubbleContent } from '@/components/ui/bubble'
import { Message, MessageContent } from '@/components/ui/message'
import {
    MessageScroller,
    MessageScrollerButton,
    MessageScrollerContent,
    MessageScrollerItem,
    MessageScrollerProvider,
    MessageScrollerViewport,
} from '@/components/ui/message-scroller'

import { UIMessage } from 'ai'
import React from 'react'
import UserMessage from '../components/UserMessage'
import AiMessage from '../components/AiMessage'

type ConversationStateProps = {
    messages: UIMessage[]
}

export default function ConversationState({
    messages,
}: ConversationStateProps) {
    return (
        <MessageScrollerProvider>
            <MessageScroller>
                <MessageScrollerViewport>
                    <MessageScrollerContent className="p-2">
                        {messages.map((message) => (
                            <MessageScrollerItem
                                key={message.id}
                                messageId={message.id}
                                scrollAnchor={message.role === 'user'}
                            >
                                {message.parts.map((part, index) =>
                                    part.type === 'text' ? (
                                        <React.Fragment
                                            key={`${message.id}-${index}`}
                                        >
                                            {message.role === 'user' ? (
                                                <UserMessage text={part.text} />
                                            ) : (
                                                <AiMessage text={part.text} />
                                            )}
                                        </React.Fragment>
                                    ) : null
                                )}
                            </MessageScrollerItem>
                        ))}
                    </MessageScrollerContent>
                </MessageScrollerViewport>
                <MessageScrollerButton />
            </MessageScroller>
        </MessageScrollerProvider>
    )
}
