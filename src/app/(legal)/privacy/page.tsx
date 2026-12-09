import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy policy</h1>
      <p className="text-muted-foreground">Last updated 9 December 2026</p>
      <p>What GetHired stores, why, and who can see it.</p>

      <h2>What we store</h2>
      <ul>
        <li>
          Your name, email address and a hashed password (never the password
          itself).
        </li>
        <li>
          The text of each CV you add. The original file is read once and not
          kept.
        </li>
        <li>
          Each application: the posting text, the match, the suggested edits,
          your choices and the cover letter.
        </li>
      </ul>
      <p>Only you can see this. Deleting a CV or an application removes it.</p>

      <h2>Who processes data for us</h2>
      <ul>
        <li>Our hosting and database providers.</li>
        <li>
          Groq, which runs the AI model. When you analyse a job or write a
          letter, the posting text and your CV text are sent to Groq to produce
          the answer. Remove anything you don&apos;t want shared, such as your
          home address, before uploading.
        </li>
      </ul>
      <p>
        We do not sell personal data, show adverts, or use tracking or analytics
        cookies.
      </p>

      <h2>Your choices</h2>
      <p>
        Write to <a href="mailto:privacy@example.com">privacy@example.com</a> to
        have your account and its data removed. See also our{" "}
        <Link href="/cookies">cookie notice</Link>.
      </p>
    </>
  );
}
