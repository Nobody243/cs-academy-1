import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { DEMO_COOKIE, parseDemoRole } from "@/lib/auth/demo";
import { isSupabaseConfigured, supabaseAnonKey, supabaseUrl } from "@/lib/env";

/**
 * First line of defence for the portals: no session, no portal.
 * Role checks (student vs teacher) happen in the portal layouts via
 * `requireRole`, which also covers anything this matcher does not.
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const toSignIn = () => {
    const url = request.nextUrl.clone();
    url.pathname = "/auth/signin";
    url.search = `?next=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(url);
  };

  if (!isSupabaseConfigured) {
    return parseDemoRole(request.cookies.get(DEMO_COOKIE)?.value)
      ? NextResponse.next()
      : toSignIn();
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
      },
    },
  });

  try {
    // Refreshes an expired access token and validates it with Supabase.
    const { data } = await supabase.auth.getUser();
    return data.user ? response : toSignIn();
  } catch {
    return toSignIn();
  }
}

export const config = {
  matcher: ["/student/:path*", "/teacher/:path*", "/dashboard", "/profile"],
};
