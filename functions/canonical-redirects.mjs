/**
 * Permanent redirects for variant URLs and for paths the live host no longer publishes.
 * Real files and kept hub URLs are served as they are.
 */

const EXTRA_FOLD_ROOTS = new Set(["search", "contact", "updates"]);
const STATIC_EXTENSIONS = new Set([
  "avif",
  "css",
  "ico",
  "js",
  "json",
  "png",
  "svg",
  "txt",
  "webp",
  "woff2",
  "xml",
]);

export function extensionOf(pathname) {
  const slash = pathname.lastIndexOf("/");
  const name = pathname.slice(slash + 1);
  const dot = name.lastIndexOf(".");
  if (dot <= 0) return "";
  return name.slice(dot + 1).toLowerCase();
}

export function isStaticAsset(pathname) {
  const ext = extensionOf(pathname);
  return ext !== "" && ext !== "html" && STATIC_EXTENSIONS.has(ext);
}

export function foldRoots(kept) {
  const roots = new Set(EXTRA_FOLD_ROOTS);
  for (const path of kept) {
    const parts = path.split("/").filter(Boolean);
    if (parts.length >= 2 && parts[0].length === 2 && parts[1].length === 2 && parts[0] !== "us") {
      roots.add(parts[0]);
    }
  }
  return roots;
}

function isPageHtml(path, roots) {
  if (!path.endsWith(".html")) return false;
  if (path === "/index.html" || path === "/404.html") return true;
  const nested = path.slice(1).includes("/");
  if (nested) return true;
  const name = path.slice(1, -".html".length);
  return roots.has(name);
}

export function normalizePath(pathname, roots) {
  let path = pathname.toLowerCase();
  if (path === "/404" || path === "/404/" || path === "/404.html") return "/404";
  if (path.endsWith("/index.html")) {
    path = path.slice(0, -"index.html".length);
    if (path === "") path = "/";
  } else if (isPageHtml(path, roots)) {
    path = path.slice(0, -".html".length);
    if (path === "") path = "/";
    if (!path.endsWith("/")) path += "/";
  }
  if (path !== "/404" && !path.endsWith("/") && !isStaticAsset(path) && extensionOf(path) === "") {
    path += "/";
  }
  return path;
}

export function parentPath(path) {
  if (path === "/" || path === "") return "/";
  const trimmed = path.endsWith("/") ? path.slice(0, -1) : path;
  const slash = trimmed.lastIndexOf("/");
  if (slash <= 0) return "/";
  return trimmed.slice(0, slash + 1);
}

export function nearestKept(path, kept) {
  const start = path.endsWith("/") || path === "/404" ? path : `${path}/`;
  let cur = parentPath(start === "/404" ? "/404/" : start);
  const seen = new Set();
  while (!seen.has(cur)) {
    seen.add(cur);
    if (kept.has(cur)) return cur;
    if (cur === "/") return "/";
    cur = parentPath(cur);
  }
  return "/";
}

export function shouldFold(path, roots) {
  const first = path.split("/").filter(Boolean)[0] ?? "";
  return roots.has(first);
}

/**
 * @param {string} pathname
 * @param {{ kept: Set<string>, special: Record<string, string> }} map
 * @returns {{ type: "next" } | { type: "redirect", to: string }}
 */
export function decide(pathname, map) {
  if (isStaticAsset(pathname)) return { type: "next" };
  const roots = foldRoots(map.kept);
  const normalized = normalizePath(pathname, roots);
  const special = map.special[normalized];
  if (typeof special === "string" && special !== pathname) {
    return { type: "redirect", to: special };
  }
  if (normalized !== pathname) {
    return { type: "redirect", to: normalized };
  }
  return { type: "next" };
}

/**
 * Where a missing published page should send the visitor.
 * Returns null when the path should stay a 404.
 */
export function foldTarget(pathname, map) {
  const roots = foldRoots(map.kept);
  const normalized = normalizePath(pathname, roots);
  if (map.kept.has(normalized)) return null;
  if (!shouldFold(normalized, roots)) return null;
  const target = nearestKept(normalized, map.kept);
  if (target === pathname || target === normalized) return null;
  return target;
}
