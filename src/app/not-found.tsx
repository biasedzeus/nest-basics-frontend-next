import Link from "next/link";
import { BrandLogo } from "@/components/brand";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
      <BrandLogo />
      <h1 className="text-[34px] leading-[1.1] font-bold">
        We can&apos;t find that page.
      </h1>
      <p className="max-w-sm text-muted-foreground">
        The link may be mistyped, or the application may have been deleted.
      </p>
      <Button asChild>
        <Link href="/">Go to the home page</Link>
      </Button>
    </div>
  );
}
