// Prosty serwer podglądu; udostępnia tylko publiczne pliki projektu, na localhost.
const http = require("node:http");
const { readFile } = require("node:fs/promises");
const path = require("node:path");

const root = path.join(__dirname, "..");
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
  ".woff2": "font/woff2"
};
const port = Number(process.argv[2] ?? 8765);

http.createServer(async (req, res) => {
  try {
    let url = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    if (url === "/") url = "/index.html";
    if (url === "/strona/") url += "index.html";
    const file = path.resolve(root, "." + url);
    const relative = path.relative(root, file);
    if (relative !== "index.html" && !["strona", "materialy"].includes(relative.split(path.sep)[0])) {
      res.writeHead(404).end();
      return;
    }
    const bytes = await readFile(file);
    res.writeHead(200, {
      "Content-Type": mime[path.extname(file)] ?? "application/octet-stream",
      "X-Content-Type-Options": "nosniff"
    }).end(bytes);
  } catch {
    res.writeHead(404).end("Nie znaleziono pliku");
  }
}).listen(port, "127.0.0.1", () => console.log(`Podgląd: http://127.0.0.1:${port}/strona/`));
