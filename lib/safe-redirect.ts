export function getSafeNextPath(nextPath: string | undefined) {
  if (!nextPath) return "/app";

  if (!nextPath.startsWith("/")) return "/app";
  if (nextPath.startsWith("//")) return "/app";
  if (nextPath.includes("://")) return "/app";
  if (nextPath.includes("@")) return "/app";
  if (nextPath.includes("\\")) return "/app";

  return nextPath;
}
