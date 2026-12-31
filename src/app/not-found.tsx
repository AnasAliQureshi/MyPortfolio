import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="shell flex min-h-svh flex-col items-start justify-center py-28">
      <h1 className="display text-hero">No record of that page.</h1>
      <p className="mt-6 max-w-md text-lg text-ash">The address may have changed, or it never existed.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <ButtonLink href="/#work" look="outline">See the work</ButtonLink>
      </div>
    </div>
  );
}
