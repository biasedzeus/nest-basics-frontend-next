"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ClipboardList, FileText, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "@/components/ui/spinner";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { addPastedResume, deleteResume } from "../actions";
import { ResumeDropzone } from "./resume-picker";

export type ResumeRow = {
  id: string;
  name: string;
  added: string;
  words: number;
  preview: string;
};

export function ResumeManager({ resumes }: { resumes: ResumeRow[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [removing, setRemoving] = useState<ResumeRow | null>(null);

  return (
    <>
      <section className="flex flex-col gap-3 rounded-[18px] border bg-card p-5">
        <ResumeDropzone onUploaded={() => router.refresh()} />
        <PasteDialog />
      </section>

      {resumes.length === 0 ? (
        <p className="rounded-[18px] border bg-card px-6 py-12 text-center text-muted-foreground">
          No CVs yet. Add one above to start.
        </p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {resumes.map((r) => (
            <li
              key={r.id}
              className="flex flex-col gap-3 rounded-[18px] border bg-card p-5"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-11 flex-none items-center justify-center rounded-xl bg-tint text-teal-text">
                  <FileText className="size-5" aria-hidden />
                </span>
                <div className="flex min-w-0 flex-1 flex-col">
                  <h2 className="truncate font-semibold">{r.name}</h2>
                  <p className="text-[13px] text-muted-foreground">
                    {r.added} · {r.words.toLocaleString("en-GB")} words
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Delete ${r.name}`}
                  className="text-muted-foreground"
                  onClick={() => setRemoving(r)}
                >
                  <Trash2 aria-hidden />
                </Button>
              </div>
              <p className="line-clamp-3 text-[13px] leading-[1.55] text-muted-foreground">
                {r.preview}
              </p>
            </li>
          ))}
        </ul>
      )}

      <AlertDialog
        open={removing !== null}
        onOpenChange={(open) => !open && setRemoving(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete &quot;{removing?.name}&quot;?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Applications you already made with it keep their own copy.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep it</AlertDialogCancel>
            <AlertDialogAction
              disabled={pending}
              onClick={() => {
                const id = removing?.id;
                if (!id) return;
                startTransition(async () => {
                  await deleteResume(id);
                  setRemoving(null);
                  toast.success("CV deleted");
                });
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

function PasteDialog() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>(
    {},
  );
  const [pending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const result = await addPastedResume({ name, text });
      if (!result.ok) {
        setErrors(result.fieldErrors ?? {});
        if (!result.fieldErrors) toast.error(result.error);
        return;
      }
      toast.success("CV added");
      setOpen(false);
      setName("");
      setText("");
      setErrors({});
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="self-start text-muted-foreground">
          <ClipboardList aria-hidden />
          Paste the text instead
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Paste your CV</DialogTitle>
          <DialogDescription>
            Useful when your file is a scan or won&apos;t upload.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} noValidate>
          <FieldGroup>
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor="cv-name">Name</FieldLabel>
              <Input
                id="cv-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Frontend CV"
                aria-invalid={!!errors.name}
              />
              <FieldError
                errors={errors.name?.map((message) => ({ message }))}
              />
            </Field>
            <Field data-invalid={!!errors.text}>
              <FieldLabel htmlFor="cv-text">CV text</FieldLabel>
              <Textarea
                id="cv-text"
                rows={9}
                value={text}
                onChange={(e) => setText(e.target.value)}
                aria-invalid={!!errors.text}
                className="max-h-72"
              />
              <FieldError
                errors={errors.text?.map((message) => ({ message }))}
              />
            </Field>
            <DialogFooter>
              <Button type="submit" disabled={pending}>
                {pending && <Spinner />}
                Add CV
              </Button>
            </DialogFooter>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}
