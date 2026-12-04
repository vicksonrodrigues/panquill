import {
    HeroSection,
    AskAI,
    PersonalizedSections,
    PublicSections,
} from '@/features/dashboard'

export default async function Home() {
    await new Promise((resolve) => setTimeout(resolve, 3000))
    return (
        <section className="relative">
            <div className="from-accent dark:from-secondary pointer-events-none absolute inset-x-0 top-0 h-[100vh] rounded-xl bg-radial-[circle_farthest-side_at_50%_20px] to-transparent" />
            <div className="@container/main relative z-10">
                <div className="flex flex-col items-center gap-20 pb-5">
                    <HeroSection />
                    <AskAI />
                    <PersonalizedSections />
                    <PublicSections />
                </div>
            </div>
        </section>
    )
}
