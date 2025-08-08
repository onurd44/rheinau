/**
 * Robots.txt endpoint.
 *
 * Instructs web crawlers to index all content. If you want to disallow
 * specific paths, modify the returned plain text accordingly. The
 * response uses the text/plain content type as required by the robots.txt
 * specification.
 */
export async function GET() {
  const content = `User-agent: *\nAllow: /\n`;
  return new Response(content, {
    headers: {
      "Content-Type": "text/plain",
    },
  });
}