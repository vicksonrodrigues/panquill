'use client'

import { ClerkProvider as OriginalClerkProvider } from '@clerk/nextjs'
import { ReactNode } from 'react'
import { shadcn } from '@clerk/themes'
import { siteLogoUrl } from '@/data/siteDetails'
import { env } from '@/data/env/client'

export function ClerkProvider({ children }: { children: ReactNode }) {
    return (
        // <Suspense>
        <OriginalClerkProvider
            publishableKey={env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
            signInUrl={env.NEXT_PUBLIC_CLERK_SIGN_IN_URL}
            signInFallbackRedirectUrl={
                env.NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL
            }
            signUpFallbackRedirectUrl={
                env.NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL
            }
            appearance={{
                theme: shadcn,
                options: {
                    unsafe_disableDevelopmentModeWarnings: true,
                },
                elements: {
                    logoBox: 'bg-accent flex m-auto rounded-md p-1',
                },
            }}
        >
            {children}
        </OriginalClerkProvider>
        // </Suspense>
    )
}
