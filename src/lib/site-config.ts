export const calendlyOrigin = "https://calendly.com";

export function getCalendlyUrl(value = process.env.NEXT_PUBLIC_CALENDLY_URL) {
  const input = value?.trim();
  const url = parsePublicUrl(input);
  if (
    !url ||
    url.origin !== calendlyOrigin ||
    !/^\/[a-z0-9_-]+\/[a-z0-9_-]+\/?$/i.test(url.pathname)
  ) {
    return undefined;
  }
  return url.href;
}

function parsePublicUrl(value: string | undefined) {
  if (!value || !value.startsWith("https://") || /[\\?#\s]/.test(value)) {
    return undefined;
  }
  try {
    const url = new URL(value);
    if (url.username || url.password || url.port || url.protocol !== "https:") {
      return undefined;
    }
    return url;
  } catch {
    return undefined;
  }
}

const publicUrl = parsePublicUrl(process.env.NEXT_PUBLIC_SITE_URL?.trim());
export const siteUrl = publicUrl?.pathname === "/" ? publicUrl : undefined;

export const allowIndexing =
  Boolean(siteUrl) &&
  process.env.SITE_INDEXABLE === "true" &&
  (!process.env.CONTEXT || process.env.CONTEXT === "production") &&
  process.env.NETLIFY_DEV !== "true";
