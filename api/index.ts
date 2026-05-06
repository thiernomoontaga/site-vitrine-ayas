import { readFileSync } from "node:fs";
import { join } from "node:path";
import server from "../../dist/server/server.js";

const clientDir = join(process.cwd(), "dist", "client");
const assetsDir = join(clientDir, "assets");

function getContentType(pathname: string): string {
  if (pathname.endsWith(".js")) return "application/javascript";
  if (pathname.endsWith(".css")) return "text/css";
  if (pathname.endsWith(".html")) return "text/html";
  return "application/octet-stream";
}

export default async function handler(request: Request) {
  const url = new URL(request.url);
  const pathname = url.pathname;

  if (pathname.startsWith("/assets/")) {
    try {
      const assetPath = join(assetsDir, pathname.replace("/assets/", ""));
      const content = readFileSync(assetPath);
      return new Response(content, {
        headers: { "Content-Type": getContentType(pathname) },
      });
    } catch {
      return new Response("Not Found", { status: 404 });
    }
  }

  return server.fetch(request);
}