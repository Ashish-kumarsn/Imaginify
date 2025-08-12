import { clerkMiddleware } from '@clerk/nextjs/server';

export default clerkMiddleware();

export const config = {
  matcher: [
    // Apply middleware to all routes except for static files and Next.js internals
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|gif|css|js|woff|woff2|ttf)).*)',
    '/(api|trpc)(.*)', // Always apply to API and TRPC routes
  ],
};
