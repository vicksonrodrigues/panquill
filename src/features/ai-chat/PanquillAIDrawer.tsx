'use client'
import { Drawer, DrawerContent, DrawerTrigger } from '@/components/ui/drawer'
import React, { useState } from 'react'
import { FloatingActionButton } from './components/FloatingActionButton'
import ChatHeader from './components/ChatHeader'

import ChatInput from './components/ChatInput'
import WelcomeState from './states/WelcomeState'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import ConversationState from './states/ConversationState'
import { useAIChat } from '@/services/ai/context/ai-chat-context'

export default function PanquillAIDrawer() {
    const { open, setOpen } = useAIChat()
    const [prompt, setPrompt] = useState('')
    const [loading, setLoading] = useState(false)
    const { messages, sendMessage, status } = useChat({
        transport: new DefaultChatTransport({
            api: '/api/ai',
        }),
    })

    const handleSubmit = async (prompt: string) => {
        if (!prompt.trim() || loading) return
        setLoading(true)
        try {
            sendMessage({ text: prompt })

            setPrompt('')
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Drawer
            open={open}
            modal={false}
            onOpenChange={setOpen}
            disablePointerDismissal
            swipeDirection="right"
        >
            {!open && <DrawerTrigger render={<FloatingActionButton />} />}
            <DrawerContent className={'bg-sidebar mt-15 w-105 shadow-xl'}>
                <ChatHeader />
                <div className="border-border/70 mx-4 border-b-2"></div>
                <div className="flex-1 overflow-hidden p-3">
                    <ConversationState messages={messages} />
                    {/* <WelcomeState /> */}
                </div>

                <ChatInput
                    prompt={prompt}
                    setPrompt={setPrompt}
                    onSubmit={handleSubmit}
                    placeholder="Ask Quillo anything…"
                />
            </DrawerContent>
        </Drawer>
    )
}
