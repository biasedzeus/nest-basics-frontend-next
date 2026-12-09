"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Check,
  ChevronDown,
  Ellipsis,
  FileText,
  Mail,
  Pencil,
  Target,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { applyFieldErrors } from "@/lib/form";
import { deleteApplication, setStage, updateDetails } from "../actions";
import {
  STAGES,
  STAGE_LABEL,
  detailsSchema,
  type DetailsInput,
  type StageName,
} from "../schemas";

export function JobTabs({ id }: { id: string }) {
  const pathname = usePathname();
  const base = `/applications/${id}`;
  const tabs = [
    [base, "Match", Target],
    [`${base}/letter`, "Cover letter", Mail],
    [`${base}/posting`, "Posting", FileText],
  ] as const;
  return (
    <nav aria-label="Application" className="flex flex-wrap gap-1.5">
      {tabs.map(([href, label, Icon]) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex min-h-10 items-center gap-2 rounded-full px-3.5 text-sm font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              active
                ? "bg-ink text-white"
                : "border bg-card text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="size-4" aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export function JobActions({
  id,
  stage,
  details,
}: {
  id: string;
  stage: StageName;
  details: DetailsInput;
}) {
  const [pending, startTransition] = useTransition();
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);

  function changeStage(next: string) {
    startTransition(async () => {
      const result = await setStage(id, next);
      if (!result.ok) toast.error(result.error);
      else toast.success(`Moved to ${STAGE_LABEL[next as StageName]}`);
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {stage === "SAVED" && (
        <Button disabled={pending} onClick={() => changeStage("APPLIED")}>
          {pending ? <Spinner /> : <Check aria-hidden />}
          Mark applied
        </Button>
      )}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" disabled={pending}>
            {STAGE_LABEL[stage]}
            <ChevronDown aria-hidden />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuRadioGroup value={stage} onValueChange={changeStage}>
            {STAGES.map((s) => (
              <DropdownMenuRadioItem key={s} value={s}>
                {STAGE_LABEL[s]}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" aria-label="More actions">
            <Ellipsis aria-hidden />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={() => setEditing(true)}>
            <Pencil aria-hidden />
            Edit details
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onSelect={() => setDeleting(true)}
          >
            <Trash2 aria-hidden />
            Delete application
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DetailsDialog
        id={id}
        details={details}
        open={editing}
        onOpenChange={setEditing}
      />

      <AlertDialog open={deleting} onOpenChange={setDeleting}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this application?</AlertDialogTitle>
            <AlertDialogDescription>
              The match, edits and cover letter for {details.role} at{" "}
              {details.company} will be removed. This can&apos;t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep it</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => startTransition(() => deleteApplication(id))}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function DetailsDialog({
  id,
  details,
  open,
  onOpenChange,
}: {
  id: string;
  details: DetailsInput;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [pending, startTransition] = useTransition();
  const form = useForm<DetailsInput>({
    resolver: zodResolver(detailsSchema),
    values: details,
  });
  const { errors } = form.formState;

  function onSubmit(values: DetailsInput) {
    startTransition(async () => {
      const result = await updateDetails(id, values);
      if (!result.ok) {
        toast.error(result.error);
        applyFieldErrors(form.setError, result.fieldErrors);
        return;
      }
      toast.success("Saved");
      onOpenChange(false);
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit details</DialogTitle>
          <DialogDescription>
            Fix anything GetHired read wrongly from the posting.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <FieldGroup>
            <Field data-invalid={!!errors.role}>
              <FieldLabel htmlFor="role">Job title</FieldLabel>
              <Input
                id="role"
                aria-invalid={!!errors.role}
                {...form.register("role")}
              />
              <FieldError errors={[errors.role]} />
            </Field>
            <Field data-invalid={!!errors.company}>
              <FieldLabel htmlFor="company">Company</FieldLabel>
              <Input
                id="company"
                aria-invalid={!!errors.company}
                {...form.register("company")}
              />
              <FieldError errors={[errors.company]} />
            </Field>
            <Field>
              <FieldLabel htmlFor="location">Location</FieldLabel>
              <Input
                id="location"
                placeholder="Remote, EU"
                {...form.register("location")}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="nextStep">Next step</FieldLabel>
              <Input
                id="nextStep"
                placeholder="Interview Thu, 3pm"
                {...form.register("nextStep")}
              />
              <FieldDescription>
                Shown on the card on your board.
              </FieldDescription>
            </Field>
            <DialogFooter>
              <Button type="submit" disabled={pending}>
                {pending && <Spinner />}
                Save
              </Button>
            </DialogFooter>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}
