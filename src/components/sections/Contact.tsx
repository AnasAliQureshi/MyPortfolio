import { ExternalLink } from "@/components/ui/ExternalLink";
import { profile } from "@/data/profile";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="shell pb-20 md:pb-28">
      <div className="relative grid gap-x-16 gap-y-12 overflow-hidden rounded-lg bg-khata p-6 text-white sm:p-10 lg:grid-cols-2 lg:p-16">
        <div>
          <h2 id="contact-title" className="display text-section">
            Tell me what your business can’t see yet.
          </h2>
          <p className="mt-7 max-w-md text-lg">
            I’m interested in senior engineering and technical lead roles, and in companies that need an ERP, a SaaS
            product or an old system put right.
          </p>
          <dl className="mt-10 grid gap-5 text-lg">
            <div>
              <dt className="text-white/85">Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`} className="title link text-[clamp(1.2rem,0.9rem+1.3vw,1.65rem)]">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-white/85">Elsewhere</dt>
              <dd className="flex gap-6">
                <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
                <ExternalLink href={profile.github}>GitHub</ExternalLink>
              </dd>
            </div>
            <div>
              <dt className="text-white/85">Based in</dt>
              <dd>{profile.location}. Working remotely.</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
