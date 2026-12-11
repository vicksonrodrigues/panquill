import { env } from '@/data/env/server'
import { revalidateEditorsChoiceCache } from '@/features/dashboard/db/cache/editorsChoice'
import { NextResponse } from 'next/server'

export async function POST(request: NextResponse) {
    const authorization = request.headers.get('authorization')

    if (authorization !== `Bearer ${env.INNGEST_REVALIDATE_SECRET}`) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    revalidateEditorsChoiceCache()
    return NextResponse.json({
        success: true,
        message: 'Trending recipes cache invalidated',
    })
}
