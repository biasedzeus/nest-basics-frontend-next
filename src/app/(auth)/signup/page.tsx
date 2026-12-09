import type { Metadata } from "next";
import Link from "next/link";
import { SignupForm } from "@/features/auth/components/auth-forms";

export const metadata: Metadata = { title: "Create an account" };

export default function SignupPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-2xl leading-8 font-bold">Create your account</h2>
        <p className="text-muted-foreground">
          Free. Add a CV and analyse your first job straight away.
        </p>
      </div>
      <SignupForm />
      <p className="text-center text-sm text-muted-foreground">
        By signing up you agree to the{" "}
        <Link href="/terms" className="text-primary underline">
          terms
        </Link>
        . Have an account?{" "}
        <Link
          href="/login"
          className="inline-flex min-h-11 items-center font-medium text-primary underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
