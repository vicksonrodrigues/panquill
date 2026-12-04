import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

export async function checkAuth() {
    const { isAuthenticated, userId } = await auth()

    if (!isAuthenticated || !userId) {
        return {
            authorized: false as const,
            response: NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            ),
        }
    }

    return {
        authorized: true as const,
        userId,
    }
}
