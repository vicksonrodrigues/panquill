import { LucideIcon, LucideProps } from 'lucide-react'

export type Suggestion = {
    label: string
    prompt: string
    icon?: LucideIcon
}

export interface ChatInputProps {
    prompt: string
    setPrompt: React.Dispatch<React.SetStateAction<string>>
    placeholder?: string
    maxLength?: number
    onSubmit: (prompt: string) => Promise<void>
    onEnhance?: (value: string) => string | Promise<string>
    disabled?: boolean
    className?: string
}
