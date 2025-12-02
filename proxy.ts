// middleware.ts  ← MUST be in project root (same level as package.json)
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server"

const isPublicRoute = createRouteMatcher([
  '/',                          // Landing page
  '/sign-in(.*)',               // Sign-in + subpaths (forgot/reset)
  '/sign-up(.*)',               // Sign-up + subpaths
  '/api/webhooks(.*)',          // Future Clerk webhooks
])

export default clerkMiddleware(async (auth, req) => {
  // Protect non-public routes with auth.protect()
  if (!isPublicRoute(req)) {
    await auth.protect()
  }
})

export const config = {
  matcher: [
    // Skip static files/images, but ALWAYS run for pages + API routes
    '/((?!.+\\.[\\w]+$|_next/static|_next/image|favicon.ico).*)',
    '/',                          // Root page
    '/(api|trpc)(.*)',            // All API routes
  ],
}