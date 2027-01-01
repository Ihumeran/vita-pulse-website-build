import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

const isWorkspaceRoute = createRouteMatcher(['/helios-ai/workspace(.*)'])

// Only the HELIOS-AI workspace is gated. The Vita Pulse showcase at "/" stays fully public.
export default clerkMiddleware(async (auth, req) => {
  if (!isWorkspaceRoute(req)) return
  const { userId } = await auth()
  if (!userId) return NextResponse.redirect(new URL('/helios-ai/sign-in', req.url))
})

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest|glb|gltf|pdf)).*)',
    '/(api|trpc)(.*)',
  ],
}
