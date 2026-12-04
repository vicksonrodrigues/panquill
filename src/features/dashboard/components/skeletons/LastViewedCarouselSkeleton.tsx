import CustomCarousel from '@/components/shared/custom-carousel/CustomCarousel'
import { CarouselItem } from '@/components/ui/carousel'
import { Skeleton } from '@/components/ui/skeleton'
import React from 'react'

export default function LastViewedCarouselSkeleton() {
    return (
        <section className="relative container flex flex-col">
            <CustomCarousel>
                {Array.from({ length: 4 }).map((_, index) => (
                    <CarouselItem
                        key={index}
                        className={`my-1 flex min-w-0 shrink-0 grow-0 basis-full pl-6 sm:basis-1/2 md:basis-1/2 lg:basis-1/4`}
                    >
                        <div className="border-border bg-card flex h-full w-full flex-col overflow-hidden rounded-md border">
                            <Skeleton className="aspect-4/3 w-full" />

                            <div className="flex h-full w-full flex-col gap-1.5 p-3">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-4 w-1/3" />
                            </div>
                        </div>
                    </CarouselItem>
                ))}
            </CustomCarousel>
        </section>
    )
}
