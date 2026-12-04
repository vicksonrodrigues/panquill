import CustomCarousel from '@/components/shared/custom-carousel/CustomCarousel'
import { CarouselItem } from '@/components/ui/carousel'
import { Skeleton } from '@/components/ui/skeleton'
import { Clock, Eye, Heart } from 'lucide-react'
import React from 'react'

export default function RecipeCarouselSkeleton() {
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
                            <div className="flex flex-1 flex-col gap-2 p-3.5">
                                <Skeleton className="h-4 w-1/2" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-3/4" />

                                <div className="flex gap-1.5">
                                    {Array.from({ length: 3 }).map(
                                        (_, index) => (
                                            <Skeleton
                                                key={index}
                                                className="h-4 w-1/6"
                                            />
                                        )
                                    )}
                                </div>
                                <div className="text-muted-foreground flex items-center gap-1.5">
                                    <Clock className="size-3" />
                                    <Skeleton className="h-4 w-1/8" />
                                </div>

                                <div className="flex gap-3">
                                    <div className="inline-flex items-center gap-1">
                                        <Eye className="text-secondary size-3" />
                                        <Skeleton className="h-4 w-8" />
                                    </div>
                                    <div className="inline-flex items-center gap-1">
                                        <Heart className="size-3 text-red-500" />
                                        <Skeleton className="h-4 w-8" />
                                    </div>
                                </div>
                                <div>
                                    <Skeleton className="h-4 w-1/2" />
                                </div>
                            </div>
                        </div>
                    </CarouselItem>
                ))}
            </CustomCarousel>
        </section>
    )
}
