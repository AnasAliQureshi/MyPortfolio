import Link from "next/link";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { navigation, profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="bg-ink">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1fr_auto_auto] md:gap-20">
        <div>
          <p className="title text-2xl">{profile.name}</p>
          <p className="mt-2 max-w-sm text-ash">{profile.title}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2 md:grid-cols-1">
            {[...navigation, { label: "Contact", href: "/#contact" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ash transition-colors hover:text-plaster">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="grid content-start gap-2">
          <li><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink></li>
          <li><ExternalLink href={profile.github}>GitHub</ExternalLink></li>
          <li><a className="link" href={`mailto:${profile.email}`}>Email</a></li>
          <li><a className="link" href={profile.resume} download>Resume (PDF)</a></li>
        </ul>
        <p className="border-t border-line pt-6 text-sm text-ash md:col-span-3">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js, React Three Fiber and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
