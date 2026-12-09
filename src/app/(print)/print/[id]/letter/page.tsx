import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getUser } from "@/lib/dal";
import { plainLetter } from "@/features/applications/components/letter-text";
import { getApplication } from "@/features/applications/queries";

export const metadata: Metadata = { title: "Cover letter" };

export default async function PrintLetterPage({
  params,
}: PageProps<"/print/[id]/letter">) {
  const { id } = await params;
  const user = await getUser();
  const app = await getApplication(id, user.id);
  if (!app.letter) notFound();
  return (
    <div className="flex flex-col gap-[18px] text-[15px] leading-[1.7]">
      <p className="font-heading text-xl font-bold">{user.name}</p>
      {plainLetter(app.letter)
        .split(/\n{2,}/)
        .map((paragraph, i) => (
          <p key={i} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))}
    </div>
  );
}
