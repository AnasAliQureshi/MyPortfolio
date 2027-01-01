import { Hero } from "@/components/hero/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Career } from "@/components/sections/Career";
import { Clients } from "@/components/sections/Clients";
import { Contact } from "@/components/sections/Contact";
import { Expertise } from "@/components/sections/Expertise";
import { GitHub } from "@/components/sections/GitHub";
import { MoreWork } from "@/components/sections/MoreWork";
import { Process } from "@/components/sections/Process";
import { Work } from "@/components/sections/Work";
import { education } from "@/data/career";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";

const profilePage = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    url: siteUrl,
    email: `mailto:${profile.email}`,
    jobTitle: profile.titleParts,
    description: profile.description,
    address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
    worksFor: { "@type": "Organization", name: profile.employer.name },
    alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
    sameAs: [profile.github, profile.linkedin],
    knowsAbout: [
      "Laravel",
      "PHP",
      "React",
      "Next.js",
      "Vue.js",
      "Java Spring Boot",
      "MySQL",
      "SQL Server",
      "ERP development",
      "SaaS development",
      "Software architecture",
    ],
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={profilePage} />
      <Hero />
      <Clients />
      <Work />
      <MoreWork />
      <Career />
      <Expertise />
      <Process />
      <GitHub />
      <Contact />
    </>
  );
}
