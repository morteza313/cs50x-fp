import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const secretKey = "secret"; // Must match your lib/auth.ts secret
const key = new TextEncoder().encode(secretKey);

export async function proxy(request: NextRequest) {
    const session = request.cookies.get('session')?.value;
    const { pathname } = request.nextUrl;

    // 1. If user is logged in and trying to access auth pages
    if (session && (pathname === '/auth/login' || pathname === '/auth/register')) {
        try {
            // Verify token is still valid
            await jwtVerify(session, key);
            // If valid, redirect to root (or dashboard)
            return NextResponse.redirect(new URL('/', request.url));
        } catch (error) {
            // If token is expired/invalid, let them stay on login page
            return NextResponse.next();
        }
    }

    // 2. Protect private routes (Optional but recommended)
    // If no session and trying to access root/dashboard, send to login
    if (!session && pathname === '/') {
        return NextResponse.redirect(new URL('/auth/login', request.url));
    }

    return NextResponse.next();
}

// Config ensures middleware only runs on specific routes for better performance
export const config = {
    matcher: ['/', '/auth/login', '/auth/register'],
};