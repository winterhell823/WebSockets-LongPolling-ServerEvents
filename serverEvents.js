const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/events') {
        // Simulate a long polling response after a delay   
        res.writeHead(200, {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive'
        });

        const interval = setInterval(() => {
            res.write(`data: ${Date.now()}\n\n`);
        }, 2000);

        req.on('close', () => {
            clearInterval(interval);
            res.end();
        });
    }
    else {
        res.writeHead(200);
        res.end('Server is up and running');
    }
});

server.listen(3000, () => {
    console.log('Server is listening on port 3000');
});
        
