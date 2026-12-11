import { env } from '@/data/env/server'
import { revalidateTrendingCache } from '@/features/dashboard/db/cache/trending'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
    const authorization = request.headers.get('authorization')

    if (authorization !== `Bearer ${env.INNGEST_REVALIDATE_SECRET}`) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    revalidateTrendingCache()

    return NextResponse.json({
        success: true,
        message: 'Trending recipes cache invalidated',
    })
}
