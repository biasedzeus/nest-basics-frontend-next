import type { Metadata } from "next";

export const metadata: Metadata = { title: "Cookies" };

export default function CookiesPage() {
  return (
    <>
      <h1>Cookie notice</h1>
      <p className="text-muted-foreground">Last updated 9 December 2026</p>
      <p>
        GetHired uses one cookie, and only for people who sign in. The public
        pages set none.
      </p>

      <h2>The cookie we set</h2>
      <ul>
        <li>
          <strong>gethired_session</strong>: keeps you signed in. Set at
          sign-in, lasts 7 days, can&apos;t be read by scripts, removed when you
          sign out.
        </li>
      </ul>

      <h2>What we do not use</h2>
      <p>
        No advertising cookies, no analytics cookies and no third-party
        trackers. The one cookie is needed to sign in, so there is no banner to
        accept.
      </p>

      <h2>Removing it</h2>
      <p>Sign out, or clear cookies for this site in your browser settings.</p>
    </>
  );
}
