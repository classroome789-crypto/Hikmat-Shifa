function normalizedOrigin(value: string): string | null {
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;

    // Browsers treat these as loopback names, but Next's development request URL
    // can use localhost while the user opened 127.0.0.1 (or vice versa).
    const hostname = url.hostname.toLowerCase();
    const loopback = hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]";
    if (loopback) return `${url.protocol}//localhost${url.port ? `:${url.port}` : ""}`;

    return url.origin;
  } catch {
    return null;
  }
}

export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  const requestOrigin = normalizedOrigin(request.url);
  const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL
    ? normalizedOrigin(process.env.NEXT_PUBLIC_SITE_URL)
    : null;
  const incomingOrigin = normalizedOrigin(origin);

  return incomingOrigin !== null &&
    (incomingOrigin === requestOrigin || incomingOrigin === configuredOrigin);
}
