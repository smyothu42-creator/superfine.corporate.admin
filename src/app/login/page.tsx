import Link from "next/link";
import { Mail, KeyRound, ArrowRight, Leaf, Sparkles } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Input, Label, Field } from "@/components/ui/input";
import { company } from "@/data/company";

/**
 * Company sign-in. Addresses the #1 interview pain point: one front door —
 * sign in with the company email (or an SFK invite link) and land directly on
 * the right company workspace. Styled as the site's yellow brand hero + form.
 */
export default function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand hero — lemon-yellow with hand-drawn texture (site signature) */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-hero-yellow p-10 lg:flex">
        <div className="bg-pattern absolute inset-0 opacity-70" />
        <div className="relative">
          <Logo variant="dark" />
        </div>
        <div className="relative max-w-md">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-deep px-3 py-1 text-2xs font-semibold uppercase tracking-[0.12em] text-yellow">
            <Sparkles className="size-3.5" /> Corporate Meal Program
          </span>
          <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-teal-deep">
            Fresh, globally inspired lunches — managed in one place.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-teal-deep/80">
            Run your whole company meal program: employees, orders, spend, and delivery —
            without a single email to support.
          </p>
        </div>
        <div className="relative flex items-center gap-2 text-[13px] font-medium text-teal-deep/80">
          <Leaf className="size-4" /> Certified SF Green Business · Made daily in our SF kitchen
        </div>
      </div>

      {/* Sign-in form */}
      <div className="flex flex-col items-center justify-center bg-background px-5 py-10">
        <div className="w-full max-w-sm">
          <div className="mb-6 flex justify-center lg:hidden">
            <Logo variant="dark" showPlatform />
          </div>

          <div className="rounded-3xl border border-border bg-card p-7 shadow-card sm:p-9">
            <h2 className="font-display text-2xl font-semibold tracking-tight">{company.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">Superfine Kitchen · Corporate Admin Portal</p>

            <p className="mt-5 rounded-xl border border-info-border bg-info-bg px-4 py-3 text-[13px] leading-relaxed text-info">
              Sign in with your company email or use the invite link from your SFK account
              manager — you&apos;ll land straight on your company workspace.
            </p>

            <form className="mt-6 space-y-4">
              <Field>
                <Label htmlFor="email">Company Email</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="email" type="email" defaultValue={company.adminEmail} className="pl-10" autoComplete="email" />
                </div>
              </Field>

              <Field>
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="password" type="password" defaultValue="superfine" className="pl-10" autoComplete="current-password" />
                </div>
              </Field>

              <Button asChild block size="lg" className="mt-1">
                <Link href="/dashboard">
                  Log In <ArrowRight className="size-4" />
                </Link>
              </Button>
            </form>

            <p className="mt-5 text-center text-[13px] text-muted-foreground">
              Or{" "}
              <Link href="/dashboard" className="font-semibold text-primary underline underline-offset-2">
                use invite link
              </Link>{" "}
              from SFK
            </p>
          </div>

          <p className="mt-6 text-center text-2xs text-muted-foreground">
            © {new Date().getFullYear()} Superfine Kitchen · Corporate Admin
          </p>
        </div>
      </div>
    </div>
  );
}
