import {
    HeroSection,
    AskAI,
    PersonalizedSections,
    PublicSections,
} from '@/features/dashboard'
import { Suspense } from 'react'

export default async function Home() {
    return (
        <section className="relative">
            <div className="from-accent dark:from-secondary pointer-events-none absolute inset-x-0 top-0 h-[100vh] rounded-xl bg-radial-[circle_farthest-side_at_50%_20px] to-transparent" />
            <div className="@container/main relative z-10">
                <div className="flex flex-col items-center gap-20 pb-5">
                    <HeroSection />
                    <AskAI />
                    <Suspense fallback={null}>
                        <PersonalizedSections />
                    </Suspense>
                    <PublicSections />
                </div>
            </div>
        </section>
    )
}
