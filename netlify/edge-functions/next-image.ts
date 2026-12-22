// Mirrors server.mjs: /_next/image?url=/local/path.webp&w=..&q=.. -> /local/path.webp
export default (request: Request) => {
  const source = new URL(request.url).searchParams.get('url');
  if (!source || !source.startsWith('/') || source.startsWith('//')) {
    return new Response('Expected a local image URL', { status: 400 });
  }
  return new URL(source, request.url);
};
