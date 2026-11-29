import { DrawerFooter } from '@/components/ui/drawer'
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupText,
    InputGroupTextarea,
} from '@/components/ui/input-group'
import { ArrowUp, ChevronDown } from 'lucide-react'
import React, { useLayoutEffect, useState } from 'react'
import { ChatInputProps, Suggestion } from '../types/ai-chat.types'
import {
    MORE_SUGGESTIONS,
    PRIMARY_SUGGESTIONS,
} from '../constants/ai-chat.constants'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Typography } from '@/components/shared/typography'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

export default function ChatInput({
    placeholder,
    maxLength = 500,
    onSubmit,
    disabled,
    className,
    prompt,
    setPrompt,
}: ChatInputProps) {
    const [showMore, setShowMore] = useState(false)
    const [busy, setBusy] = useState(false)
    const length = prompt.length
    const remaining = maxLength - length
    const isOver = remaining < 0
    const isNear = !isOver && remaining <= Math.ceil(maxLength * 0.1)
    const canSend = !disabled && !busy && !isOver && prompt.trim().length > 0
    const textareaRef = React.useRef<HTMLTextAreaElement>(null)

    useLayoutEffect(() => {
        const el = textareaRef.current
        if (!el) return
        el.style.height = 'auto'
        el.style.height = `${Math.min(el.scrollHeight, 160)}px`
    }, [prompt])

    const submit = async () => {
        if (!canSend) return
        setBusy(true)
        try {
            await onSubmit(prompt.trim())
            setPrompt('')
        } finally {
            setBusy(false)
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault()
            void submit()
        }
    }

    const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        void submit()
    }

    const applySuggestion = (s: Suggestion) => {
        setPrompt(s.prompt)
        textareaRef.current?.focus()
    }

    const suggestions = showMore
        ? [...PRIMARY_SUGGESTIONS, ...MORE_SUGGESTIONS]
        : PRIMARY_SUGGESTIONS

    return (
        <DrawerFooter>
            <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => {
                    const Icon = s.icon
                    return (
                        <Badge
                            key={s.label}
                            variant={'outline'}

                            render={
                                <Button onClick={() => applySuggestion(s)} />
                            }
                        >
                            {Icon && <Icon data-icon="inline-start" />}
                            {s.label}
                        </Badge>
                    )
                })}
                <Badge
                    variant="outline"
                    aria-expanded={showMore}

                    render={<Button onClick={() => setShowMore((v) => !v)} />}
                >
                    More ideas
                    <ChevronDown
                        className={cn(
                            'transition-transform',
                            showMore && 'rotate-180'
                        )}
                    />
                </Badge>
            </div>
            <form onSubmit={handleFormSubmit}>
                <InputGroup
                    data-disabled={disabled || undefined}
                    className="bg-background min-h-12 rounded-3xl shadow-lg shadow-black/5"
                >
                    <InputGroupTextarea
                        ref={textareaRef}
                        value={prompt}
                        onChange={(event) => setPrompt(event.target.value)}
                        onKeyDown={handleKeyDown}
                        rows={1}
                        disabled={disabled}
                        placeholder={placeholder}
                        aria-label="Prompt"
                        aria-invalid={isOver}
                        aria-describedby="prompt-counter"
                        className="min-h-0 text-xs"
                    />
                    <InputGroupAddon
                        align="block-end"
                        className="self-end pr-1.5 pb-1.5"
                    >
                        <InputGroupText
                            id="prompt-counter"
                            aria-live="polite"
                            className={cn(
                                'text-xs tabular-nums transition-opacity',
                                length === 0 && 'opacity-0',
                                isNear && 'text-amber-600',
                                isOver && 'text-destructive font-medium'
                            )}
                        >
                            {length} / {maxLength}
                        </InputGroupText>

                        <InputGroupButton
                            type="submit"
                            size="icon-xs"
                            variant="default"
                            className="ml-auto rounded-full"
                            disabled={!canSend}
                            aria-label="Send"
                        >
                            <ArrowUp />
                        </InputGroupButton>
                    </InputGroupAddon>
                </InputGroup>
            </form>
            <small className="text-muted-foreground text-center">
                AI can make mistakes. Always verify important cooking
                instructions.
            </small>
        </DrawerFooter>
    )
}
