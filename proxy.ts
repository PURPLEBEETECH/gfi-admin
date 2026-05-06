import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export default function proxy(request: NextRequest) {
  const token = request.cookies.get('gfi_admin_auth');
  const path = request.nextUrl.pathname;

  // Define auth routes
  const isAuthPage = path.startsWith('/auth');

  // If there's no auth cookie and trying to access dashboard
  if (!token && !isAuthPage) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  // If there's an auth cookie and trying to access login/signup
  if (token && isAuthPage) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

// Config to match all routes except static files and api
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
