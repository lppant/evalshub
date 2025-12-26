import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { checkRateLimits } from '@/module/ratelimit'

// Define which routes to protect with rate limiting (optional)
// For now, we protect all routes matched by the middleware
const isPublicRoute = createRouteMatcher(['/'])

export default clerkMiddleware(async (auth, req) => {
    // 1. Get identifier (Clerk User ID or IP)
    const { userId } = await auth()

    // Safely get IP address
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ||
        req.headers.get('x-real-ip') ||
        'anonymous'

    const identifier = userId || ip

    try {
        // 2. Check Rate Limits
        const { success, limit, reset, remaining } = await checkRateLimits(identifier)

        if (!success) {
            // 3. Handle Rate Limit Exceeded
            return new NextResponse(
                JSON.stringify({
                    error: 'Too Many Requests',
                    message: `Rate limit exceeded. Try again in ${Math.ceil((reset - Date.now()) / 1000)} seconds.`,
                    limit,
                    remaining
                }),
                {
                    status: 429,
                    headers: {
                        'Content-Type': 'application/json',
                        'X-RateLimit-Limit': limit.toString(),
                        'X-RateLimit-Remaining': remaining.toString(),
                        'X-RateLimit-Reset': reset.toString(),
                    },
                }
            )
        }

        // 4. Proceed to Clerk Middleware logic
        return NextResponse.next()
    } catch (error) {
        // Graceful degradation: if Redis fails, allow the request
        console.error('Rate limiting error:', error)
        return NextResponse.next()
    }
})

export const config = {
    matcher: [
        // Skip Next.js internals and all static files, unless found in search params
        '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
        // Always run for API routes
        '/(api|trpc)(.*)',
    ],
}
