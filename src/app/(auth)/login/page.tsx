import type { Metadata } from "next";
import Link from "next/link";
import {
  DemoLoginButton,
  LoginForm,
} from "@/features/auth/components/auth-forms";
import { FieldSeparator } from "@/components/ui/field";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { from } = await searchParams;
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-2xl leading-8 font-bold">Sign in</h2>
        <p className="text-muted-foreground">
          Your applications, CVs and letters.
        </p>
      </div>
      <LoginForm from={typeof from === "string" ? from : undefined} />
      <FieldSeparator>or</FieldSeparator>
      <DemoLoginButton />
      <p className="text-center text-sm text-muted-foreground">
        New to GetHired?{" "}
        <Link
          href="/signup"
          className="inline-flex min-h-11 items-center font-medium text-primary underline-offset-4 hover:underline"
        >
          Create a free account
        </Link>
      </p>
    </div>
  );
}
