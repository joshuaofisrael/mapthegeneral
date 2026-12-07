import { decide, foldTarget } from "./canonical-redirects.mjs";

let mapPromise;

function asSet(value) {
  if (value instanceof Set) return value;
  return new Set(Array.isArray(value) ? value : []);
}

async function loadMap(context) {
  if (!mapPromise) {
    const url = new URL("/__mtg-special-redirects.json", context.request.url);
    mapPromise = context.env.ASSETS.fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error("redirect map missing");
        return response.json();
      })
      .then((data) => ({
        kept: asSet(data.kept),
        special: data.special && typeof data.special === "object" ? data.special : {},
      }))
      .catch((error) => {
        mapPromise = null;
        throw error;
      });
  }
  return mapPromise;
}

function redirectTo(target, requestUrl) {
  const dest = new URL(target, requestUrl);
  const current = new URL(requestUrl);
  if (!dest.search && current.search) dest.search = current.search;
  return new Response(null, {
    status: 301,
    headers: { Location: dest.toString() },
  });
}

export async function onRequest(context) {
  const request = context.request;
  if (request.method !== "GET" && request.method !== "HEAD") return context.next();
  const url = new URL(request.url);
  let map;
  try {
    map = await loadMap(context);
  } catch {
    return context.next();
  }
  const decision = decide(url.pathname, map);
  if (decision.type === "redirect") return redirectTo(decision.to, request.url);
  const response = await context.next();
  if (response.status !== 404) return response;
  const folded = foldTarget(url.pathname, map);
  if (!folded) return response;
  await response.body?.cancel();
  return redirectTo(folded, request.url);
}
