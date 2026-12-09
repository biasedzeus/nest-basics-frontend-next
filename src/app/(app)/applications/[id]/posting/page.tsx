import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { getUser } from "@/lib/dal";
import { getApplication } from "@/features/applications/queries";

export const metadata: Metadata = { title: "Posting" };

export default async function PostingPage({
  params,
}: PageProps<"/applications/[id]/posting">) {
  const { id } = await params;
  const user = await getUser();
  const app = await getApplication(id, user.id);
  const link = /^https?:\/\//.test(app.postingUrl) ? app.postingUrl : null;
  return (
    <section className="mx-auto flex w-full max-w-[760px] flex-col gap-4 rounded-[18px] border bg-card p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-[22px] font-bold">Job posting</h2>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-teal-text hover:underline"
          >
            Open original
            <ExternalLink className="size-4" aria-hidden />
          </a>
        )}
      </div>
      <p className="text-[15px] leading-[1.7] break-words whitespace-pre-wrap">
        {app.postingText}
      </p>
    </section>
  );
}
