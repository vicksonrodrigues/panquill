/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-html-link-for-pages */
'use client'

import { useEffect } from 'react'

type GlobalErrorProps = {
    error: Error & { digest?: string }
    reset: () => void
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
    useEffect(() => {
        console.error('Global application error:', error)
    }, [error])

    return (
        <html lang="en">
            <body className="bg-background text-foreground min-h-screen antialiased">
                <main className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
                    <div className="w-full max-w-md">
                        <div className="flex flex-col items-center text-center">
                            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                                Oops! Something went wrong.
                            </h1>

                            <p className="text-muted-foreground mt-4 max-w-sm text-sm leading-6">
                                Looks like something went wrong in our kitchen.
                                Don&apos;t worry, your recipes aren&apos;t going
                                anywhere.
                            </p>

                            <div className="mt-8 flex w-full flex-col gap-3">
                                <button
                                    onClick={reset}
                                    className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:outline-ring inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                                >
                                    Try again
                                </button>

                                <a
                                    href="/"
                                    className="border-border text-foreground hover:bg-muted focus-visible:outline-ring inline-flex h-12 items-center justify-center gap-2 rounded-xl border px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                                >
                                    Back to Panquill
                                </a>
                            </div>

                            <p className="text-muted-foreground mt-7 text-xs leading-5">
                                If the problem persists, please try again later.
                            </p>
                        </div>
                    </div>
                </main>
            </body>
        </html>
    )
}
