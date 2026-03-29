/**
 * Builds an absolute URL for a stored relative asset path (e.g. uploads/file.jpg).
 * Set PUBLIC_BASE_URL (e.g. https://api.example.com) when the app sits behind a proxy
 * or when req.protocol does not match the public HTTPS URL.
 */
export function publicAssetUrl(req, relativePath) {
  if (relativePath == null || relativePath === "") return "";
  const s = String(relativePath).trim().replace(/\\/g, "/");
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;

  const pathPart = s.replace(/^\/+/, "");
  const envBase = process.env.PUBLIC_BASE_URL?.trim().replace(/\/+$/, "");
  if (envBase) return `${envBase}/${pathPart}`;

  const host = req.get("host");
  if (!host) return `/${pathPart}`;
  return `${req.protocol}://${host}/${pathPart}`;
}
