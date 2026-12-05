import Link from "next/link";
import { redirect } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { getSessionUser, portalPath } from "@/lib/auth/session";
import { isDemoMode } from "@/lib/env";
import { CredentialsForm } from "./credentials-form";
import { DemoSignIn } from "./demo-sign-in";

/** Accept only same-site paths as a post-sign-in destination. */
function safeNext(next: string | string[] | undefined): string | undefined {
  return typeof next === "string" && /^\/(?![/\\])/.test(next) ? next : undefined;
}

export async function AuthPage({
  mode,
  searchParams,
}: {
  mode: "signin" | "signup";
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const user = await getSessionUser();
  if (user) redirect(portalPath(user.role));

  const next = safeNext((await searchParams).next);
  const isSignIn = mode === "signin";

  return (
    <div>
      <p className="eyebrow">{isSignIn ? "Sign in" : "Create an account"}</p>
      <h1 className="display mt-3 text-5xl sm:text-6xl">
        {isDemoMode ? "Choose a side of the classroom." : isSignIn ? "Welcome back." : "Join CS Academy."}
      </h1>

      {isDemoMode ? (
        <>
          <p className="mt-4 max-w-xl text-muted-foreground">
            This deployment runs in demo mode, so there are no accounts or passwords. Pick a
            sample persona to explore a portal. Anything you change is stored in your browser
            only.
          </p>
          <div className="mt-8">
            <DemoSignIn next={next} />
          </div>
          <p className="mt-6 font-mono text-xs text-muted-foreground">
            Email and password sign-in is enabled when the project is connected to Supabase.
          </p>
        </>
      ) : (
        <Card className="mt-8 max-w-md shadow-none">
          <CardContent className="space-y-5 p-6">
            <CredentialsForm mode={mode} next={next} />
            <p className="text-center text-sm text-muted-foreground">
              {isSignIn ? "New here? " : "Already have an account? "}
              <Link
                href={isSignIn ? "/auth/signup" : "/auth/signin"}
                className="text-foreground link-underline"
              >
                {isSignIn ? "Create an account" : "Sign in"}
              </Link>
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
