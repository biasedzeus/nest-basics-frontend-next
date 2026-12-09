import type { Metadata } from "next";

export const metadata: Metadata = { title: "Licences" };

const SOFTWARE = [
  ["Next.js", "MIT", "https://github.com/vercel/next.js"],
  ["React", "MIT", "https://github.com/facebook/react"],
  ["Prisma", "Apache-2.0", "https://github.com/prisma/prisma"],
  ["node-postgres", "MIT", "https://github.com/brianc/node-postgres"],
  ["PGlite", "Apache-2.0", "https://github.com/electric-sql/pglite"],
  ["Tailwind CSS", "MIT", "https://github.com/tailwindlabs/tailwindcss"],
  ["shadcn/ui", "MIT", "https://github.com/shadcn-ui/ui"],
  ["Radix UI", "MIT", "https://github.com/radix-ui/primitives"],
  ["Lucide icons", "ISC", "https://github.com/lucide-icons/lucide"],
  [
    "React Hook Form",
    "MIT",
    "https://github.com/react-hook-form/react-hook-form",
  ],
  ["Zod", "MIT", "https://github.com/colinhacks/zod"],
  ["jose", "MIT", "https://github.com/panva/jose"],
  ["bcryptjs", "BSD-3-Clause", "https://github.com/dcodeIO/bcrypt.js"],
  ["Sonner", "MIT", "https://github.com/emilkowalski/sonner"],
  ["unpdf", "MIT", "https://github.com/unjs/unpdf"],
  ["PDF.js", "Apache-2.0", "https://github.com/mozilla/pdf.js"],
  ["Mammoth", "BSD-2-Clause", "https://github.com/mwilliamson/mammoth.js"],
] as const;

const FONTS = [
  [
    "Inter",
    "SIL Open Font License 1.1",
    "https://fonts.google.com/specimen/Inter",
  ],
  [
    "Bricolage Grotesque",
    "SIL Open Font License 1.1",
    "https://fonts.google.com/specimen/Bricolage+Grotesque",
  ],
] as const;

export default function LicencesPage() {
  return (
    <>
      <h1>Open-source licences</h1>
      <p>
        GetHired is built with open-source software and fonts. Thank you to the
        people who make them. Each project is used under its own licence, linked
        below.
      </p>
      {(
        [
          ["Software", SOFTWARE],
          ["Fonts", FONTS],
        ] as const
      ).map(([title, items]) => (
        <section key={title}>
          <h2>{title}</h2>
          <ul>
            {items.map(([name, licence, url]) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noreferrer">
                  {name}
                </a>{" "}
                · {licence}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p>
        Demo names, companies, CVs and job postings are invented. Any
        resemblance to real people or businesses is a coincidence.
      </p>
    </>
  );
}
