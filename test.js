import http from "http";

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.write("Server on");
    res.end(); // important
    console.log("server on");
});

server.listen(3000, () => {
    console.log("Server on");
});