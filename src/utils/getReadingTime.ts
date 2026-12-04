/**
 * Estimates reading time in minutes from raw Markdown/MDX post body.
 */
export function getReadingTime(body: string | undefined): string {
  if (!body) return "1 min read";
  const plainText = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_[\]()!-]/g, " ")
    .trim();
  const words = plainText ? plainText.split(/\s+/).length : 0;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}
