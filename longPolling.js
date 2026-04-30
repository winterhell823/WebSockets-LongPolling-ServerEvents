const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/poll') {
        // Simulate a long polling response after a delay     setTimeout(() => {
            setTimeout(() => {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: `Hello at ${new Date().toISOString()}` }));
            }, 3000) // Simulate a delay of 3 seconds
        }else {
            res.writeHead(200);
            res.end('server is up and running');
        }
    });

server.listen(3000, () => {
    console.log('Server is listening on port 3000');
});