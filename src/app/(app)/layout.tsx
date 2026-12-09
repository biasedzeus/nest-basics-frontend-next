import Link from "next/link";
import { Plus } from "lucide-react";
import { BrandLogo } from "@/components/brand";
import { AccountMenu, TopNav } from "@/components/shell/top-nav";
import { Button } from "@/components/ui/button";
import { getUser } from "@/lib/dal";

export default async function AppLayout({ children }: LayoutProps<"/">) {
  const user = await getUser();
  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b bg-card">
        <div className="mx-auto flex w-full max-w-[1296px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2.5 md:px-8">
          <BrandLogo href="/home" />
          <TopNav />
          <div className="flex items-center gap-2.5">
            <Button asChild size="lg">
              <Link href="/applications/new">
                <Plus aria-hidden />
                New application
              </Link>
            </Button>
            <AccountMenu name={user.name} email={user.email} />
          </div>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-[1296px] flex-1 flex-col gap-6 px-4 py-7 md:px-8">
        {children}
      </main>
    </div>
  );
}
