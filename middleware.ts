import { NextRequest, NextResponse } from 'next/server';

const PUBLIC_PATHS = ['/', '/login', '/register', '/_next', '/favicon.ico'];

function isProtectedPath(pathname: string) {
  return [
    '/dashboard',
    '/providers',
    '/service-requests',
    '/reviews',
  ].some((p) => pathname.startsWith(p));
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(p + '/')) || pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  if (isProtectedPath(pathname)) {
    const token = request.cookies.get('token');
    if (!token) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/providers/:path*', '/service-requests/:path*', '/reviews/:path*', '/login', '/register', '/'],
};
