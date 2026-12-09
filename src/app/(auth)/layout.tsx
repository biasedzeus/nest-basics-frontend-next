import { BrandLogo, PublicFooter } from "@/components/brand";

/** Signed-out shell: logo bar, then the pitch beside the form card. */
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="px-4 py-3 md:px-8">
        <BrandLogo />
      </header>
      <main className="mx-auto grid w-full max-w-[1040px] flex-1 content-start gap-x-20 gap-y-8 px-4 pt-6 pb-12 md:grid-cols-[minmax(0,1fr)_minmax(0,420px)] md:px-8 md:pt-16">
        <div className="min-w-0">
          <h1 className="max-w-[460px] text-[34px] leading-[1.1] font-bold md:text-[46px]">
            One CV. Tailored to every job.
          </h1>
          <p className="mt-4 max-w-[440px] text-[17px] leading-[27px] text-muted-foreground">
            Paste a posting. Get a match score, sharper bullets and a cover
            letter.
          </p>
        </div>
        <div className="flex min-w-0 flex-col self-start rounded-2xl border bg-card p-6 md:p-8">
          {children}
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
