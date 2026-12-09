import type { Metadata } from "next";
import { getUser } from "@/lib/dal";
import { applyEdits } from "@/features/ai/guard";
import { getApplication } from "@/features/applications/queries";

export const metadata: Metadata = { title: "Tailored CV" };

export default async function PrintCvPage({
  params,
}: PageProps<"/print/[id]/cv">) {
  const { id } = await params;
  const user = await getUser();
  const app = await getApplication(id, user.id);
  const text = applyEdits(
    app.resumeText,
    app.edits.filter((e) => e.status === "ACCEPTED"),
  );
  return (
    <div className="text-[13px] leading-[1.65] break-words whitespace-pre-wrap">
      {text}
    </div>
  );
}
