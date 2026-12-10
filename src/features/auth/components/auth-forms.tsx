"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { FormAlert } from "@/components/form-alert";
import { applyFieldErrors } from "@/lib/form";
import { demoLogin, login, signup } from "../actions";
import {
  loginSchema,
  signupSchema,
  type LoginInput,
  type SignupInput,
} from "../schemas";

export function LoginForm({ from }: { from?: string }) {
  const [pending, startTransition] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const { errors } = form.formState;

  function onSubmit(values: LoginInput) {
    setFormError(null);
    startTransition(async () => {
      let result;
      try {
        result = await login(values, from);
      } catch (error) {
        if (isRedirect(error)) throw error;
        setFormError(
          "Something went wrong on our side. Try again in a minute.",
        );
        return;
      }
      // On success the action redirects, so only failures return here.
      if (result && !result.ok) {
        setFormError(result.error);
        applyFieldErrors(form.setError, result.fieldErrors);
      }
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        {formError && <FormAlert>{formError}</FormAlert>}
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...form.register("email")}
          />
          <FieldError errors={[errors.email]} />
        </Field>
        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            {...form.register("password")}
          />
          <FieldError errors={[errors.password]} />
        </Field>
        <Button type="submit" size="lg" disabled={pending}>
          {pending && <Spinner />}
          Sign in
        </Button>
      </FieldGroup>
    </form>
  );
}

export function SignupForm() {
  const [pending, startTransition] = useTransition();
  const [formError, setFormError] = useState<string | null>(null);
  const form = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "" },
  });
  const { errors } = form.formState;

  function onSubmit(values: SignupInput) {
    setFormError(null);
    startTransition(async () => {
      let result;
      try {
        result = await signup(values);
      } catch (error) {
        if (isRedirect(error)) throw error;
        setFormError(
          "Something went wrong on our side. Try again in a minute.",
        );
        return;
      }
      if (result && !result.ok) {
        setFormError(result.error);
        applyFieldErrors(form.setError, result.fieldErrors);
      }
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        {formError && <FormAlert>{formError}</FormAlert>}
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor="name">Your name</FieldLabel>
          <Input
            id="name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            {...form.register("name")}
          />
          <FieldError errors={[errors.name]} />
        </Field>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...form.register("email")}
          />
          <FieldError errors={[errors.email]} />
        </Field>
        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
            {...form.register("password")}
          />
          <FieldDescription>
            At least 8 characters, with a letter and a number.
          </FieldDescription>
          <FieldError errors={[errors.password]} />
        </Field>
        <Button type="submit" size="lg" disabled={pending}>
          {pending && <Spinner />}
          Create my account
        </Button>
      </FieldGroup>
    </form>
  );
}

export function DemoLoginButton() {
  const [pending, startTransition] = useTransition();
  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className="w-full"
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          try {
            await demoLogin();
          } catch (error) {
            if (isRedirect(error)) throw error;
            toast.error("Couldn't start the demo. Try again.");
          }
        })
      }
    >
      {pending && <Spinner />}
      Try the demo account
    </Button>
  );
}

function isRedirect(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    String((error as { digest: unknown }).digest).startsWith("NEXT_REDIRECT")
  );
}
