const http = require("http");
const fs = require("fs");

const PORT = 3000;
const COUNTER_FILE = "counter.txt";

// Odczytaj licznik z pliku, jeśli istnieje
let counter = 0;
if (fs.existsSync(COUNTER_FILE)) {
  const data = fs.readFileSync(COUNTER_FILE, "utf-8");
  counter = parseInt(data) || 0;
}

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    counter++;
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(`Witaj na stronie! Odwiedziłeś ją już ${counter} razy.`);

    // Zapisz nową wartość licznika do pliku
    fs.writeFileSync(COUNTER_FILE, counter.toString());
  } else {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 - Strona nie istnieje");
  }
});

server.listen(PORT, () => {
  console.log(`Serwer działa na http://localhost:${PORT}`);
});