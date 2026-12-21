/**
 * Better Auth talks to Convex HTTP actions on `.convex.site`.
 * The client/deployment URL is `.convex.cloud`. Deploy env often swaps the two.
 */
function normalizeUrl(url: string | undefined): string | undefined {
  const trimmed = url?.trim().replace(/\/$/, "");
  return trimmed ? trimmed : undefined;
}

function toConvexSiteUrl(url: string): string {
  return url.replace(/\.convex\.cloud$/i, ".convex.site");
}

export function resolveConvexSiteUrl(
  siteUrl = process.env.NEXT_PUBLIC_CONVEX_SITE_URL,
  convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL,
): string {
  const explicit = normalizeUrl(siteUrl);
  const cloud = normalizeUrl(convexUrl);

  if (explicit?.includes(".convex.site")) {
    return explicit;
  }

  if (explicit?.includes(".convex.cloud")) {
    return toConvexSiteUrl(explicit);
  }

  if (cloud?.includes(".convex.cloud") || cloud?.includes(".convex.site")) {
    return toConvexSiteUrl(cloud);
  }

  throw new Error(
    "NEXT_PUBLIC_CONVEX_SITE_URL must be set to your Convex site URL ending in .convex.site",
  );
}
