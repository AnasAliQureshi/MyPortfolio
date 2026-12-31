"use client";

import { useEffect } from "react";
import { buttonClass } from "@/components/ui/Button";
import { profile } from "@/data/profile";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="shell flex min-h-svh flex-col items-start justify-center py-28">
      <h1 className="display text-hero">This page failed to load.</h1>
      <p className="mt-6 max-w-md text-lg text-ash">
        Try again, or email{" "}
        <a href={`mailto:${profile.email}`} className="link text-plaster">
          {profile.email}
        </a>
        .
      </p>
      <button type="button" onClick={retry} className={`${buttonClass("primary")} mt-8`}>
        Try again
      </button>
    </div>
  );
}
