
const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/health") {
    res.writeHead(200);
    res.end(JSON.stringify({
      status: "ok",
      message: "Render API is working"
    }));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({
      status: "not_found"
    }));
  }
});

server.listen(process.env.PORT || 3000);
