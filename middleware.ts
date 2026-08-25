import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const isLogoutRequested = searchParams.get('logout') === 'true';
  const token = request.cookies.get('pep_token')?.value;

  let role: string | null = null;
  let isTokenValid = false;

  if (token && token.startsWith('pep_jwt_') && !isLogoutRequested) {
    try {
      const raw = atob(token.replace('pep_jwt_', ''));
      const parsed = JSON.parse(raw);
      if (parsed && parsed.role && parsed.email) {
        role = parsed.role;
        isTokenValid = true;
      }
    } catch (e) {
      role = null;
      isTokenValid = false;
    }
  }

  const isProtectedPath =
    pathname.startsWith('/admin') ||
    pathname.startsWith('/teacher') ||
    pathname.startsWith('/parent');

  // Handle Logout Request or Invalid Token on /login
  if (isLogoutRequested || (token && !isTokenValid)) {
    const response = pathname === '/login' ? NextResponse.next() : NextResponse.redirect(new URL('/login', request.url));
    response.cookies.delete('pep_token');
    return response;
  }

  // 1. Unauthenticated User (No valid JWT token)
  if (!isTokenValid || !role) {
    // If attempting to access /login or /register, STAY on /login or /register
    if (pathname === '/login' || pathname === '/register') {
      return NextResponse.next();
    }

    // If attempting to access protected paths or root /, redirect to /login
    const loginUrl = new URL('/login', request.url);
    if (isProtectedPath) {
      loginUrl.searchParams.set('redirect', pathname);
    }
    return NextResponse.redirect(loginUrl);
  }

  // 2. Authenticated User (Valid JWT token)
  // Cross-role protection: Ensure user only accesses their own role dashboard
  if (isProtectedPath) {
    const userRole = role.toUpperCase();
    if (pathname.startsWith('/admin') && userRole !== 'ADMIN') {
      return NextResponse.redirect(new URL(`/${userRole.toLowerCase()}/dashboard`, request.url));
    }
    if (pathname.startsWith('/teacher') && userRole !== 'TEACHER') {
      return NextResponse.redirect(new URL(`/${userRole.toLowerCase()}/dashboard`, request.url));
    }
    if (pathname.startsWith('/parent') && userRole !== 'PARENT') {
      return NextResponse.redirect(new URL(`/${userRole.toLowerCase()}/dashboard`, request.url));
    }
  }

  // Authenticated user accessing root / -> Redirect to their dashboard
  if (pathname === '/') {
    return NextResponse.redirect(new URL(`/${role.toLowerCase()}/dashboard`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/login', '/register', '/admin/:path*', '/teacher/:path*', '/parent/:path*'],
};
