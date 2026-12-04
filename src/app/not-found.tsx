import type { Metadata } from 'next'
import { ChefHat, Home } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
    title: '404 - Page Not Found',
    description: 'The page you are looking for does not exist.',
}
export default function NotFound() {
    return (
        <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-6 text-center">
            <div className="bg-muted rounded-full p-4">
                <ChefHat className="text-muted-foreground h-16 w-16" />
            </div>

            <div className="space-y-2">
                <h1 className="text-4xl font-bold">404</h1>
                <h2 className="text-muted-foreground text-2xl font-semibold">
                    Page Not Found
                </h2>
                <p className="text-muted-foreground max-w-md">
                    Sorry, we couldn&apos;t find the page you&apos;re looking
                    for. It might have been moved, deleted, or never existed.
                </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                    href="/"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-6 py-3 font-medium transition-colors"
                >
                    <Home className="h-4 w-4" />
                    Go Home
                </Link>
            </div>
        </div>
    )
}
