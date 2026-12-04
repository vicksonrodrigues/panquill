import React, { ReactNode } from 'react'

type SectionHeaderProps = {
    title: string
    description: string
    children: ReactNode
}

export default function SectionHeader({
    title,
    description,
    children,
}: SectionHeaderProps) {
    return (
        <section className="relative container flex flex-col">
            <div className="mb-12 flex flex-col items-center text-center">
                <h2 className="text-xl font-medium tracking-tight md:text-2xl lg:text-3xl">
                    {title}
                </h2>
                <p className="text-muted-foreground mt-4 max-w-2xl text-lg">
                    {description}
                </p>
            </div>
            {children}
        </section>
    )
}
