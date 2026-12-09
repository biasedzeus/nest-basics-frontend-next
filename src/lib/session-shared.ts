/** Values shared by the server session helpers and the proxy. */
export const SESSION_COOKIE = "gethired_session";

export type SessionPayload = {
  userId: string;
};

/** Signed-in pages. The landing page and legal pages are open. */
export const APP_ROUTES = [
  "/home",
  "/board",
  "/applications",
  "/cvs",
  "/print",
];
