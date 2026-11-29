'use client'

import { createContext, useContext, useState } from 'react'

type AIChatContextType = {
    open: boolean
    setOpen: (open: boolean) => void
}

const AIChatContext = createContext<AIChatContextType | null>(null)

export function AIChatProvider({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = useState(false)

    return (
        <AIChatContext.Provider value={{ open, setOpen }}>
            {children}
        </AIChatContext.Provider>
    )
}

export function useAIChat() {
    const context = useContext(AIChatContext)

    if (!context) {
        throw new Error('useAIChat must be used within AIChatProvider')
    }

    return context
}
