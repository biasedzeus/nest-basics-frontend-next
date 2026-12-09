import { Briefcase, MapPin } from "lucide-react";
import { getUser } from "@/lib/dal";
import { CompanyAvatar } from "@/components/match";
import {
  JobActions,
  JobTabs,
} from "@/features/applications/components/job-header";
import { getApplication } from "@/features/applications/queries";

export default async function ApplicationLayout({
  children,
  params,
}: LayoutProps<"/applications/[id]">) {
  const { id } = await params;
  const user = await getUser();
  const app = await getApplication(id, user.id);
  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <CompanyAvatar company={app.company} size="lg" />
          <div className="flex min-w-0 flex-col gap-1.5">
            <h1 className="text-[28px] leading-[1.1]">{app.role}</h1>
            <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="size-4" aria-hidden />
                {app.company}
              </span>
              {app.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4" aria-hidden />
                  {app.location}
                </span>
              )}
            </p>
          </div>
        </div>
        <JobTabs id={app.id} />
        <JobActions
          id={app.id}
          stage={app.stage}
          details={{
            role: app.role,
            company: app.company,
            location: app.location,
            nextStep: app.nextStep,
          }}
        />
      </header>
      {children}
    </>
  );
}
